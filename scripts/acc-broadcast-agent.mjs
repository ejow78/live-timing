#!/usr/bin/env node

import dgram from 'node:dgram';

function getArg(name, fallback) {
  const idx = process.argv.indexOf(`--${name}`);
  if (idx !== -1 && process.argv[idx + 1]) return process.argv[idx + 1];
  return fallback;
}

const TARGET_URL = (getArg('url', process.env.LSA_URL || 'http://localhost:3000')).replace(/\/+$/, '');
const SECRET = getArg('secret', process.env.ACC_BROADCAST_SECRET || 'LaTaM2026');
const ACC_HOST = getArg('acc-host', process.env.ACC_HOST || '127.0.0.1');
const ACC_PORT = Number(getArg('acc-port', process.env.ACC_PORT || '9000'));
const ACC_PASS = getArg('acc-pass', process.env.ACC_PASS || 'asd');
const ACC_CMD_PASS = getArg('cmd-pass', process.env.ACC_CMD_PASS || '');
const INTERVAL_MS = Number(getArg('interval', '500'));

const SESSION_TYPES = {
  0: 'Practice',
  4: 'Qualifying',
  9: 'Superpole',
  10: 'Race',
  11: 'Hotlap',
  12: 'Hotstint',
  13: 'Hotlap Superpole',
  14: 'Replay',
};

const CAR_MODELS = {
  0: 'Porsche 991 GT3 R', 1: 'Mercedes-AMG GT3', 2: 'Ferrari 488 GT3', 3: 'Audi R8 LMS',
  4: 'Lamborghini Huracán GT3', 5: 'McLaren 650S GT3', 6: 'Nissan GT-R Nismo GT3 (2018)',
  7: 'BMW M6 GT3', 8: 'Bentley Continental GT3 (2018)', 9: 'Porsche 991 II GT3 Cup',
  12: 'Aston Martin V12 Vantage GT3', 15: 'Lexus RC F GT3', 16: 'Lamborghini Huracán GT3 Evo',
  17: 'Honda NSX GT3', 19: 'Audi R8 LMS Evo', 20: 'Aston Martin V8 Vantage GT3',
  21: 'Honda NSX GT3 Evo', 22: 'McLaren 720S GT3', 23: 'Porsche 991 II GT3 R',
  24: 'Ferrari 488 GT3 Evo', 25: 'Mercedes-AMG GT3 Evo', 28: 'Porsche 992 GT3 Cup',
  30: 'BMW M4 GT3', 31: 'Audi R8 LMS GT3 evo II', 32: 'Ferrari 296 GT3',
  33: 'Lamborghini Huracán GT3 EVO2', 34: 'Porsche 992 GT3 R', 35: 'McLaren 720S GT3 Evo',
  36: 'Ford Mustang GT3',
};

class BinaryReader {
  constructor(buf) {
    this.buf = buf;
    this.offset = 0;
  }
  uint8() { const v = this.buf.readUInt8(this.offset); this.offset += 1; return v; }
  uint16() { const v = this.buf.readUInt16LE(this.offset); this.offset += 2; return v; }
  int32() { const v = this.buf.readInt32LE(this.offset); this.offset += 4; return v; }
  float() { const v = this.buf.readFloatLE(this.offset); this.offset += 4; return v; }
  string() {
    const len = this.uint16();
    const s = this.buf.toString('utf8', this.offset, this.offset + len);
    this.offset += len;
    return s;
  }
  lap() {
    const laptimeMS = this.int32();
    const carIndex = this.uint16();
    const driverIndex = this.uint16();
    const splitCount = this.uint8();
    const splits = [];
    for (let i = 0; i < splitCount; i++) splits.push(this.int32());
    const isInvalid = this.uint8() !== 0;
    const isValidForBest = this.uint8() !== 0;
    const isOutlap = this.uint8() !== 0;
    const isInlap = this.uint8() !== 0;
    return { laptimeMS, carIndex, driverIndex, splits, isInvalid, isValidForBest, isOutlap, isInlap };
  }
}

function writeString(str) {
  const b = Buffer.from(str, 'utf8');
  const len = Buffer.alloc(2);
  len.writeUInt16LE(b.length, 0);
  return Buffer.concat([len, b]);
}

