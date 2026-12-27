import { useEffect, useState } from "react";
import { Apple, Binoculars, Ear, Eye, Hand, Lightbulb, Wind } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QuranVerse } from "@/components/QuranVerse";
import { useLocale } from "@/lib/locale-context";
import { sovereignCopy } from "@/lib/sovereign";

const GATE_ICONS = [Eye, Ear, Wind, Apple, Hand, Binoculars, Lightbulb] as const;

// The stride is coprime with the seven gates, so consecutive signals visit
// every gate in turn instead of looping over a subset.
const GATE_STRIDE = 3;
const SIGNAL_MS = 1600;
const PULSE_MS = 1200;

export function SevenSenses() {
  const { locale, copy } = useLocale();
  const senses = copy.senses;
  const engine = sovereignCopy(locale).sensesEngine;
  const [running, setRunning] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [signal, setSignal] = useState<{ gate: number; seq: number } | null>(null);
  const [lastSignal, setLastSignal] = useState<number | null>(null);

  useEffect(() => {
    if (!running) {
      setSignal(null);
      return;
    }

    let cursor = -1;
    let seq = 0;
    let clearTimer: number | undefined;

    const emit = () => {
      cursor = (cursor + GATE_STRIDE) % GATE_ICONS.length;
      seq += 1;
      setSignal({ gate: cursor, seq });
      setLastSignal(cursor);
      if (clearTimer !== undefined) window.clearTimeout(clearTimer);
      clearTimer = window.setTimeout(() => setSignal(null), PULSE_MS);
    };

    emit();
    const interval = window.setInterval(emit, SIGNAL_MS);
    return () => {
      window.clearInterval(interval);
      if (clearTimer !== undefined) window.clearTimeout(clearTimer);
    };
  }, [running]);

  return (
    <section
      id="senses"
      aria-labelledby="senses-title"
      className="sultan-glass mt-4 scroll-mt-8 rounded-3xl p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-xs text-[#f5d27a]">{engine.eyebrow}</p>
          <h2 id="senses-title" className="mt-2 text-2xl font-semibold text-balance sm:text-3xl">
            {engine.title}
          </h2>
          <p className="mt-2 text-sm leading-7 text-white/55">{engine.body}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-[11px] text-white/60">
            <span
              aria-hidden
              className={`size-1.5 rounded-full ${
                running ? "bg-emerald-300 shadow-[0_0_10px_#34d399]" : "bg-white/25"
              }`}
            />
            {running ? engine.running : engine.idle}
          </span>
          <Button
            onClick={() => setRunning((active) => !active)}
            aria-pressed={running}
            variant={running ? "outline" : "default"}
            className={
              running
                ? "rounded-lg border-white/15 bg-white/5 text-white hover:bg-white/10"
                : "sultan-gold-btn rounded-lg"
            }
          >
            {running ? engine.stop : engine.start}
          </Button>
        </div>
      </div>

      <div
        role="group"
        aria-label={engine.gatesLabel}
        className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-4"
      >
        {senses.items.map((sense, index) => {
          const Icon = GATE_ICONS[index] ?? Eye;
          const pulsing = signal?.gate === index;
          const opened = selected === index;
          return (
            <button
              key={sense.name}
              type="button"
              aria-pressed={opened}
              onClick={() => setSelected((current) => (current === index ? null : index))}
              className={`relative overflow-hidden rounded-2xl border p-4 text-start transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d27a] ${
                pulsing
                  ? "border-[#f5d27a]/60 bg-[#f5d27a]/[.1]"
                  : opened
                    ? "border-emerald-300/40 bg-emerald-300/[.06]"
                    : "border-white/10 bg-black/15 hover:border-white/25"
              }`}
            >
              {pulsing && (
                <span
                  key={signal.seq}
                  aria-hidden
                  className="sense-pulse pointer-events-none absolute inset-0 rounded-2xl"
                />
              )}
              <span className="flex items-center justify-between gap-2">
                <Icon
                  aria-hidden
                  className={`size-4 ${pulsing ? "text-[#f5d27a]" : "text-white/45"}`}
                />
                <span
                  aria-hidden
                  className={`size-1.5 rounded-full ${
                    pulsing
                      ? "bg-[#f5d27a] shadow-[0_0_10px_#f5d27a]"
                      : running
                        ? "bg-emerald-300/70"
                        : "bg-white/20"
                  }`}
                />
              </span>
              <span className="mt-4 block text-base font-medium">{sense.name}</span>
              <span className="mt-1 block text-[10px] text-white/40">
                {senses.surahKey} · {sense.key}
              </span>
              {pulsing && (
                <span className="relative mt-2 flex items-center gap-1.5 text-[10px] text-[#f5d27a]">
                  <span aria-hidden className="radar-ping size-1.5 rounded-full bg-[#f5d27a]" />
                  {engine.signalIncoming}
                </span>
              )}
              {opened && (
                <span className="mt-2 block border-t border-white/10 pt-2 text-[11px] leading-5 text-white/65">
                  <span className="block text-emerald-200">
                    {engine.open} · {senses.synced}
                  </span>
                  <span className="mt-1 block">{engine.gifts[index]}</span>
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-white/45">
        <span className="inline-flex items-center gap-2">
          <span aria-hidden className="h-px w-3 bg-[#f5d27a]/50" />
          {engine.selectHint}
        </span>
        {running && lastSignal !== null && (
          <span className="text-[#f5d27a]">
            {engine.lastSignal}: {senses.items[lastSignal].name}
          </span>
        )}
        <span>{engine.streamNote}</span>
      </div>

      {running && (
        <div className="mt-5 border-t border-white/10 pt-5">
          <p className="text-xs text-[#f5d27a]">{senses.note}</p>
          <QuranVerse id={senses.verseKey} locale={locale} className="mt-3 max-w-2xl" />
        </div>
      )}
    </section>
  );
}
