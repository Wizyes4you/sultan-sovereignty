// Curated Qur'anic citations used across the app.
// Rule (COVENANT.quranCitationRequired): a verse may only appear together with
// its surah and ayah reference. Every entry carries both, in all six locales.
import type { Locale } from "./covenant";

export type QuranId =
  | "yaseen-opening"
  | "kun-fayakun"
  | "badia"
  | "tabayyanu"
  | "clarity"
  | "justice-ihsan"
  | "zakah"
  | "sibghat-allah"
  | "solomon-letter"
  | "kingdom-return";

export interface QuranCitation {
  id: QuranId;
  surah: number;
  surahNameAr: string;
  surahName: Record<Locale, string>;
  ayahFrom: number;
  ayahTo: number;
  arabic: string;
  meaning: Record<Locale, string>;
}

export const SURAH_COUNT = 114;
export const MAX_AYAH = 286;

export const QURAN: Record<QuranId, QuranCitation> = {
  "yaseen-opening": {
    id: "yaseen-opening",
    surah: 36,
    surahNameAr: "يس",
    surahName: {
      ar: "يس",
      en: "Ya-Sin",
      de: "Ya-Sin",
      fr: "Yâ-Sîn",
      es: "Ya-Sin",
      it: "Yā-Sīn",
    },
    ayahFrom: 1,
    ayahTo: 2,
    arabic: "يسٓ ۚ وَالْقُرْآنِ الْحَكِيمِ",
    meaning: {
      ar: "يسٓ ۚ وَالْقُرْآنِ الْحَكِيمِ",
      en: "Yā-Sīn. By the wise Qur’an.",
      de: "Yā-Sīn. Bei dem weisen Qur’an.",
      fr: "Yâ-Sîn. Par le Coran sage.",
      es: "Ya-Sin. Por el Corán sabio.",
      it: "Yā-Sīn. Per il Corano sapiente.",
    },
  },
  "kun-fayakun": {
    id: "kun-fayakun",
    surah: 36,
    surahNameAr: "يس",
    surahName: {
      ar: "يس",
      en: "Ya-Sin",
      de: "Ya-Sin",
      fr: "Yâ-Sîn",
      es: "Ya-Sin",
      it: "Yā-Sīn",
    },
    ayahFrom: 82,
    ayahTo: 82,
    arabic: "إِنَّمَا أَمْرُهُ إِذَا أَرَادَ شَيْئًا أَن يَقُولَ لَهُ كُن فَيَكُونُ",
    meaning: {
      ar: "إِنَّمَا أَمْرُهُ إِذَا أَرَادَ شَيْئًا أَن يَقُولَ لَهُ كُن فَيَكُونُ",
      en: "His command is only when He intends a thing that He says to it, “Be,” and it is.",
      de: "Sein Befehl ist nur: Wenn Er eine Sache will, sagt Er zu ihr: „Sei!“ – und sie ist.",
      fr: "Son ordre, lorsqu’Il veut une chose, est de lui dire : « Sois », et elle est.",
      es: "Su mandato, cuando quiere algo, le dice: «Sé», y es.",
      it: "Il Suo comando, quando vuole una cosa, è dirle: «Sii», ed essa è.",
    },
  },
  badia: {
    id: "badia",
    surah: 2,
    surahNameAr: "البقرة",
    surahName: {
      ar: "البقرة",
      en: "Al-Baqarah",
      de: "Al-Baqara",
      fr: "Al-Baqara",
      es: "Al-Baqara",
      it: "Al-Baqara",
    },
    ayahFrom: 117,
    ayahTo: 117,
    arabic:
      "بَدِيعُ السَّمَاوَاتِ وَالْأَرْضِ ۖ وَإِذَا قَضَىٰ أَمْرًا فَإِنَّمَا يَقُولُ لَهُ كُن فَيَكُونُ",
    meaning: {
      ar: "بَدِيعُ السَّمَاوَاتِ وَالْأَرْضِ ۖ وَإِذَا قَضَىٰ أَمْرًا فَإِنَّمَا يَقُولُ لَهُ كُن فَيَكُونُ",
      en: "Originator of the heavens and the earth; when He decrees a matter, He only says to it, “Be,” and it is.",
      de: "Der Schöpfer der Himmel und der Erde; und wenn Er eine Sache beschließt, sagt Er zu ihr nur: „Sei!“ – und sie ist.",
      fr: "Créateur des cieux et de la terre ; lorsqu’Il décide d’une chose, Il lui dit seulement : « Sois », et elle est.",
      es: "Creador de los cielos y la tierra; cuando decreta un asunto, le dice: «Sé», y es.",
      it: "Creatore dei cieli e della terra; quando decreta qualcosa, le dice: «Sii», ed essa è.",
    },
  },
  tabayyanu: {
    id: "tabayyanu",
    surah: 49,
    surahNameAr: "الحجرات",
    surahName: {
      ar: "الحجرات",
      en: "Al-Hujurat",
      de: "Al-Hudschurat",
      fr: "Al-Hujurât",
      es: "Al-Huyurat",
      it: "Al-Hujurat",
    },
    ayahFrom: 6,
    ayahTo: 6,
    arabic:
      "يَا أَيُّهَا الَّذِينَ آمَنُوا إِن جَاءَكُمْ فَاسِقٌ بِنَبَإٍ فَتَبَيَّنُوا أَن تُصِيبُوا قَوْمًا بِجَهَالَةٍ فَتُصْبِحُوا عَلَىٰ مَا فَعَلْتُمْ نَادِمِينَ",
    meaning: {
      ar: "يَا أَيُّهَا الَّذِينَ آمَنُوا إِن جَاءَكُمْ فَاسِقٌ بِنَبَإٍ فَتَبَيَّنُوا أَن تُصِيبُوا قَوْمًا بِجَهَالَةٍ فَتُصْبِحُوا عَلَىٰ مَا فَعَلْتُمْ نَادِمِينَ",
      en: "O you who have believed, if there comes to you a disobedient one with information, investigate, lest you harm a people out of ignorance and become regretful over what you have done.",
      de: "O ihr, die ihr glaubt, wenn ein Frevler euch eine Kunde bringt, so prüft sie genau, damit ihr nicht Menschen in Unwissenheit Schaden zufügt und danach über das, was ihr getan habt, reuevoll werdet.",
      fr: "Ô vous qui avez cru ! Si un pervers vous apporte une nouvelle, vérifiez-la, de peur que vous ne causiez du tort à des gens par ignorance, et que vous ne regrettiez ensuite ce que vous avez fait.",
      es: "¡Oh, creyentes! Si un perverso os trae una noticia, verificadla, no sea que causéis daño a un pueblo por ignorancia y luego os arrepintáis de lo que habéis hecho.",
      it: "O voi che credete! Se un empio vi porta una notizia, verificatela, affinché non facciate del male a un popolo per ignoranza e poi vi pentiate di ciò che avete fatto.",
    },
  },
  clarity: {
    id: "clarity",
    surah: 20,
    surahNameAr: "طه",
    surahName: {
      ar: "طه",
      en: "Ta-Ha",
      de: "Ta-Ha",
      fr: "Tâ-Hâ",
      es: "Ta-Ha",
      it: "Ta-Ha",
    },
    ayahFrom: 25,
    ayahTo: 28,
    arabic:
      "قَالَ رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي ۝ وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي ۝ يَفْقَهُوا قَوْلِي",
    meaning: {
      ar: "قَالَ رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي ۝ وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي ۝ يَفْقَهُوا قَوْلِي",
      en: "He said, “My Lord, expand for me my breast and ease for me my task and untie the knot from my tongue that they may understand my speech.”",
      de: "Er sagte: „Mein Herr, weite mir meine Brust, und erleichtere mir meine Aufgabe, und löse den Knoten von meiner Zunge, damit sie meine Worte verstehen.“",
      fr: "Il dit : « Seigneur, ouvre-moi ma poitrine, facilite-moi ma tâche et dénoue un nœud de ma langue, afin qu’ils comprennent mes paroles. »",
      es: "Dijo: «Señor mío, expande mi pecho, facilítame mi tarea y desata el nudo de mi lengua para que entiendan mis palabras.»",
      it: "Disse: «Signore, apri il mio petto, rendimi facile il mio compito e sciogli il nodo dalla mia lingua, affinché comprendano le mie parole.»",
    },
  },
  "justice-ihsan": {
    id: "justice-ihsan",
    surah: 16,
    surahNameAr: "النحل",
    surahName: {
      ar: "النحل",
      en: "An-Nahl",
      de: "An-Nahl",
      fr: "An-Nahl",
      es: "An-Nahl",
      it: "An-Nahl",
    },
    ayahFrom: 90,
    ayahTo: 90,
    arabic:
      "إِنَّ اللَّهَ يَأْمُرُ بِالْعَدْلِ وَالْإِحْسَانِ وَإِيتَاءِ ذِي الْقُرْبَىٰ وَيَنْهَىٰ عَنِ الْفَحْشَاءِ وَالْمُنكَرِ وَالْبَغْيِ ۚ يَعِظُكُمْ لَعَلَّكُمْ تَذَكَّرُونَ",
    meaning: {
      ar: "إِنَّ اللَّهَ يَأْمُرُ بِالْعَدْلِ وَالْإِحْسَانِ وَإِيتَاءِ ذِي الْقُرْبَىٰ وَيَنْهَىٰ عَنِ الْفَحْشَاءِ وَالْمُنكَرِ وَالْبَغْيِ ۚ يَعِظُكُمْ لَعَلَّكُمْ تَذَكَّرُونَ",
      en: "Indeed, Allah orders justice and good conduct and giving to relatives and forbids immorality and bad conduct and oppression. He admonishes you that perhaps you will be reminded.",
      de: "Gewiss, Allah gebietet Gerechtigkeit, gutes Handeln und das Geben an die Verwandten, und Er verbietet Unsittlichkeit, übles Handeln und Unterdrückung. Er ermahnt euch, damit ihr euch erinnern mögt.",
      fr: "Allah ordonne la justice, la bienfaisance et le don aux proches, et interdit l’indécence, le mal et l’oppression. Il vous exhorte afin que vous vous souveniez.",
      es: "Ciertamente, Allah ordena la justicia, el buen obrar y dar a los parientes, y prohíbe la inmoralidad, el mal y la opresión. Os exhorta para que reflexionéis.",
      it: "In verità, Allah ordina la giustizia, il buon agire e il dare ai parenti, e proibisce l’indecenza, il male e l’oppressione. Vi esorta affinché possiate ricordare.",
    },
  },
  zakah: {
    id: "zakah",
    surah: 2,
    surahNameAr: "البقرة",
    surahName: {
      ar: "البقرة",
      en: "Al-Baqarah",
      de: "Al-Baqara",
      fr: "Al-Baqara",
      es: "Al-Baqara",
      it: "Al-Baqara",
    },
    ayahFrom: 110,
    ayahTo: 110,
    arabic:
      "وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ ۚ وَمَا تُقَدِّمُوا لِأَنفُسِكُم مِّنْ خَيْرٍ تَجِدُوهُ عِندَ اللَّهِ ۚ إِنَّ اللَّهَ بِمَا تَعْمَلُونَ بَصِيرٌ",
    meaning: {
      ar: "وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ ۚ وَمَا تُقَدِّمُوا لِأَنفُسِكُم مِّنْ خَيْرٍ تَجِدُوهُ عِندَ اللَّهِ ۚ إِنَّ اللَّهَ بِمَا تَعْمَلُونَ بَصِيرٌ",
      en: "And establish prayer and give zakah; whatever good you put forward for yourselves, you will find it with Allah. Indeed, Allah sees what you do.",
      de: "Und verrichtet das Gebet und entrichtet die Zakah; und was ihr an Gutem für euch vorausschickt, werdet ihr bei Allah finden. Gewiss, Allah sieht, was ihr tut.",
      fr: "Et accomplissez la prière et acquittez la zakât ; tout le bien que vous avancez pour vous-mêmes, vous le retrouverez auprès d’Allah. Allah voit ce que vous faites.",
      es: "Y estableced la oración y dad la zakah; todo el bien que adelantéis para vosotros mismos lo encontraréis junto a Allah. Allah ve lo que hacéis.",
      it: "E stabilite la preghiera e date la zakāh; tutto il bene che avrete anticipato per voi stessi lo ritroverete presso Allah. Allah vede ciò che fate.",
    },
  },
  "sibghat-allah": {
    id: "sibghat-allah",
    surah: 2,
    surahNameAr: "البقرة",
    surahName: {
      ar: "البقرة",
      en: "Al-Baqarah",
      de: "Al-Baqara",
      fr: "Al-Baqara",
      es: "Al-Baqara",
      it: "Al-Baqara",
    },
    ayahFrom: 138,
    ayahTo: 138,
    arabic: "صِبْغَةَ اللَّهِ ۖ وَمَنْ أَحْسَنُ مِنَ اللَّهِ صِبْغَةً ۖ وَنَحْنُ لَهُ عَابِدُونَ",
    meaning: {
      ar: "صِبْغَةَ اللَّهِ ۖ وَمَنْ أَحْسَنُ مِنَ اللَّهِ صِبْغَةً ۖ وَنَحْنُ لَهُ عَابِدُونَ",
      en: "[Our religion is] the coloring of Allah, and who is better than Allah in coloring? And we worship Him [alone].",
      de: "Die Färbung Allahs! Und wer ist besser im Färben als Allah? Und wir dienen Ihm.",
      fr: "La teinture d’Allah ! Et qui est meilleur qu’Allah pour teindre ? Et nous sommes Ses adorateurs.",
      es: "¡El teñido de Allah! ¿Y quién es mejor que Allah para teñir? Y a Él adoramos.",
      it: "Il battesimo di Allah! E chi è migliore di Allah nel battezzare? E noi Lo adoriamo.",
    },
  },
  "solomon-letter": {
    id: "solomon-letter",
    surah: 27,
    surahNameAr: "النمل",
    surahName: {
      ar: "النمل",
      en: "An-Naml",
      de: "An-Naml",
      fr: "An-Naml",
      es: "An-Naml",
      it: "An-Naml",
    },
    ayahFrom: 30,
    ayahTo: 30,
    arabic: "إِنَّهُ مِن سُلَيْمَانَ وَإِنَّهُ بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    meaning: {
      ar: "إِنَّهُ مِن سُلَيْمَانَ وَإِنَّهُ بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
      en: "Indeed, it is from Solomon, and indeed, it is: In the name of Allah, the Entirely Merciful, the Especially Merciful.",
      de: "Gewiss, er ist von Salomo, und gewiss, er lautet: Im Namen Allahs, des Allerbarmers, des Barmherzigen.",
      fr: "Il est de Salomon, et il est : Au nom d’Allah, le Tout Miséricordieux, le Très Miséricordieux.",
      es: "Es de Salomón, y dice: En el nombre de Allah, el Compasivo, el Misericordioso.",
      it: "È da Salomone, ed è: Nel nome di Allah, il Compassionevole, il Misericordioso.",
    },
  },
  "kingdom-return": {
    id: "kingdom-return",
    surah: 36,
    surahNameAr: "يس",
    surahName: {
      ar: "يس",
      en: "Ya-Sin",
      de: "Ya-Sin",
      fr: "Yâ-Sîn",
      es: "Ya-Sin",
      it: "Yā-Sīn",
    },
    ayahFrom: 83,
    ayahTo: 83,
    arabic: "فَسُبْحَانَ الَّذِي بِيَدِهِ مَلَكُوتُ كُلِّ شَيْءٍ وَإِلَيْهِ تُرْجَعُونَ",
    meaning: {
      ar: "فَسُبْحَانَ الَّذِي بِيَدِهِ مَلَكُوتُ كُلِّ شَيْءٍ وَإِلَيْهِ تُرْجَعُونَ",
      en: "So exalted is He in whose hand is the realm of all things, and to Him you will be returned.",
      de: "Preis sei Dem, in Dessen Hand das Herrschaftsreich aller Dinge ist, und zu Ihm werdet ihr zurückgebracht.",
      fr: "Glorifié soit Celui dans la main de qui est la royauté de toute chose, et c’est vers Lui que vous serez ramenés.",
      es: "Glorificado sea Aquel en cuya mano está el dominio de todas las cosas, y a Él seréis devueltos.",
      it: "Sia glorificato Colui nella cui mano è il regno di ogni cosa, e a Lui sarete ricondotti.",
    },
  },
};

