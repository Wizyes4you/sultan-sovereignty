import { describe, expect, it } from "vitest";
import { COVENANT, LOCALES, dirFor, isLocale, localeMeta } from "../covenant";
import { COPY } from "../i18n";
import { LEGAL_COPY } from "../legal";
import { analyzeText } from "../haron";
import {
  QURAN,
  QURAN_LIST,
  citationRange,
  citationRef,
  hasValidReference,
  normalizeDigits,
  parseReferences,
  verseDisplayText,
} from "../quran";

describe("covenant directive", () => {
  it("pins mode, primary language, support layer, and locked terms", () => {
    expect(COVENANT.mode).toBe("KUN_FAYAKUN_YAS");
    expect(COVENANT.primaryLanguage).toBe("ar");
    expect(COVENANT.primaryLanguageName).toBe("ar-Mubin");
    expect(COVENANT.supportLayer).toBe("Haron-Clarity-Verify");
    expect(COVENANT.lockedTerms).toEqual({ brand: "سلطان", key: "يس" });
    expect(COVENANT.quranCitationRequired).toBe(true);
    expect(COVENANT.rtlForArabic).toBe(true);
  });

  it("ships exactly six locales with RTL only for Arabic", () => {
    expect([...COVENANT.locales]).toEqual(["ar", "en", "de", "fr", "es", "it"]);
    expect(LOCALES.map((l) => l.code)).toEqual(["ar", "en", "de", "fr", "es", "it"]);
    expect(dirFor("ar")).toBe("rtl");
    for (const locale of ["en", "de", "fr", "es", "it"] as const) {
      expect(dirFor(locale)).toBe("ltr");
    }
    expect(isLocale("de")).toBe(true);
    expect(isLocale("pt")).toBe(false);
    expect(localeMeta("fr").name).toBe("Français");
  });
});

