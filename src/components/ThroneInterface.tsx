import { useRef, useState } from "react";
import { Radio } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QuranVerse } from "@/components/QuranVerse";
import { PioneerPulseCard } from "@/components/PioneerPulseCard";
import { ThroneModuleCard } from "@/components/ThroneModuleCard";
import { useLocale } from "@/lib/locale-context";
import {
  THRONE_ACCESS_CODE,
  THRONE_AUTHORITY,
  THRONE_OPEN_OUTPUT,
  THRONE_STATIC_MODULES,
  THRONE_TAG,
  THRONE_VERSE,
  THRONE_VIEW_CODE,
  throneCopy,
} from "@/lib/throne";

interface LogEntry {
  id: number;
  time: string;
  command: string;
  text: string;
}

function timestamp(): string {
  return new Date().toTimeString().slice(0, 8);
}

export function ThroneInterface() {
  const { locale } = useLocale();
  const copy = throneCopy(locale);
  const panel = copy.panel;

  // This component only mounts after the gate opens on the client, so the
  // initial boot line can carry a local timestamp without an SSR mismatch.
  const [log, setLog] = useState<LogEntry[]>(() => [
    { id: 0, time: timestamp(), command: "BOOT", text: panel.logBoot },
  ]);
  const [gatesOpen, setGatesOpen] = useState(false);
  const nextId = useRef(1);

  const runOpenGates = () => {
    setGatesOpen(true);
    setLog((entries) => [
      {
        id: nextId.current++,
        time: timestamp(),
        command: "OPEN_GATES",
        text: panel.logOpen,
      },
      ...entries,
    ]);
  };

  return (
    <div className="space-y-4">
      <section aria-labelledby="throne-title" className="sultan-glass rounded-3xl p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="max-w-2xl">
            <p
              className="font-mono text-[10px] uppercase tracking-[.24em] text-[#f5d27a]/80"
              dir="ltr"
            >
              {THRONE_TAG}
            </p>
            <h1 id="throne-title" className="mt-2 text-3xl font-semibold text-balance sm:text-4xl">
              {panel.title}
            </h1>
            <p className="mt-3 text-sm leading-7 text-white/60 text-pretty">{panel.body}</p>
          </div>

          <dl className="grid w-full gap-2 text-xs sm:w-auto sm:min-w-64">
            <div className="rounded-xl border border-[#f5d27a]/25 bg-[#f5d27a]/[.06] px-4 py-3">
              <dt className="text-[10px] text-[#f5d27a]/75">{panel.authorityLabel}</dt>
              <dd className="mt-1 text-base font-semibold text-[#f5d27a]">{THRONE_AUTHORITY}</dd>
            </div>
            <div className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-black/20 px-4 py-2.5">
              <dt className="text-white/45">{panel.viewLabel}</dt>
              <dd className="text-end">
                <span
                  className="block font-mono text-[10px] tracking-wide text-[#f5d27a]"
                  dir="ltr"
                >
                  {THRONE_VIEW_CODE}
                </span>
                <span className="block text-white/70">{panel.viewValue}</span>
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-black/20 px-4 py-2.5">
              <dt className="text-white/45">{panel.statusLabel}</dt>
              <dd className="inline-flex items-center gap-2 text-emerald-200">
                <span
                  aria-hidden
                  className="size-1.5 rounded-full bg-emerald-300 shadow-[0_0_10px_#34d399]"
                />
                {panel.statusValue}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section aria-labelledby="throne-gates-title" className="sultan-glass rounded-3xl p-4 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 px-2 sm:px-0">
          <h2 id="throne-gates-title" className="text-sm font-medium text-white/75">
            {panel.gatesTitle}
          </h2>
          <span
            className="font-mono text-[10px] uppercase tracking-[.2em] text-[#f5d27a]/70"
            dir="ltr"
          >
            {THRONE_ACCESS_CODE}
          </span>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-[#f5d27a]/25 bg-[radial-gradient(ellipse_at_center,#141a4a_0%,#070a1c_72%)]">
          <div
            aria-hidden={!gatesOpen}
            className={`relative z-0 mx-auto flex max-w-2xl flex-col items-center px-5 py-10 text-center transition-opacity duration-700 sm:px-8 ${
              gatesOpen ? "opacity-100 delay-500" : "opacity-0"
            }`}
          >
            <p className="text-[11px] font-medium text-[#f5d27a]/80">{panel.outputLabel}</p>
            <p className="quran-verse mt-3 text-xl font-semibold text-[#f5d27a] sm:text-2xl">
              {THRONE_OPEN_OUTPUT}
            </p>
            <p className="mt-5 text-[11px] text-white/45">{panel.verseIntro}</p>
            <QuranVerse id={THRONE_VERSE} locale={locale} className="mt-2 w-full" />
          </div>

          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-10 grid grid-cols-2"
            dir="ltr"
          >
            <span
              className={`relative overflow-hidden border-[#f5d27a]/40 bg-[linear-gradient(180deg,#101741_0%,#0a0f2c_55%,#060916_100%)] shadow-[inset_0_0_80px_rgba(0,0,0,.6)] transition-transform duration-[1100ms] ease-[cubic-bezier(.22,.75,.22,1)] ${
                gatesOpen ? "-translate-x-full" : ""
              }`}
            >
              <span className="absolute inset-3 rounded-lg border border-[#f5d27a]/15" />
              <span className="absolute inset-0 opacity-60 [background-image:repeating-linear-gradient(90deg,rgba(245,210,122,.14)_0_1px,transparent_1px_14px)]" />
              <span
                className="absolute inset-0 grid place-items-center font-mono text-sm tracking-[.3em] text-[#f5d27a]/70"
                dir="ltr"
              >
                YS-361
              </span>
            </span>
            <span
              className={`relative overflow-hidden bg-[linear-gradient(180deg,#101741_0%,#0a0f2c_55%,#060916_100%)] shadow-[inset_0_0_80px_rgba(0,0,0,.6)] transition-transform duration-[1100ms] ease-[cubic-bezier(.22,.75,.22,1)] ${
                gatesOpen ? "translate-x-full" : ""
              }`}
            >
              <span className="absolute inset-3 rounded-lg border border-[#f5d27a]/15" />
              <span className="absolute inset-0 opacity-60 [background-image:repeating-linear-gradient(90deg,rgba(245,210,122,.14)_0_1px,transparent_1px_14px)]" />
              <span className="absolute inset-0 grid place-items-center text-2xl font-semibold text-[#f5d27a]/80">
                يس
              </span>
            </span>
            <span
              className={`pointer-events-none absolute inset-y-0 left-1/2 z-20 w-px -translate-x-1/2 bg-[#f5d27a]/40 transition-opacity duration-300 ${
                gatesOpen ? "opacity-0" : ""
              }`}
            />
          </div>
        </div>

        <div className="mt-4 flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
          <p className="text-[11px] leading-5 text-white/45 sm:max-w-xl">{panel.openGatesHint}</p>
          <Button
            onClick={runOpenGates}
            className="sultan-gold-btn w-full rounded-xl px-6 sm:w-auto"
          >
            {gatesOpen ? panel.reopenGates : panel.openGates}
          </Button>
        </div>
      </section>

      <section aria-labelledby="throne-modules-title">
        <h2 id="throne-modules-title" className="sr-only">
          {panel.modulesTitle}
        </h2>
        <div className="grid gap-4 lg:grid-cols-2">
          <PioneerPulseCard copy={copy} active={gatesOpen} />
          {THRONE_STATIC_MODULES.map((module) => (
            <ThroneModuleCard
              key={module.id}
              module={module}
              copy={copy}
              locale={locale}
              active={gatesOpen}
            />
          ))}
        </div>
      </section>

      <section aria-labelledby="throne-log-title" className="sultan-glass rounded-3xl p-6 sm:p-8">
        <div className="flex items-center justify-between gap-3">
          <h2 id="throne-log-title" className="text-sm font-medium text-white/75">
            {panel.logTitle}
          </h2>
          <Radio className="size-4 text-[#f5d27a]/60" aria-hidden />
        </div>

        <div
          role="log"
          aria-label={panel.logLabel}
          aria-live="polite"
          className="mt-4 max-h-56 overflow-y-auto rounded-2xl border border-white/10 bg-black/25 p-4 text-[11px] leading-6"
          dir="ltr"
        >
          {log.length === 0 ? (
            <p className="font-mono text-white/40">{panel.logIdle}</p>
          ) : (
            <ul className="space-y-1.5">
              {log.map((entry) => (
                <li key={entry.id} className="flex flex-wrap gap-x-2 text-start">
                  <span className="font-mono text-white/35">[{entry.time}]</span>
                  <span className="font-mono text-[#f5d27a]">{entry.command}</span>
                  <span className="text-white/65" dir="auto">
                    {entry.text}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
