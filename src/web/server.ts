import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { WebSocketServer } from 'ws';
import { env } from '../config/env.js';
import { emperorV1Client } from '../services/emperor-v1.client.js';
import { emperorService } from '../services/emperor.service.js';
import { accResultsService } from '../services/acc-results.service.js';
import { accBroadcastService, type AccBroadcastIngestPayload } from '../services/acc-broadcast.service.js';
import { liveTimingService } from '../services/livetiming.service.js';
import { sessionsService } from '../services/sessions.service.js';
import { tablesService, type CustomTable } from '../services/tables.service.js';
import { DASHBOARD_HTML, ACC_COMING_SOON_HTML, MAINTENANCE_HTML } from './dashboard.html.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const imageCache = new Map<string, { buffer: Buffer; contentType: string; fetchedAt: number }>();

export function startWebServer(discordClient: any = null): http.Server {
  if (!env.MAINTENANCE_MODE) {
    liveTimingService.start();
  } else {
    console.log('🛠️ Modo mantenimiento activo: polling a Emperor/AssettoHosting deshabilitado.');
  }

  const server = http.createServer(async (req, res) => {
    const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    const pathname = url.pathname;

    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-admin-password, x-broadcast-secret');

    if (req.method === 'OPTIONS') {
      res.writeHead(204);
      res.end();
      return;
    }

    try {
      // 0. Servir Assets Oficiales LSA (Logo Horizontal SVG, Favicon, Logo PNG)
      const staticAssets: Record<string, { file: string; mime: string }> = {
        '/logo.png': { file: 'logo.png', mime: 'image/png' },
        '/Logo_LSA.png': { file: 'logo.png', mime: 'image/png' },
        '/logo-horizontal.svg': { file: 'logo-horizontal.svg', mime: 'image/svg+xml; charset=utf-8' },
        '/logo-horizontal.png': { file: 'logo-horizontal.png', mime: 'image/png' },
        '/favicon.svg': { file: 'favicon.svg', mime: 'image/svg+xml; charset=utf-8' },
        '/favicon-32x32.png': { file: 'favicon-32x32.png', mime: 'image/png' },
        '/favicon-48x48.png': { file: 'favicon-48x48.png', mime: 'image/png' },
        '/android-chrome-512x512.png': { file: 'android-chrome-512x512.png', mime: 'image/png' },
        '/apple-touch-icon.png': { file: 'apple-touch-icon.png', mime: 'image/png' },
        '/favicon.ico': { file: 'favicon.ico', mime: 'image/x-icon' },
      };
      if (req.method === 'GET' && staticAssets[pathname]) {
        const asset = staticAssets[pathname];
        try {
          let assetPath = path.join(__dirname, asset.file);
          if (!fs.existsSync(assetPath)) {
            const fallback = path.resolve(process.cwd(), 'src/web', asset.file);
            if (fs.existsSync(fallback)) assetPath = fallback;
          }
          const buf = await fs.promises.readFile(assetPath);
          res.writeHead(200, {
            'Content-Type': asset.mime,
            'Cache-Control': 'public, max-age=86400',
          });
          res.end(buf);
          return;
        } catch {
          res.writeHead(404);
          res.end('Asset not found');
          return;
        }
      }

      // 0b. Modo mantenimiento (sin polling ni consultas al servidor de AC)
      if (env.MAINTENANCE_MODE) {
        if (pathname.startsWith('/api/')) {
          res.writeHead(503, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({ error: 'Live Timing en mantenimiento', maintenance: true }));
          return;
        }
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(req.method === 'HEAD' ? '' : MAINTENANCE_HTML);
        return;
      }

      // 1. Página Principal del Portal Web
      if ((req.method === 'GET' || req.method === 'HEAD') && (pathname === '/' || pathname === '/index.html')) {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(req.method === 'HEAD' ? '' : DASHBOARD_HTML);
        return;
      }

      // 1b. Página Próximamente Assetto Corsa Competizione
      if ((req.method === 'GET' || req.method === 'HEAD') && (pathname === '/acc' || pathname === '/competizione' || pathname === '/acc/')) {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(req.method === 'HEAD' ? '' : ACC_COMING_SOON_HTML);
        return;
      }

      // 2a. Proxy cacheado de mapa y preview del circuito desde API v1 (sin exponer token)
      if (req.method === 'GET' && (pathname === '/api/live/map.png' || pathname === '/api/live/track.png')) {
        const trackParam = url.searchParams.get('t') || 'current';
        const v1Path = pathname === '/api/live/map.png' ? '/map.png' : '/track.png';
        const cacheKey = `${v1Path}:${trackParam}`;
        const cached = imageCache.get(cacheKey);
        if (cached && Date.now() - cached.fetchedAt < 60_000) {
          res.writeHead(200, {
            'Content-Type': cached.contentType,
            'Cache-Control': 'public, max-age=60',
          });
          res.end(cached.buffer);
          return;
        }
        const img = await emperorV1Client.fetchBuffer(v1Path);
        if (!img) {
          res.writeHead(404);
          res.end('Image not found');
          return;
        }
        imageCache.set(cacheKey, { ...img, fetchedAt: Date.now() });
        res.writeHead(200, {
          'Content-Type': img.contentType,
          'Cache-Control': 'public, max-age=60',
        });
        res.end(img.buffer);
        return;
      }

      // 2a-bis. Proxy cacheado de insignia de auto (/content/cars/<car>/ui/badge.png)
      if (req.method === 'GET' && pathname === '/api/live/car-badge.png') {
        const rawCar = (url.searchParams.get('car') || '').trim();
        const safeCar = rawCar.replace(/[^a-zA-Z0-9._-]/g, '');
        if (!safeCar) {
          res.writeHead(400);
          res.end('Missing car');
          return;
        }
        const cacheKey = `badge:${safeCar}`;
        const cached = imageCache.get(cacheKey);
        if (cached && Date.now() - cached.fetchedAt < 600_000) {
          res.writeHead(200, {
            'Content-Type': cached.contentType,
            'Cache-Control': 'public, max-age=86400',
          });
          res.end(cached.buffer);
          return;
        }
        const baseUrls = [
          (env.EMPEROR_WEB_URL || '').replace(/\/+$/, ''),
          env.emperorHttpBaseUrl.replace(/\/+$/, ''),
        ].filter(Boolean);
        let found: { buffer: Buffer; contentType: string } | null = null;
        for (const base of baseUrls) {
          try {
            const resp = await fetch(`${base}/content/cars/${encodeURIComponent(safeCar)}/ui/badge.png`, {
              signal: AbortSignal.timeout(4000),
            });
            if (resp.ok) {
              const arrBuf = await resp.arrayBuffer();
              found = {
                buffer: Buffer.from(arrBuf),
                contentType: resp.headers.get('content-type') || 'image/png',
              };
              break;
            }
          } catch {
            // try next base
          }
        }
        if (!found) {
          res.writeHead(404);
          res.end('Badge not found');
          return;
        }
        imageCache.set(cacheKey, { ...found, fetchedAt: Date.now() });
        res.writeHead(200, {
          'Content-Type': found.contentType,
          'Cache-Control': 'public, max-age=86400',
        });
        res.end(found.buffer);
        return;
      }

      // 2. Estado y Mapa en Tiempo Real (snapshot HTTP)
      if ((req.method === 'GET' || req.method === 'HEAD') && pathname === '/api/live') {
        const state = liveTimingService.getState();
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(req.method === 'HEAD' ? '' : JSON.stringify(state));
        return;
      }

      // 2b. Stream SSE instantáneo en Tiempo Real (0ms latencia en cada paquete de telemetría)
      if (req.method === 'GET' && pathname === '/api/live/stream') {
        res.writeHead(200, {
          'Content-Type': 'text/event-stream; charset=utf-8',
          'Cache-Control': 'no-cache, no-transform',
          Connection: 'keep-alive',
        });

        // Enviar estado inicial de inmediato
        res.write(`data: ${JSON.stringify(liveTimingService.getState())}\n\n`);

        const unsubscribe = liveTimingService.subscribe((state) => {
          res.write(`data: ${JSON.stringify(state)}\n\n`);
        });

        req.on('close', () => {
          unsubscribe();
        });
        return;
      }

      // 2c. Historial de sesiones guardadas
      if (req.method === 'GET' && pathname === '/api/sessions') {
        const list = await sessionsService.listSessions();
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify(list));
        return;
      }

      // 2d. Detalle de una sesión guardada
      if (req.method === 'GET' && pathname.startsWith('/api/sessions/')) {
        const sessionId = pathname.replace('/api/sessions/', '').trim();
        const sessionDetail = await sessionsService.getSession(sessionId);
        if (!sessionDetail) {
          res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({ error: 'Session not found' }));
          return;
        }
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify(sessionDetail));
        return;
      }

      // 3. Resumen completo de Assetto Corsa
      if (req.method === 'GET' && pathname === '/api/ac/overview') {
        const [hotlaps, hotlapsByCar, championships, entryList, latestResult] =
          await Promise.all([
            emperorService.getTrackHotlaps(false),
            emperorService.getTrackHotlaps(true),
            emperorService.getChampionships(),
            emperorService.getEntryList(),
            emperorService.getLatestSessionResult(),
          ]);

        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(
          JSON.stringify({
            hotlaps,
            hotlapsByCar,
            championships,
            entryList,
            latestResult,
          })
        );
        return;
      }

      // 4. Perfil de Telemetría por Piloto
      if (req.method === 'GET' && pathname === '/api/ac/driver') {
        const nameQuery = url.searchParams.get('name') || undefined;
        const profile = await emperorService.getDriverProfile(nameQuery);
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify(profile));
        return;
      }

      // 4b. Resultados de Assetto Corsa Competizione
      if (req.method === 'GET' && pathname === '/api/acc/results') {
        const list = await accResultsService.listResults(false);
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify(list));
        return;
      }

      if (req.method === 'GET' && pathname.startsWith('/api/acc/results/')) {
        const file = decodeURIComponent(pathname.replace('/api/acc/results/', '').trim());
        const detail = await accResultsService.getResultDetail(file);
        if (!detail) {
          res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({ error: 'Resultado ACC no encontrado' }));
          return;
        }
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify(detail));
        return;
      }

      // 4c. Live Timing en tiempo real de ACC (Broadcast ingest + SSE)
      if (req.method === 'POST' && pathname === '/api/acc/broadcast/ingest') {
        const secret = req.headers['x-broadcast-secret'];
        if (secret !== env.ACC_BROADCAST_SECRET) {
          res.writeHead(401, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({ error: 'Secret de broadcast inválido' }));
          return;
        }
        const body = await readJsonBody<AccBroadcastIngestPayload>(req);
        accBroadcastService.ingest(body);
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ ok: true }));
        return;
      }

      if (req.method === 'GET' && pathname === '/api/acc/live') {
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify(accBroadcastService.getState()));
        return;
      }

      if (req.method === 'GET' && pathname === '/api/acc/live/stream') {
        res.writeHead(200, {
          'Content-Type': 'text/event-stream; charset=utf-8',
          'Cache-Control': 'no-cache, no-transform',
          Connection: 'keep-alive',
        });
        res.write(`data: ${JSON.stringify(accBroadcastService.getState())}\n\n`);
        const unsubscribe = accBroadcastService.subscribe((state) => {
          res.write(`data: ${JSON.stringify(state)}\n\n`);
        });
        req.on('close', () => {
          unsubscribe();
        });
        return;
      }

      // 5. Obtener todas las tablas (AC y ACC)
      if (req.method === 'GET' && pathname === '/api/tables') {
        const tables = await tablesService.getAllTables();
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify(tables));
        return;
      }

      // 6. Crear o Editar una Tabla (requiere contraseña de Admin)
      if (req.method === 'POST' && pathname === '/api/tables') {
        const adminPass = req.headers['x-admin-password'];
        if (adminPass !== env.ADMIN_PASSWORD) {
          res.writeHead(401, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({ error: 'Contraseña de administrador incorrecta' }));
          return;
        }

        const body = await readJsonBody<CustomTable>(req);
        const saved = await tablesService.saveTable(body);
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify(saved));
        return;
      }

      // 7. Eliminar una Tabla
      const deleteMatch = pathname.match(/^\/api\/tables\/([^/]+)$/);
      if (req.method === 'DELETE' && deleteMatch) {
        const adminPass = req.headers['x-admin-password'];
        if (adminPass !== env.ADMIN_PASSWORD) {
          res.writeHead(401, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({ error: 'Contraseña de administrador incorrecta' }));
          return;
        }

        const id = decodeURIComponent(deleteMatch[1]);
        const deleted = await tablesService.deleteTable(id);
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ deleted }));
        return;
      }

      // 8. Publicar una Tabla directamente en Discord desde el Panel Web
      const publishMatch = pathname.match(/^\/api\/tables\/([^/]+)\/publish-discord$/);
      if (req.method === 'POST' && publishMatch) {
        const adminPass = req.headers['x-admin-password'];
        if (adminPass !== env.ADMIN_PASSWORD) {
          res.writeHead(401, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({ error: 'Contraseña de administrador incorrecta' }));
          return;
        }

        const id = decodeURIComponent(publishMatch[1]);
        const ok = await tablesService.publishTableToDiscord(discordClient, id);
        res.writeHead(ok ? 200 : 400, {
          'Content-Type': 'application/json; charset=utf-8',
        });
        res.end(JSON.stringify({ published: ok }));
        return;
      }

      res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: 'Ruta no encontrada' }));
    } catch (error) {
      console.error('Error en servidor web:', error);
      res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: 'Error interno del servidor' }));
    }
  });

  const wss = new WebSocketServer({ noServer: true });

  server.on('upgrade', (req, socket, head) => {
    try {
      const reqUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
      if (reqUrl.pathname !== '/api/acc/broadcast/ws') {
        socket.destroy();
        return;
      }
      const secret = reqUrl.searchParams.get('secret') || req.headers['x-broadcast-secret'];
      if (secret !== env.ACC_BROADCAST_SECRET) {
        socket.write('HTTP/1.1 401 Unauthorized\r\n\r\n');
        socket.destroy();
        return;
      }
      wss.handleUpgrade(req, socket, head, (ws) => {
        ws.on('message', (data) => {
          try {
            const payload = JSON.parse(String(data)) as AccBroadcastIngestPayload;
            accBroadcastService.ingest(payload);
          } catch {
            // Ignorar payload inválido
          }
        });
      });
    } catch {
      socket.destroy();
    }
  });

  server.listen(env.WEB_PORT, '0.0.0.0', () => {
    console.log(`🌐 Portal Web & Live Timing corriendo en http://0.0.0.0:${env.WEB_PORT}`);
  });

  return server;
}

function readJsonBody<T>(req: http.IncomingMessage): Promise<T> {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += String(chunk);
    });
    req.on('end', () => {
      try {
        resolve(JSON.parse(raw) as T);
      } catch (e) {
        reject(e);
      }
    });
    req.on('error', reject);
  });
}
