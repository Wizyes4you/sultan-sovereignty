// Haron-Clarity-Verify support layer.
// Deterministic, client-side check of any text against Sultan's content rules:
// clear sentences, preserved locked terms (سلطان · يس), and a Qur'anic reference
// whenever a verse is quoted (COVENANT.quranCitationRequired).
import { COVENANT } from "./covenant";
import { normalizeDigits, parseReferences, QURAN_LIST } from "./quran";

export type FindingSeverity = "pass" | "warn" | "fail" | "info";

export type FindingCode =
  | "clarity-pass"
  | "clarity-warn"
  | "clarity-fail"
  | "citation-pass"
  | "citation-none"
  | "citation-missing"
  | "citation-invalid"
  | "locked-pass"
  | "locked-warn"
  | "locked-none"
  | "hedging-pass"
  | "hedging-warn";

export interface HaronFinding {
  code: FindingCode;
  severity: FindingSeverity;
  detail?: string;
}

export interface HaronStats {
  sentences: number;
  words: number;
  avgWords: number;
  longSentences: number;
}

export interface HaronReport {
  score: number;
  verdict: "pass" | "review";
  findings: HaronFinding[];
  stats: HaronStats;
}

export const AVG_WORDS_LIMIT = 20;
export const LONG_SENTENCE_WORDS = 30;
export const PASS_SCORE = 70;

const DIACRITICS = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g;

function stripMarks(input: string): string {
  return normalizeDigits(input)
    .replace(DIACRITICS, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/[ىی]/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/\s+/g, " ")
    .trim();
}

// Waqf signs are combining marks, so the class is built from escapes to avoid
// no-misleading-character-class false positives.
const WAQF_OR_STOP = new RegExp("[\\u06D6-\\u06DD.]+");

const QURAN_MARKERS: readonly string[] = [
  ...QURAN_LIST.flatMap((citation) =>
    stripMarks(citation.arabic)
      .split(WAQF_OR_STOP)
      .map((part) => part.trim())
      .filter((part) => part.split(" ").length >= 3),
  ),
  "كن فيكون",
  "والقران الحكيم",
  "انما امره",
  "فتبينوا",
  "ان الله يامر بالعدل",
  "اشرح لي صدري",
  "يسر لي امري",
  "يفقهوا قولي",
  "بديع السماوات",
];

const SCRIPTURE_HINTS: readonly string[] = [
  "﴿",
  "﴾",
  "قال تعالى",
  "قال الله",
  "القران",
  "القرءان",
  "quran",
  "qur'an",
  "qur’an",
  "koran",
  "coran",
  "corano",
];

const HEDGES: readonly string[] = [
  "ربما",
  "قد يكون",
  "قد تكون",
  "يُحتمل",
  "يحتمل",
  "تقريبًا",
  "تقريبا",
  "maybe",
  "perhaps",
  "possibly",
  "probably",
  "arguably",
  "vielleicht",
  "möglicherweise",
  "eventuell",
  "peut-être",
  "probablement",
  "quizás",
  "quizas",
  "tal vez",
  "posiblemente",
  "forse",
  "magari",
  "probabilmente",
];

function containsQuranicText(text: string): boolean {
  const stripped = stripMarks(text);
  if (QURAN_MARKERS.some((marker) => stripped.includes(marker))) return true;
  const lower = normalizeDigits(text).toLowerCase();
  return SCRIPTURE_HINTS.some((hint) => lower.includes(hint));
}