export const QURAN_LIST: readonly QuranCitation[] = Object.values(QURAN);

// Mushaf waqf/annotation signs are not covered by every Arabic webfont, so they
// are dropped at render time; end-of-ayah marks (۝) become line breaks so each
// ayah of a multi-ayah citation stays distinct.
const WAQF_MARKS = /[\u0610-\u061A\u06D6-\u06DC\u06DF-\u06E8\u06EA-\u06ED]/g;

export function verseDisplayText(citation: QuranCitation): string {
  return citation.arabic
    .replace(/\u06DD/g, "\n")
    .replace(/\u06DE/g, " · ")
    .replace(WAQF_MARKS, "")
    .replace(/[ \t]{2,}/g, " ")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .join("\n");
}

export function citationRange(citation: QuranCitation): string {
  return citation.ayahFrom === citation.ayahTo
    ? `${citation.surah}:${citation.ayahFrom}`
    : `${citation.surah}:${citation.ayahFrom}-${citation.ayahTo}`;
}

export function citationRef(citation: QuranCitation, locale: Locale): string {
  const range = citationRange(citation);
  if (locale === "ar") return `سورة ${citation.surahNameAr}، ${range}`;
  return `${citation.surahName[locale]} ${range}`;
}

export function citationRefShort(citation: QuranCitation, locale: Locale): string {
  const name = locale === "ar" ? citation.surahNameAr : citation.surahName[locale];
  return `${name} ${citationRange(citation)}`;
}

