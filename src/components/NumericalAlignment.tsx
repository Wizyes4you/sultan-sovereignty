import { useLocale } from "@/lib/locale-context";
import { NUMERALS, sovereignCopy } from "@/lib/sovereign";

const MODULE_TILES = Array.from({ length: NUMERALS.modules }, (_, index) => index);
const ROW_END = NUMERALS.modulesPerScroll - 1;

export function NumericalAlignment() {
  const { locale } = useLocale();
  const alignment = sovereignCopy(locale).alignment;

  return (
    <section
      id="alignment"
      aria-labelledby="alignment-title"
      className="sultan-glass mt-4 scroll-mt-8 rounded-3xl p-6 sm:p-8"
    >
      <div className="grid gap-8 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
        <div>
          <p className="text-xs text-[#f5d27a]">{alignment.eyebrow}</p>
          <h2 id="alignment-title" className="mt-2 text-2xl font-semibold text-balance sm:text-3xl">
            {alignment.title}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-white/55">{alignment.body}</p>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/10 bg-black/15 p-4">
              <p className="font-mono text-3xl font-semibold leading-none text-[#f5d27a]" dir="ltr">
                {alignment.scrollsValue}
              </p>
              <p className="mt-2 text-xs text-white/50">{alignment.scrollsLabel}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/15 p-4">
              <p className="font-mono text-3xl font-semibold leading-none text-[#f5d27a]" dir="ltr">
                {alignment.modulesValue}
              </p>
              <p className="mt-2 text-xs text-white/50">{alignment.modulesLabel}</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#f5d27a]/25 bg-black/25 p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-white/70">{alignment.matrixTitle}</p>
              <p className="mt-1 text-[10px] text-white/40">{alignment.matrixNote}</p>
            </div>
            <span
              className="rounded-md border border-[#f5d27a]/25 bg-[#f5d27a]/[.08] px-2 py-1 font-mono text-[10px] text-[#f5d27a]"
              dir="ltr"
            >
              {NUMERALS.scrolls} × {NUMERALS.modulesPerScroll} = {NUMERALS.modules}
            </span>
          </div>

          <div
            role="img"
            aria-label={alignment.matrixLabel}
            className="mt-4 grid grid-cols-6 gap-x-1 gap-y-1.5"
            dir="ltr"
          >
            {MODULE_TILES.map((module) => (
              <span
                key={module}
                aria-hidden
                className={`h-1.5 rounded-full ${
                  module % NUMERALS.modulesPerScroll === ROW_END
                    ? "bg-[#f5d27a]/75"
                    : "bg-[#f5d27a]/20"
                }`}
              />
            ))}
          </div>

          <div className="mt-5 rounded-2xl border border-[#f5d27a]/25 bg-[#f5d27a]/[.06] p-4">
            <p className="text-[10px] tracking-[.18em] text-[#f5d27a]/80">{alignment.keyLabel}</p>
            <div className="mt-2 flex flex-wrap items-end justify-between gap-2">
              <p
                className="sultan-gold-text font-mono text-3xl font-semibold tracking-wide sm:text-4xl"
                dir="ltr"
              >
                {alignment.keyValue}
              </p>
              <p className="font-mono text-xs text-white/50" dir="ltr">
                {alignment.keyNote}
              </p>
            </div>
          </div>

          <p className="mt-3 text-[11px] leading-5 text-white/40">{alignment.moduleNote}</p>
        </div>
      </div>
    </section>
  );
}
