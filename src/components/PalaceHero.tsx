import { useState } from "react";
import { Activity, ArrowUpRight, LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QuranVerse } from "@/components/QuranVerse";
import { SolomonPalace } from "@/components/SolomonPalace";
import { COVENANT } from "@/lib/covenant";
import { useLocale } from "@/lib/locale-context";

interface PalaceHeroProps {
  error: string | null;
  onDismissError: () => void;
}

export function PalaceHero({ error, onDismissError }: PalaceHeroProps) {
  const { locale, copy } = useLocale();
  const { hero, common } = copy;
  const [constitutionOpen, setConstitutionOpen] = useState(false);

  const scrollToHaron = () => {
    document.getElementById("haron")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      aria-labelledby="hero-title"
      className="grid items-center gap-12 lg:grid-cols-[1.15fr_.85fr]"
    >
      <div>
        <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#f5d27a]/25 bg-[#f5d27a]/[.06] px-3 py-1.5 text-[11px] text-[#f5d27a]">
          <Activity className="size-3" aria-hidden />
          <span>{hero.badge}</span>
          <span className="text-[#f5d27a]/45">·</span>
          <span className="font-mono tracking-wide" dir="ltr">
            {COVENANT.mode}
          </span>
        </div>

        <h1 id="hero-title" className="max-w-3xl">
          <span className="block text-5xl font-semibold leading-[1.1] sm:text-7xl">
            {COVENANT.lockedTerms.brand}
          </span>
          <span className="sultan-gold-text mt-3 block text-3xl font-semibold leading-[1.2] sm:text-5xl">
            {hero.accent}
          </span>
        </h1>

        <p className="mt-6 max-w-xl text-base leading-8 text-white/65 text-pretty">{hero.body}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button className="sultan-gold-btn rounded-lg px-5" onClick={scrollToHaron}>
            {hero.ctaPrimary} <ArrowUpRight data-icon="inline-end" />
          </Button>
          <Button
            variant="outline"
            onClick={() => setConstitutionOpen((open) => !open)}
            aria-expanded={constitutionOpen}
            aria-controls="sultan-covenant"
            className="rounded-lg border-white/15 bg-white/5 text-white hover:bg-white/10"
          >
            {constitutionOpen ? hero.ctaConstitutionClose : hero.ctaConstitutionOpen}
          </Button>
        </div>

        <div
          id="sultan-covenant"
          hidden={!constitutionOpen}
          className="mt-5 max-w-xl rounded-xl border border-[#f5d27a]/20 bg-black/20 p-4 text-sm leading-7 text-white/70"
        >
          <p className="font-medium text-[#f5d27a]">{hero.constitutionTitle}</p>
          <p className="mt-2">{hero.constitutionBody}</p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-white/50">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-[#f5d27a]/25 bg-[#f5d27a]/[.06] px-2.5 py-1 text-[#f5d27a]">
            <LockKeyhole aria-hidden className="size-3" />
            {hero.lockedLabel}:
            <strong className="font-semibold">{COVENANT.lockedTerms.brand}</strong>·
            <strong className="font-semibold">{COVENANT.lockedTerms.key}</strong>
          </span>
          <span>{hero.lockedBody}</span>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-4 flex flex-wrap items-center gap-3 text-xs text-rose-300"
          >
            <span>{error}</span>
            <button type="button" className="underline underline-offset-4" onClick={onDismissError}>
              {common.dismiss}
            </button>
          </div>
        )}

        <QuranVerse id={hero.verseKey} locale={locale} className="mt-8 max-w-xl" />
      </div>

      <SolomonPalace />
    </section>
  );
}
