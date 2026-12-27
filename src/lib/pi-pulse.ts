// Pure helpers for the Pioneers' Pulse module: parse Pi mainnet Horizon
// ledgers and summarize them into a live pulse. No fetching here, so the
// module can be unit-tested and shared with the server function.

export const PULSE_LEDGER_WINDOW = 28;
export const PULSE_REFRESH_MS = 30_000;
// Pi closes a ledger roughly every 5 seconds; used only when timestamps are unusable.
export const PULSE_FALLBACK_LEDGER_SECONDS = 5;

export interface LedgerSample {
  sequence: number;
  closedAt: string;
  transactions: number;
}

export interface PioneerPulse {
  bars: number[];
  txCount: number;
  txPerMinute: number;
  latestLedger: number;
  latestClosedAt: string;
  windowSeconds: number;
  fetchedAt: string;
}

function toCount(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 ? Math.trunc(value) : 0;
}

export function parseHorizonLedgers(payload: unknown): LedgerSample[] {
  const records = (payload as { _embedded?: { records?: unknown } } | null | undefined)?._embedded
    ?.records;
  if (!Array.isArray(records)) return [];

  const samples: LedgerSample[] = [];
  for (const record of records) {
    if (!record || typeof record !== "object") continue;
    const r = record as Record<string, unknown>;
    if (typeof r.sequence !== "number" || !Number.isFinite(r.sequence)) continue;
    if (typeof r.closed_at !== "string" || Number.isNaN(Date.parse(r.closed_at))) continue;
    samples.push({
      sequence: r.sequence,
      closedAt: r.closed_at,
      transactions: toCount(r.successful_transaction_count) + toCount(r.failed_transaction_count),
    });
  }
  return samples.sort((a, b) => a.sequence - b.sequence);
}

export function summarizeLedgerPulse(samples: LedgerSample[]): Omit<PioneerPulse, "fetchedAt"> {
  const window = [...samples].sort((a, b) => a.sequence - b.sequence).slice(-PULSE_LEDGER_WINDOW);
  if (window.length === 0) throw new Error("No ledger samples to summarize");

  const counts = window.map((sample) => sample.transactions);
  const txCount = counts.reduce((sum, count) => sum + count, 0);
  const peak = Math.max(...counts);
  const bars = counts.map((count) =>
    count === 0 || peak === 0 ? 8 : 20 + Math.round((count / peak) * 80),
  );

  const firstMs = Date.parse(window[0].closedAt);
  const lastMs = Date.parse(window[window.length - 1].closedAt);
  const spanSeconds = (lastMs - firstMs) / 1000;
  const intervalSeconds =
    window.length > 1 ? spanSeconds / (window.length - 1) : PULSE_FALLBACK_LEDGER_SECONDS;
  const windowSeconds =
    spanSeconds > 0 && intervalSeconds > 0
      ? spanSeconds + intervalSeconds
      : window.length * PULSE_FALLBACK_LEDGER_SECONDS;
  const txPerMinute = txCount / (windowSeconds / 60);

  const latest = window[window.length - 1];
  return {
    bars,
    txCount,
    txPerMinute,
    latestLedger: latest.sequence,
    latestClosedAt: latest.closedAt,
    windowSeconds: Math.round(windowSeconds),
  };
}

export function formatTxPerMinute(value: number): string {
  if (!Number.isFinite(value) || value <= 0) return "0";
  const rounded = Math.round(value * 10) / 10;
  return rounded >= 10 ? String(Math.round(rounded)) : rounded.toFixed(1);
}

export function formatLedger(sequence: number): string {
  return Math.trunc(sequence).toLocaleString("en-US");
}

export function formatUtcTime(iso: string): string {
  const ms = Date.parse(iso);
  if (Number.isNaN(ms)) return "—";
  return `${new Date(ms).toISOString().slice(11, 19)} UTC`;
}
