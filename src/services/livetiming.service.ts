import { env } from '../config/env.js';
import { emperorV1Client } from './emperor-v1.client.js';
import { emperorService } from './emperor.service.js';
import { sessionsService, type SavedSession, type SavedSessionDriver } from './sessions.service.js';

export interface DriverLapRecord {
  lapNumber: number;
  lapTimeMs: number;
  lapFormatted: string;
  isPersonalBest: boolean;
  topSpeedKmh: number;
  tyre: string;
  timestamp: string;
}

export interface LiveChatMessage {
  id: string;
  time: string;
  timeFormatted: string;
  driverGuid: string;
  driverName: string;
  message: string;
}

export interface LiveServerLog {
  id: string;
  time: string;
  timeFormatted: string;
  agoSeconds?: number;
  type: string;
  kind?: string;
  name: string;
  driverName: string;
  carModel: string;
  carName?: string;
  lap: number | string;
  cuts?: number;
  speed?: number;
  where?: string;
  triggeredBy: string;
  context: string;
}

export interface LiveMapDriver {
  guid: string;
  carId: number;
  name: string;
  initials: string;
  raceNumber: number;
  carModel: string;
  carName: string;
  skinName: string;
  tyres: string;
  position: number;
  isInPits: boolean;
  ping: number;
  speedKmh: number;
  topSpeedKmh: number;
  gear: number;
  gearDisplay: string;
  rpm: number;
  maxRpm: number;
  rpmPct: number;
  steerAngle: number;
  steerDeg: number;
  throttlePct: number;
  brakePct: number;
  longitudinalG: number;
  drsActive: boolean;
  blueFlag: boolean;
  yellowFlag: boolean;
  hasCompletedSession: boolean;
  currentSector: number;
  splinePct: number;
  deltaToBestMs: number;
  deltaToSelfMs: number;
  deltaToBestFormatted: string;
  deltaToSelfFormatted: string;
  headingDeg: number;
  numLaps: number;
  bestLapMs: number;
  bestLapFormatted: string;
  bestState: string;
  lastLapFormatted: string;
  lastState: string;
  lastCuts: number;
  gap: string;
  interval: string;
  sectors: [string, string, string];
  sectorStates: [string, string, string];
  ballast: number;
  restrictor: number;
  incidentsCount: number;
  hits: number;
  status: string;
  isOnline: boolean;
  hasPosition: boolean;
  worldX: number;
  worldZ: number;
  mapPixelX: number;
  mapPixelY: number;
  mapPercentX: number;
  mapPercentY: number;
  color: string;
  laps: DriverLapRecord[];
}

export interface StoredSessionTime {
  guid: string;
  name: string;
  carModel: string;
  carName: string;
  skinName: string;
  tyres: string;
  bestLapMs: number;
  bestLapFormatted: string;
  bestState?: string;
  lastLapFormatted: string;
  lastState?: string;
  lastCuts?: number;
  gap?: string;
  interval?: string;
  sectors?: [string, string, string];
  sectorStates?: [string, string, string];
  numLaps: number;
  topSpeedKmh: number;
  hits?: number;
  status?: string;
  isOnline: boolean;
}

export interface LiveCollisionEvent {
  id: string;
  timestamp: string;
  timeFormatted: string;
  epochMs: number;
  driverGuid: string;
  driverName: string;
  carName: string;
  otherDriverName: string;
  type: 'car' | 'environment';
  typeLabel: string;
  speedKmh: number;
  sector: number;
  worldX: number;
  worldZ: number;
  mapPercentX: number;
  mapPercentY: number;
  damageZones: [number, number, number, number];
}

export interface LiveTelemetryState {
  connectedToWs: boolean;
  realtimePosIntervalMs: number;
  serverName: string;
  championshipName: string;
  serverCars: Array<{ model: string; name: string }>;
  trackId: string;
  trackLayout: string;
  trackTitle: string;
  trackCity: string;
  trackCountry: string;
  trackLength: string;
  sessionType: string;
  sessionDurationMinutes: number;
  sessionWaitTimeSeconds: number;
  sessionLaps: number;
  sessionStartTime: string;
  elapsedSeconds: number;
  ambientTemp: number;
  roadTemp: number;
  joinUrl: string;
  password: string;
  mapImageUrl: string;
  previewImageUrl: string;
  bestLap: string;
  bestBy: string;
  bestSectors: [string, string, string];
  trackFlag: 'green' | 'yellow' | 'blue' | 'checkered';
  trackFlagTitle: string;
  trackFlagSubtitle: string;
  yellowSectors: number[];
  mapData: {
    width: number;
    height: number;
    margin: number;
    scaleFactor: number;
    offsetX: number;
    offsetY: number;
    padding: number;
  };
  drivers: LiveMapDriver[];
  storedTimes: StoredSessionTime[];
  collisions: LiveCollisionEvent[];
  chat: LiveChatMessage[];
  serverLogs: LiveServerLog[];
  updatedAt: string;
}

interface RawLiveJsonPlayer {
  id: number;
  name: string;
  nation?: string;
  model: string;
  skin?: string;
  modelName?: string;
  skinName?: string;
  for?: string;
  loaded?: boolean;
  speed?: number;
  gear?: string;
  laps?: number;
  lastLap?: string;
  bestLap?: string;
  collisions?: number;
  x?: number;
  y?: number;
  onMap?: boolean;
  heading?: number;
  moving?: boolean;
  position?: number;
  posChange?: number;
  gap?: string;
  interval?: string;
  bestState?: string;
  lastState?: string;
  lastCuts?: number;
  sectors?: string[];
  sectorStates?: string[];
  progress?: number;
  status?: string;
  badge?: string;
}

interface RawLiveJsonEvent {
  at: string;
  ago?: number;
  kind: string;
  name: string;
  carName?: string;
  speed?: number;
  where?: string;
  lap?: string;
  cuts?: number;
}

interface RawLiveJson {
  running: boolean;
  online: boolean;
  feedEnabled?: boolean;
  feedActive?: boolean;
  session?: {
    name?: string;
    type?: string;
    track?: string;
    layout?: string;
    trackName?: string;
    weatherName?: string;
    timeLeft?: string;
    timeLeftSec?: number;
    laps?: number;
    timeOfDay?: string;
    weather?: string;
    ambient?: number;
    road?: number;
    grip?: number;
    wind?: number;
    clients?: number;
    slots?: number;
  };
  players?: RawLiveJsonPlayer[];
  chat?: Array<{ at?: string; name?: string; text?: string; message?: string }>;
  collisions?: unknown[];
  map?: { width: number; height: number };
  race?: boolean;
  bestLap?: string;
  bestBy?: string;
  bestSectors?: string[];
  leaderLaps?: number;
  events?: RawLiveJsonEvent[];
  corners?: Array<{ name: string; x: number; y: number }>;
  trackLength?: string;
  uptime?: string;
  trackKey?: string;
  trackName?: string;
  pluginStarted?: boolean;
}

const DRIVER_COLORS = [
  '#00f5d4',
  '#f59e0b',
  '#ec4899',
  '#3b82f6',
  '#a855f7',
  '#10b981',
  '#ef4444',
  '#06b6d4',
  '#84cc16',
  '#f97316',
];

type StateListener = (state: LiveTelemetryState) => void;

interface ApiV1TrackRef {
  id?: string;
  layout?: string;
  name?: string;
}

interface ApiV1ServerResponse {
  name?: string;
  running?: boolean;
  online?: boolean;
  liveData?: boolean;
  startedAt?: string;
  uptimeSeconds?: number;
  players?: number;
  slots?: number;
  password?: boolean;
  joinLink?: string;
  track?: ApiV1TrackRef;
  session?: {
    type?: string;
    name?: string;
    timeLeftSeconds?: number;
    durationMinutes?: number;
    laps?: number;
    track?: ApiV1TrackRef;
    timeOfDay?: string;
    ambientC?: number;
    roadC?: number;
    gripPercent?: number;
    windKmh?: number;
    players?: number;
    slots?: number;
  } | null;
}

