import { describe, expect, it } from "vitest";
import {
  GATE_STRIDE,
  nextStreamPulse,
  nextSweepRotation,
  probeSignal,
  RADAR_ZONE_COUNT,
  RADAR_ZONE_LAYOUT,
  SENSE_GATE_COUNT,
  sweepIdleOffsetMs,
  SWEEP_IDLE_MS,
  SWEEP_MIN_TRAVEL,
  zoneBearing,
  type SignalPulse,
} from "../signal-sync";

const runStream = (count: number, from: SignalPulse | null = null): SignalPulse[] => {
  const pulses: SignalPulse[] = [];
  let prev = from;
  for (let i = 0; i < count; i += 1) {
    prev = nextStreamPulse(prev);
    pulses.push(prev);
  }
  return pulses;
};

describe("signal sync schedule", () => {
  it("walks every one of the seven gates before repeating", () => {
    const pulses = runStream(SENSE_GATE_COUNT);
    expect(new Set(pulses.map((pulse) => pulse.gate)).size).toBe(SENSE_GATE_COUNT);
    expect(pulses[0].gate).toBe(GATE_STRIDE % SENSE_GATE_COUNT);
    expect(nextStreamPulse(pulses[SENSE_GATE_COUNT - 1]).gate).toBe(pulses[0].gate);
  });

  it("alternates radar channels on every stream pulse and numbers them in order", () => {
    const pulses = runStream(6);
    expect(pulses.map((pulse) => pulse.zone)).toEqual([0, 1, 0, 1, 0, 1]);
    expect(pulses.map((pulse) => pulse.seq)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(pulses.every((pulse) => pulse.origin === "stream")).toBe(true);
  });

  it("keeps the stream moving in sync after a probe", () => {
    const probe = probeSignal(null, 1);
    const next = nextStreamPulse(probe);
    expect(probe).toEqual({ seq: 1, gate: GATE_STRIDE, zone: 1, origin: "probe" });
    expect(next).toEqual({
      seq: 2,
      gate: (GATE_STRIDE * 2) % SENSE_GATE_COUNT,
      zone: 0,
      origin: "stream",
    });
  });

  it("lands a probe on the chosen channel and the next gate", () => {
    const first = runStream(1)[0];
    const probe = probeSignal(first, 1);
    expect(probe.origin).toBe("probe");
    expect(probe.zone).toBe(1);
    expect(probe.seq).toBe(first.seq + 1);
    expect(probe.gate).toBe((first.gate + GATE_STRIDE) % SENSE_GATE_COUNT);
  });

  it("clamps out-of-range probe channels to the two radar zones", () => {
    expect(probeSignal(null, 5).zone).toBe(1);
    expect(probeSignal(null, -1).zone).toBe(1);
    expect(probeSignal(null, -2).zone).toBe(0);
    expect(probeSignal(null, 0).zone).toBe(0);
    expect(RADAR_ZONE_COUNT).toBe(2);
  });
});

describe("radar sweep lock", () => {
  it("points each layout marker bearing clockwise from twelve o'clock", () => {
    const [first, second] = RADAR_ZONE_LAYOUT;
    expect(zoneBearing(0)).toBeCloseTo((Math.atan2(first.x - 50, 50 - first.y) * 180) / Math.PI, 6);
    expect(zoneBearing(0)).toBeCloseTo(28.3, 1);
    expect(zoneBearing(1)).toBeCloseTo(
      ((Math.atan2(second.x - 50, 50 - second.y) * 180) / Math.PI + 360) % 360,
      6,
    );
    expect(zoneBearing(1)).toBeCloseTo(236.3, 1);
    expect(zoneBearing(5)).toBe(zoneBearing(1));
  });

  it("rotates clockwise onto the channel without ever stalling or reversing", () => {
    let rotation = 0;
    for (const pulse of runStream(10)) {
      const next = nextSweepRotation(rotation, pulse.zone);
      const travel = next - rotation;
      expect(travel).toBeGreaterThanOrEqual(SWEEP_MIN_TRAVEL);
      expect(travel).toBeLessThan(SWEEP_MIN_TRAVEL + 360);
      expect((((next - zoneBearing(pulse.zone)) % 360) + 360) % 360).toBeCloseTo(0, 6);
      rotation = next;
    }
    expect(rotation).toBeGreaterThan(360 * 5);
  });

  it("hands the sweep back to the idle rotation at the angle it stopped on", () => {
    expect(sweepIdleOffsetMs(0)).toBe(0);
    expect(sweepIdleOffsetMs(360 + 90)).toBeCloseTo(SWEEP_IDLE_MS / 4, 6);
    expect(sweepIdleOffsetMs(zoneBearing(1) + 360)).toBeCloseTo(
      (zoneBearing(1) / 360) * SWEEP_IDLE_MS,
      6,
    );
  });
});
