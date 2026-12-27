import { useQuery } from "@tanstack/react-query";
import { HeartPulse } from "lucide-react";
import { ThroneModuleLayout, type ThroneStatusTone } from "@/components/ThroneModuleCard";
import { PULSE_REFRESH_MS, formatLedger, formatTxPerMinute, formatUtcTime } from "@/lib/pi-pulse";
import { getPioneerPulse } from "@/lib/pi-pulse.functions";
import { THRONE_PIONEER_MODULE, type ThroneCopy } from "@/lib/throne";

const FALLBACK_BARS = [
  10, 22, 14, 30, 18, 40, 26, 52, 34, 20, 44, 68, 50, 28, 18, 36, 24, 14, 20, 42, 58, 34, 22, 30,
  46, 24, 16, 12,
];

function PulseBars({ bars, dimmed }: { bars: number[]; dimmed: boolean }) {
  return (
    <div aria-hidden className="flex h-16 items-end gap-1" dir="ltr">
      {bars.map((height, index) => (
        <span
          key={index}
          className={`throne-bar w-full flex-1 rounded-sm bg-[linear-gradient(to_top,rgba(201,161,74,.35),#f5d27a)] ${
            dimmed ? "opacity-35" : "opacity-100"
          }`}
          style={{
            height: `${height}%`,
            animationDelay: `${(index % 7) * 110}ms`,
            animationDuration: `${1.1 + (index % 4) * 0.2}s`,
          }}
        />
      ))}
    </div>
  );
}

interface PioneerPulseCardProps {
  copy: ThroneCopy;
  active: boolean;
}

export function PioneerPulseCard({ copy, active }: PioneerPulseCardProps) {
  const m = copy.modules.pioneerPulse;
  const query = useQuery({
    queryKey: ["pi-pioneer-pulse"],
    queryFn: () => getPioneerPulse(),
    refetchInterval: PULSE_REFRESH_MS,
    staleTime: PULSE_REFRESH_MS - 5_000,
  });

  const result = query.data;
  const pulse = result?.ok ? result.pulse : undefined;
  const offline = query.isError || (result !== undefined && !result.ok);
  const waiting = query.isPending;
  const status = offline ? m.statusOffline : waiting ? m.statusWaiting : m.statusLive;
  const statusTone: ThroneStatusTone = offline ? "offline" : waiting ? "idle" : "live";
  const value = pulse ? formatTxPerMinute(pulse.txPerMinute) : offline ? "—" : "…";

  return (
    <ThroneModuleLayout
      icon={<HeartPulse className="size-5" aria-hidden />}
      title={m.title}
      code={THRONE_PIONEER_MODULE.code}
      spec={THRONE_PIONEER_MODULE.spec}
      status={status}
      statusTone={statusTone}
      active={active}
      visual={<PulseBars bars={pulse?.bars ?? FALLBACK_BARS} dimmed={!pulse} />}
      value={value}
      unit={m.unit}
      note={offline ? m.noteOffline : m.noteLive}
    >
      {pulse && (
        <p className="mt-2 flex flex-wrap items-center gap-x-2 text-[10px] text-white/40">
          <span>{m.ledgerLabel}</span>
          <span className="font-mono text-white/60" dir="ltr">
            #{formatLedger(pulse.latestLedger)} · {formatUtcTime(pulse.latestClosedAt)}
          </span>
        </p>
      )}
    </ThroneModuleLayout>
  );
}
