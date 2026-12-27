// Shared signal schedule for the Seven Senses engine and the Reconstruction
// Radar. Both modules read the same pulse, so the gate that lights up on the
// senses panel is the gate whose signal just locked the radar onto a channel.

export const SENSE_GATE_COUNT = 7;
export const RADAR_ZONE_COUNT = 2;

// The stride is coprime with the seven gates, so consecutive signals visit
// every gate in turn instead of looping over a subset.
export const GATE_STRIDE = 3;

export const SIGNAL_MS = 1600;
export const PULSE_MS = 1200; // keep in sync with the sense-pulse and radar-beam keyframes
// Short enough that the sweep settles on the channel while its pulse is still lit.
export const SWEEP_LOCK_MS = 650;
export const SWEEP_IDLE_MS = 4500; // keep in sync with the radar-sweep utility
export const SWEEP_MIN_TRAVEL = 45;

export type SignalOrigin = "stream" | "probe";

export interface SignalPulse {
  seq: number;
  gate: number;
  zone: number;
  origin: SignalOrigin;
}

// Marker centres as percentages of the radar scope, measured from the top-left.
export const RADAR_ZONE_LAYOUT: readonly { x: number; y: number }[] = [
  { x: 64, y: 24 },
  { x: 32, y: 62 },
];

function normalizeZone(zone: number): number {
  return ((Math.trunc(zone) % RADAR_ZONE_COUNT) + RADAR_ZONE_COUNT) % RADAR_ZONE_COUNT;
}

function nextGate(prev: SignalPulse | null): number {
  return prev ? (prev.gate + GATE_STRIDE) % SENSE_GATE_COUNT : GATE_STRIDE % SENSE_GATE_COUNT;
}

// Clockwise degrees from 12 o'clock, matching a conic-gradient rotated from 0deg.
export function zoneBearing(zone: number): number {
  const marker = RADAR_ZONE_LAYOUT[normalizeZone(zone)];
  const dx = marker.x - 50;
  const dy = marker.y - 50;
  const degrees = (Math.atan2(dx, -dy) * 180) / Math.PI;
  return (degrees + 360) % 360;
}

// A stream pulse advances both the gate and the channel, so a running stream
// alternates between the two channels while walking through all seven gates.
export function nextStreamPulse(prev: SignalPulse | null): SignalPulse {
  return {
    seq: (prev?.seq ?? 0) + 1,
    gate: nextGate(prev),
    zone: prev ? (prev.zone + 1) % RADAR_ZONE_COUNT : 0,
    origin: "stream",
  };
}

// A probe starts at a chosen radar channel and still lands on the next gate.
export function probeSignal(prev: SignalPulse | null, zone: number): SignalPulse {
  return {
    seq: (prev?.seq ?? 0) + 1,
    gate: nextGate(prev),
    zone: normalizeZone(zone),
    origin: "probe",
  };
}

// Advance clockwise to the zone's bearing by the shortest forward arc, but never
// less than SWEEP_MIN_TRAVEL degrees so the sweep keeps visibly rotating.
export function nextSweepRotation(current: number, zone: number): number {
  const bearing = zoneBearing(zone);
  const turns = Math.ceil((current + SWEEP_MIN_TRAVEL - bearing) / 360);
  return bearing + 360 * turns;
}

// Where the idle CSS rotation should pick up so it continues from the synced angle.
export function sweepIdleOffsetMs(rotation: number): number {
  const angle = ((rotation % 360) + 360) % 360;
  return (angle / 360) * SWEEP_IDLE_MS;
}
