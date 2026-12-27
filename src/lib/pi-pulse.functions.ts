import { createServerFn } from "@tanstack/react-start";
import type { PioneerPulse } from "./pi-pulse";
import { fetchPioneerPulse } from "./pi-pulse.server";

export type PioneerPulseResult =
  | { ok: true; pulse: PioneerPulse }
  | { ok: false; reason: "horizon_unreachable" };

// Runs on the server so the browser never calls Pi's Horizon API directly
// (no CORS dependency) and the result is cached across visitors.
export const getPioneerPulse = createServerFn({ method: "GET" }).handler(
  async (): Promise<PioneerPulseResult> => {
    try {
      return { ok: true, pulse: await fetchPioneerPulse() };
    } catch (error) {
      console.error("pioneer pulse: Pi Horizon unavailable", error);
      return { ok: false, reason: "horizon_unreachable" };
    }
  },
);
