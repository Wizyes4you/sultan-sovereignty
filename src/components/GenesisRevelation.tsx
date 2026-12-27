import { useRef, useState, type KeyboardEvent } from "react";
import { ArrowUpRight, Check, RotateCcw, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QuranVerse } from "@/components/QuranVerse";
import { useLocale } from "@/lib/locale-context";
import {
  GENESIS_AUTHORITY,
  GENESIS_ORDER_VALUE,
  GENESIS_PROTOCOL_CODE,
  GENESIS_STAGE_COUNT,
  activationLines,
  genesisCopy,
  genesisStages,
  genesisStatus,
  isGenesisComplete,
  nextGenesisStep,
} from "@/lib/genesis";

export function GenesisRevelation() {
  const { locale, dir } = useLocale();
  const copy = genesisCopy(locale);
  const stages = genesisStages(locale);
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const complete = isGenesisComplete(step);
  const active = stages[selected] ?? stages[0];
  const nextStage = complete ? null : stages[step];
  const lines = activationLines(step, locale);
  const progress = Math.round((step / GENESIS_STAGE_COUNT) * 100);

  const moveSelection = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = stages.length;
    // Arrow keys follow the reading direction, so the RTL Arabic order stays natural.
    const stepDir = dir === "rtl" ? -1 : 1;
    let next: number;
    switch (event.key) {
      case "ArrowRight":
        next = (index + stepDir + count) % count;
        break;
      case "ArrowLeft":
        next = (index - stepDir + count) % count;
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

  const activateNext = () => {
    if (complete) return;
    const next = nextGenesisStep(step);
    setStep(next);
    setSelected(next - 1);
  };

  const resetSequence = () => {
    setStep(0);
    setSelected(0);
  };

  return (
    <section
      id="genesis"
      aria-labelledby="genesis-title"
      className="sultan-glass mt-4 scroll-mt-8 rounded-3xl p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-xs text-[#f5d27a]">{copy.eyebrow}</p>
          <h2 id="genesis-title" className="mt-2 text-2xl font-semibold text-balance sm:text-3xl">
            {copy.title}
          </h2>
          <p className="mt-3 text-sm leading-7 text-white/55">{copy.body}</p>
        </div>

        <dl className="flex w-full shrink-0 flex-col gap-2 text-xs sm:w-auto sm:min-w-64">
          <div className="rounded-xl border border-[#f5d27a]/25 bg-[#f5d27a]/[.06] px-4 py-3">
            <dt className="text-[10px] text-[#f5d27a]/75">{copy.protocolLabel}</dt>
            <dd className="mt-1 font-mono text-[11px] tracking-wide text-[#f5d27a]" dir="ltr">
              {GENESIS_PROTOCOL_CODE}
            </dd>
            <dd className="mt-2 flex items-center justify-between gap-3 text-[10px] text-white/45">
              <span>{copy.orderLabel}</span>
              <span dir="ltr" className="font-mono text-white/70">
                {GENESIS_ORDER_VALUE}
              </span>
            </dd>
            <dd className="mt-1 flex items-center justify-between gap-3 text-[10px] text-white/45">
              <span>{copy.initiatorLabel}</span>
              <span className="text-white/70">{copy.initiator}</span>
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-black/20 px-4 py-2.5">
            <dt className="text-white/45">{copy.statusLabel}</dt>
            <dd className="inline-flex items-center gap-2 text-emerald-200">
              <span
                aria-hidden
                className={`size-1.5 rounded-full ${
                  complete
                    ? "bg-emerald-300 shadow-[0_0_10px_#34d399]"
                    : "bg-[#f5d27a] shadow-[0_0_10px_#f5d27a]"
                }`}
              />
              {genesisStatus(step, locale)}
            </dd>
          </div>
        </dl>
      </div>

      <div
        role="tablist"
        aria-label={copy.tabsLabel}
        className="mt-6 grid grid-cols-2 gap-2 lg:grid-cols-5"
      >
        {stages.map((stage, index) => {
          const selectedTab = index === selected;
          const activated = index < step;
          return (
            <button
              key={stage.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`genesis-tab-${stage.id}`}
              aria-selected={selectedTab}
              aria-controls="genesis-panel"
              tabIndex={selectedTab ? 0 : -1}
              onClick={() => setSelected(index)}
              onKeyDown={(event) => moveSelection(event, index)}
              className={`relative rounded-2xl border p-4 text-start transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d27a] last:col-span-2 lg:last:col-span-1 ${
                selectedTab
                  ? "border-[#f5d27a]/60 bg-[#f5d27a]/[.1]"
                  : "border-white/10 bg-black/15 hover:border-white/25"
              }`}
            >
              <span className="flex items-center justify-between gap-2">
                <span
                  aria-hidden
                  className={`grid size-6 place-items-center rounded-full border font-mono text-[10px] ${
                    activated
                      ? "border-emerald-300/50 bg-emerald-400/10 text-emerald-200"
                      : selectedTab
                        ? "border-[#f5d27a]/60 text-[#f5d27a]"
                        : "border-white/15 text-white/45"
                  }`}
                >
                  {index + 1}
                </span>
                {activated ? (
                  <Check aria-hidden className="size-3.5 text-emerald-300" />
                ) : (
                  <span aria-hidden className="size-1.5 rounded-full bg-white/20" />
                )}
              </span>
              <span
                className={`mt-3 block text-base font-medium ${
                  selectedTab ? "text-[#f5d27a]" : ""
                }`}
              >
                {stage.surahName}
              </span>
              <span className="mt-1 block text-[11px] leading-4 text-white/45">
                {stage.title} · {copy.surahLabel} {stage.surah}
              </span>
              {activated && <span className="sr-only"> — {copy.activatedLabel}</span>}
            </button>
          );
        })}
      </div>

      <div
        id="genesis-panel"
        role="tabpanel"
        aria-labelledby={`genesis-tab-${active.id}`}
        className="mt-3 grid gap-6 rounded-2xl border border-[#f5d27a]/25 bg-black/25 p-5 sm:p-6 lg:grid-cols-[1.1fr_.9fr]"
      >
        <div>
          <p
            className="font-mono text-[10px] uppercase tracking-[.2em] text-[#f5d27a]/70"
            dir="ltr"
          >
            {active.code} · {active.method}
          </p>
          <p className="mt-3 text-xs text-white/45">
            {copy.stageLabel} {active.order} · {copy.surahLabel} {active.surah}
          </p>
          <h3 className="mt-1 text-2xl font-semibold sm:text-3xl">
            <span className="sultan-gold-text">{active.title}</span>
            <span className="text-lg font-normal text-white/60"> — {active.surahName}</span>
          </h3>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/60">{active.directive}</p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Button asChild className="sultan-gold-btn rounded-lg">
              <a href={active.anchor}>
                {active.linkLabel}
                <ArrowUpRight aria-hidden className={dir === "rtl" ? "-scale-x-100" : undefined} />
              </a>
            </Button>
            <span className="text-[10px] text-white/40">{copy.moduleLabel}</span>
          </div>
        </div>

        <QuranVerse id={active.verseKey} locale={locale} className="self-start" />
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-[.9fr_1.1fr]">
        <div className="flex flex-col justify-between gap-5 rounded-2xl border border-white/10 bg-black/20 p-5">
          <div>
            <div className="flex items-center justify-between gap-3 text-xs">
              <span className="text-white/45">{copy.progressLabel}</span>
              <span className="font-mono text-[#f5d27a]" dir="ltr">
                {step} / {GENESIS_STAGE_COUNT}
              </span>
            </div>
            <div
              role="progressbar"
              aria-label={copy.progressLabel}
              aria-valuemin={0}
              aria-valuemax={GENESIS_STAGE_COUNT}
              aria-valuenow={step}
              className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10"
            >
              <div
                className="h-full rounded-full bg-[linear-gradient(90deg,#c9a14a,#f5d27a)] transition-[width] duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-4 text-[11px] leading-5 text-white/45">{copy.activateHint}</p>
          </div>

          {complete ? (
            <Button
              variant="outline"
              onClick={resetSequence}
              className="w-full rounded-lg border-[#f5d27a]/30 bg-white/5 text-[#f5d27a] hover:bg-[#f5d27a]/10 hover:text-[#f5d27a]"
            >
              <RotateCcw aria-hidden /> {copy.reset}
            </Button>
          ) : (
            <Button onClick={activateNext} className="sultan-gold-btn w-full rounded-lg">
              <Sparkles aria-hidden /> {copy.activate} · {nextStage?.title}
            </Button>
          )}
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
          <p className="text-[10px] tracking-[.18em] text-white/40">{copy.logLabel}</p>
          <div
            role="log"
            aria-live="polite"
            aria-label={copy.logLabel}
            className="mt-3 flex min-h-24 flex-col gap-1.5 text-xs leading-6"
          >
            {lines.length === 0 ? (
              <p className="text-white/35">{copy.logIdle}</p>
            ) : (
              lines.map((line, index) => (
                <p
                  key={index}
                  dir="auto"
                  className={index === lines.length - 1 ? "text-[#f5d27a]" : "text-white/55"}
                >
                  {line}
                </p>
              ))
            )}
          </div>

          {complete && (
            <div
              role="status"
              className="mt-4 rounded-xl border border-emerald-300/30 bg-emerald-400/[.07] p-4"
            >
              <p className="text-xs text-emerald-200">{copy.completeTitle}</p>
              <p className="mt-1 text-2xl font-semibold">
                <span className="sultan-gold-text">{GENESIS_AUTHORITY}</span>
              </p>
              <p className="mt-2 text-xs leading-6 text-white/60">{copy.completeBody}</p>
            </div>
          )}
        </div>
      </div>

      <p className="mt-5 text-[11px] leading-6 text-white/45">{copy.note}</p>
    </section>
  );
}
