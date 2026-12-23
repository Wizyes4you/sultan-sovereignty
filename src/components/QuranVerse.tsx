import type { Locale } from "@/lib/covenant";
import { citationRefShort, QURAN, verseDisplayText, type QuranId } from "@/lib/quran";

interface QuranVerseProps {
  id: QuranId;
  locale: Locale;
  showMeaning?: boolean;
  className?: string;
}

export function QuranVerse({ id, locale, showMeaning = true, className = "" }: QuranVerseProps) {
  const citation = QURAN[id];
  const showTranslation = showMeaning && locale !== "ar";

  return (
    <figure className={`rounded-xl border border-[#f5d27a]/20 bg-black/20 px-4 py-3 ${className}`}>
      <blockquote
        className="quran-verse whitespace-pre-line text-start text-[15px] leading-9 text-amber-50"
        lang="ar"
        dir="rtl"
      >
        ﴿ {verseDisplayText(citation)} ﴾
      </blockquote>
      {showTranslation && (
        <p className="mt-2 text-start text-xs leading-6 text-white/60">
          {citation.meaning[locale]}
        </p>
      )}
      <figcaption className="mt-2 flex items-center gap-2 text-[11px] text-[#f5d27a]">
        <span aria-hidden className="h-px w-5 bg-[#f5d27a]/50" />
        <span lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
          {citationRefShort(citation, locale)}
        </span>
      </figcaption>
    </figure>
  );
}
