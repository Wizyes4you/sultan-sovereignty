// Canonical operating directive for sultan-sovereignty.vercel.app.
// Every surface (UI copy, API descriptor, tests) reads from this single source.
export const COVENANT = {
  app: "sultan-sovereignty.vercel.app",
  mode: "KUN_FAYAKUN_YAS",
  primaryLanguage: "ar",
  primaryLanguageName: "ar-Mubin",
  supportLayer: "Haron-Clarity-Verify",
  lockedTerms: {
    brand: "سلطان",
    key: "يس",
  },
  locales: ["ar", "en", "de", "fr", "es", "it"],
  quranCitationRequired: true,
  rtlForArabic: true,
} as const;

export type Locale = (typeof COVENANT.locales)[number];
export type TextDirection = "rtl" | "ltr";

export interface LocaleMeta {
  code: Locale;
  name: string;
  englishName: string;
  dir: TextDirection;
}

export const LOCALES: readonly LocaleMeta[] = [
  { code: "ar", name: "العربية المبين", englishName: "Arabic (Mubin)", dir: "rtl" },
  { code: "en", name: "English", englishName: "English", dir: "ltr" },
  { code: "de", name: "Deutsch", englishName: "German", dir: "ltr" },
  { code: "fr", name: "Français", englishName: "French", dir: "ltr" },
  { code: "es", name: "Español", englishName: "Spanish", dir: "ltr" },
  { code: "it", name: "Italiano", englishName: "Italian", dir: "ltr" },
] as const;

export const PRIMARY_LOCALE: Locale = COVENANT.primaryLanguage;
export const DEFAULT_DIRECTION: TextDirection = "rtl";

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (COVENANT.locales as readonly string[]).includes(value);
}

export function dirFor(locale: Locale): TextDirection {
  return COVENANT.rtlForArabic && locale === "ar" ? "rtl" : "ltr";
}

export function localeMeta(locale: Locale): LocaleMeta {
  return LOCALES.find((entry) => entry.code === locale) ?? LOCALES[0];
}
