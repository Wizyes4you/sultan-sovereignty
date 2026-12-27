import { describe, expect, it } from "vitest";
import { COVENANT } from "../covenant";
import {
  PILLAR_ANCHORS,
  PILLAR_CODES,
  PILLAR_COUNT,
  PILLAR_IDS,
  PILLARS_COPY,
  PILLARS_PROTOCOL_CODE,
  pillarsCopy,
} from "../pillars";
import { QURAN } from "../quran";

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

describe("core values alignment", () => {
  it("maps the five pillars to the five LINK_ protocol codes in order", () => {
    expect(PILLARS_PROTOCOL_CODE).toBe("ALIGNMENT_PROTOCOL");
    expect(PILLAR_COUNT).toBe(5);
    expect(PILLAR_IDS).toEqual(["shahada", "salat", "zakat", "sawm", "hajj"]);
    expect(PILLAR_IDS.map((id) => PILLAR_CODES[id])).toEqual([
      "LINK_SHAHADA",
      "LINK_SALAT",
      "LINK_ZAKAT",
      "LINK_SAWM",
      "LINK_HAJJ",
    ]);
  });

  it("points every pillar at a working module anchor on the home page", () => {
    expect(PILLAR_IDS.map((id) => PILLAR_ANCHORS[id])).toEqual([
      "#palace",
      "#senses",
      "#radar",
      "#haron",
      "#payment",
    ]);
    for (const locale of COVENANT.locales) {
      expect(PILLARS_COPY[locale].pillars.map((pillar) => pillar.id)).toEqual(PILLAR_IDS);
    }
  });

  it("keeps an identical, complete structure across all six locales", () => {
    const baseKeys = keysOf(PILLARS_COPY.ar).sort();
    for (const locale of COVENANT.locales) {
      expect(keysOf(PILLARS_COPY[locale]).sort()).toEqual(baseKeys);
    }
  });

  it("never leaves a localized string empty", () => {
    for (const locale of COVENANT.locales) {
      for (const text of stringsOf(PILLARS_COPY[locale])) {
        expect(text.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("names the 114 Hz link as a symbol of the surah count, not a broadcast", () => {
    for (const locale of COVENANT.locales) {
      const copy = pillarsCopy(locale);
      expect(copy.pillars).toHaveLength(PILLAR_COUNT);
      expect(copy.pillars[1].domain).toContain("114");
      expect(copy.note).toContain("114");
    }
    expect(PILLARS_COPY.ar.pillars.map((pillar) => pillar.name)).toEqual([
      "الشهادة",
      "الصلاة",
      "الزكاة",
      "الصوم",
      "الحج",
    ]);
  });

  it("cites the sibghat-allah verse with its reference in every locale", () => {
    for (const locale of COVENANT.locales) {
      expect(QURAN[PILLARS_COPY[locale].verseKey]).toBeDefined();
    }
    expect(QURAN["sibghat-allah"].surah).toBe(2);
    expect(QURAN["sibghat-allah"].ayahFrom).toBe(138);
    expect(QURAN["sibghat-allah"].ayahTo).toBe(138);
    expect(QURAN["sibghat-allah"].arabic).toContain("صِبْغَةَ اللَّهِ");
    for (const locale of COVENANT.locales) {
      expect(QURAN["sibghat-allah"].meaning[locale].trim().length).toBeGreaterThan(0);
    }
  });
});