const socket = dgram.createSocket('udp4');
let connectionId = -1;
const entries = new Map();
const carStates = new Map();
const carLastSeen = new Map();
let sessionState = {
  trackName: '',
  trackMeters: 0,
  sessionType: 'Practice',
  phase: '',
  timeLeftMs: 0,
  ambientTemp: 20,
  trackTemp: 25,
  rainLevel: 0,
  wetness: 0,
  bestSessionLapMs: 0,
};

function sendRegister() {
  const header = Buffer.from([1, 4]);
  const interval = Buffer.alloc(4);
  interval.writeInt32LE(INTERVAL_MS, 0);
  const pkt = Buffer.concat([
    header,
    writeString('LSA Broadcast Agent'),
    writeString(ACC_PASS),
    interval,
    writeString(ACC_CMD_PASS),
  ]);
  socket.send(pkt, ACC_PORT, ACC_HOST);
}

function requestEntryList() {
  if (connectionId < 0) return;
  const pkt = Buffer.alloc(5);
  pkt.writeUInt8(10, 0);
  pkt.writeInt32LE(connectionId, 1);
  socket.send(pkt, ACC_PORT, ACC_HOST);
}

function requestTrackData() {
  if (connectionId < 0) return;
  const pkt = Buffer.alloc(5);
  pkt.writeUInt8(11, 0);
  pkt.writeInt32LE(connectionId, 1);
  socket.send(pkt, ACC_PORT, ACC_HOST);
}

socket.on('message', (msg) => {
  try {
    const r = new BinaryReader(msg);
    const msgType = r.uint8();

    if (msgType === 1) {
      // REGISTRATION_RESULT
      connectionId = r.int32();
      const success = r.uint8() !== 0;
      r.uint8(); // isReadOnly
      const err = r.string();
      if (success) {
        console.log(`✅ Conectado a ACC Broadcasting (connectionId=${connectionId})`);
        requestEntryList();
        requestTrackData();
      } else {
        console.error(`❌ Error de registro en ACC: ${err}`);
      }
    } else if (msgType === 2) {
      // REALTIME_UPDATE
      r.uint16(); // eventIndex
      r.uint16(); // sessionIndex
      const st = r.uint8();
      const phase = r.uint8();
      r.float(); // sessionTime
      const sessionEndTime = r.float();
      r.int32(); // focusedCarIndex
      r.string(); r.string(); r.string();
      const isReplay = r.uint8() !== 0;
      if (isReplay) { r.float(); r.float(); }
      r.int32(); // timeOfDay
      const ambientTemp = r.uint8();
      const trackTemp = r.uint8();
      r.uint8(); // clouds
      const rainLevel = r.uint8() * 10;
      const wetness = r.uint8() * 10;
      const bestLap = r.lap();

      sessionState = {
        ...sessionState,
        sessionType: SESSION_TYPES[st] || `Sesión ${st}`,
        phase: String(phase),
        timeLeftMs: Math.max(0, sessionEndTime),
        ambientTemp,
        trackTemp,
        rainLevel,
        wetness,
        bestSessionLapMs: bestLap.laptimeMS > 0 ? bestLap.laptimeMS : 0,
      };
    } else if (msgType === 3) {
      // REALTIME_CAR_UPDATE
      const carIndex = r.uint16();
      const driverIndex = r.uint16();
      r.uint8(); // driverCount
      const gear = r.uint8();
      const worldPosX = r.float();
      const worldPosY = r.float();
      const yaw = r.float();
      const carLocation = r.uint8();
      const kmh = r.uint16();
      const position = r.uint16();
      const cupPosition = r.uint16();
      r.uint16(); // trackPosition
      const splinePosition = r.float();
      const laps = r.uint16();
      const deltaMs = r.int32();
      const bestLap = r.lap();
      const lastLap = r.lap();
      const currentLap = r.lap();

      const entry = entries.get(carIndex);
      const drv = entry?.drivers?.[driverIndex] || entry?.drivers?.[0];
      const driverName = drv ? `${drv.firstName} ${drv.lastName}`.trim() : `Auto #${entry?.raceNumber || carIndex}`;

      carStates.set(carIndex, {
        carId: carIndex,
        raceNumber: entry?.raceNumber || carIndex,
        driverName,
        teamName: entry?.teamName || '',
        carModel: entry ? (CAR_MODELS[entry.carModelType] || `GT3 #${entry.carModelType}`) : 'GT3',
        position,
        cupPosition,
        kmh,
        gear,
        worldPosX,
        worldPosY,
        yaw,
        splinePosition,
        carLocation,
        laps,
        deltaMs,
        bestLapMs: bestLap.laptimeMS,
        lastLapMs: lastLap.laptimeMS,
        currentLapMs: currentLap.laptimeMS,
        bestSplitsMs: bestLap.splits,
        lastSplitsMs: lastLap.splits,
      });
      carLastSeen.set(carIndex, Date.now());

      if (!entry) requestEntryList();
    } else if (msgType === 5) {
      // TRACK_DATA
      r.int32(); // connectionId
      const trackName = r.string();
      r.int32(); // trackId
      const trackMeters = r.int32();
      sessionState.trackName = trackName;
      sessionState.trackMeters = trackMeters;
      console.log(`🏁 Circuito detectado: ${trackName} (${trackMeters}m)`);
    } else if (msgType === 6) {
      // ENTRY_LIST_CAR
      const carIndex = r.uint16();
      const carModelType = r.uint8();
      const teamName = r.string();
      const raceNumber = r.int32();
      const cupCategory = r.uint8();
      const currentDriverIndex = r.uint8();
      r.uint16(); // nationality (uint16 in ACC v4)
      const driversCount = r.uint8();
      const drivers = [];
      for (let i = 0; i < driversCount; i++) {
        const firstName = r.string();
        const lastName = r.string();
        const shortName = r.string();
        r.uint8(); // category
        r.uint16(); // nationality (uint16 in ACC v4)
        drivers.push({ firstName, lastName, shortName });
      }
      entries.set(carIndex, { carIndex, carModelType, teamName, raceNumber, cupCategory, currentDriverIndex, drivers });
    }
  } catch (err) {
    if (!globalThis.__loggedParseErr) {
      globalThis.__loggedParseErr = true;
      console.warn(`⚠️ Error parseando paquete ACC: ${err.message}`);
    }
  }
});

