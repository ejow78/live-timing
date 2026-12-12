import { env } from '../config/env.js';

const ACC_CAR_MODELS: Record<number, string> = {
  0: 'Porsche 991 GT3 R',
  1: 'Mercedes-AMG GT3',
  2: 'Ferrari 488 GT3',
  3: 'Audi R8 LMS',
  4: 'Lamborghini Huracán GT3',
  5: 'McLaren 650S GT3',
  6: 'Nissan GT-R Nismo GT3 (2018)',
  7: 'BMW M6 GT3',
  8: 'Bentley Continental GT3 (2018)',
  9: 'Porsche 991 II GT3 Cup',
  10: 'Nissan GT-R Nismo GT3 (2015)',
  11: 'Bentley Continental GT3 (2015)',
  12: 'Aston Martin V12 Vantage GT3',
  13: 'Reiter Engineering R-EX GT3',
  14: 'Emil Frey Jaguar G3',
  15: 'Lexus RC F GT3',
  16: 'Lamborghini Huracán GT3 Evo',
  17: 'Honda NSX GT3',
  18: 'Lamborghini Huracán Super Trofeo',
  19: 'Audi R8 LMS Evo',
  20: 'Aston Martin V8 Vantage GT3',
  21: 'Honda NSX GT3 Evo',
  22: 'McLaren 720S GT3',
  23: 'Porsche 991 II GT3 R',
  24: 'Ferrari 488 GT3 Evo',
  25: 'Mercedes-AMG GT3 Evo',
  26: 'Ferrari 488 Challenge Evo',
  27: 'BMW M2 CS Racing',
  28: 'Porsche 992 GT3 Cup',
  29: 'Lamborghini Huracán Super Trofeo EVO2',
  30: 'BMW M4 GT3',
  31: 'Audi R8 LMS GT3 evo II',
  32: 'Ferrari 296 GT3',
  33: 'Lamborghini Huracán GT3 EVO2',
  34: 'Porsche 992 GT3 R',
  35: 'McLaren 720S GT3 Evo',
  36: 'Ford Mustang GT3',
  50: 'Alpine A110 GT4',
  51: 'Aston Martin Vantage GT4',
  52: 'Audi R8 LMS GT4',
  53: 'BMW M4 GT4',
  55: 'Chevrolet Camaro GT4.R',
  56: 'Ginetta G55 GT4',
  57: 'KTM X-Bow GT4',
  58: 'Maserati GranTurismo MC GT4',
  59: 'McLaren 570S GT4',
  60: 'Mercedes-AMG GT4',
  61: 'Porsche 718 Cayman GT4 Clubsport',
  80: 'Audi R8 LMS GT2',
  82: 'KTM X-Bow GT2',
  83: 'Maserati MC20 GT2',
  84: 'Mercedes-AMG GT2',
  85: 'Porsche 911 GT2 RS CS Evo',
  86: 'Porsche 935',
};

export interface AccSessionSummary {
  filename: string;
  timestamp: string;
  dateFormatted: string;
  sessionType: string;
  track: string;
  trackName: string;
  serverName: string;
  cars: number;
  wet: boolean;
}

export interface AccStandingRow {
  position: number;
  carId: number;
  raceNumber: number;
  driverName: string;
  teamName: string;
  carModel: string;
  carGroup: string;
  lapCount: number;
  bestLapMs: number;
  bestLapFormatted: string;
  lastLapFormatted: string;
  totalTimeMs: number;
  totalTimeFormatted: string;
  gapFormatted: string;
  bestSplitsFormatted: [string, string, string];
  validLaps: number;
  invalidLaps: number;
  penaltiesCount: number;
}

export interface AccSessionDetail {
  filename: string;
  sessionType: string;
  track: string;
  serverName: string;
  isWet: boolean;
  bestLapFormatted: string;
  bestSplitsFormatted: [string, string, string];
  standings: AccStandingRow[];
  totalLaps: number;
}

function formatLapMs(ms: number | undefined): string {
  if (!ms || ms <= 0 || ms >= 2_000_000_000) return '—';
  const totalSec = Math.floor(ms / 1000);
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  const millis = Math.floor(ms % 1000);
  return `${mins}:${String(secs).padStart(2, '0')}.${String(millis).padStart(3, '0')}`;
}