interface ApiV1Player {
  carId: number;
  name: string;
  steamId?: string;
  nation?: string;
  car?: { id?: string; name?: string };
  skin?: { id?: string; name?: string };
  connectedAt?: string;
  loaded?: boolean;
  speedKmh?: number;
  gear?: string;
  rpm?: number;
  laps?: number;
  lastLapMs?: number;
  bestLapMs?: number;
  collisions?: number;
  position?: {
    x?: number;
    y?: number;
    z?: number;
    heading?: number;
    spline?: number;
    mapX?: number | null;
    mapY?: number | null;
    updatedAt?: string;
  } | null;
}

interface ApiV1PositionsResponse {
  at?: string;
  map?: { width?: number; height?: number };
  cars?: Array<{
    carId: number;
    name: string;
    car?: string;
    speedKmh?: number;
    x?: number;
    y?: number;
    z?: number;
    heading?: number | null;
    spline?: number;
    mapX?: number | null;
    mapY?: number | null;
    updatedAt?: string;
  }>;
}

interface ApiV1MapResponse {
  track?: ApiV1TrackRef;
  image?: string;
  width?: number;
  height?: number;
  scaleFactor?: number;
  offsetX?: number;
  offsetZ?: number;
}

interface ApiV1Event {
  id: number;
  type: 'join' | 'leave' | 'lap' | 'collision' | 'chat' | 'session' | 'stopped' | string;
  at: string;
  carId?: number;
  name?: string;
  steamId?: string;
  car?: string;
  carName?: string;
  skin?: string;
  lapMs?: number;
  cuts?: number;
  with?: string;
  otherCarId?: number;
  otherName?: string;
  speedKmh?: number;
  position?: { x?: number; y?: number; z?: number };
  text?: string;
  track?: string;
  layout?: string;
  session?: string;
  sessionType?: string;
}

interface ApiV1EventsResponse {
  events?: ApiV1Event[];
  next?: number;
}

function formatMsToLapTime(ms: number | undefined): string {
  if (!ms || ms <= 0) return '—';
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const millis = Math.floor(ms % 1000);
  return `${minutes}:${String(seconds).padStart(2, '0')}.${String(millis).padStart(3, '0')}`;
}

function parseLapTimeToMs(lap: string | undefined): number {
  if (!lap || typeof lap !== 'string') return 0;
  const trimmed = lap.trim();
  if (!trimmed || trimmed === '-' || trimmed === 'Sin tiempo') return 0;
  const parts = trimmed.split(':');
  if (parts.length === 2) {
    const minutes = parseInt(parts[0]!, 10) || 0;
    const secParts = parts[1]!.split('.');
    const seconds = parseInt(secParts[0]!, 10) || 0;
    const millis = parseInt((secParts[1] || '0').padEnd(3, '0').slice(0, 3), 10) || 0;
    return minutes * 60000 + seconds * 1000 + millis;
  }
  if (parts.length === 1) {
    const secParts = parts[0]!.split('.');
    const seconds = parseInt(secParts[0]!, 10) || 0;
    const millis = parseInt((secParts[1] || '0').padEnd(3, '0').slice(0, 3), 10) || 0;
    return seconds * 1000 + millis;
  }
  return 0;
}

export class LiveTimingService {
  private pollTimer: NodeJS.Timeout | null = null;
  private isPolling = false;
  private currentSessionFingerprint = '';
  private currentSessionId = '';
  private lastDiskSaveTime = 0;

  private allPlayersByGuid = new Map<string, LiveMapDriver>();
  private storedTimesList: StoredSessionTime[] = [];
  private collisionsList: LiveCollisionEvent[] = [];
  private chatList: LiveChatMessage[] = [];
  private serverLogList: LiveServerLog[] = [];
  private driverLapsMap = new Map<string, DriverLapRecord[]>();
  private listeners = new Set<StateListener>();
  private processedEventKeys = new Set<string>();

  private lastPosChangeMs = 0;
  private lastPositionsSignature = '';
  private lastV1ServerFetchMs = 0;
  private lastV1EventsFetchMs = 0;
  private lastV1PlayersCount = 0;
  private lastV1EventId = 0;
  private lastV1MapTrackKey = '';
  private lastV1RawPlayers: ApiV1Player[] = [];

  private state: LiveTelemetryState = {
    connectedToWs: false,
    realtimePosIntervalMs: 500,
    serverName: 'LATAM SimRacing Alliance',
    championshipName: '',
    serverCars: [],
    trackId: '',
    trackLayout: '',
    trackTitle: 'Cargando circuito...',
    trackCity: '',
    trackCountry: '',
    trackLength: '',
    sessionType: 'Práctica',
    sessionDurationMinutes: 0,
    sessionWaitTimeSeconds: 0,
    sessionLaps: 0,
    sessionStartTime: new Date().toISOString(),
    elapsedSeconds: 0,
    ambientTemp: 20,
    roadTemp: 26,
    joinUrl: emperorService.getContentManagerJoinButtonUrl(),
    password: env.AC_SERVER_PASSWORD || '',
    mapImageUrl: '',
    previewImageUrl: '',
    bestLap: '',
    bestBy: '',
    bestSectors: ['', '', ''],
    trackFlag: 'green',
    trackFlagTitle: 'BANDERA VERDE',
    trackFlagSubtitle: 'Pista libre en todos los sectores',
    yellowSectors: [],
    mapData: {
      width: 1600,
      height: 1600,
      margin: 20,
      scaleFactor: 1,
      offsetX: 0,
      offsetY: 0,
      padding: 20,
    },
    drivers: [],
    storedTimes: [],
    collisions: [],
    chat: [],
    serverLogs: [],
    updatedAt: new Date().toISOString(),
  };

  public start(): void {
    if (this.pollTimer) return;
    if (emperorV1Client.isEnabled) {
      console.log('🏁 Iniciando LiveTimingService con API v1 (/positions 500ms, /server+/players+/events 2s, vacío 5s)...');
      void this.pollV1Tick();
      this.pollTimer = setInterval(() => {
        void this.pollV1Tick();
      }, 500);
      return;
    }

    console.log('🏁 Iniciando LiveTimingService con polling legacy a /public/live.json (1000ms)...');
    void this.pollLiveJson();
    this.pollTimer = setInterval(() => {
      void this.pollLiveJson();
    }, 1000);
  }

  public stop(): void {
    if (this.pollTimer) {
      clearInterval(this.pollTimer);
      this.pollTimer = null;
    }
  }

  private extractServerCars(drivers: Array<{ carName?: string; carModel?: string }>): Array<{ model: string; name: string }> {
    const carsMap = new Map<string, { model: string; name: string }>();
    for (const d of drivers) {
      const model = (d.carModel || '').trim();
      const name = (d.carName || this.cleanCarModel(model) || '').trim();
      if (name && name.toLowerCase() !== 'auto') {
        const key = (model || name).toLowerCase();
        if (!carsMap.has(key)) {
          carsMap.set(key, { model, name });
        }
      }
    }
    return Array.from(carsMap.values());
  }

  private cleanCarModel(carModel: string): string {
    if (!carModel) return 'Auto';
    return carModel
      .replace(/^ks_/, '')
      .replace(/_/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase());
  }

  private extractChampionshipName(rawServerName: string): string {
    if (!rawServerName) return '';
    // Format: "LATAM Simracing Alliance - Ginetta GT4 Supercup" -> "Ginetta GT4 Supercup"
    const cleaned = rawServerName.replace(/^LATAM\s+Simracing\s+Alliance\s*[-–:]\s*/i, '').trim();
    if (cleaned && cleaned.toLowerCase() !== rawServerName.toLowerCase()) {
      return cleaned;
    }
    return '';
  }

