import { describe, expect, it } from "vitest";
import { COVENANT } from "../covenant";
import { QURAN } from "../quran";
import {
  isThroneAccessCode,
  THRONE_ACCESS_CODE,
  THRONE_AUTHORITY,
  THRONE_COPY,
  THRONE_MODULES,
  THRONE_OPEN_OUTPUT,
  THRONE_VERSE,
  THRONE_VIEW_CODE,
} from "../throne";

const keysOf = (value: unknown, prefix = ""): string[] => {
  if (Array.isArray(value)) return value.flatMap((item, i) => keysOf(item, `${prefix}[${i}]`));
  if (value && typeof value === "object") {
    return Object.entries(value as Record<string, unknown>).flatMap(([key, child]) =>
      keysOf(child, prefix ? `${prefix}.${key}` : key),
    );
  }
  return [prefix];
};

const stringsOf = (value: unknown): string[] => {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(stringsOf);
  if (value && typeof value === "object") {
    return Object.values(value as Record<string, unknown>).flatMap(stringsOf);
  }
  return [];
};

describe("throne directive", () => {
  it("keeps the four modules and their spec codes in directive order", () => {
    expect(THRONE_MODULES.map((module) => module.id)).toEqual([
      "pioneerPulse",
      "zakatFlow",
      "reconstructionRadar",
      "protectionLevel",
    ]);
    expect(THRONE_MODULES.map((module) => module.spec)).toEqual([
      "TRACKING_60M_SOULS",
      "PI_NETWORK_LIVE_STREAM",
      "GAZA_SUDAN_COORDINATES",
      "114_SURAH_ENCRYPTION",
    ]);
  });

  it("keeps the authority line, view code, and OPEN_GATES output", () => {
    expect(THRONE_AUTHORITY).toBe("كُن فَيَكون يس");
    expect(THRONE_VIEW_CODE).toBe("TOTAL_TRANSPARENCY");
    expect(THRONE_OPEN_OUTPUT).toBe("إِنَّهُ مِن سُلَيْمَانَ: تم فتح بوابات المدد");
  });

  it("matches only the throne access code, ignoring case and outer whitespace", () => {
    expect(isThroneAccessCode(THRONE_ACCESS_CODE)).toBe(true);
    expect(isThroneAccessCode(`  ${THRONE_ACCESS_CODE.toLowerCase()}  `)).toBe(true);
    expect(isThroneAccessCode("YS-361")).toBe(false);
    expect(isThroneAccessCode("YS-361-ALPHA-2")).toBe(false);
    expect(isThroneAccessCode("")).toBe(false);
  });

  it("cites the verse the OPEN_GATES banner echoes", () => {
    expect(THRONE_VERSE).toBe("solomon-letter");
    expect(QURAN[THRONE_VERSE].surah).toBe(27);
    expect(QURAN[THRONE_VERSE].ayahFrom).toBe(30);
    expect(QURAN[THRONE_VERSE].arabic).toContain("إِنَّهُ مِن سُلَيْمَانَ");
  });
});

describe("throne copy", () => {
  it("keeps an identical, complete structure across all six locales", () => {
    const baseKeys = keysOf(THRONE_COPY.ar).sort();
    for (const locale of COVENANT.locales) {
      expect(keysOf(THRONE_COPY[locale]).sort()).toEqual(baseKeys);
    }
  });

  it("never leaves a localized string empty", () => {
    for (const locale of COVENANT.locales) {
      for (const text of stringsOf(THRONE_COPY[locale])) {
        expect(text.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("declares every module number honestly in every locale", () => {
    for (const locale of COVENANT.locales) {
      const modules = THRONE_COPY[locale].modules;
      expect(modules.pioneerPulse.value).toMatch(/60/);
      expect(modules.pioneerPulse.note).toMatch(/placeholder|indicati|Platzhalter|نموذج|modello/i);
      expect(modules.zakatFlow.value).toMatch(/2[.,]5/);
      expect(modules.protectionLevel.value).toBe("114");
      expect(modules.protectionLevel.unit).toContain("19 × 6");
    }
  });
});
