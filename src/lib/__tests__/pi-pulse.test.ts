import { describe, expect, it } from "vitest";
import {
  PULSE_LEDGER_WINDOW,
  formatLedger,
  formatTxPerMinute,
  formatUtcTime,
  parseHorizonLedgers,
  summarizeLedgerPulse,
  type LedgerSample,
} from "../pi-pulse";

const CLOCK_START = Date.parse("2026-12-27T12:00:00Z");

function sample(sequence: number, transactions: number, offsetSeconds: number): LedgerSample {
  return {
    sequence,
    transactions,
    closedAt: new Date(CLOCK_START + offsetSeconds * 1000).toISOString(),
  };
}

function horizonRecord(sequence: number, closedAt: string, successful = 0, failed = 0) {
  return {
    sequence,
    closed_at: closedAt,
    successful_transaction_count: successful,
    failed_transaction_count: failed,
  };
}

describe("parseHorizonLedgers", () => {
  it("keeps valid ledgers, sums successful and failed transactions, and sorts ascending", () => {
    const payload = {
      _embedded: {
        records: [
          horizonRecord(5, "2026-12-27T12:00:05Z", 2, 1),
          horizonRecord(4, "2026-12-27T12:00:00Z", 1),
        ],
      },
    };
    expect(parseHorizonLedgers(payload)).toEqual([
      { sequence: 4, closedAt: "2026-12-27T12:00:00Z", transactions: 1 },
      { sequence: 5, closedAt: "2026-12-27T12:00:05Z", transactions: 3 },
    ]);
  });

  it("returns an empty list for missing, malformed, or partially invalid payloads", () => {
    expect(parseHorizonLedgers(null)).toEqual([]);
    expect(parseHorizonLedgers("nope")).toEqual([]);
    expect(parseHorizonLedgers({ _embedded: { records: "nope" } })).toEqual([]);
    expect(
      parseHorizonLedgers({
        _embedded: {
          records: [
            { sequence: "5", closed_at: "2026-12-27T12:00:05Z" },
            { sequence: 6, closed_at: "not-a-date" },
            horizonRecord(7, "2026-12-27T12:00:15Z", -3, 2),
          ],
        },
      }),
    ).toEqual([{ sequence: 7, closedAt: "2026-12-27T12:00:15Z", transactions: 2 }]);
  });
});

describe("summarizeLedgerPulse", () => {
  it("derives rate, bars, window, and latest ledger from the ledger sample", () => {
    const pulse = summarizeLedgerPulse([
      sample(1, 0, 0),
      sample(2, 2, 5),
      sample(3, 4, 10),
      sample(4, 2, 15),
    ]);

    expect(pulse.txCount).toBe(8);
    expect(pulse.windowSeconds).toBe(20);
    expect(pulse.txPerMinute).toBeCloseTo(24, 5);
    expect(pulse.bars).toEqual([8, 60, 100, 60]);
    expect(pulse.latestLedger).toBe(4);
    expect(pulse.latestClosedAt).toBe("2026-12-27T12:00:15.000Z");
  });

  it("ignores order in the input and summarizes only the most recent window", () => {
    const samples = Array.from({ length: PULSE_LEDGER_WINDOW + 7 }, (_, index) =>
      sample(index + 1, index + 1, index * 5),
    );
    const ascending = summarizeLedgerPulse(samples);
    const shuffled = summarizeLedgerPulse([...samples].reverse());

    expect(shuffled).toEqual(ascending);
    const kept = samples.slice(-PULSE_LEDGER_WINDOW);
    expect(ascending.txCount).toBe(kept.reduce((sum, item) => sum + item.transactions, 0));
    expect(ascending.latestLedger).toBe(PULSE_LEDGER_WINDOW + 7);
    expect(ascending.bars).toHaveLength(PULSE_LEDGER_WINDOW);
  });

  it("reports an idle ledger window without dividing by zero", () => {
    const pulse = summarizeLedgerPulse([sample(10, 0, 0), sample(11, 0, 5), sample(12, 0, 10)]);
    expect(pulse.txCount).toBe(0);
    expect(pulse.txPerMinute).toBe(0);
    expect(pulse.bars).toEqual([8, 8, 8]);
  });

  it("falls back to Pi's five-second ledger cadence when timestamps collapse", () => {
    const pulse = summarizeLedgerPulse([sample(20, 3, 0), sample(21, 3, 0), sample(22, 3, 0)]);
    expect(pulse.windowSeconds).toBe(15);
    expect(pulse.txPerMinute).toBeCloseTo(36, 5);
  });

  it("rejects an empty sample list", () => {
    expect(() => summarizeLedgerPulse([])).toThrow();
  });
});

describe("pulse formatting", () => {
  it("formats transactions per minute for the headline number", () => {
    expect(formatTxPerMinute(24)).toBe("24");
    expect(formatTxPerMinute(19.29)).toBe("19");
    expect(formatTxPerMinute(2.57)).toBe("2.6");
    expect(formatTxPerMinute(0.43)).toBe("0.4");
    expect(formatTxPerMinute(9.96)).toBe("10");
    expect(formatTxPerMinute(0)).toBe("0");
    expect(formatTxPerMinute(Number.NaN)).toBe("0");
  });

  it("formats the ledger number and its closing time", () => {
    expect(formatLedger(30488430)).toBe("30,488,430");
    expect(formatUtcTime("2026-12-27T12:44:44Z")).toBe("12:44:44 UTC");
    expect(formatUtcTime("not-a-date")).toBe("—");
  });
});
