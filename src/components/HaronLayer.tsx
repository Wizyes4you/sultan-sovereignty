import { useId, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Eraser,
  Eye,
  Info,
  ScanText,
  Sparkles,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { QuranVerse } from "@/components/QuranVerse";
import { analyzeText, type FindingCode, type HaronFinding, type HaronReport } from "@/lib/haron";
import type { SupportFindingsCopy } from "@/lib/i18n";
import { useLocale } from "@/lib/locale-context";

const FINDING_COPY_KEY: Record<FindingCode, keyof SupportFindingsCopy> = {
  "clarity-pass": "clarityPass",
  "clarity-warn": "clarityWarn",
  "clarity-fail": "clarityFail",
  "citation-pass": "citationPass",
  "citation-none": "citationNone",
  "citation-missing": "citationMissing",
  "citation-invalid": "citationInvalid",
  "locked-pass": "lockedPass",
  "locked-warn": "lockedWarn",
  "locked-none": "lockedNone",
  "hedging-pass": "hedgingPass",
  "hedging-warn": "hedgingWarn",
};

function FindingIcon({ severity }: { severity: HaronFinding["severity"] }) {
  if (severity === "pass")
    return <CheckCircle2 aria-hidden className="mt-0.5 size-4 shrink-0 text-emerald-300" />;
  if (severity === "warn")
    return <AlertTriangle aria-hidden className="mt-0.5 size-4 shrink-0 text-amber-300" />;
  if (severity === "fail")
    return <XCircle aria-hidden className="mt-0.5 size-4 shrink-0 text-rose-300" />;
  return <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-white/45" />;
}

export function HaronLayer() {
  const { locale, copy } = useLocale();
  const support = copy.support;
  const analyzer = support.analyzer;
  const inputId = useId();
  const [text, setText] = useState("");
  const [report, setReport] = useState<HaronReport | null>(null);

  const runCheck = () => {
    const trimmed = text.trim();
    if (!trimmed) {
      setReport(null);
      return;
    }
    setReport(analyzeText(trimmed));
  };

  const clear = () => {
    setText("");
    setReport(null);
  };

  const loadSample = () => {
    setText(analyzer.sampleText);
    setReport(analyzeText(analyzer.sampleText));
  };

  const passed = report?.verdict === "pass";

  return (
    <section id="haron" aria-labelledby="haron-title" className="mt-4 scroll-mt-8">
      <div className="sultan-glass rounded-3xl p-6 sm:p-8">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[.25em] text-[#f5d27a]">{support.eyebrow}</p>
          <h2
            id="haron-title"
            className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
          >
            {support.title}
          </h2>
          <p className="mt-3 text-sm leading-7 text-white/60 text-pretty">{support.body}</p>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <article className="rounded-2xl border border-emerald-300/20 bg-emerald-300/[.04] p-5">
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-lg bg-emerald-300/10 text-emerald-200">
                <Sparkles aria-hidden className="size-4" />
              </span>
              <h3 className="text-lg font-semibold">{support.clarityTitle}</h3>
            </div>
            <p className="mt-3 text-sm leading-7 text-white/65">{support.clarityBody}</p>
            <QuranVerse id={support.clarityVerse} locale={locale} className="mt-4" />
          </article>

          <article className="rounded-2xl border border-[#f5d27a]/25 bg-[#f5d27a]/[.04] p-5">
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-lg bg-[#f5d27a]/10 text-[#f5d27a]">
                <Eye aria-hidden className="size-4" />
              </span>
              <h3 className="text-lg font-semibold">{support.verifyTitle}</h3>
            </div>
            <p className="mt-3 text-sm leading-7 text-white/65">{support.verifyBody}</p>
            <QuranVerse id={support.verifyVerse} locale={locale} className="mt-4" />
          </article>
        </div>

        <div className="mt-4 flex flex-col gap-4 rounded-2xl border border-white/10 bg-black/20 p-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-2xl">
            <h3 className="text-sm font-semibold text-[#f5d27a]">{support.ruleTitle}</h3>
            <p className="mt-1.5 text-sm leading-7 text-white/60">{support.ruleBody}</p>
          </div>
          <p
            className="shrink-0 rounded-lg border border-[#f5d27a]/25 bg-[#f5d27a]/[.06] px-3 py-2 text-xs text-[#f5d27a]"
            dir="ltr"
          >
            يس 36:82
          </p>
        </div>

        <div className="mt-8 rounded-2xl border border-white/10 bg-black/25 p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <ScanText aria-hidden className="size-4 text-[#f5d27a]" />
            <h3 className="text-base font-semibold">{analyzer.label}</h3>
          </div>

          <label htmlFor={inputId} className="sr-only">
            {analyzer.label}
          </label>
          <Textarea
            id={inputId}
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder={analyzer.placeholder}
            rows={4}
            className="mt-4 min-h-28 border-white/10 bg-white/[.04] text-sm leading-7 text-white placeholder:text-white/35 focus-visible:ring-[#f5d27a]/40"
          />

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Button type="button" onClick={runCheck} className="sultan-gold-btn rounded-lg">
              <ScanText data-icon="inline-start" />
              {analyzer.run}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={loadSample}
              className="rounded-lg border-white/15 bg-white/5 text-white hover:bg-white/10"
            >
              {analyzer.sample}
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={clear}
              className="rounded-lg text-white/60 hover:bg-white/5 hover:text-white"
            >
              <Eraser data-icon="inline-start" />
              {analyzer.clear}
            </Button>
          </div>

          <div aria-live="polite" className="mt-5">
            {!text.trim() && !report && <p className="text-xs text-white/40">{analyzer.empty}</p>}

            {report && (
              <div className="rounded-xl border border-white/10 bg-white/[.03] p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] uppercase tracking-[.18em] text-white/45">
                      {analyzer.scoreLabel}
                    </p>
                    <p className="mt-1 flex items-baseline gap-1">
                      <span
                        className={`text-3xl font-semibold tabular-nums ${passed ? "text-emerald-300" : "text-amber-300"}`}
                      >
                        {report.score}
                      </span>
                      <span className="text-xs text-white/40">/ 100</span>
                    </p>
                  </div>
                  <p
                    className={`rounded-full border px-3 py-1.5 text-xs font-medium ${
                      passed
                        ? "border-emerald-300/30 bg-emerald-300/10 text-emerald-200"
                        : "border-amber-300/30 bg-amber-300/10 text-amber-200"
                    }`}
                  >
                    {passed ? analyzer.verdictPass : analyzer.verdictReview}
                  </p>
                </div>

                <div
                  role="progressbar"
                  aria-label={analyzer.scoreLabel}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={report.score}
                  className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10"
                >
                  <div
                    className={`h-full rounded-full transition-[width] duration-500 ${
                      passed ? "bg-emerald-300" : "bg-amber-300"
                    }`}
                    style={{ width: `${report.score}%` }}
                  />
                </div>

                <ul className="mt-4 space-y-2.5">
                  {report.findings.map((finding) => (
                    <li key={finding.code} className="flex items-start gap-2.5 text-sm leading-6">
                      <FindingIcon severity={finding.severity} />
                      <span className="text-white/75">
                        {analyzer.findings[FINDING_COPY_KEY[finding.code]]}
                        {finding.detail && (
                          <span className="ms-1.5 text-white/45" dir="auto">
                            ({finding.detail})
                          </span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>

                <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-white/10 pt-4 text-center">
                  <div>
                    <dt className="text-[10px] leading-4 text-white/40">
                      {analyzer.statsSentences}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold tabular-nums">
                      {report.stats.sentences}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] leading-4 text-white/40">
                      {analyzer.statsAvgWords}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold tabular-nums">
                      {report.stats.avgWords}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] leading-4 text-white/40">
                      {analyzer.statsLongSentences}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold tabular-nums">
                      {report.stats.longSentences}
                    </dd>
                  </div>
                </dl>
              </div>
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[11px] text-white/40">
            <span>{analyzer.lockedNote}</span>
            <span>{analyzer.privacyNote}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