export interface ParsedReference {
  raw: string;
  surah: number;
  ayahFrom: number;
  ayahTo: number;
  valid: boolean;
}

const ARABIC_INDIC_DIGITS: Record<string, string> = {
  "٠": "0",
  "١": "1",
  "٢": "2",
  "٣": "3",
  "٤": "4",
  "٥": "5",
  "٦": "6",
  "٧": "7",
  "٨": "8",
  "٩": "9",
  "۰": "0",
  "۱": "1",
  "۲": "2",
  "۳": "3",
  "۴": "4",
  "۵": "5",
  "۶": "6",
  "۷": "7",
  "۸": "8",
  "۹": "9",
};

export function normalizeDigits(input: string): string {
  return input.replace(/[٠-٩۰-۹]/g, (digit) => ARABIC_INDIC_DIGITS[digit] ?? digit);
}

const REFERENCE_PATTERN = /(\d{1,3})\s*[:：]\s*(\d{1,3})(?:\s*[-–—]\s*(\d{1,3}))?/g;

export function parseReferences(input: string): ParsedReference[] {
  const text = normalizeDigits(input);
  const found: ParsedReference[] = [];
  for (const match of text.matchAll(REFERENCE_PATTERN)) {
    const surah = Number(match[1]);
    const ayahFrom = Number(match[2]);
    const ayahTo = match[3] ? Number(match[3]) : ayahFrom;
    const valid =
      surah >= 1 &&
      surah <= SURAH_COUNT &&
      ayahFrom >= 1 &&
      ayahFrom <= MAX_AYAH &&
      ayahTo >= ayahFrom &&
      ayahTo <= MAX_AYAH;
    found.push({ raw: match[0], surah, ayahFrom, ayahTo, valid });
  }
  return found;
}

export function hasValidReference(input: string): boolean {
  const refs = parseReferences(input);
  return refs.length > 0 && refs.every((ref) => ref.valid);
}
