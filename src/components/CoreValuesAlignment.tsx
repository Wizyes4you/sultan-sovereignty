import { useRef, useState, type KeyboardEvent } from "react";
import {
  ArrowUpRight,
  AudioWaveform,
  Crown,
  Globe2,
  HeartHandshake,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { QuranVerse } from "@/components/QuranVerse";
import { COVENANT } from "@/lib/covenant";
import { useLocale } from "@/lib/locale-context";
import {
  PILLAR_ANCHORS,
  PILLAR_CODES,
  PILLARS_PROTOCOL_CODE,
  pillarsCopy,
  type PillarId,
} from "@/lib/pillars";

const PILLAR_ICONS: Record<PillarId, LucideIcon> = {
  shahada: Crown,
  salat: AudioWaveform,
  zakat: HeartHandshake,
  sawm: ShieldCheck,
  hajj: Globe2,
};

export function CoreValuesAlignment() {
  const { locale, dir } = useLocale();
  const copy = pillarsCopy(locale);
  const { pillars } = copy;
  const [selected, setSelected] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const active = pillars[selected] ?? pillars[0];
  const ActiveIcon = PILLAR_ICONS[active.id];

  const moveSelection = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = pillars.length;
    // Arrow keys follow the reading direction, so the RTL Arabic order stays natural.
    const step = dir === "rtl" ? -1 : 1;
    let next: number;
    switch (event.key) {
      case "ArrowRight":
        next = (index + step + count) % count;
        break;
      case "ArrowLeft":
        next = (index - step + count) % count;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = count - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    setSelected(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section
      id="values"
      aria-labelledby="values-title"
      className="sultan-glass mt-4 scroll-mt-8 rounded-3xl p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-xs text-[#f5d27a]">{copy.eyebrow}</p>
          <h2 id="values-title" className="mt-2 text-2xl font-semibold text-balance sm:text-3xl">
            {copy.title}
          </h2>
          <p className="mt-3 text-sm leading-7 text-white/55">{copy.body}</p>
        </div>

        <dl className="w-full shrink-0 space-y-2 text-xs sm:w-auto sm:min-w-64">
          <div className="rounded-xl border border-[#f5d27a]/25 bg-[#f5d27a]/[.06] px-4 py-3">
            <dt className="text-[10px] text-[#f5d27a]/75">{copy.protocolLabel}</dt>
            <dd className="mt-1 font-mono text-[11px] tracking-wide text-[#f5d27a]" dir="ltr">
              {PILLARS_PROTOCOL_CODE} · {COVENANT.mode}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-black/20 px-4 py-2.5">
            <dt className="text-white/45">{copy.statusLabel}</dt>
            <dd className="inline-flex items-center gap-2 text-emerald-200">
              <span
                aria-hidden
                className="size-1.5 rounded-full bg-emerald-300 shadow-[0_0_10px_#34d399]"
              />
              {copy.statusValue}
            </dd>
          </div>
        </dl>
      </div>

      <div
        role="tablist"
        aria-label={copy.tabsLabel}
        className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-5"
      >
        {pillars.map((pillar, index) => {
          const PillarIcon = PILLAR_ICONS[pillar.id];
          const selectedTab = index === selected;
          return (
            <button
              key={pillar.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`pillar-tab-${pillar.id}`}
              aria-selected={selectedTab}
              aria-controls="pillar-panel"
              tabIndex={selectedTab ? 0 : -1}
              onClick={() => setSelected(index)}
              onKeyDown={(event) => moveSelection(event, index)}
              className={`relative rounded-2xl border p-4 text-start transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d27a] ${
                selectedTab
                  ? "border-[#f5d27a]/60 bg-[#f5d27a]/[.1]"
                  : "border-white/10 bg-black/15 hover:border-white/25"
              }`}
            >
              <span className="flex items-center justify-between gap-2">
                <PillarIcon
                  aria-hidden
                  className={`size-4 ${selectedTab ? "text-[#f5d27a]" : "text-white/45"}`}
                />
                <span
                  aria-hidden
                  className={`size-1.5 rounded-full ${
                    selectedTab ? "bg-[#f5d27a] shadow-[0_0_10px_#f5d27a]" : "bg-white/20"
                  }`}
                />
              </span>
              <span
                className={`mt-4 block text-base font-medium ${
                  selectedTab ? "text-[#f5d27a]" : ""
                }`}
              >
                {pillar.name}
              </span>
              <span className="mt-1 block text-[11px] leading-4 text-white/45">
                {pillar.domain}
              </span>
            </button>
          );
        })}
      </div>

      <div
        id="pillar-panel"
        role="tabpanel"
        aria-labelledby={`pillar-tab-${active.id}`}
        className="mt-3 grid gap-6 rounded-2xl border border-[#f5d27a]/25 bg-black/25 p-5 sm:p-6 lg:grid-cols-[1.15fr_.85fr]"
      >
        <div>
          <p
            className="font-mono text-[10px] uppercase tracking-[.2em] text-[#f5d27a]/70"
            dir="ltr"
          >
            {PILLAR_CODES[active.id]}
          </p>
          <h3 className="mt-2 text-2xl font-semibold sm:text-3xl">
            <span className="sultan-gold-text">{active.name}</span>
          </h3>
          <p className="mt-1 text-sm font-medium text-[#f5d27a]">{active.domain}</p>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/60">{active.body}</p>
        </div>

        <div className="flex flex-col justify-between gap-5 rounded-xl border border-white/10 bg-white/[.03] p-4">
          <div>
            <p className="text-[10px] tracking-[.18em] text-white/40">{copy.proofLabel}</p>
            <p className="mt-2 flex items-start gap-2 text-sm font-medium leading-6 text-white/80">
              <ActiveIcon aria-hidden className="mt-1 size-4 shrink-0 text-[#f5d27a]" />
              {active.proof}
            </p>
          </div>
          <Button asChild className="sultan-gold-btn w-full rounded-lg">
            <a href={PILLAR_ANCHORS[active.id]}>
              {active.linkLabel}
              <ArrowUpRight aria-hidden className={dir === "rtl" ? "-scale-x-100" : undefined} />
            </a>
          </Button>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_.75fr] lg:items-start">
        <div>
          <p className="text-xs text-[#f5d27a]">{copy.verseIntro}</p>
          <QuranVerse id={copy.verseKey} locale={locale} className="mt-2" />
        </div>
        <p className="text-[11px] leading-6 text-white/45">{copy.note}</p>
      </div>
    </section>
  );
}