console.log(`📡 Conectando a ACC Broadcasting en ${ACC_HOST}:${ACC_PORT}...`);
console.log(`🌐 Enviando telemetría hacia ${TARGET_URL}/api/acc/broadcast/ingest`);
sendRegister();

let sentOnce = false;
let wsClient = null;
let wsConnecting = false;

function connectWs() {
  if (typeof WebSocket === 'undefined' || wsConnecting || (wsClient && wsClient.readyState === WebSocket.OPEN)) {
    return;
  }
  wsConnecting = true;
  const wsUrl = TARGET_URL.replace(/^http/i, 'ws') + `/api/acc/broadcast/ws?secret=${encodeURIComponent(SECRET)}`;
  try {
    const ws = new WebSocket(wsUrl);
    ws.onopen = () => {
      wsConnecting = false;
      wsClient = ws;
      console.log('⚡ WebSocket conectado al servidor Live Timing');
    };
    ws.onclose = () => {
      wsConnecting = false;
      if (wsClient === ws) wsClient = null;
    };
    ws.onerror = () => {
      wsConnecting = false;
    };
  } catch {
    wsConnecting = false;
  }
}

connectWs();

setInterval(async () => {
  if (connectionId < 0) {
    sendRegister();
    return;
  }
  const nowMs = Date.now();
  for (const [cid, ts] of carLastSeen.entries()) {
    if (nowMs - ts > 4000) {
      carLastSeen.delete(cid);
      carStates.delete(cid);
    }
  }
  const cars = Array.from(carStates.values());
  if (cars.length === 0) return;

  const payload = JSON.stringify({
    ...sessionState,
    cars,
  });

  if (wsClient && wsClient.readyState === WebSocket.OPEN) {
    try {
      wsClient.send(payload);
      if (!sentOnce) {
        sentOnce = true;
        console.log(`🚀 Enviando telemetría en vivo por WebSocket (${cars.length} auto/s)...`);
      }
      return;
    } catch {
      wsClient = null;
    }
  } else {
    connectWs();
  }

  try {
    const resp = await fetch(`${TARGET_URL}/api/acc/broadcast/ingest`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-broadcast-secret': SECRET,
      },
      body: payload,
      signal: AbortSignal.timeout(4000),
    });
    if (resp.ok) {
      if (!sentOnce) {
        sentOnce = true;
        console.log(`🚀 Enviando telemetría en vivo por HTTP (${cars.length} auto/s)...`);
      }
    } else {
      console.warn(`⚠️ Servidor respondió HTTP ${resp.status}`);
    }
  } catch (err) {
    console.warn(`⚠️ Error enviando al servidor: ${err.message}`);
  }
}, INTERVAL_MS);