describe("Qur'an citations", () => {
  it("cites every verse in the corpus with valid surah and ayah numbers", () => {
    for (const citation of QURAN_LIST) {
      expect(citation.surah).toBeGreaterThanOrEqual(1);
      expect(citation.surah).toBeLessThanOrEqual(114);
      expect(citation.ayahFrom).toBeGreaterThanOrEqual(1);
      expect(citation.ayahTo).toBeGreaterThanOrEqual(citation.ayahFrom);
      expect(citation.ayahTo).toBeLessThanOrEqual(286);
      expect(citation.arabic.trim().length).toBeGreaterThan(10);
      for (const locale of COVENANT.locales) {
        expect(citation.meaning[locale].trim().length).toBeGreaterThan(10);
        expect(citation.surahName[locale].trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("anchors the mode and support layer in their verses", () => {
    expect(QURAN["kun-fayakun"].surah).toBe(36);
    expect(QURAN["kun-fayakun"].ayahFrom).toBe(82);
    expect(QURAN["kun-fayakun"].arabic).toContain("كُن فَيَكُونُ");
    expect(QURAN["yaseen-opening"].surah).toBe(36);
    expect(QURAN["yaseen-opening"].ayahFrom).toBe(1);
    expect(QURAN["clarity"].surah).toBe(20);
    expect(citationRange(QURAN["clarity"])).toBe("20:25-28");
    expect(QURAN["tabayyanu"].surah).toBe(49);
    expect(QURAN["tabayyanu"].ayahFrom).toBe(6);
    expect(QURAN["zakah"].surah).toBe(2);
    expect(QURAN["zakah"].ayahFrom).toBe(110);
  });

  it("formats references per locale, including Arabic surah names", () => {
    expect(citationRef(QURAN["kun-fayakun"], "ar")).toBe("سورة يس، 36:82");
    expect(citationRef(QURAN["kun-fayakun"], "en")).toBe("Ya-Sin 36:82");
    expect(citationRef(QURAN["clarity"], "de")).toBe("Ta-Ha 20:25-28");
  });

  it("strips waqf marks for display and splits multi-ayah verses per line", () => {
    for (const citation of QURAN_LIST) {
      const display = verseDisplayText(citation);
      expect(display).not.toMatch(/[\u06D6-\u06ED]/);
      expect(display.length).toBeGreaterThan(10);
    }
    const clarity = verseDisplayText(QURAN.clarity);
    expect(clarity.split("\n")).toHaveLength(4);
    expect(clarity).toContain("يَفْقَهُوا قَوْلِي");
    expect(verseDisplayText(QURAN["kun-fayakun"])).toContain("كُن فَيَكُونُ");
  });

  it("parses Arabic-Indic digits and validates reference ranges", () => {
    expect(normalizeDigits("٣٦:٨٢")).toBe("36:82");
    const refs = parseReferences("﴿كُن فَيَكُونُ﴾ — يس ٣٦:٨٢");
    expect(refs).toHaveLength(1);
    expect(refs[0]).toMatchObject({ surah: 36, ayahFrom: 82, ayahTo: 82, valid: true });
    expect(hasValidReference("يس 36:82")).toBe(true);
    expect(hasValidReference("سورة 115:1")).toBe(false);
    expect(hasValidReference("طه 20:28-25")).toBe(false);
    expect(hasValidReference("بلا مرجع")).toBe(false);
  });
});

describe("localized copy", () => {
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

  it("has the same complete structure in all six locales", () => {
    const baseKeys = keysOf(COPY.ar).sort();
    for (const locale of COVENANT.locales) {
      expect(keysOf(COPY[locale]).sort()).toEqual(baseKeys);
    }
  });

  it("never leaves a localized string empty", () => {
    for (const locale of COVENANT.locales) {
      for (const text of stringsOf(COPY[locale])) {
        expect(text.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("keeps array lengths aligned with the Arabic source", () => {
    for (const locale of COVENANT.locales) {
      expect(COPY[locale].gates.items).toHaveLength(3);
      expect(COPY[locale].senses.items).toHaveLength(7);
      expect(COPY[locale].wealth.stats).toHaveLength(4);
    }
  });

  it("preserves the locked terms in every locale", () => {
    for (const locale of COVENANT.locales) {
      const copy = COPY[locale];
      expect(copy.hero.lockedBody).toContain(COVENANT.lockedTerms.brand);
      expect(copy.hero.lockedBody).toContain(COVENANT.lockedTerms.key);
      expect(copy.support.analyzer.lockedNote).toContain(COVENANT.lockedTerms.brand);
      expect(copy.support.analyzer.lockedNote).toContain(COVENANT.lockedTerms.key);
      expect(copy.footer.line1).toContain(COVENANT.lockedTerms.brand);
      expect(copy.footer.line2).toContain(COVENANT.lockedTerms.key);
      // The brand itself is never translated in the header contract.
      expect(COPY[locale].meta.title.length).toBeGreaterThan(0);
    }
  });

  it("points every mapped verse to an existing citation", () => {
    for (const locale of COVENANT.locales) {
      const copy = COPY[locale];
      for (const id of [
        copy.hero.verseKey,
        copy.senses.verseKey,
        copy.wealth.verseKey,
        copy.payment.verseKey,
        copy.support.clarityVerse,
        copy.support.verifyVerse,
      ]) {
        expect(QURAN[id]).toBeDefined();
      }
    }
  });

  it("localizes both legal documents in all six locales", () => {
    for (const locale of COVENANT.locales) {
      const legal = LEGAL_COPY[locale];
      expect(legal.privacy.sections).toHaveLength(7);
      expect(legal.terms.sections).toHaveLength(8);
      for (const text of stringsOf(legal)) {
        expect(text.trim().length).toBeGreaterThan(0);
      }
      expect(legal.verseNote).toContain(":");
    }
  });
});

describe("Haron clarity & verify analyzer", () => {
  it("returns an empty review report for blank input", () => {
    const report = analyzeText("   ");
    expect(report.score).toBe(0);
    expect(report.verdict).toBe("review");
    expect(report.findings).toEqual([]);
  });

  it("passes a short, clear text that keeps the locked terms", () => {
    const report = analyzeText("سلطان منظومة واضحة. مفتاحها يس.");
    expect(report.verdict).toBe("pass");
    expect(report.score).toBe(100);
    expect(report.findings.find((f) => f.code === "clarity-pass")).toBeDefined();
    expect(report.findings.find((f) => f.code === "locked-pass")).toBeDefined();
    expect(report.findings.find((f) => f.code === "citation-none")).toBeDefined();
  });

  it("does not treat 'يس' inside another word as the locked key", () => {
    const report = analyzeText("ليس هذا نصا واضحا.");
    expect(report.findings.find((f) => f.code === "locked-none")).toBeDefined();
  });

  it("requires a surah:ayah reference whenever a verse is quoted", () => {
    const missing = analyzeText("قال تعالى ﴿كُن فَيَكُونُ﴾");
    expect(missing.verdict).toBe("review");
    expect(missing.findings.find((f) => f.code === "citation-missing")?.severity).toBe("fail");
    expect(missing.score).toBeLessThan(70);

    const cited = analyzeText("﴿كُن فَيَكُونُ﴾ — يس 36:82. سلطان منظومة واضحة.");
    expect(cited.verdict).toBe("pass");
    expect(cited.findings.find((f) => f.code === "citation-pass")).toBeDefined();
  });

  it("accepts Arabic-Indic reference digits", () => {
    const report = analyzeText("﴿كُن فَيَكُونُ﴾ — يس ٣٦:٨٢");
    expect(report.findings.find((f) => f.code === "citation-pass")).toBeDefined();
  });

  it("rejects out-of-range references", () => {
    const report = analyzeText("قال تعالى ﴿كُن فَيَكُونُ﴾ (115:1)");
    expect(report.verdict).toBe("review");
    expect(report.findings.find((f) => f.code === "citation-invalid")?.severity).toBe("fail");
  });

  it("flags transliterated terms that replace the locked forms", () => {
    const latinBrand = analyzeText("Sultan is a clear system. Its key is Yaseen.");
    const locked = latinBrand.findings.find((f) => f.code === "locked-warn");
    expect(locked).toBeDefined();
    expect(locked?.detail).toContain("سلطان");
    expect(locked?.detail).toContain("يس");
  });

  it("warns on long sentences and hedging words", () => {
    const longSentence = Array.from({ length: 34 }, () => "كلمة").join(" ") + ".";
    const single = analyzeText(longSentence);
    expect(single.findings.find((f) => f.code === "clarity-warn")).toBeDefined();
    expect(single.stats.longSentences).toBe(1);

    const double = analyzeText(`${longSentence} ${longSentence}`);
    expect(double.findings.find((f) => f.code === "clarity-fail")?.severity).toBe("fail");

    const hedged = analyzeText("ربما تكون النتيجة واضحة.");
    expect(hedged.findings.find((f) => f.code === "hedging-warn")).toBeDefined();
    expect(hedged.score).toBeLessThan(100);
  });
});
