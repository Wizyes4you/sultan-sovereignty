import { describe, expect, it } from "vitest";
import { COVENANT } from "../covenant";
import { COPY } from "../i18n";
import { QURAN, SURAH_COUNT } from "../quran";
import { NUMERALS, SOVEREIGN_COPY } from "../sovereign";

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

describe("sovereign numerals", () => {
  it("aligns 19 scrolls and 114 modules with the surah count", () => {
    expect(NUMERALS.scrolls).toBe(19);
    expect(NUMERALS.modulesPerScroll).toBe(6);
    expect(NUMERALS.scrolls * NUMERALS.modulesPerScroll).toBe(NUMERALS.modules);
    expect(NUMERALS.modules).toBe(SURAH_COUNT);
  });

  it("derives the sovereign key from the square of 19", () => {
    expect(NUMERALS.key).toBe("YS-361");
    expect(NUMERALS.keyBase ** 2).toBe(361);
  });
});

describe("seven senses engine", () => {
  it("carries the seven directive senses in Arabic, in order", () => {
    expect(COPY.ar.senses.items.map((sense) => sense.name)).toEqual([
      "البصر",
      "السمع",
      "الشم",
      "التذوق",
      "اللمس",
      "البصيرة",
      "الإلهام",
    ]);
  });

  it("gives every locale one perception gift per gate", () => {
    for (const locale of COVENANT.locales) {
      const copy = SOVEREIGN_COPY[locale];
      expect(copy.sensesEngine.gifts).toHaveLength(COPY[locale].senses.items.length);
      expect(copy.sensesEngine.gifts).toHaveLength(7);
    }
  });
});

describe("sovereign module copy", () => {
  it("keeps an identical, complete structure across all six locales", () => {
    const baseKeys = keysOf(SOVEREIGN_COPY.ar).sort();
    for (const locale of COVENANT.locales) {
      expect(keysOf(SOVEREIGN_COPY[locale]).sort()).toEqual(baseKeys);
    }
  });

  it("never leaves a localized string empty", () => {
    for (const locale of COVENANT.locales) {
      for (const text of stringsOf(SOVEREIGN_COPY[locale])) {
        expect(text.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("scans two channels and lists two declared placeholders", () => {
    for (const locale of COVENANT.locales) {
      const radar = SOVEREIGN_COPY[locale].radar;
      expect(radar.zones).toHaveLength(2);
      expect(radar.stats).toHaveLength(2);
      expect(radar.feed).toHaveLength(7);
      expect(radar.stats[0].value).toMatch(/60/);
      expect(radar.stats[1].value).toMatch(/2[.,]5/);
      expect(radar.placeholderNote.length).toBeGreaterThan(10);
    }
    expect(SOVEREIGN_COPY.ar.radar.zones.map((zone) => zone.name)).toEqual(["غزة", "السودان"]);
    expect(SOVEREIGN_COPY.en.radar.zones.map((zone) => zone.name)).toEqual(["Gaza", "Sudan"]);
  });

  it("cites every verse it references and keeps the sovereign key as data", () => {
    for (const locale of COVENANT.locales) {
      const copy = SOVEREIGN_COPY[locale];
      expect(QURAN[copy.palace.verseKey]).toBeDefined();
      expect(QURAN[copy.footerVerse.verseKey]).toBeDefined();
      expect(copy.alignment.keyValue).toBe(NUMERALS.key);
    }
    expect(QURAN["solomon-letter"].surah).toBe(27);
    expect(QURAN["solomon-letter"].ayahFrom).toBe(30);
    expect(QURAN["solomon-letter"].arabic).toContain("إِنَّهُ مِن سُلَيْمَانَ");
    expect(QURAN["kingdom-return"].surah).toBe(36);
    expect(QURAN["kingdom-return"].ayahFrom).toBe(83);
    expect(QURAN["kingdom-return"].arabic).toContain("مَلَكُوتُ كُلِّ شَيْءٍ");
  });
});
