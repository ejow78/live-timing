import fs from 'node:fs';
import path from 'node:path';

export interface AccBroadcastCarPayload {
  carId: number;
  raceNumber: number;
  driverName: string;
  teamName?: string;
  carModel?: string;
  position: number;
  cupPosition?: number;
  kmh: number;
  gear: number;
  worldPosX: number;
  worldPosY: number;
  yaw: number;
  splinePosition: number;
  carLocation: number; // 0=None, 1=Track, 2=Pitlane, 3=PitEntry, 4=PitExit
  laps: number;
  deltaMs: number;
  bestLapMs: number;
  lastLapMs: number;
  currentLapMs: number;
  bestSplitsMs?: number[];
  lastSplitsMs?: number[];
}

export interface AccBroadcastIngestPayload {
  trackName?: string;
  trackMeters?: number;
  sessionType?: string;
  phase?: string;
  timeLeftMs?: number;
  ambientTemp?: number;
  trackTemp?: number;
  rainLevel?: number;
  wetness?: number;
  bestSessionLapMs?: number;
  cars: AccBroadcastCarPayload[];
}

export interface AccLiveDriver {
  carId: number;
  raceNumber: number;
  driverName: string;
  teamName: string;
  carModel: string;
  position: number;
  kmh: number;
  gearDisplay: string;
  isInPits: boolean;
  splinePct: number;
  headingDeg: number;
  laps: number;
  bestLapFormatted: string;
  lastLapFormatted: string;
  currentLapFormatted: string;
  deltaFormatted: string;
  gapFormatted: string;
  splitsFormatted: [string, string, string];
  splitsMs: [number, number, number];
  mapPercentX: number;
  mapPercentY: number;
  color: string;
}

export interface AccLiveState {
  liveConnected: boolean;
  lastIngestAt: string;
  trackName: string;
  trackMeters: number;
  sessionType: string;
  phase: string;
  timeLeftFormatted: string;
  ambientTemp: number;
  trackTemp: number;
  rainLevel: number;
  bestSessionLapFormatted: string;
  bestSessionSplitsMs: [number, number, number];
  yellowSectors: number[];
  trackPath: Array<[number, number, number]>;
  drivers: AccLiveDriver[];
}

type AccListener = (state: AccLiveState) => void;

const CAR_COLORS = [
  '#23B6E0',
  '#F2B92B',
  '#E3261B',
  '#10b981',
  '#a855f7',
  '#f97316',
  '#ec4899',
  '#84cc16',
  '#06b6d4',
  '#3b82f6',
];

function fmtLap(ms: number | undefined): string {
  if (!ms || ms <= 0 || ms >= 2_000_000_000) return '—';
  const sec = Math.floor(ms / 1000);
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  const rem = Math.floor(ms % 1000);
  return `${m}:${String(s).padStart(2, '0')}.${String(rem).padStart(3, '0')}`;
}

function fmtSplit(ms: number | undefined): string {
  if (!ms || ms <= 0 || ms >= 2_000_000_000) return '—';
  return (ms / 1000).toFixed(3);
}

