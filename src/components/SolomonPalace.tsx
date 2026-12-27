import { Eye, Waves } from "lucide-react";
import { QuranVerse } from "@/components/QuranVerse";
import { YaseenSeal } from "@/components/YaseenSeal";
import { COVENANT } from "@/lib/covenant";
import { useLocale } from "@/lib/locale-context";
import { sovereignCopy } from "@/lib/sovereign";

export function SolomonPalace() {
  const { locale, copy } = useLocale();
  const { hero, senses } = copy;
  const { palace } = sovereignCopy(locale);

  return (
    <div id="palace" className="relative mx-auto w-full max-w-[430px] scroll-mt-28">
      <div className="relative overflow-hidden rounded-[2.5rem] border border-[#f5d27a]/25 bg-gradient-to-b from-white/[.08] via-white/[.03] to-transparent p-5 shadow-[0_40px_100px_-30px_rgba(167,139,250,.45)] backdrop-blur-2xl sm:p-6">
        <div className="flex items-center justify-between gap-3 text-[10px]">
          <span className="text-[#f5d27a]">{palace.eyebrow}</span>
          <span
            className="rounded-md border border-[#f5d27a]/25 bg-[#f5d27a]/[.08] px-2 py-0.5 font-mono text-[#f5d27a]"
            dir="ltr"
          >
            {hero.orbit}
          </span>
        </div>

        <div
          role="group"
          aria-label={`${COVENANT.lockedTerms.key} — ${palace.sealCaption}`}
          className="relative mx-auto mt-5 aspect-square w-full max-w-[310px]"
        >
          <span
            aria-hidden
            className="sultan-spin-slow absolute inset-0 rounded-full border border-dashed border-[#f5d27a]/25"
          />
          <span
            aria-hidden
            className="sultan-spin-slow absolute inset-[10%] rounded-full border border-[#a78bfa]/30"
            style={{ animationDirection: "reverse" }}
          />
          <span
            aria-hidden
            className="absolute inset-[16%] rounded-full border border-[#f5d27a]/15"
          />
          <YaseenSeal
            caption={palace.sealCaption}
            hint={palace.sealHint}
            pulseUnit={palace.pulseUnit}
          />
        </div>

        <div className="mt-6">
          <p className="mb-2 flex items-center gap-2 text-[10px] tracking-[.18em] text-[#f5d27a]/80">
            <span aria-hidden className="h-px w-4 bg-[#f5d27a]/50" />
            {palace.coreLabel}
          </p>
          <QuranVerse id={palace.verseKey} locale={locale} showMeaning={false} />
        </div>
      </div>

      <ul className="mt-3 grid grid-cols-3 gap-2 text-[10px] text-white/55">
        <li className="rounded-xl border border-white/10 bg-white/[.04] px-3 py-2 backdrop-blur">
          <span className="block text-2xl font-semibold leading-none text-[#f5d27a]" dir="ltr">
            {hero.orbit}
          </span>
          <span className="mt-1 block">{senses.activated}</span>
        </li>
        <li className="rounded-xl border border-white/10 bg-white/[.04] px-3 py-2 backdrop-blur">
          <Eye aria-hidden className="size-3 text-[#f5d27a]" />
          <span className="mt-1 block">{hero.chipHudhudLabel}</span>
          <span className="block text-white/85">{hero.chipHudhudStatus}</span>
        </li>
        <li className="rounded-xl border border-white/10 bg-white/[.04] px-3 py-2 backdrop-blur">
          <Waves aria-hidden className="size-3 text-[#f5d27a]" />
          <span className="mt-1 block">{hero.chipRaghadanLabel}</span>
          <span className="block text-white/85">{hero.chipRaghadanStatus}</span>
        </li>
      </ul>
    </div>
  );
}
