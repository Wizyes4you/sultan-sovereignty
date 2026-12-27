import { useEffect, useId, useState } from "react";
import { Radar, ShieldCheck } from "lucide-react";
import { useSignalSync } from "@/lib/signal-sync-context";
import { useLocale } from "@/lib/locale-context";
import {
  nextSweepRotation,
  RADAR_ZONE_LAYOUT,
  SWEEP_LOCK_MS,
  sweepIdleOffsetMs,
  zoneBearing,
} from "@/lib/signal-sync";
import { sovereignCopy } from "@/lib/sovereign";

const SWEEP_TRANSITION = `transform ${SWEEP_LOCK_MS}ms cubic-bezier(0.22, 0.7, 0.2, 1)`;

export function ReconstructionRadar() {
  const { locale, copy } = useLocale();
  const senses = copy.senses;
  const sovereign = sovereignCopy(locale);
  const radar = sovereign.radar;
  const probeHintId = useId();
  const { running, pulse, lastPulse, probeZone } = useSignalSync();

  const pulseSeq = pulse?.seq ?? 0;
  const pulseZone = pulse?.zone ?? 0;
  const [rotation, setRotation] = useState(0);
  const [transitioned, setTransitioned] = useState(false);

  useEffect(() => {
    if (pulseSeq === 0) return;
    setRotation((current) => nextSweepRotation(current, pulseZone));
    setTransitioned(true);
  }, [pulseSeq, pulseZone]);

  const synced = running || pulse !== null;
  const sweepStyle = synced
    ? {
        transform: `rotate(${rotation}deg)`,
        transition: transitioned ? SWEEP_TRANSITION : undefined,
      }
    : { animationDelay: `-${sweepIdleOffsetMs(rotation)}ms` };

  const lastRoute = lastPulse
    ? lastPulse.origin === "probe"
      ? `${radar.zones[lastPulse.zone].name} → ${senses.items[lastPulse.gate].name}`
      : `${senses.items[lastPulse.gate].name} → ${radar.zones[lastPulse.zone].name}`
    : null;

  return (
    <section
      id="radar"
      aria-labelledby="radar-title"
      className="sultan-glass mt-4 scroll-mt-8 rounded-3xl p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 text-xs text-[#f5d27a]">
            <Radar aria-hidden className="size-3.5" />
            {radar.eyebrow}
          </p>
          <h2 id="radar-title" className="mt-2 text-2xl font-semibold text-balance sm:text-3xl">
            {radar.title}
          </h2>
          <p className="mt-2 text-sm leading-7 text-white/55">{radar.body}</p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-[11px] text-white/60">
          <span
            aria-hidden
            className={`size-1.5 rounded-full ${
              running ? "bg-[#f5d27a] shadow-[0_0_10px_#f5d27a]" : "bg-white/25"
            }`}
          />
          {running ? radar.syncOn : radar.syncOff}
        </span>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] lg:items-center">
        <div className="min-w-0">
          <div
            role="group"
            aria-label={radar.scopeLabel}
            aria-describedby={probeHintId}
            className="relative mx-auto aspect-square w-full max-w-[330px] rounded-full border border-[#f5d27a]/25 bg-[radial-gradient(circle,rgba(245,210,122,.09)_0%,rgba(5,6,15,.45)_72%)]"
          >
            <span
              aria-hidden
              className="absolute inset-[12%] rounded-full border border-[#f5d27a]/15"
            />
            <span
              aria-hidden
              className="absolute inset-[26%] rounded-full border border-[#f5d27a]/15"
            />
            <span
              aria-hidden
              className="absolute inset-[40%] rounded-full border border-[#f5d27a]/15"
            />
            <span aria-hidden className="absolute inset-y-0 left-1/2 w-px bg-[#f5d27a]/10" />
            <span aria-hidden className="absolute inset-x-0 top-1/2 h-px bg-[#f5d27a]/10" />
            <span
              aria-hidden
              className={`${
                synced ? "" : "radar-sweep "
              }absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,rgba(245,210,122,0)_0deg,rgba(245,210,122,0)_290deg,rgba(245,210,122,.35)_360deg)]`}
              style={sweepStyle}
            />
            {pulse && (
              <span
                key={pulse.seq}
                aria-hidden
                className="radar-beam pointer-events-none absolute left-1/2 top-1/2 h-1/2 w-px origin-bottom bg-gradient-to-t from-[#f5d27a]/70 via-[#f5d27a]/25 to-transparent"
                style={{
                  transform: `translate(-50%, -100%) rotate(${zoneBearing(pulse.zone)}deg)`,
                }}
              />
            )}
            <span
              aria-hidden
              className="absolute left-1/2 top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f5d27a] shadow-[0_0_14px_#f5d27a]"
            />
            {radar.zones.map((zone, index) => {
              const activePulse = pulse && pulse.zone === index ? pulse : null;
              const active = activePulse !== null;
              const marker = RADAR_ZONE_LAYOUT[index] ?? RADAR_ZONE_LAYOUT[0];
              const status = active ? radar.zoneIncoming : zone.status;
              return (
                <button
                  key={zone.name}
                  type="button"
                  onClick={() => probeZone(index)}
                  aria-label={`${zone.name}: ${status}. ${radar.probeHint}`}
                  style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
                  className="group absolute z-10 flex -translate-x-1/2 cursor-pointer flex-col items-center gap-1.5 rounded-xl p-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d27a]"
                >
                  <span
                    className={`relative grid size-3 place-items-center transition-transform duration-300 ${
                      active ? "scale-150" : "group-hover:scale-125"
                    }`}
                  >
                    <span
                      aria-hidden
                      className="radar-ping absolute inset-0 rounded-full border border-[#f5d27a]/70"
                      style={{ animationDelay: `${index * 1.3}s` }}
                    />
                    {activePulse && (
                      <span
                        key={activePulse.seq}
                        aria-hidden
                        className="radar-ping absolute -inset-1.5 rounded-full border-2 border-[#f5d27a]"
                      />
                    )}
                    <span
                      aria-hidden
                      className="size-1.5 rounded-full bg-[#f5d27a] shadow-[0_0_10px_#f5d27a]"
                    />
                  </span>
                  <span
                    className={`rounded-md border px-2 py-1 text-center leading-none backdrop-blur transition-colors ${
                      active
                        ? "border-[#f5d27a]/70 bg-[#f5d27a]/15"
                        : "border-[#f5d27a]/25 bg-black/60 group-hover:border-[#f5d27a]/50"
                    }`}
                  >
                    <span className="block text-[10px] font-medium text-white">{zone.name}</span>
                    <span
                      className={`mt-1 block whitespace-nowrap text-[9px] ${
                        active ? "text-white" : "text-[#f5d27a]"
                      }`}
                    >
                      {status}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <ul className="mx-auto mt-5 flex max-w-[330px] flex-col gap-2">
            {radar.zones.map((zone, index) => {
              const active = pulse?.zone === index;
              return (
                <li
                  key={zone.name}
                  className={`flex items-center justify-between gap-3 rounded-xl border px-3 py-2.5 transition-colors ${
                    active
                      ? "border-[#f5d27a]/50 bg-[#f5d27a]/[.08]"
                      : "border-white/10 bg-black/15"
                  }`}
                >
                  <span className="flex items-center gap-2 text-xs text-white/80">
                    <span
                      aria-hidden
                      className={`size-1.5 rounded-full transition-colors ${
                        active
                          ? "bg-[#f5d27a] shadow-[0_0_10px_#f5d27a]"
                          : "bg-emerald-300 shadow-[0_0_10px_#34d399]"
                      }`}
                    />
                    {zone.name}
                  </span>
                  <span className={`text-[10px] ${active ? "text-[#f5d27a]" : "text-white/45"}`}>
                    {active ? radar.zoneIncoming : zone.note}
                  </span>
                </li>
              );
            })}
          </ul>
          {lastRoute ? (
            <p className="mx-auto mt-3 max-w-[330px] text-center text-[11px] text-[#f5d27a]">
              {radar.lastSignalLabel}:{" "}
              <span dir="auto" className="text-white/85">
                {lastRoute}
              </span>
            </p>
          ) : (
            <p className="mx-auto mt-3 max-w-[330px] text-center text-[11px] text-white/40">
              {radar.awaiting}
            </p>
          )}
          <p
            id={probeHintId}
            className="mx-auto mt-2 max-w-[330px] text-center text-[11px] text-white/35"
          >
            {radar.probeHint}
          </p>
        </div>

        <div className="min-w-0">
          <div className="rounded-2xl border border-[#f5d27a]/20 bg-black/20 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-[#f5d27a]">{radar.feedTitle}</p>
              <span className="inline-flex items-center gap-1.5 text-[10px] text-white/45">
                <span aria-hidden className="size-1.5 rounded-full bg-emerald-300" />
                {radar.feedLabel}
              </span>
            </div>
            <div
              dir="ltr"
              className="feed-scroll-wrap relative mt-3 overflow-hidden rounded-xl border border-white/10 bg-black/25"
            >
              <div
                dir="ltr"
                className="feed-scroll flex w-max motion-reduce:w-auto motion-reduce:flex-wrap"
              >
                <ul className="flex shrink-0 items-center">
                  {radar.feed.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 whitespace-nowrap px-4 py-3 text-xs text-white/70"
                    >
                      <span aria-hidden className="size-1 rounded-full bg-[#f5d27a]" />
                      <span dir="auto">{item}</span>
                    </li>
                  ))}
                </ul>
                <ul aria-hidden className="flex shrink-0 items-center motion-reduce:hidden">
                  {radar.feed.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 whitespace-nowrap px-4 py-3 text-xs text-white/70"
                    >
                      <span aria-hidden className="size-1 rounded-full bg-[#f5d27a]" />
                      <span dir="auto">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-4">
            <p className="text-xs text-[#f5d27a]">{radar.pioneersTitle}</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {radar.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-white/[.03] p-4"
                >
                  <p className="text-2xl font-semibold text-[#f5d27a]">{stat.value}</p>
                  <p className="mt-1 text-xs text-white/60">{stat.label}</p>
                  <p className="mt-2 inline-block rounded-md border border-white/10 bg-black/20 px-2 py-0.5 text-[10px] text-white/45">
                    {stat.note}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[11px] leading-5 text-white/40">{radar.placeholderNote}</p>
          </div>

          <p className="mt-4 flex items-start gap-2 rounded-xl border border-emerald-300/20 bg-emerald-300/[.05] px-3 py-2.5 text-[11px] leading-5 text-emerald-100/80">
            <ShieldCheck aria-hidden className="mt-0.5 size-3.5 shrink-0 text-emerald-300" />
            {radar.verifyNote}
          </p>
        </div>
      </div>
    </section>
  );
}