function fmtTimeLeft(ms: number | undefined): string {
  if (!ms || ms <= 0) return '00:00';
  const totalSec = Math.floor(ms / 1000);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function fmtGear(gear: number): string {
  if (gear <= 0) return 'R';
  if (gear === 1) return 'N';
  return String(gear - 1);
}

class AccBroadcastService {
  private listeners = new Set<AccListener>();
  private lastIngestMs = 0;
  private boundsByTrack = new Map<string, { minX: number; maxX: number; minY: number; maxY: number }>();
  private splineBucketsByTrack = new Map<string, Map<number, [number, number]>>();
  private savedTrackCount = new Map<string, number>();
  private loadedTracks = new Set<string>();
  private tracksDir = path.resolve(process.cwd(), 'data', 'acc-tracks');
  private carMovingOnTrack = new Map<number, boolean>();
  private yellowSectorUntil = new Map<number, number>();
  private colorByCarId = new Map<number, string>();
  private carSignature = new Map<number, { sig: string; changedAt: number }>();

  constructor() {
    try {
      if (!fs.existsSync(this.tracksDir)) {
        fs.mkdirSync(this.tracksDir, { recursive: true });
      }
    } catch {
      // Ignorar si no se puede crear el directorio
    }
  }

  private getTrackFilePath(trackKey: string): string {
    const safe = trackKey.toLowerCase().replace(/[^a-z0-9_-]+/g, '_');
    return path.join(this.tracksDir, `${safe}.json`);
  }

  private ensureTrackLoaded(trackKey: string): void {
    if (this.loadedTracks.has(trackKey)) return;
    this.loadedTracks.add(trackKey);
    try {
      const file = this.getTrackFilePath(trackKey);
      if (!fs.existsSync(file)) return;
      const raw = JSON.parse(fs.readFileSync(file, 'utf8')) as {
        bounds?: { minX: number; maxX: number; minY: number; maxY: number };
        buckets?: Array<[number, [number, number]]>;
      };
      if (raw.bounds) {
        this.boundsByTrack.set(trackKey, raw.bounds);
      }
      if (Array.isArray(raw.buckets)) {
        this.splineBucketsByTrack.set(trackKey, new Map(raw.buckets));
        if (raw.buckets.length > 0) {
          this.savedTrackCount.set(trackKey, raw.buckets.length);
        }
      }
    } catch {
      // Ignorar archivo corrupto
    }
  }

  private persistTrackIfComplete(trackKey: string): void {
    const bounds = this.boundsByTrack.get(trackKey);
    const buckets = this.splineBucketsByTrack.get(trackKey);
    if (!bounds || !buckets || buckets.size < 40) return;
    const prevSaved = this.savedTrackCount.get(trackKey) || 0;
    if (buckets.size - prevSaved < 25 && !(prevSaved < 190 && buckets.size >= 190)) return;

    this.savedTrackCount.set(trackKey, buckets.size);
    try {
      const file = this.getTrackFilePath(trackKey);
      const payload = JSON.stringify({
        trackName: trackKey,
        bounds,
        buckets: Array.from(buckets.entries()).sort((a, b) => a[0] - b[0]),
      });
      fs.promises.writeFile(file, payload, 'utf8').catch(() => null);
    } catch {
      // Ignorar error de escritura
    }
  }

  private currentState: AccLiveState = {
    liveConnected: false,
    lastIngestAt: '',
    trackName: '',
    trackMeters: 0,
    sessionType: 'Esperando señal',
    phase: '',
    timeLeftFormatted: '--:--',
    ambientTemp: 20,
    trackTemp: 25,
    rainLevel: 0,
    bestSessionLapFormatted: '—',
    bestSessionSplitsMs: [0, 0, 0],
    yellowSectors: [],
    trackPath: [],
    drivers: [],
  };

  public getState(): AccLiveState {
    const isFresh = this.lastIngestMs > 0 && Date.now() - this.lastIngestMs < 10_000;
    return {
      ...this.currentState,
      liveConnected: isFresh,
    };
  }

  public subscribe(listener: AccListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public ingest(payload: AccBroadcastIngestPayload): void {
    this.lastIngestMs = Date.now();
    const trackKey = (payload.trackName || 'acc_track').trim();
    this.ensureTrackLoaded(trackKey);
    const cars = Array.isArray(payload.cars) ? payload.cars : [];

    // Actualizar bounding box dinámico y traza del circuito indexada por splinePosition (200 buckets)
    let bounds = this.boundsByTrack.get(trackKey);
    let buckets = this.splineBucketsByTrack.get(trackKey);
    if (!buckets) {
      buckets = new Map<number, [number, number]>();
      this.splineBucketsByTrack.set(trackKey, buckets);
    }

    for (const c of cars) {
      if (c.worldPosX === 0 && c.worldPosY === 0) continue;
      if (!bounds) {
        bounds = { minX: c.worldPosX, maxX: c.worldPosX, minY: c.worldPosY, maxY: c.worldPosY };
        this.boundsByTrack.set(trackKey, bounds);
      } else {
        bounds.minX = Math.min(bounds.minX, c.worldPosX);
        bounds.maxX = Math.max(bounds.maxX, c.worldPosX);
        bounds.minY = Math.min(bounds.minY, c.worldPosY);
        bounds.maxY = Math.max(bounds.maxY, c.worldPosY);
      }

      if (c.carLocation === 1 && c.splinePosition >= 0 && c.splinePosition <= 1) {
        const bucket = Math.min(199, Math.max(0, Math.floor(c.splinePosition * 200)));
        if (!buckets.has(bucket)) {
          buckets.set(bucket, [c.worldPosX, c.worldPosY]);
        }
      }
    }

    const toPercent = (x: number, y: number): [number, number] => {
      if (!bounds) return [50, 50];
      const spanX = Math.max(10, bounds.maxX - bounds.minX);
      const spanY = Math.max(10, bounds.maxY - bounds.minY);
      const scale = Math.max(spanX, spanY);
      const padX = (scale - spanX) / 2;
      const padY = (scale - spanY) / 2;
      const px = 6 + ((x - bounds.minX + padX) / scale) * 88;
      const py = 6 + ((y - bounds.minY + padY) / scale) * 88;
      return [Math.round(px * 100) / 100, Math.round(py * 100) / 100];
    };

    const nowMs = Date.now();
    // Filtrar autos congelados (ej. desconectados si el agente aún no los expiró):
    // si ninguno de sus valores (pos, vel, vueltas, currentLapMs) cambia en > 15s, se consideran desconectados
    const liveCars = cars.filter((c) => {
      const sig = `${c.worldPosX.toFixed(2)}_${c.worldPosY.toFixed(2)}_${c.kmh}_${c.laps}_${c.currentLapMs}_${c.carLocation}`;
      const prev = this.carSignature.get(c.carId);
      if (!prev || prev.sig !== sig) {
        this.carSignature.set(c.carId, { sig, changedAt: nowMs });
        return true;
      }
      return nowMs - prev.changedAt <= 15_000;
    });

    const isRace = (payload.sessionType || '').toLowerCase().includes('race');
    const isCarInPits = (c: AccBroadcastCarPayload): boolean =>
      c.carLocation !== 1 || c.kmh <= 2;

    const sorted = [...liveCars].sort((a, b) => {
      if (isRace) {
        const pa = a.position > 0 ? a.position : 999;
        const pb = b.position > 0 ? b.position : 999;
        if (pa !== pb) return pa - pb;
        if ((b.laps || 0) !== (a.laps || 0)) return (b.laps || 0) - (a.laps || 0);
        return (b.splinePosition || 0) - (a.splinePosition || 0);
      }
      const ba = a.bestLapMs > 0 && a.bestLapMs < 2_000_000_000 ? a.bestLapMs : 0;
      const bb = b.bestLapMs > 0 && b.bestLapMs < 2_000_000_000 ? b.bestLapMs : 0;
      if (ba > 0 && bb > 0 && ba !== bb) return ba - bb;
      if (ba > 0 && bb === 0) return -1;
      if (bb > 0 && ba === 0) return 1;
      const aPits = isCarInPits(a) ? 1 : 0;
      const bPits = isCarInPits(b) ? 1 : 0;
      if (aPits !== bPits) return aPits - bPits;
      if ((b.laps || 0) !== (a.laps || 0)) return (b.laps || 0) - (a.laps || 0);
      return (a.raceNumber || a.carId) - (b.raceNumber || b.carId);
    });

    const leaderBest = sorted.reduce(
      (min, c) => (c.bestLapMs > 0 && c.bestLapMs < 2_000_000_000 && (min === 0 || c.bestLapMs < min) ? c.bestLapMs : min),
      0,
    );

    const bestSessionSplitsMs: [number, number, number] = [0, 0, 0];
    const activeCarIds = new Set<number>();

    for (const c of sorted) {
      activeCarIds.add(c.carId);
      const onTrack = c.carLocation === 1;
      if (onTrack && c.kmh >= 35) {
        this.carMovingOnTrack.set(c.carId, true);
      } else if (!onTrack) {
        this.carMovingOnTrack.set(c.carId, false);
      }

      // Bandera amarilla real: auto que venía rodando en pista y cayó a < 20 km/h en pista
      const wasMoving = this.carMovingOnTrack.get(c.carId) === true;
      const sp = c.splinePosition || 0;
      if (onTrack && wasMoving && c.kmh < 20 && sp > 0.01 && sp < 0.99) {
        const sec = sp < 0.333 ? 1 : sp < 0.666 ? 2 : 3;
        this.yellowSectorUntil.set(sec, nowMs + 5000);
      }

      const spArr = Array.isArray(c.bestSplitsMs) ? c.bestSplitsMs : [];
      for (let i = 0; i < 3; i++) {
        const v = Number(spArr[i] ?? 0);
        if (v > 0 && v < 2_000_000_000 && (bestSessionSplitsMs[i] === 0 || v < bestSessionSplitsMs[i]!)) {
          bestSessionSplitsMs[i] = v;
        }
      }
    }

    for (const id of Array.from(this.carMovingOnTrack.keys())) {
      if (!activeCarIds.has(id)) this.carMovingOnTrack.delete(id);
    }
    const yellowSectors: number[] = [];
    for (const [sec, until] of this.yellowSectorUntil.entries()) {
      if (nowMs < until) yellowSectors.push(sec);
      else this.yellowSectorUntil.delete(sec);
    }
    yellowSectors.sort();

    const drivers: AccLiveDriver[] = sorted.map((c, idx) => {
      const [mapPercentX, mapPercentY] = toPercent(c.worldPosX || 0, c.worldPosY || 0);
      const splits = Array.isArray(c.bestSplitsMs) ? c.bestSplitsMs : [];
      const deltaSec = (c.deltaMs || 0) / 1000;
      const deltaFormatted =
        c.deltaMs === 0 ? '0.000' : `${deltaSec > 0 ? '+' : ''}${deltaSec.toFixed(3)}`;
      const headingDeg = Math.round(((c.yaw || 0) * 180) / Math.PI);
      const isInPits = isCarInPits(c);
      let carColor = this.colorByCarId.get(c.carId);
      if (!carColor) {
        carColor = CAR_COLORS[this.colorByCarId.size % CAR_COLORS.length]!;
        this.colorByCarId.set(c.carId, carColor);
      }

      return {
        carId: c.carId,
        raceNumber: c.raceNumber || c.carId,
        driverName: c.driverName || `Auto #${c.raceNumber || c.carId}`,
        teamName: c.teamName || '',
        carModel: c.carModel || 'GT3',
        position: idx + 1,
        kmh: Math.round(c.kmh || 0),
        gearDisplay: fmtGear(c.gear),
        isInPits,
        splinePct: Math.round((c.splinePosition || 0) * 1000) / 10,
        headingDeg,
        laps: c.laps || 0,
        bestLapFormatted: fmtLap(c.bestLapMs),
        lastLapFormatted: fmtLap(c.lastLapMs),
        currentLapFormatted: fmtLap(c.currentLapMs),
        deltaFormatted,
        gapFormatted:
          idx === 0 ||
          leaderBest <= 0 ||
          !c.bestLapMs ||
          c.bestLapMs >= 2_000_000_000 ||
          c.bestLapMs <= leaderBest
            ? ''
            : `+${((c.bestLapMs - leaderBest) / 1000).toFixed(3)}`,
        splitsFormatted: [fmtSplit(splits[0]), fmtSplit(splits[1]), fmtSplit(splits[2])],
        splitsMs: [Number(splits[0] ?? 0), Number(splits[1] ?? 0), Number(splits[2] ?? 0)],
        mapPercentX,
        mapPercentY,
        color: carColor,
      };
    });

    this.persistTrackIfComplete(trackKey);

    const sortedBuckets: Array<[number, number, number]> = Array.from(buckets.entries())
      .sort((a, b) => a[0] - b[0])
      .map(([bucket, pt]) => {
        const [px, py] = toPercent(pt[0], pt[1]);
        return [px, py, bucket];
      });
    const trackPath =
      sortedBuckets.length >= 160 &&
      sortedBuckets[0]![2] <= 4 &&
      sortedBuckets[sortedBuckets.length - 1]![2] >= 195
        ? [...sortedBuckets, sortedBuckets[0]!]
        : sortedBuckets;

    this.currentState = {
      liveConnected: true,
      lastIngestAt: new Date().toISOString(),
      trackName: trackKey,
      trackMeters: payload.trackMeters || 0,
      sessionType: payload.sessionType || 'Sesión',
      phase: payload.phase || '',
      timeLeftFormatted: fmtTimeLeft(payload.timeLeftMs),
      ambientTemp: Math.round(payload.ambientTemp ?? 20),
      trackTemp: Math.round(payload.trackTemp ?? 25),
      rainLevel: Math.round(payload.rainLevel ?? 0),
      bestSessionLapFormatted: fmtLap(payload.bestSessionLapMs || leaderBest),
      bestSessionSplitsMs,
      yellowSectors,
      trackPath,
      drivers,
    };

    const snapshot = this.getState();
    for (const listener of this.listeners) {
      try {
        listener(snapshot);
      } catch {
        // Ignorar listener con error
      }
    }
  }
}

export const accBroadcastService = new AccBroadcastService();