function containsStandaloneKey(text: string, key: string): boolean {
  const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[^\\p{L}])${escaped}(?=$|[^\\p{L}])`, "u").test(text);
}

function countOccurrences(haystack: string, needle: string): number {
  if (!needle) return 0;
  let count = 0;
  let index = haystack.indexOf(needle);
  while (index !== -1) {
    count += 1;
    index = haystack.indexOf(needle, index + needle.length);
  }
  return count;
}

function splitSentences(text: string): string[] {
  return text
    .split(/[.!?؟؛;]+|\n+/)
    .map((part) => part.trim())
    .filter((part) => /[\p{L}\p{N}]/u.test(part));
}

function countWords(text: string): number {
  return text.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
}

function emptyReport(): HaronReport {
  return {
    score: 0,
    verdict: "review",
    findings: [],
    stats: { sentences: 0, words: 0, avgWords: 0, longSentences: 0 },
  };
}

export function analyzeText(input: string): HaronReport {
  const text = input.trim();
  if (!text) return emptyReport();

  const findings: HaronFinding[] = [];
  let score = 100;

  const sentences = splitSentences(text);
  const words = countWords(text);
  const sentenceCount = Math.max(sentences.length, 1);
  const avgWords = Math.round((words / sentenceCount) * 10) / 10;
  const longSentences = sentences.filter(
    (sentence) => countWords(sentence) > LONG_SENTENCE_WORDS,
  ).length;

  if (avgWords > AVG_WORDS_LIMIT) {
    score -= Math.min(30, Math.round((avgWords - AVG_WORDS_LIMIT) * 2));
  }
  if (longSentences > 0) {
    score -= Math.min(24, longSentences * 8);
  }

  if (longSentences >= 2) {
    findings.push({ code: "clarity-fail", severity: "fail", detail: String(longSentences) });
  } else if (longSentences >= 1 || avgWords > AVG_WORDS_LIMIT) {
    findings.push({ code: "clarity-warn", severity: "warn", detail: String(longSentences) });
  } else {
    findings.push({ code: "clarity-pass", severity: "pass" });
  }

  const quranic = containsQuranicText(text);
  const references = parseReferences(text);
  if (quranic) {
    if (references.length === 0) {
      findings.push({ code: "citation-missing", severity: "fail" });
      score -= 35;
    } else {
      const invalid = references.filter((ref) => !ref.valid);
      if (invalid.length > 0) {
        findings.push({
          code: "citation-invalid",
          severity: "fail",
          detail: invalid.map((ref) => ref.raw).join(" · "),
        });
        score -= 35;
      } else {
        findings.push({
          code: "citation-pass",
          severity: "pass",
          detail: references.map((ref) => ref.raw).join(" · "),
        });
      }
    }
  } else if (references.length > 0) {
    const invalid = references.filter((ref) => !ref.valid);
    if (invalid.length > 0) {
      findings.push({
        code: "citation-invalid",
        severity: "fail",
        detail: invalid.map((ref) => ref.raw).join(" · "),
      });
      score -= 35;
    } else {
      findings.push({
        code: "citation-pass",
        severity: "pass",
        detail: references.map((ref) => ref.raw).join(" · "),
      });
    }
  } else {
    findings.push({ code: "citation-none", severity: "info" });
  }

  const brand = COVENANT.lockedTerms.brand;
  const key = COVENANT.lockedTerms.key;
  const hasBrand = text.includes(brand);
  const hasKey = containsStandaloneKey(text, key);
  const latinBrand = /(^|[^a-z])sultan(?=$|[^a-z])/i.test(text);
  const latinKey = /(^|[^a-z])(yaseen|yasin|ya-?sin)(?=$|[^a-z])/i.test(text);
  const replacedTerms: string[] = [];
  if (latinBrand && !hasBrand) replacedTerms.push("Sultan → سلطان");
  if (latinKey && !hasKey) replacedTerms.push("Yaseen → يس");

  if (replacedTerms.length > 0) {
    findings.push({ code: "locked-warn", severity: "warn", detail: replacedTerms.join(" · ") });
  } else if (hasBrand || hasKey) {
    findings.push({ code: "locked-pass", severity: "pass" });
  } else {
    findings.push({ code: "locked-none", severity: "info" });
  }

  const lower = normalizeDigits(text).toLowerCase();
  const hedgesFound = HEDGES.filter((hedge) => lower.includes(hedge));
  const hedgeCount = hedgesFound.reduce(
    (total, hedge) => total + countOccurrences(lower, hedge),
    0,
  );
  if (hedgeCount > 0) {
    findings.push({ code: "hedging-warn", severity: "warn", detail: hedgesFound.join(" · ") });
    score -= Math.min(18, hedgeCount * 6);
  } else {
    findings.push({ code: "hedging-pass", severity: "pass" });
  }

  score = Math.max(0, Math.min(100, score));
  const verdict =
    findings.some((finding) => finding.severity === "fail") || score < PASS_SCORE
      ? "review"
      : "pass";

  return {
    score,
    verdict,
    findings,
    stats: { sentences: sentences.length, words, avgWords, longSentences },
  };
}
