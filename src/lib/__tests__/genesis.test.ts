import { describe, expect, it } from "vitest";
import { COVENANT } from "../covenant";
import {
  GENESIS_AUTHORITY,
  GENESIS_COPY,
  GENESIS_ORDER_VALUE,
  GENESIS_PROTOCOL_CODE,
  GENESIS_STAGE_ANCHORS,
  GENESIS_STAGE_CODES,
  GENESIS_STAGE_COUNT,
  GENESIS_STAGE_IDS,
  GENESIS_STAGE_METHODS,
  GENESIS_STAGE_VERSES,
  GENESIS_SURAHS,
  activationLines,
  genesisCopy,
  genesisStages,
  genesisStatus,
  isGenesisComplete,
  nextGenesisStep,
} from "../genesis";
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

describe("genesis revelation sequence", () => {
  it("orders the five stages by the revelation sequence 96, 68, 73, 74, 1", () => {
    expect(GENESIS_PROTOCOL_CODE).toBe("GENESIS_REVELATION_V1");
    expect(GENESIS_AUTHORITY).toBe("كُن فَيَكُونُ يس");
    expect(GENESIS_STAGE_COUNT).toBe(5);
    expect(GENESIS_SURAHS).toEqual([96, 68, 73, 74, 1]);
    expect(GENESIS_ORDER_VALUE).toBe("96 · 68 · 73 · 74 · 1");
    for (const locale of COVENANT.locales) {
      const stages = genesisStages(locale);
      expect(stages).toHaveLength(GENESIS_STAGE_COUNT);
      expect(stages.map((stage) => stage.id)).toEqual(GENESIS_STAGE_IDS);
      expect(stages.map((stage) => stage.surah)).toEqual([...GENESIS_SURAHS]);
      expect(stages.map((stage) => stage.order)).toEqual([1, 2, 3, 4, 5]);
    }
  });

  it("matches the directive's activation codes and methods", () => {
    expect(GENESIS_STAGE_IDS.map((id) => GENESIS_STAGE_CODES[id])).toEqual([
      "ACTIVATE_96",
      "ACTIVATE_68",
      "ACTIVATE_73",
      "ACTIVATE_74",
      "ACTIVATE_1_FATIHA",
    ]);
    expect(GENESIS_STAGE_IDS.map((id) => GENESIS_STAGE_METHODS[id])).toEqual([
      "surah_96_alaq",
      "surah_68_qalam",
      "surah_73_muzzammil",
      "surah_74_muddaththir",
      "surah_1_fatiha",
    ]);
  });

  it("advances one step at a time and clamps at five", () => {
    expect(nextGenesisStep(0)).toBe(1);
    expect(nextGenesisStep(1)).toBe(2);
    expect(nextGenesisStep(4)).toBe(5);
    expect(nextGenesisStep(5)).toBe(5);
    expect(nextGenesisStep(99)).toBe(5);
    expect(isGenesisComplete(4)).toBe(false);
    expect(isGenesisComplete(5)).toBe(true);
  });

  it("logs one activation line per step and closes with the Fatiha success line", () => {
    expect(activationLines(0, "ar")).toEqual([]);
    expect(activationLines(1, "ar")).toEqual(["[ACTIVATE] اقرأ: التحرر من الأمية المعرفية."]);
    const arLines = activationLines(5, "ar");
    expect(arLines).toHaveLength(5);
    expect(arLines.slice(0, 4).every((line) => line.startsWith("[ACTIVATE] "))).toBe(true);
    expect(arLines[4]).toBe(
      "SUCCESS: (الفاتحة) فعلت الاتصال الدائم. النظام جاهز لـ كُن فَيَكُونُ.",
    );
    expect(activationLines(2, "ar")).toHaveLength(2);
    for (const locale of COVENANT.locales) {
      const lines = activationLines(5, locale);
      expect(lines).toHaveLength(5);
      expect(lines.slice(0, 4).every((line) => line.startsWith("[ACTIVATE] "))).toBe(true);
      expect(lines[4]).toMatch(/^SUCCESS: /);
      if (locale === "ar") {
        expect(lines[4]).toContain("كُن فَيَكُونُ");
      } else {
        expect(lines[4]).toContain("Kun Fayakun");
      }
    }
  });

  it("reports a localized status for ready, running and complete", () => {
    expect(genesisStatus(0, "ar")).toBe("جاهز · 0 من 5");
    expect(genesisStatus(2, "ar")).toBe("جارٍ · 2 من 5");
    expect(genesisStatus(5, "ar")).toBe("مكتمل · 5 من 5");
    for (const locale of COVENANT.locales) {
      const copy = genesisCopy(locale);
      expect(copy.statusStep).toContain("{n}");
      expect(genesisStatus(0, locale)).toBe(copy.statusReady);
      expect(genesisStatus(3, locale)).toBe(copy.statusStep.replace("{n}", "3"));
      expect(genesisStatus(5, locale)).toBe(copy.statusComplete);
      expect(genesisStatus(9, locale)).toBe(copy.statusComplete);
    }
  });

  it("points every stage at its cited verse and a working module anchor", () => {
    expect(GENESIS_STAGE_IDS.map((id) => GENESIS_STAGE_ANCHORS[id])).toEqual([
      "#haron",
      "#alignment",
      "#senses",
      "#radar",
      "#values",
    ]);
    for (const locale of COVENANT.locales) {
      for (const stage of genesisStages(locale)) {
        const citation = QURAN[stage.verseKey];
        expect(citation).toBeDefined();
        expect(citation.surah).toBe(stage.surah);
        expect(citation.ayahFrom).toBeGreaterThanOrEqual(1);
        expect(citation.ayahTo).toBeGreaterThanOrEqual(citation.ayahFrom);
        expect(stage.anchor).toBe(GENESIS_STAGE_ANCHORS[stage.id]);
      }
    }
    expect(GENESIS_STAGE_VERSES.alaq).toBe("alaq-opening");
    expect(GENESIS_STAGE_VERSES.fatiha).toBe("fatiha");
    expect(QURAN["alaq-opening"].arabic).toContain("اقْرَأْ بِاسْمِ رَبِّكَ");
    expect(QURAN["qalam-opening"].arabic).toContain("وَالْقَلَمِ");
    expect(QURAN["muzzammil-opening"].arabic).toContain("يَا أَيُّهَا الْمُزَّمِّلُ");
    expect(QURAN["muddaththir-opening"].arabic).toContain("قُمْ فَأَنذِرْ");
    expect(QURAN["fatiha"].arabic).toContain("الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ");
  });

  it("keeps an identical, complete structure across all six locales", () => {
    const baseKeys = keysOf(GENESIS_COPY.ar).sort();
    for (const locale of COVENANT.locales) {
      expect(keysOf(GENESIS_COPY[locale]).sort()).toEqual(baseKeys);
      for (const text of stringsOf(GENESIS_COPY[locale])) {
        expect(text.trim().length).toBeGreaterThan(0);
      }
      expect(GENESIS_COPY[locale].stages.map((stage) => stage.id)).toEqual(GENESIS_STAGE_IDS);
    }
  });
});