function formatSplitMs(ms: number | undefined): string {
  if (!ms || ms <= 0 || ms >= 2_000_000_000) return '—';
  return `${(ms / 1000).toFixed(3)}`;
}

function formatTotalMs(ms: number | undefined): string {
  if (!ms || ms <= 0) return '—';
  const totalSec = Math.floor(ms / 1000);
  const hours = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  const millis = Math.floor(ms % 1000);
  if (hours > 0) {
    return `${hours}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${String(millis).padStart(3, '0')}`;
  }
  return `${mins}:${String(secs).padStart(2, '0')}.${String(millis).padStart(3, '0')}`;
}

class AccResultsService {
  private listCache: { expiresAt: number; items: AccSessionSummary[] } | null = null;
  private detailCache = new Map<string, { expiresAt: number; detail: AccSessionDetail }>();

  public get isEnabled(): boolean {
    return Boolean(env.ACC_RESULTS_API_KEY && env.ACC_RESULTS_API_KEY.trim().length > 0);
  }

  private getHeaders(): Record<string, string> {
    return {
      Accept: 'application/json',
      Authorization: `Bearer ${env.ACC_RESULTS_API_KEY.trim()}`,
    };
  }

  private getBaseUrl(): string {
    return env.ACC_WEB_URL.replace(/\/+$/, '');
  }

