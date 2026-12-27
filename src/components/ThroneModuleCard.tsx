import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, HandCoins, Radar, ShieldCheck } from "lucide-react";
import type { Locale } from "@/lib/covenant";
import { NUMERALS, sovereignCopy } from "@/lib/sovereign";
import type {
  ThroneCopy,
  ThroneModuleCopy,
  ThroneStaticModule,
  ThroneStaticModuleId,
} from "@/lib/throne";

const MODULE_ICONS: Record<ThroneStaticModuleId, typeof HandCoins> = {
  zakatFlow: HandCoins,
  reconstructionRadar: Radar,
  protectionLevel: ShieldCheck,
};

const PROTECTION_TILES = Array.from({ length: NUMERALS.modules }, (_, index) => index);

export type ThroneStatusTone = "live" | "idle" | "offline";

const STATUS_DOT: Record<ThroneStatusTone, string> = {
  live: "bg-emerald-300 shadow-[0_0_8px_#34d399]",
  idle: "bg-[#f5d27a]/70",
  offline: "bg-white/30",
};

function ZakatVisual({ active }: { active: boolean }) {
  return (
    <div
      aria-hidden
      className="relative flex h-16 flex-col justify-center gap-2 overflow-hidden rounded-xl border border-white/10 bg-black/25 px-3"
      dir="ltr"
    >
      {[0, 1, 2].map((lane) => (
        <span
          key={lane}
          className={`throne-flow block h-1.5 rounded-full bg-[linear-gradient(90deg,transparent_0%,rgba(245,210,122,.8)_50%,transparent_100%)] ${
            active ? "opacity-100" : "opacity-55"
          }`}
          style={{ animationDelay: `${lane * 0.9}s` }}
        />
      ))}
      <span className="absolute end-3 top-1/2 -translate-y-1/2 font-mono text-lg text-[#f5d27a]/70">
        π
      </span>
    </div>
  );
}

function RadarVisual({ zones }: { zones: string[] }) {
  return (
    <div aria-hidden className="grid h-16 grid-cols-2 gap-2">
      {zones.map((zone, index) => (
        <div
          key={zone}
          className="relative grid place-items-center overflow-hidden rounded-xl border border-white/10 bg-black/25"
        >
          <span
            className="radar-ping absolute size-12 rounded-full border border-[#f5d27a]/40"
            style={{ animationDelay: `${index * 0.9}s` }}
          />
          <span className="relative text-sm font-medium text-white/80">{zone}</span>
        </div>
      ))}
    </div>
  );
}

function ProtectionVisual({ label }: { label: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="grid h-16 grid-cols-[repeat(19,minmax(0,1fr))] grid-rows-6 gap-0.5"
      dir="ltr"
    >
      {PROTECTION_TILES.map((tile) => (
        <span
          key={tile}
          aria-hidden
          className={`rounded-[2px] ${
            tile % NUMERALS.modulesPerScroll === NUMERALS.modulesPerScroll - 1
              ? "bg-[#f5d27a]/80"
              : "bg-[#f5d27a]/20"
          }`}
        />
      ))}
    </div>
  );
}

interface ThroneModuleLayoutProps {
  icon: ReactNode;
  title: string;
  code: string;
  spec: string;
  status: string;
  statusTone: ThroneStatusTone;
  active: boolean;
  visual: ReactNode;
  value: string;
  unit: string;
  note: string;
  footer?: ReactNode;
  children?: ReactNode;
}

export function ThroneModuleLayout({
  icon,
  title,
  code,
  spec,
  status,
  statusTone,
  active,
  visual,
  value,
  unit,
  note,
  footer,
  children,
}: ThroneModuleLayoutProps) {
  return (
    <article
      className={`sultan-glass flex flex-col rounded-3xl p-5 transition-shadow duration-500 ${
        active ? "ring-1 ring-[#f5d27a]/45 shadow-[0_0_50px_-12px_rgba(245,210,122,.45)]" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-[#f5d27a]/25 bg-[#f5d27a]/[.08] text-[#f5d27a]">
            {icon}
          </span>
          <div>
            <h3 className="text-base font-semibold">{title}</h3>
            <p
              className="mt-0.5 font-mono text-[10px] tracking-[.12em] text-[#f5d27a]/75"
              dir="ltr"
            >
              {code}
            </p>
          </div>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/10 bg-black/20 px-2.5 py-1 text-[10px] text-white/60">
          <span aria-hidden className={`size-1.5 rounded-full ${STATUS_DOT[statusTone]}`} />
          {status}
        </span>
      </div>

      <p className="mt-4 font-mono text-[10px] uppercase tracking-[.16em] text-white/35" dir="ltr">
        {spec}
      </p>

      <div className="mt-4">{visual}</div>

      <div className="mt-4 flex flex-wrap items-baseline gap-2">
        <p className="sultan-gold-text text-3xl font-semibold leading-none">{value}</p>
        <p className="text-[11px] text-white/50">{unit}</p>
      </div>

      {children}

      <p className="mt-3 text-[11px] leading-5 text-white/45">{note}</p>

      {footer}
    </article>
  );
}

interface ThroneModuleCardProps {
  module: ThroneStaticModule;
  copy: ThroneCopy;
  locale: Locale;
  active: boolean;
}

export function ThroneModuleCard({ module, copy, locale, active }: ThroneModuleCardProps) {
  const m: ThroneModuleCopy = copy.modules[module.id];
  const panel = copy.panel;
  const Icon = MODULE_ICONS[module.id];
  const zones = sovereignCopy(locale).radar.zones.map((zone) => zone.name);

  let visual: ReactNode;
  if (module.id === "zakatFlow") visual = <ZakatVisual active={active} />;
  else if (module.id === "reconstructionRadar") visual = <RadarVisual zones={zones} />;
  else visual = <ProtectionVisual label={panel.matrixLabel} />;

  let footer: ReactNode;
  if (module.id === "reconstructionRadar") {
    footer = (
      <Link
        to="/"
        hash="radar"
        className="mt-3 inline-flex items-center gap-1.5 text-xs text-[#f5d27a] underline-offset-4 transition-colors hover:underline"
      >
        {panel.radarLink}
        <ArrowUpRight className="size-3.5" aria-hidden />
      </Link>
    );
  } else if (module.id === "zakatFlow") {
    footer = (
      <Link
        to="/"
        hash="payment"
        className="mt-3 inline-flex items-center gap-1.5 text-xs text-[#f5d27a] underline-offset-4 transition-colors hover:underline"
      >
        {panel.zakatLink}
        <ArrowUpRight className="size-3.5" aria-hidden />
      </Link>
    );
  }

  return (
    <ThroneModuleLayout
      icon={<Icon className="size-5" aria-hidden />}
      title={m.title}
      code={module.code}
      spec={module.spec}
      status={m.status}
      statusTone={active ? "live" : "idle"}
      active={active}
      visual={visual}
      value={m.value}
      unit={m.unit}
      note={m.note}
      footer={footer}
    />
  );
}