  public getState(): LiveTelemetryState {
    const drivers = Array.from(this.allPlayersByGuid.values())
      .filter((d) => {
        // Pilotos online siempre se muestran
        if (d.isOnline && d.status !== 'gone') return true;
        // Pilotos desconectados (LEFT) solo se muestran si tienen vueltas o tiempos registrados en la sesión
        return d.numLaps > 0 || (d.bestLapMs && d.bestLapMs > 0);
      })
      .map((d) => ({
        ...d,
        laps: this.driverLapsMap.get(d.guid) || [],
      }))
      .sort((a, b) => (a.position || 999) - (b.position || 999));

    return {
      ...this.state,
      drivers,
      storedTimes: this.storedTimesList,
      collisions: this.collisionsList.slice(0, 20),
      chat: this.chatList.slice(0, 60),
      serverLogs: this.serverLogList.slice(0, 60),
      updatedAt: new Date().toISOString(),
    };
  }

  public subscribe(listener: StateListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emitUpdate(): void {
    this.recomputeFlags();
    if (this.listeners.size === 0) return;
    const snapshot = this.getState();
    for (const listener of this.listeners) {
      try {
        listener(snapshot);
      } catch {
        // Ignorar listener con error
      }
    }
  }

  private recomputeFlags(): void {
    const now = Date.now();
    const drivers = Array.from(this.allPlayersByGuid.values());
    const yellowSectorsSet = new Set<number>();
    let hasCheckered = false;
    let hasBlue = false;

    for (const d of drivers) {
      if (!d.isOnline) continue;
      if (d.hasCompletedSession) hasCheckered = true;
      if (d.blueFlag) hasBlue = true;
      if (!d.isInPits && d.hasPosition && d.speedKmh > 0 && d.speedKmh < 25) {
        d.yellowFlag = true;
        yellowSectorsSet.add(d.currentSector || 1);
      } else {
        d.yellowFlag = false;
      }
    }

    for (const c of this.collisionsList) {
      if (now - c.epochMs <= 15000) {
        yellowSectorsSet.add(c.sector || 1);
      }
    }

    const yellowSectors = Array.from(yellowSectorsSet).sort();
    this.state.yellowSectors = yellowSectors;

    if (hasCheckered) {
      this.state.trackFlag = 'checkered';
      this.state.trackFlagTitle = 'BANDERA A CUADROS';
      this.state.trackFlagSubtitle = 'Sesión finalizada';
    } else if (yellowSectors.length > 0) {
      this.state.trackFlag = 'yellow';
      this.state.trackFlagTitle = `BANDERA AMARILLA — SECTOR ${yellowSectors.join(', ')}`;
      this.state.trackFlagSubtitle = 'Precaución: vehículo lento o incidente en pista';
    } else if (hasBlue) {
      this.state.trackFlag = 'blue';
      this.state.trackFlagTitle = 'BANDERA AZUL EN PISTA';
      this.state.trackFlagSubtitle = 'Ceder el paso a un vehículo más rápido';
    } else {
      this.state.trackFlag = 'green';
      this.state.trackFlagTitle = 'BANDERA VERDE';
      this.state.trackFlagSubtitle = 'Pista libre en todos los sectores';
    }
  }

  private async persistCurrentSessionToDisk(data: RawLiveJson, sessionLabel: string, championshipName: string): Promise<void> {
    const trackKey = data.trackKey || '';
    if (!this.currentSessionId) {
      const now = new Date();
      const datePart = now.toISOString().split('T')[0]!;
      const timePart = now.toTimeString().split(' ')[0]!.replace(/:/g, '-');
      const safeLabel = sessionLabel.toLowerCase().replace(/[^a-z0-9]+/g, '_');
      const safeTrack = (data.trackKey || 'track').replace(/[^a-z0-9]+/g, '_');
      this.currentSessionId = `session_${datePart}_${timePart}_${safeTrack}_${safeLabel}`;
    }

    const drivers: SavedSessionDriver[] = Array.from(this.allPlayersByGuid.values())
      .filter((d) => d.numLaps > 0 || d.bestLapMs > 0)
      .map((d) => ({
        position: d.position,
        name: d.name,
        carName: d.carName,
        carModel: d.carModel,
        skinName: d.skinName,
        laps: d.numLaps,
        bestLap: d.bestLapFormatted,
        bestLapMs: d.bestLapMs,
        gap: d.gap,
        interval: d.interval,
        lastLap: d.lastLapFormatted,
        sectors: d.sectors,
        sectorStates: d.sectorStates,
        bestState: d.bestState,
        lastState: d.lastState,
        speedKmh: d.speedKmh,
        hits: d.hits,
        status: d.status,
        isOnline: d.isOnline,
      }))
      .sort((a, b) => a.position - b.position);

    if (drivers.length === 0) return;

    const sessionRecord: SavedSession = {
      id: this.currentSessionId,
      savedAt: new Date().toISOString(),
      championshipName: championshipName || 'LATAM Simracing Alliance',
      trackKey,
      trackName: data.trackName || data.session?.trackName || 'Circuito',
      sessionName: data.session?.name || 'Sesión',
      sessionType: sessionLabel,
      bestLap: data.bestLap || '',
      bestBy: data.bestBy || '',
      bestSectors: (data.bestSectors || ['', '', '']) as [string, string, string],
      totalDrivers: drivers.length,
      totalLaps: drivers.reduce((acc, d) => acc + d.laps, 0),
      drivers,
      events: data.events || [],
    };

    await sessionsService.saveSession(sessionRecord);
  }

  private resetSessionState(): void {
    this.allPlayersByGuid.clear();
    this.storedTimesList = [];
    this.collisionsList = [];
    this.chatList = [];
    this.driverLapsMap.clear();
    this.processedEventKeys.clear();
    this.currentSessionId = '';
  }

  private async pollV1Tick(): Promise<void> {
    if (this.isPolling) return;
    this.isPolling = true;

    try {
      const now = Date.now();
      const serverIntervalMs = this.lastV1PlayersCount > 0 ? 2000 : 5000;
      const shouldFetchServer = now - this.lastV1ServerFetchMs >= serverIntervalMs;
      const shouldFetchEvents = now - this.lastV1EventsFetchMs >= serverIntervalMs;
      const shouldFetchPositions = this.lastV1PlayersCount > 0;

      const [serverData, playersRaw, positionsData, eventsData] = await Promise.all([
        shouldFetchServer ? emperorV1Client.fetchJson<ApiV1ServerResponse>('/server') : Promise.resolve(null),
        shouldFetchServer && this.lastV1PlayersCount > 0
          ? emperorV1Client.fetchJson<ApiV1Player[] | ApiV1Player>('/players')
          : Promise.resolve(null),
        shouldFetchPositions ? emperorV1Client.fetchJson<ApiV1PositionsResponse>('/positions') : Promise.resolve(null),
        shouldFetchEvents ? emperorV1Client.fetchJson<ApiV1EventsResponse>(`/events?since=${this.lastV1EventId}&limit=100`) : Promise.resolve(null),
      ]);

      if (shouldFetchServer) this.lastV1ServerFetchMs = now;
      if (shouldFetchEvents) this.lastV1EventsFetchMs = now;

      let dirty = false;

      if (serverData) {
        dirty = true;
        this.state.connectedToWs = Boolean(serverData.online && serverData.running);
        const session = serverData.session || null;
        const trackObj = session?.track || serverData.track;
        const trackId = trackObj?.id || '';
        const trackLayout = trackObj?.layout || '';
        const trackKey = trackId ? (trackLayout ? `${trackId}/${trackLayout}` : trackId) : '';
        const rawServerName = serverData.name || 'LATAM SimRacing Alliance';
        const championshipName = this.extractChampionshipName(rawServerName);
        const sessionLabel = sessionsService.getSessionLabel(session?.type || '', session?.name || '');

        const fingerprint = `${trackKey}|${session?.name || ''}|${sessionLabel}`;
        if (this.currentSessionFingerprint && this.currentSessionFingerprint !== fingerprint) {
          console.log(`🔄 Cambio de sesión detectado (${this.currentSessionFingerprint} ➔ ${fingerprint}).`);
          this.resetSessionState();
        }
        this.currentSessionFingerprint = fingerprint;

        this.state.serverName = rawServerName;
        this.state.championshipName = championshipName;
        this.state.trackId = trackId;
        this.state.trackLayout = trackLayout;
        this.state.trackTitle = trackObj?.name || trackId || 'Circuito en vivo';
        this.state.sessionType = sessionLabel;
        this.state.sessionLaps = session?.laps || 0;
        this.state.sessionDurationMinutes = session?.timeLeftSeconds ? Math.round(session.timeLeftSeconds / 60) : 0;
        this.state.ambientTemp = typeof session?.ambientC === 'number' ? session.ambientC : 20;
        this.state.roadTemp = typeof session?.roadC === 'number' ? session.roadC : 26;
        if (serverData.joinLink) {
          this.state.joinUrl = serverData.joinLink;
        }
        this.lastV1PlayersCount = Number(serverData.players ?? 0);

        if (trackKey && trackKey !== this.lastV1MapTrackKey) {
          this.lastV1MapTrackKey = trackKey;
          this.state.mapImageUrl = `/api/live/map.png?t=${encodeURIComponent(trackKey)}`;
          this.state.previewImageUrl = `/api/live/track.png?t=${encodeURIComponent(trackKey)}`;
          const mapInfo = await emperorV1Client.fetchJson<ApiV1MapResponse>('/map');
          if (mapInfo) {
            this.state.mapData = {
              width: mapInfo.width && mapInfo.width > 0 ? mapInfo.width : 1600,
              height: mapInfo.height && mapInfo.height > 0 ? mapInfo.height : 1600,
              margin: 20,
              scaleFactor: mapInfo.scaleFactor || 1,
              offsetX: mapInfo.offsetX || 0,
              offsetY: mapInfo.offsetZ || 0,
              padding: 20,
            };
          }
        }

        if (this.lastV1PlayersCount === 0) {
          this.lastV1RawPlayers = [];
          for (const d of this.allPlayersByGuid.values()) {
            d.isOnline = false;
            d.status = 'gone';
            d.isInPits = false;
            d.hasPosition = false;
            d.speedKmh = 0;
          }
        }
      }

      if (playersRaw) {
        dirty = true;
        this.lastV1RawPlayers = Array.isArray(playersRaw) ? playersRaw : [playersRaw];
        this.syncV1Players(this.lastV1RawPlayers);
      }

      if (positionsData && Array.isArray(positionsData.cars)) {
        dirty = true;
        const posSig = positionsData.cars
          .map((c) => `${c.carId}:${c.mapX ?? ''},${c.mapY ?? ''}`)
          .join('|');
        if (posSig && posSig !== this.lastPositionsSignature) {
          const nowPosMs = Date.now();
          if (this.lastPosChangeMs > 0) {
            const elapsed = nowPosMs - this.lastPosChangeMs;
            const clamped = Math.max(200, Math.min(1500, elapsed));
            this.state.realtimePosIntervalMs = Math.round(this.state.realtimePosIntervalMs * 0.7 + clamped * 0.3);
          }
          this.lastPosChangeMs = nowPosMs;
          this.lastPositionsSignature = posSig;
        }

        const mapW = positionsData.map?.width || this.state.mapData.width || 1600;
        const mapH = positionsData.map?.height || this.state.mapData.height || 1600;
        this.state.mapData.width = mapW;
        this.state.mapData.height = mapH;

        for (const car of positionsData.cars) {
          for (const d of this.allPlayersByGuid.values()) {
            if (d.carId === car.carId && d.isOnline && d.status !== 'gone') {
              const speedKmh = Math.round(Number(car.speedKmh ?? d.speedKmh));
              const hasPos = car.mapX !== null && car.mapX !== undefined && car.mapY !== null && car.mapY !== undefined;
              const px = Number(car.mapX ?? 0);
              const py = Number(car.mapY ?? 0);
              const spline = Number(car.spline ?? 0);
              d.speedKmh = speedKmh;
              d.topSpeedKmh = Math.max(speedKmh, d.topSpeedKmh || 0);
              d.hasPosition = hasPos;
              d.isInPits = !hasPos && speedKmh === 0;
              d.status = d.isInPits ? 'pit' : 'track';
              d.worldX = Number(car.x ?? d.worldX);
              d.worldZ = Number(car.z ?? d.worldZ);
              d.mapPixelX = px;
              d.mapPixelY = py;
              d.mapPercentX = mapW > 0 ? Math.round(Math.max(0, Math.min(100, (px / mapW) * 100)) * 100) / 100 : 0;
              d.mapPercentY = mapH > 0 ? Math.round(Math.max(0, Math.min(100, (py / mapH) * 100)) * 100) / 100 : 0;
              d.headingDeg = Math.round(Number(car.heading ?? d.headingDeg));
              d.splinePct = Math.round(spline * 1000) / 10;
              d.currentSector = spline < 0.333 ? 1 : spline < 0.666 ? 2 : 3;
            }
          }
        }
      }

      if (eventsData && Array.isArray(eventsData.events) && eventsData.events.length > 0) {
        dirty = true;
        this.processV1Events(eventsData.events);
        if (typeof eventsData.next === 'number') {
          this.lastV1EventId = eventsData.next;
        }
      }

      if (dirty) {
        const nowMs = Date.now();
        if (nowMs - this.lastDiskSaveTime >= 20000 && this.storedTimesList.length > 0) {
          this.lastDiskSaveTime = nowMs;
          const rawLike: RawLiveJson = {
            running: this.state.connectedToWs,
            online: this.state.connectedToWs,
            trackKey: this.lastV1MapTrackKey,
            trackName: this.state.trackTitle,
            bestLap: this.state.bestLap,
            bestBy: this.state.bestBy,
            bestSectors: this.state.bestSectors,
            session: { name: this.state.sessionType, trackName: this.state.trackTitle },
          };
          void this.persistCurrentSessionToDisk(rawLike, this.state.sessionType, this.state.championshipName);
        }
        this.emitUpdate();
      }
    } catch {
      this.state.connectedToWs = false;
    } finally {
      this.isPolling = false;
    }
  }

  private syncV1Players(players: ApiV1Player[]): void {
    const mapWidth = this.state.mapData.width || 1600;
    const mapHeight = this.state.mapData.height || 1600;
    const seenGuids = new Set<string>();
    const storedMap = new Map<string, StoredSessionTime>();

    players.forEach((p, idx) => {
      const rawName = (p.name || '').trim();
      const guid = (p.steamId || rawName.toLowerCase() || String(p.carId ?? idx)).trim();
      seenGuids.add(guid);

      const bestLapMs = Number(p.bestLapMs ?? 0);
      const lastLapMs = Number(p.lastLapMs ?? 0);
      const numLaps = Number(p.laps ?? 0);
      const speedKmh = Math.round(Number(p.speedKmh ?? 0));
      const carModel = p.car?.id || '';
      const carName = p.car?.name || this.cleanCarModel(carModel);
      const skinName = p.skin?.name || p.skin?.id || 'Default';
      const pos = p.position;
      const hasPos = Boolean(pos && pos.mapX !== null && pos.mapX !== undefined && pos.mapY !== null && pos.mapY !== undefined);
      const px = Number(pos?.mapX ?? 0);
      const py = Number(pos?.mapY ?? 0);
      const spline = Number(pos?.spline ?? 0);
      const sector = spline < 0.333 ? 1 : spline < 0.666 ? 2 : 3;

      const existing = this.allPlayersByGuid.get(guid);
      let driverLaps = this.driverLapsMap.get(guid);
      if (!driverLaps) {
        driverLaps = [];
        this.driverLapsMap.set(guid, driverLaps);
      }

      const bestFormatted = formatMsToLapTime(bestLapMs);
      const lastFormatted = formatMsToLapTime(lastLapMs);

      const driverObj: LiveMapDriver = {
        guid,
        carId: Math.abs(Number(p.carId ?? idx)),
        name: rawName || 'Piloto',
        initials: (rawName || 'PIL').slice(0, 3).toUpperCase(),
        raceNumber: idx + 1,
        carModel,
        carName,
        skinName,
        tyres: skinName,
        position: existing?.position || idx + 1,
        isInPits: !hasPos && speedKmh === 0,
        ping: 0,
        speedKmh,
        topSpeedKmh: Math.max(speedKmh, existing?.topSpeedKmh || 0),
        gear: p.gear === 'R' ? 0 : p.gear === 'N' ? 1 : parseInt(p.gear || '1', 10) + 1,
        gearDisplay: p.gear || 'N',
        rpm: Number(p.rpm ?? 0),
        maxRpm: 8000,
        rpmPct: Math.min(100, Math.round((Number(p.rpm ?? 0) / 8000) * 100)),
        steerAngle: 0,
        steerDeg: 0,
        throttlePct: 0,
        brakePct: 0,
        longitudinalG: 0,
        drsActive: false,
        blueFlag: false,
        yellowFlag: false,
        hasCompletedSession: false,
        currentSector: sector,
        splinePct: Math.round(spline * 1000) / 10,
        deltaToBestMs: 0,
        deltaToSelfMs: 0,
        deltaToBestFormatted: '0.000s',
        deltaToSelfFormatted: '0.000s',
        headingDeg: Math.round(Number(pos?.heading ?? 0)),
        numLaps,
        bestLapMs,
        bestLapFormatted: bestFormatted,
        bestState: '',
        lastLapFormatted: lastFormatted,
        lastState: '',
        lastCuts: 0,
        gap: '',
        interval: '',
        sectors: existing?.sectors || ['', '', ''],
        sectorStates: existing?.sectorStates || ['', '', ''],
        ballast: 0,
        restrictor: 0,
        incidentsCount: Number(p.collisions ?? 0),
        hits: Number(p.collisions ?? 0),
        status: !hasPos && speedKmh === 0 ? 'pit' : 'track',
        isOnline: true,
        hasPosition: hasPos,
        worldX: Number(pos?.x ?? 0),
        worldZ: Number(pos?.z ?? 0),
        mapPixelX: px,
        mapPixelY: py,
        mapPercentX: mapWidth > 0 ? Math.round(Math.max(0, Math.min(100, (px / mapWidth) * 100)) * 100) / 100 : 0,
        mapPercentY: mapHeight > 0 ? Math.round(Math.max(0, Math.min(100, (py / mapHeight) * 100)) * 100) / 100 : 0,
        color: existing?.color || DRIVER_COLORS[idx % DRIVER_COLORS.length]!,
        laps: driverLaps,
      };

      this.allPlayersByGuid.set(guid, driverObj);

      if (numLaps > 0 || bestLapMs > 0) {
        storedMap.set(`${guid}_${carModel}`, {
          guid,
          name: driverObj.name,
          carModel,
          carName,
          skinName,
          tyres: skinName,
          bestLapMs,
          bestLapFormatted: driverObj.bestLapFormatted,
          bestState: driverObj.bestState,
          lastLapFormatted: driverObj.lastLapFormatted,
          lastState: driverObj.lastState,
          lastCuts: driverObj.lastCuts,
          gap: driverObj.gap,
          interval: driverObj.interval,
          sectors: driverObj.sectors,
          sectorStates: driverObj.sectorStates,
          numLaps,
          topSpeedKmh: driverObj.topSpeedKmh,
          hits: driverObj.hits,
          status: driverObj.status,
          isOnline: true,
        });
      }
    });

    for (const [guid, d] of this.allPlayersByGuid.entries()) {
      if (!seenGuids.has(guid)) {
        d.isOnline = false;
        d.status = 'gone';
        d.isInPits = false;
        d.hasPosition = false;
        d.speedKmh = 0;
      }
    }

    const visibleDrivers = Array.from(this.allPlayersByGuid.values()).filter(
      (d) => (d.isOnline && d.status !== 'gone') || d.numLaps > 0 || d.bestLapMs > 0,
    );

    visibleDrivers.sort((a, b) => {
      if (a.bestLapMs > 0 && b.bestLapMs > 0) {
        if (a.bestLapMs !== b.bestLapMs) return a.bestLapMs - b.bestLapMs;
      } else if (a.bestLapMs > 0) return -1;
      else if (b.bestLapMs > 0) return 1;
      if (b.numLaps !== a.numLaps) return b.numLaps - a.numLaps;
      return (a.isOnline ? 0 : 1) - (b.isOnline ? 0 : 1);
    });

    const leaderBestMs = visibleDrivers[0]?.bestLapMs || 0;
    if (leaderBestMs > 0 && visibleDrivers[0]) {
      this.state.bestLap = formatMsToLapTime(leaderBestMs);
      this.state.bestBy = visibleDrivers[0].name;
    }

    visibleDrivers.forEach((d, idx) => {
      d.position = idx + 1;
      if (d.bestLapMs > 0 && leaderBestMs > 0) {
        d.bestState = d.bestLapMs === leaderBestMs ? 'session' : '';
        d.gap = idx === 0 ? '' : `+${((d.bestLapMs - leaderBestMs) / 1000).toFixed(3)}`;
        const prevBestMs = visibleDrivers[idx - 1]?.bestLapMs || 0;
        d.interval = idx === 0 || prevBestMs <= 0 ? '' : `+${((d.bestLapMs - prevBestMs) / 1000).toFixed(3)}`;
      }
    });

    this.state.serverCars = this.extractServerCars(visibleDrivers);
    this.storedTimesList = Array.from(storedMap.values()).sort((a, b) => {
      if (a.bestLapMs > 0 && b.bestLapMs > 0) return a.bestLapMs - b.bestLapMs;
      if (a.bestLapMs > 0) return -1;
      if (b.bestLapMs > 0) return 1;
      return b.numLaps - a.numLaps;
    });
  }

  private processV1Events(events: ApiV1Event[]): void {
    for (const ev of events) {
      const evKey = `v1_${ev.id}`;
      if (this.processedEventKeys.has(evKey)) continue;
      this.processedEventKeys.add(evKey);

      const evDate = ev.at ? new Date(ev.at) : new Date();
      const timeFormatted = evDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      const driver = ev.name || 'Piloto';
      const carName = ev.carName || ev.car || '';

      if (ev.type === 'chat') {
        const rawMsg = (ev.text || '').trim();
        if (!rawMsg || rawMsg.includes('$CSP0:') || rawMsg.includes('ACP:') || rawMsg.startsWith('Server → Spotter')) {
          continue;
        }
        this.chatList.unshift({
          id: `chat-${ev.id}`,
          time: ev.at || evDate.toISOString(),
          timeFormatted,
          driverGuid: ev.steamId || '',
          driverName: driver,
          message: rawMsg,
        });
        if (this.chatList.length > 60) this.chatList.length = 60;
        continue;
      }

      if (ev.type === 'session' || ev.type === 'stopped') {
        this.resetSessionState();
        continue;
      }

      let category = 'Evento';
      let typeLabel = ev.type;
      let lapFormatted = '';

      if (ev.type === 'lap') {
        lapFormatted = formatMsToLapTime(ev.lapMs);
        const cuts = Number(ev.cuts ?? 0);
        if (cuts > 0) {
          category = 'Corte';
          typeLabel = `vuelta ${lapFormatted} no cuenta: ${cuts} ${cuts === 1 ? 'corte' : 'cortes'}`;
        } else {
          category = 'Vuelta';
          typeLabel = `completó vuelta en ${lapFormatted}`;
          const guid = (ev.steamId || driver.toLowerCase()).trim();
          const laps = this.driverLapsMap.get(guid) || [];
          const prevBest = laps.reduce((min, l) => (l.lapTimeMs > 0 && (min === 0 || l.lapTimeMs < min) ? l.lapTimeMs : min), 0);
          const isPb = Boolean(ev.lapMs && (prevBest === 0 || ev.lapMs < prevBest));
          if (isPb) category = 'Mejora';
          if (ev.lapMs) {
            laps.push({
              lapNumber: laps.length + 1,
              lapTimeMs: ev.lapMs,
              lapFormatted,
              isPersonalBest: isPb,
              topSpeedKmh: 0,
              tyre: ev.skin || '',
              timestamp: timeFormatted,
            });
            this.driverLapsMap.set(guid, laps);
          }
        }
      } else if (ev.type === 'collision') {
        category = 'Incidente';
        const isCar = ev.with === 'player';
        typeLabel = isCar
          ? `contacto con ${ev.otherName || 'otro vehículo'}${ev.speedKmh ? ` a ${Math.round(ev.speedKmh)} km/h` : ''}`
          : `choca contra el muro${ev.speedKmh ? ` a ${Math.round(ev.speedKmh)} km/h` : ''}`;

        this.collisionsList.unshift({
          id: `col-${ev.id}`,
          timestamp: ev.at || evDate.toISOString(),
          timeFormatted,
          epochMs: evDate.getTime(),
          driverGuid: ev.steamId || driver,
          driverName: driver,
          carName,
          otherDriverName: ev.otherName || '',
          type: isCar ? 'car' : 'environment',
          typeLabel,
          speedKmh: Math.round(Number(ev.speedKmh ?? 0)),
          sector: 1,
          worldX: Number(ev.position?.x ?? 0),
          worldZ: Number(ev.position?.z ?? 0),
          mapPercentX: 0,
          mapPercentY: 0,
          damageZones: [0, 0, 0, 0],
        });
      } else if (ev.type === 'join') {
        category = 'Conexión';
        typeLabel = 'se unió al servidor';
      } else if (ev.type === 'leave') {
        category = 'Conexión';
        typeLabel = 'salió del servidor';
      }

      this.serverLogList.unshift({
        id: `log-${ev.id}`,
        time: ev.at || evDate.toISOString(),
        timeFormatted,
        agoSeconds: Math.max(0, Math.round((Date.now() - evDate.getTime()) / 1000)),
        type: category,
        kind: ev.type,
        name: typeLabel,
        driverName: driver,
        carModel: ev.car || '',
        carName,
        lap: lapFormatted,
        cuts: ev.cuts,
        speed: ev.speedKmh ? Math.round(ev.speedKmh) : undefined,
        where: '',
        triggeredBy: 'Race Control',
        context: ev.speedKmh ? `${Math.round(ev.speedKmh)} km/h` : '',
      });
    }

    if (this.serverLogList.length > 100) this.serverLogList.length = 100;
    if (this.collisionsList.length > 40) this.collisionsList.length = 40;
  }

  private async pollLiveJson(): Promise<void> {
    if (this.isPolling) return;
    this.isPolling = true;

    try {
      const baseUrl = env.EMPEROR_WEB_URL.replace(/\/+$/, '');
      const response = await fetch(`${baseUrl}/public/live.json`, {
        headers: { Accept: 'application/json', 'Cache-Control': 'no-cache' },
        signal: AbortSignal.timeout(4000),
      });

      if (!response.ok) {
        this.state.connectedToWs = false;
        return;
      }

      const data = (await response.json()) as RawLiveJson;
      if (!data) return;

      // Medir el intervalo REAL entre cambios de posición en live.json (no el del polling HTTP)
      const posSig = (Array.isArray(data.players) ? data.players : [])
        .filter((p) => p.onMap)
        .map((p) => `${p.name}:${p.x},${p.y}`)
        .join('|');
      if (posSig && posSig !== this.lastPositionsSignature) {
        const nowPosMs = Date.now();
        if (this.lastPosChangeMs > 0) {
          const elapsed = nowPosMs - this.lastPosChangeMs;
          const clamped = Math.max(200, Math.min(1500, elapsed));
          this.state.realtimePosIntervalMs = Math.round(this.state.realtimePosIntervalMs * 0.7 + clamped * 0.3);
        }
        this.lastPosChangeMs = nowPosMs;
        this.lastPositionsSignature = posSig;
      }

      this.state.connectedToWs = Boolean(data.online && data.running);

      const session = data.session || {};
      const trackKey = data.trackKey || (session.track ? (session.layout ? `${session.track}/${session.layout}` : session.track) : '');
      const rawServerName = data.trackName || session.trackName || 'LATAM Simracing Alliance';
      const championshipName = this.extractChampionshipName(rawServerName);
      const sessionLabel = sessionsService.getSessionLabel(session.type || '', session.name || '');

      // Detección de cambio de sesión
      const fingerprint = `${trackKey}|${session.name || ''}|${sessionLabel}`;
      if (this.currentSessionFingerprint && this.currentSessionFingerprint !== fingerprint) {
        console.log(`🔄 Cambio de sesión detectado (${this.currentSessionFingerprint} ➔ ${fingerprint}).`);
        this.allPlayersByGuid.clear();
        this.storedTimesList = [];
        this.collisionsList = [];
        this.chatList = [];
        this.driverLapsMap.clear();
        this.processedEventKeys.clear();
        this.currentSessionId = '';
      }
      this.currentSessionFingerprint = fingerprint;

      this.state.serverName = rawServerName;
      this.state.championshipName = championshipName;
      this.state.trackId = session.track || trackKey.split('/')[0] || '';
      this.state.trackLayout = session.layout || trackKey.split('/')[1] || '';
      this.state.trackTitle = data.trackName || session.trackName || this.state.trackId || 'Circuito en vivo';
      this.state.trackLength = data.trackLength || '';
      this.state.sessionType = sessionLabel;
      this.state.sessionLaps = session.laps || 0;
      this.state.sessionDurationMinutes = session.timeLeftSec ? Math.round(session.timeLeftSec / 60) : 0;
      this.state.ambientTemp = typeof session.ambient === 'number' ? session.ambient : 20;
      this.state.roadTemp = typeof session.road === 'number' ? session.road : 26;

      this.state.bestLap = data.bestLap || '';
      this.state.bestBy = data.bestBy || '';
      const rawBestSectors = data.bestSectors || ['', '', ''];
      this.state.bestSectors = [
        rawBestSectors[0] || '',
        rawBestSectors[1] || '',
        rawBestSectors[2] || '',
      ];

      const mapWidth = data.map?.width && data.map.width > 0 ? data.map.width : 1600;
      const mapHeight = data.map?.height && data.map.height > 0 ? data.map.height : 1600;
      this.state.mapData = {
        width: mapWidth,
        height: mapHeight,
        margin: 20,
        scaleFactor: 1,
        offsetX: 0,
        offsetY: 0,
        padding: 20,
      };

      if (trackKey) {
        this.state.mapImageUrl = `${baseUrl}/public/live/map.png?t=${encodeURIComponent(trackKey)}`;
        this.state.previewImageUrl = `${baseUrl}/content/tracks/${trackKey}/ui/preview.png`;
      }

      // Procesar pilotos
      const storedMap = new Map<string, StoredSessionTime>();
      const players = Array.isArray(data.players) ? data.players : [];
      const serverClientsCount = typeof data.session?.clients === 'number' ? data.session.clients : null;
      const seenGuids = new Set<string>();

      // Si el servidor reporta 0 clientes conectados en total, nos aseguramos de que nadie quede 'online'
      if (serverClientsCount === 0) {
        for (const d of this.allPlayersByGuid.values()) {
          d.isOnline = false;
          d.status = 'gone';
          d.isInPits = false;
          d.hasPosition = false;
          d.speedKmh = 0;
        }
      }

      players.forEach((p, idx) => {
        const rawName = (p.name || '').trim();
        const driverName = rawName || 'Piloto';
        const driverKey = rawName.toLowerCase() || String(p.id ?? idx);
        const guid = driverKey;
        seenGuids.add(guid);
        const isOnline = p.status !== 'gone' && serverClientsCount !== 0;

        // Limpiar cualquier entrada previa con distinta clave (por ejemplo el slot ID cuando estaba conectado)
        for (const [oldKey, oldDriver] of this.allPlayersByGuid.entries()) {
          if (oldKey !== driverKey && oldDriver.name.trim().toLowerCase() === rawName.toLowerCase()) {
            this.allPlayersByGuid.delete(oldKey);
          }
        }
        const bestLapMs = parseLapTimeToMs(p.bestLap);
        const lastLapMs = parseLapTimeToMs(p.lastLap);
        const numLaps = Number(p.laps ?? 0);
        const speedKmh = Math.round(Number(p.speed ?? 0));
        const carModel = p.model || '';
        const carName = p.modelName || this.cleanCarModel(carModel);
        const skinName = p.skinName || p.skin || 'Default';

        const posX = Number(p.x ?? 0);
        const posY = Number(p.y ?? 0);
        const hasPos = Boolean(p.onMap && (posX !== 0 || posY !== 0));
        const pctX = mapWidth > 0 ? Math.max(0, Math.min(100, (posX / mapWidth) * 100)) : 0;
        const pctY = mapHeight > 0 ? Math.max(0, Math.min(100, (posY / mapHeight) * 100)) : 0;
        const spline = Number(p.progress ?? 0);
        const sector = spline < 0.333 ? 1 : spline < 0.666 ? 2 : 3;

        const rawSectors = Array.isArray(p.sectors) ? p.sectors : ['', '', ''];
        const sectors: [string, string, string] = [
          rawSectors[0] || '',
          rawSectors[1] || '',
          rawSectors[2] || '',
        ];

        const rawSectorStates = Array.isArray(p.sectorStates) ? p.sectorStates : ['', '', ''];
        const sectorStates: [string, string, string] = [
          rawSectorStates[0] || '',
          rawSectorStates[1] || '',
          rawSectorStates[2] || '',
        ];

        let driverLaps = this.driverLapsMap.get(guid);
        if (!driverLaps) {
          driverLaps = [];
          if (bestLapMs > 0) {
            driverLaps.push({
              lapNumber: numLaps || 1,
              lapTimeMs: bestLapMs,
              lapFormatted: p.bestLap || '',
              isPersonalBest: true,
              topSpeedKmh: speedKmh,
              tyre: skinName,
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            });
          }
          this.driverLapsMap.set(guid, driverLaps);
        }

        const existing = this.allPlayersByGuid.get(guid);

        const driverObj: LiveMapDriver = {
          guid,
          carId: Math.abs(Number(p.id ?? idx)),
          name: p.name || 'Piloto',
          initials: (p.name || 'PIL').slice(0, 3).toUpperCase(),
          raceNumber: idx + 1,
          carModel,
          carName,
          skinName,
          tyres: skinName,
          position: Number(p.position || idx + 1),
          isInPits: p.status === 'pit' || (!hasPos && speedKmh === 0),
          ping: 0,
          speedKmh,
          topSpeedKmh: Math.max(speedKmh, existing?.topSpeedKmh || 0),
          gear: p.gear === 'R' ? 0 : p.gear === 'N' ? 1 : parseInt(p.gear || '1', 10) + 1,
          gearDisplay: p.gear || 'N',
          rpm: 0,
          maxRpm: 8000,
          rpmPct: 0,
          steerAngle: 0,
          steerDeg: 0,
          throttlePct: 0,
          brakePct: 0,
          longitudinalG: 0,
          drsActive: false,
          blueFlag: false,
          yellowFlag: false,
          hasCompletedSession: false,
          currentSector: sector,
          splinePct: Math.round(spline * 1000) / 10,
          deltaToBestMs: 0,
          deltaToSelfMs: 0,
          deltaToBestFormatted: '0.000s',
          deltaToSelfFormatted: '0.000s',
          headingDeg: Math.round(Number(p.heading ?? 0)),
          numLaps,
          bestLapMs,
          bestLapFormatted: p.bestLap && p.bestLap.trim() ? p.bestLap : '—',
          bestState: p.bestState || (p.bestLap && p.bestLap === data.bestLap ? 'session' : ''),
          lastLapFormatted: p.lastLap && p.lastLap.trim() ? p.lastLap : '—',
          lastState: p.lastState || '',
          lastCuts: Number(p.lastCuts ?? 0),
          gap: p.gap || '',
          interval: p.interval || '',
          sectors,
          sectorStates,
          ballast: 0,
          restrictor: 0,
          incidentsCount: Number(p.collisions ?? 0),
          hits: Number(p.collisions ?? 0),
          status: p.status || (isOnline ? 'track' : 'gone'),
          isOnline,
          hasPosition: hasPos,
          worldX: posX,
          worldZ: posY,
          mapPixelX: posX,
          mapPixelY: posY,
          mapPercentX: Math.round(pctX * 100) / 100,
          mapPercentY: Math.round(pctY * 100) / 100,
          color: existing?.color || DRIVER_COLORS[idx % DRIVER_COLORS.length]!,
          laps: driverLaps,
        };

        this.allPlayersByGuid.set(guid, driverObj);

        if (numLaps > 0 || bestLapMs > 0) {
          storedMap.set(`${guid}_${carModel}`, {
            guid,
            name: driverObj.name,
            carModel,
            carName,
            skinName,
            tyres: skinName,
            bestLapMs,
            bestLapFormatted: driverObj.bestLapFormatted,
            bestState: driverObj.bestState,
            lastLapFormatted: driverObj.lastLapFormatted,
            lastState: driverObj.lastState,
            lastCuts: driverObj.lastCuts,
            gap: driverObj.gap,
            interval: driverObj.interval,
            sectors,
            sectorStates,
            numLaps,
            topSpeedKmh: driverObj.topSpeedKmh,
            hits: driverObj.hits,
            status: driverObj.status,
            isOnline,
          });
        }
      });

      // Marcar como desconectados (LEFT) a los pilotos que ya no vienen en data.players
      for (const [guid, d] of this.allPlayersByGuid.entries()) {
        if (!seenGuids.has(guid)) {
          d.isOnline = false;
          d.status = 'gone';
          d.isInPits = false;
          d.hasPosition = false;
          d.speedKmh = 0;
        }
      }

      // Recalcular posiciones, gaps e intervals de forma consistente (evita posiciones duplicadas o gaps congelados de pilotos LEFT)
      const isRaceSession = sessionLabel.toLowerCase().includes('carrera') || sessionLabel.toLowerCase().includes('race');
      const visibleDrivers = Array.from(this.allPlayersByGuid.values()).filter(
        (d) => (d.isOnline && d.status !== 'gone') || d.numLaps > 0 || d.bestLapMs > 0,
      );

      if (isRaceSession) {
        visibleDrivers.sort((a, b) => {
          const aSeen = seenGuids.has(a.guid) ? 0 : 1;
          const bSeen = seenGuids.has(b.guid) ? 0 : 1;
          if (aSeen !== bSeen) return aSeen - bSeen;
          if (aSeen === 0 && a.position !== b.position) return (a.position || 999) - (b.position || 999);
          if (b.numLaps !== a.numLaps) return b.numLaps - a.numLaps;
          if (a.bestLapMs > 0 && b.bestLapMs > 0) return a.bestLapMs - b.bestLapMs;
          return (a.position || 999) - (b.position || 999);
        });
        visibleDrivers.forEach((d, idx) => {
          d.position = idx + 1;
        });
      } else {
        visibleDrivers.sort((a, b) => {
          if (a.bestLapMs > 0 && b.bestLapMs > 0) {
            if (a.bestLapMs !== b.bestLapMs) return a.bestLapMs - b.bestLapMs;
          } else if (a.bestLapMs > 0) {
            return -1;
          } else if (b.bestLapMs > 0) {
            return 1;
          }
          if (b.numLaps !== a.numLaps) return b.numLaps - a.numLaps;
          const aOnline = a.isOnline && a.status !== 'gone' ? 0 : 1;
          const bOnline = b.isOnline && b.status !== 'gone' ? 0 : 1;
          if (aOnline !== bOnline) return aOnline - bOnline;
          return (a.position || 999) - (b.position || 999);
        });

        const leaderBestMs = visibleDrivers[0]?.bestLapMs || 0;
        const formatDelta = (deltaMs: number): string => {
          if (deltaMs <= 0) return '+0.000';
          return `+${(deltaMs / 1000).toFixed(3)}`;
        };

        visibleDrivers.forEach((d, idx) => {
          d.position = idx + 1;
          if (d.bestLapMs > 0 && leaderBestMs > 0) {
            d.bestState = d.bestLapMs === leaderBestMs ? 'session' : '';
            if (idx === 0) {
              d.gap = '';
              d.interval = '';
            } else {
              d.gap = formatDelta(d.bestLapMs - leaderBestMs);
              const prevBestMs = visibleDrivers[idx - 1]?.bestLapMs || 0;
              d.interval = prevBestMs > 0 ? formatDelta(d.bestLapMs - prevBestMs) : '';
            }
          } else {
            d.bestState = '';
            d.gap = '';
            d.interval = '';
          }
        });
      }

      this.state.serverCars = this.extractServerCars(visibleDrivers);
      this.storedTimesList = Array.from(storedMap.values()).sort((a, b) => {
        if (a.bestLapMs > 0 && b.bestLapMs > 0) return a.bestLapMs - b.bestLapMs;
        if (a.bestLapMs > 0) return -1;
        if (b.bestLapMs > 0) return 1;
        return b.numLaps - a.numLaps;
      });

      // Procesar eventos de incidentes, récords y registro
      if (Array.isArray(data.events)) {
        for (const ev of data.events) {
          const evKey = `${ev.at}_${ev.kind}_${ev.name}_${ev.where || ''}_${ev.lap || ''}_${ev.cuts || ''}`;
          if (this.processedEventKeys.has(evKey)) continue;
          this.processedEventKeys.add(evKey);

          const now = new Date();
          let category = 'Incidente';
          let typeLabel = '';
          const driver = ev.name || 'Piloto';
          const lapTime = ev.lap ? String(ev.lap).trim() : '';
          const carName = ev.carName || '';

          switch (ev.kind) {
            case 'personal':
              category = 'Mejora';
              typeLabel = lapTime ? `mejora a ${lapTime}` : 'mejora su tiempo';
              break;
            case 'best':
            case 'fastest':
              category = 'Récord';
              typeLabel = lapTime ? `récord de sesión en ${lapTime}` : 'récord de sesión';
              break;
            case 'session': {
              category = 'Sesión';
              const sRaw = String(driver || '').toLowerCase();
              const sEs = sRaw.includes('race') ? 'Carrera' : sRaw.includes('qual') ? 'Clasificación' : sRaw.includes('pract') ? 'Práctica' : driver;
              typeLabel = `sesión de ${sEs} iniciada`;
              break;
            }
            case 'cut': {
              category = 'Corte';
              const cutsCount = Number(ev.cuts ?? 1);
              typeLabel = `vuelta ${lapTime} no cuenta: ${cutsCount} ${cutsCount === 1 ? 'corte' : 'cortes'}`;
              break;
            }
            case 'wall':
              category = 'Incidente';
              typeLabel = `choca contra el muro${ev.speed ? ` a ${ev.speed} km/h` : ''}${ev.where ? ` en ${ev.where}` : ''}`;
              break;
            case 'contact':
              category = 'Incidente';
              typeLabel = `contacto con otro vehículo${ev.speed ? ` a ${ev.speed} km/h` : ''}`;
              break;
            case 'join':
              category = 'Conexión';
              typeLabel = 'se unió al servidor';
              break;
            case 'leave':
              category = 'Conexión';
              typeLabel = 'salió del servidor';
              break;
            default:
              category = 'Evento';
              typeLabel = ev.kind || 'evento registrado';
              break;
          }

          this.serverLogList.unshift({
            id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            time: now.toISOString(),
            timeFormatted: ev.at || now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
            agoSeconds: typeof ev.ago === 'number' ? ev.ago : 0,
            type: category,
            kind: ev.kind || 'unknown',
            name: typeLabel,
            driverName: driver,
            carModel: carName,
            carName,
            lap: lapTime,
            cuts: typeof ev.cuts === 'number' ? ev.cuts : undefined,
            speed: typeof ev.speed === 'number' ? ev.speed : undefined,
            where: ev.where || '',
            triggeredBy: 'Race Control',
            context: ev.speed ? `${ev.speed} km/h` : (ev.where || ''),
          });

          if (ev.kind === 'wall' || ev.kind === 'contact') {
            const collisionItem: LiveCollisionEvent = {
              id: `col-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              timestamp: now.toISOString(),
              timeFormatted: ev.at || now.toLocaleTimeString(),
              epochMs: now.getTime() - (ev.ago ? ev.ago * 1000 : 0),
              driverGuid: ev.name,
              driverName: ev.name,
              carName,
              otherDriverName: '',
              type: ev.kind === 'contact' ? 'car' : 'environment',
              typeLabel,
              speedKmh: Number(ev.speed ?? 0),
              sector: 1,
              worldX: 0,
              worldZ: 0,
              mapPercentX: 0,
              mapPercentY: 0,
              damageZones: [0, 0, 0, 0],
            };
            this.collisionsList.unshift(collisionItem);
          }
        }

        // Ordenar serverLogList por agoSeconds (menor tiempo = más reciente primero)
        this.serverLogList.sort((a, b) => {
          if (typeof a.agoSeconds === 'number' && typeof b.agoSeconds === 'number' && a.agoSeconds !== b.agoSeconds) {
            return a.agoSeconds - b.agoSeconds;
          }
          return new Date(b.time).getTime() - new Date(a.time).getTime();
        });

        if (this.serverLogList.length > 100) this.serverLogList.length = 100;
        if (this.collisionsList.length > 40) this.collisionsList.length = 40;
      }

      // Procesar y FILTRAR chat
      if (Array.isArray(data.chat)) {
        const cleanChat: LiveChatMessage[] = [];
        for (const c of data.chat) {
          const rawMsg = (c.text || c.message || '').trim();
          if (!rawMsg) continue;

          // Filtrar protocolos internos de CSP y ACP
          if (rawMsg.includes('$CSP0:') || rawMsg.includes('ACP:') || rawMsg.startsWith('Server → Spotter')) {
            continue;
          }

          cleanChat.push({
            id: `chat-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            time: c.at || new Date().toISOString(),
            timeFormatted: c.at || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            driverGuid: '',
            driverName: c.name || 'Piloto',
            message: rawMsg,
          });
        }
        if (cleanChat.length > 0) {
          this.chatList = cleanChat.slice(0, 60);
        }
      }

      // Auto-guardado en disco cada 20 segundos mientras haya datos
      const nowMs = Date.now();
      if (nowMs - this.lastDiskSaveTime >= 20000 && this.storedTimesList.length > 0) {
        this.lastDiskSaveTime = nowMs;
        void this.persistCurrentSessionToDisk(data, sessionLabel, championshipName);
      }

      this.emitUpdate();
    } catch {
      this.state.connectedToWs = false;
    } finally {
      this.isPolling = false;
    }
  }
}

export const liveTimingService = new LiveTimingService();