  public async listResults(includeEmpty = false): Promise<AccSessionSummary[]> {
    if (!this.isEnabled) return [];

    if (!includeEmpty && this.listCache && Date.now() < this.listCache.expiresAt) {
      return this.listCache.items;
    }

    try {
      const resp = await fetch(`${this.getBaseUrl()}/api/v1/results`, {
        headers: this.getHeaders(),
        signal: AbortSignal.timeout(8000),
      });
      if (!resp.ok) return [];

      const json = (await resp.json()) as { results?: Array<any> };
      const raw = Array.isArray(json.results) ? json.results : [];

      const mapped: AccSessionSummary[] = raw
        .map((r) => ({
          filename: String(r.filename || ''),
          timestamp: String(r.timestamp || ''),
          dateFormatted: r.timestamp
            ? new Date(r.timestamp).toLocaleString('es-AR', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })
            : '',
          sessionType: String(r.session_type || ''),
          track: String(r.track || ''),
          trackName: String(r.track_name || r.track || 'Circuito'),
          serverName: String(r.server_name || 'LATAM SimRacing Alliance ACC')
            .replace(/^Server Manager Competizione\s*-\s*/i, '')
            .trim(),
          cars: Number(r.cars ?? 0),
          wet: Boolean(r.wet),
        }))
        .sort((a, b) => b.timestamp.localeCompare(a.timestamp));

      const nonEmpty = mapped.filter((m) => m.cars > 0);
      this.listCache = { expiresAt: Date.now() + 30_000, items: nonEmpty };
      return includeEmpty ? mapped : nonEmpty;
    } catch {
      return [];
    }
  }

  public async getResultDetail(filename: string): Promise<AccSessionDetail | null> {
    if (!this.isEnabled) return null;
    const cleanFile = pathSafeFilename(filename);
    if (!cleanFile) return null;

    const hit = this.detailCache.get(cleanFile);
    if (hit && Date.now() < hit.expiresAt) {
      return hit.detail;
    }

    try {
      const resp = await fetch(`${this.getBaseUrl()}/api/v1/results/${encodeURIComponent(cleanFile)}`, {
        headers: this.getHeaders(),
        signal: AbortSignal.timeout(8000),
      });
      if (!resp.ok) return null;

      const data = (await resp.json()) as any;
      const sr = data.sessionResult || {};
      const lines = Array.isArray(sr.leaderBoardLines) ? sr.leaderBoardLines : [];
      const allLaps = Array.isArray(data.laps) ? data.laps : [];
      const penalties = [
        ...(Array.isArray(data.penalties) ? data.penalties : []),
        ...(Array.isArray(data.post_race_penalties) ? data.post_race_penalties : []),
      ];

      const lapsByCar = new Map<number, { valid: number; invalid: number }>();
      for (const lap of allLaps) {
        const cid = Number(lap.carId ?? -1);
        const entry = lapsByCar.get(cid) || { valid: 0, invalid: 0 };
        if (lap.isValidForBest) entry.valid++;
        else entry.invalid++;
        lapsByCar.set(cid, entry);
      }

      const penByCar = new Map<number, number>();
      for (const p of penalties) {
        const cid = Number(p.carId ?? -1);
        penByCar.set(cid, (penByCar.get(cid) || 0) + 1);
      }

      const isRace = String(data.sessionType || '').toUpperCase().startsWith('R');
      const leaderBestMs = lines[0]?.timing?.bestLap || 0;
      const leaderTotalMs = lines[0]?.timing?.totalTime || 0;
      const leaderLaps = lines[0]?.timing?.lapCount || 0;

      const standings: AccStandingRow[] = lines.map((line: any, idx: number) => {
        const car = line.car || {};
        const timing = line.timing || {};
        const drv = line.currentDriver || (Array.isArray(car.drivers) ? car.drivers[0] : {}) || {};
        const first = String(drv.firstName || '').trim();
        const last = String(drv.lastName || '').trim();
        const driverName = `${first} ${last}`.trim() || 'Piloto';
        const carId = Number(car.carId ?? idx);
        const modelId = Number(car.carModel ?? -1);
        const carModel = ACC_CAR_MODELS[modelId] || `Modelo #${modelId}`;
        const lapCount = Number(timing.lapCount ?? 0);
        const bestLapMs = Number(timing.bestLap ?? 0);
        const totalTimeMs = Number(timing.totalTime ?? 0);
        const splits = Array.isArray(timing.bestSplits) ? timing.bestSplits : [];

        let gapFormatted = '';
        if (idx > 0) {
          if (isRace) {
            if (lapCount < leaderLaps) {
              const diffLaps = leaderLaps - lapCount;
              gapFormatted = `+${diffLaps} ${diffLaps === 1 ? 'vuelta' : 'vueltas'}`;
            } else if (totalTimeMs > leaderTotalMs && leaderTotalMs > 0) {
              gapFormatted = `+${((totalTimeMs - leaderTotalMs) / 1000).toFixed(3)}`;
            }
          } else if (bestLapMs > leaderBestMs && leaderBestMs > 0 && bestLapMs < 2_000_000_000) {
            gapFormatted = `+${((bestLapMs - leaderBestMs) / 1000).toFixed(3)}`;
          }
        }

        const lapCounts = lapsByCar.get(carId) || { valid: 0, invalid: 0 };

        return {
          position: idx + 1,
          carId,
          raceNumber: Number(car.raceNumber ?? 0),
          driverName,
          teamName: String(car.teamName || ''),
          carModel,
          carGroup: String(car.carGroup || 'GT3'),
          lapCount,
          bestLapMs,
          bestLapFormatted: formatLapMs(bestLapMs),
          lastLapFormatted: formatLapMs(timing.lastLap),
          totalTimeMs,
          totalTimeFormatted: formatTotalMs(totalTimeMs),
          gapFormatted,
          bestSplitsFormatted: [
            formatSplitMs(splits[0]),
            formatSplitMs(splits[1]),
            formatSplitMs(splits[2]),
          ],
          validLaps: lapCounts.valid,
          invalidLaps: lapCounts.invalid,
          penaltiesCount: penByCar.get(carId) || 0,
        };
      });

      const bestSplits = Array.isArray(sr.bestSplits) ? sr.bestSplits : [];
      const detail: AccSessionDetail = {
        filename: cleanFile,
        sessionType: String(data.sessionType || ''),
        track: String(data.trackName || ''),
        serverName: String(data.serverName || 'LATAM SimRacing Alliance ACC')
          .replace(/^Server Manager Competizione\s*-\s*/i, '')
          .trim(),
        isWet: Boolean(sr.isWetSession),
        bestLapFormatted: formatLapMs(sr.bestlap),
        bestSplitsFormatted: [
          formatSplitMs(bestSplits[0]),
          formatSplitMs(bestSplits[1]),
          formatSplitMs(bestSplits[2]),
        ],
        standings,
        totalLaps: standings.reduce((acc, s) => acc + s.lapCount, 0),
      };

      this.detailCache.set(cleanFile, { expiresAt: Date.now() + 5 * 60_000, detail });
      return detail;
    } catch {
      return null;
    }
  }
}

function pathSafeFilename(name: string): string {
  const trimmed = name.trim();
  if (!trimmed || trimmed.includes('/') || trimmed.includes('\\') || trimmed.includes('..')) {
    return '';
  }
  return trimmed;
}

export const accResultsService = new AccResultsService();
