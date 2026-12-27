// Server-only: read the live Pi mainnet ledger stream from Pi's official
// Horizon API and cache it briefly so the module never hammers the node.
import {
  PULSE_LEDGER_WINDOW,
  parseHorizonLedgers,
  summarizeLedgerPulse,
  type PioneerPulse,
} from "./pi-pulse";

const HORIZON_URL = "https://api.mainnet.minepi.com";
const CACHE_TTL_MS = 25_000;
const FETCH_TIMEOUT_MS = 8_000;

let cache: { at: number; pulse: PioneerPulse } | null = null;
let inflight: Promise<PioneerPulse> | null = null;

async function loadPulse(): Promise<PioneerPulse> {
  const res = await fetch(`${HORIZON_URL}/ledgers?order=desc&limit=${PULSE_LEDGER_WINDOW}`, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`Pi Horizon responded ${res.status}`);

  const samples = parseHorizonLedgers(await res.json());
  if (samples.length < 2) throw new Error("Pi Horizon returned no usable ledgers");

  return { ...summarizeLedgerPulse(samples), fetchedAt: new Date().toISOString() };
}

export async function fetchPioneerPulse(): Promise<PioneerPulse> {
  if (cache && Date.now() - cache.at < CACHE_TTL_MS) return cache.pulse;

  inflight ??= loadPulse()
    .then((pulse) => {
      cache = { at: Date.now(), pulse };
      return pulse;
    })
    .finally(() => {
      inflight = null;
    });
  return inflight;
}
