import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowUpRight,
  Eye,
  Globe2,
  LockKeyhole,
  Network,
  Radio,
  ShieldCheck,
  Sparkles,
  Waves,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { HaronLayer } from "@/components/HaronLayer";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { PiPaymentButton } from "@/components/PiPaymentButton";
import { QuranVerse } from "@/components/QuranVerse";
import { COVENANT } from "@/lib/covenant";
import { useLocale } from "@/lib/locale-context";
import { authenticatePi, establishSession, initPi } from "@/lib/pi-client";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "سلطان — كن فيكون يس | السيادة المبينة" },
      {
        name: "description",
        content:
          "سلطان: منظومة سيادية واحدة على شبكة Pi بوضع «كن فيكون يس»، مع طبقة دعم «هارون» للوضوح والتحقق، وكل آية قرآنية تُذكر بمرجعها.",
      },
    ],
  }),
  component: Index,
});

const GATE_ICONS = [Sparkles, Network, ShieldCheck] as const;

function Index() {
  const { locale, dir, copy } = useLocale();
  const { hero, gates, senses, wealth, payment, footer, nav, header, common } = copy;

  const [wallet, setWallet] = useState<"idle" | "connecting" | "connected">("idle");
  const [username, setUsername] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [sensesActive, setSensesActive] = useState(false);
  const [constitutionOpen, setConstitutionOpen] = useState(false);

  const connectWallet = async () => {
    setWallet("connecting");
    setError(null);
    try {
      await initPi();
      const auth = await authenticatePi();
      await establishSession(auth.accessToken);
      setUsername(auth.user.username);
      setWallet("connected");
    } catch (err) {
      setError(err instanceof Error ? err.message : payment.errorFallback);
      setWallet("idle");
    }
  };

  const scrollToHaron = () => {
    document.getElementById("haron")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      id="top"
      dir={dir}
      lang={locale}
      className="sultan-bg min-h-screen overflow-hidden text-white"
    >
      <div className="pointer-events-none fixed inset-0 opacity-30 [background-image:linear-gradient(rgba(245,210,122,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(245,210,122,.06)_1px,transparent_1px)] [background-size:72px_72px]" />

      <header className="relative z-10 border-b border-white/10 px-5 py-5 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link to="/" className="flex items-center gap-3" aria-label={COVENANT.lockedTerms.brand}>
            <span className="grid size-10 place-items-center rounded-xl border border-[#f5d27a]/40 bg-[#f5d27a]/10 text-lg font-bold text-[#f5d27a] shadow-[0_0_24px_rgba(245,210,122,.2)]">
              س
            </span>
            <span className="block">
              <span className="block text-base font-semibold leading-none">
                {COVENANT.lockedTerms.brand}
              </span>
              <span
                className="mt-1 block text-[10px] uppercase tracking-[.25em] text-white/45"
                dir="ltr"
              >
                SULTAN · UNIVERSAL OS
              </span>
            </span>
          </Link>

          <Button
            onClick={connectWallet}
            disabled={wallet === "connecting" || wallet === "connected"}
            className="sultan-gold-btn h-9 rounded-lg px-4 text-xs"
          >
            <Wallet data-icon="inline-start" />
            {wallet === "connected"
              ? `@${username}`
              : wallet === "connecting"
                ? common.connecting
                : common.connectPi}
          </Button>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
          <nav
            aria-label={nav.home}
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/55"
          >
            <a href="#haron" className="transition-colors hover:text-[#f5d27a]">
              {nav.support}
            </a>
            <a href="#gates" className="transition-colors hover:text-[#f5d27a]">
              {nav.gates}
            </a>
            <a href="#payment" className="transition-colors hover:text-[#f5d27a]">
              {nav.payment}
            </a>
            <Link to="/contact" className="transition-colors hover:text-[#f5d27a]">
              {nav.contact}
            </Link>
            <Link to="/privacy" className="transition-colors hover:text-[#f5d27a]">
              {nav.privacy}
            </Link>
            <Link to="/terms" className="transition-colors hover:text-[#f5d27a]">
              {nav.terms}
            </Link>
          </nav>
          <LanguageSwitcher className="ms-auto" />
          <span
            className="hidden items-center gap-2 text-[10px] uppercase tracking-[.18em] text-white/40 lg:flex"
            dir="ltr"
          >
            <Radio className="size-3 text-[#f5d27a]" /> {header.modeBadge}
            <span className="ms-2 size-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
          </span>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-7xl px-5 pb-16 pt-12 lg:px-12 lg:pt-20">
        <section className="grid items-center gap-12 lg:grid-cols-[1.15fr_.85fr]">
          <div>
            <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#f5d27a]/25 bg-[#f5d27a]/[.06] px-3 py-1.5 text-[11px] text-[#f5d27a]">
              <Activity className="size-3" />
              <span>{hero.badge}</span>
              <span className="text-[#f5d27a]/45">·</span>
              <span className="font-mono tracking-wide" dir="ltr">
                {COVENANT.mode}
              </span>
            </div>

            <h1 className="max-w-3xl">
              <span className="block text-5xl font-semibold leading-[1.1] sm:text-7xl">
                {COVENANT.lockedTerms.brand}
              </span>
              <span className="sultan-gold-text mt-3 block text-3xl font-semibold leading-[1.2] sm:text-5xl">
                {hero.accent}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-white/65 text-pretty">
              {hero.body}
            </p>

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
                <button
                  type="button"
                  className="underline underline-offset-4"
                  onClick={() => setError(null)}
                >
                  {common.dismiss}
                </button>
              </div>
            )}

            <QuranVerse id={hero.verseKey} locale={locale} className="mt-8 max-w-xl" />
          </div>

          <div
            role="img"
            aria-label={`${COVENANT.lockedTerms.key} — ${hero.sealCaption}`}
            className="relative mx-auto aspect-square w-full max-w-[390px]"
          >
            <div className="sultan-spin-slow absolute inset-5 rounded-full border border-dashed border-[#f5d27a]/20" />
            <div
              className="sultan-spin-slow absolute inset-16 rounded-full border border-[#a78bfa]/25"
              style={{ animationDirection: "reverse" }}
            />
            <div className="sultan-glass sultan-pulse-glow absolute inset-24 grid place-items-center rounded-full border-[#f5d27a]/40">
              <div className="text-center">
                <p className="text-6xl font-semibold leading-none text-[#f5d27a]">
                  {COVENANT.lockedTerms.key}
                </p>
                <p className="mt-2 text-[10px] text-white/55">{hero.sealCaption}</p>
              </div>
            </div>
            <div className="absolute end-3 top-3 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-center backdrop-blur">
              <p className="text-2xl font-semibold leading-none text-[#f5d27a]">{hero.orbit}</p>
              <p className="mt-1 text-[9px] text-white/50" dir="ltr">
                SENSE SYNC
              </p>
            </div>
            <div className="absolute start-2 top-1/2 -translate-y-1/2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-[10px] text-white/55 backdrop-blur">
              <Eye className="mb-1 size-3 text-[#f5d27a]" aria-hidden /> {hero.chipHudhudLabel}
              <br />
              <span className="text-white">{hero.chipHudhudStatus}</span>
            </div>
            <div className="absolute end-0 top-1/3 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-[10px] text-white/55 backdrop-blur">
              <Waves className="mb-1 size-3 text-[#f5d27a]" aria-hidden /> {hero.chipRaghadanLabel}
              <br />
              <span className="text-white">{hero.chipRaghadanStatus}</span>
            </div>
          </div>
        </section>

        <section id="gates" aria-labelledby="gates-title" className="mt-16 scroll-mt-8">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs text-[#f5d27a]">{gates.eyebrow}</p>
              <h2
                id="gates-title"
                className="mt-1.5 text-2xl font-semibold text-balance sm:text-3xl"
              >
                {gates.title}
              </h2>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {gates.items.map((gate, index) => {
              const Icon = GATE_ICONS[index] ?? Sparkles;
              return (
                <div key={gate.label} className="sultan-glass rounded-2xl p-5">
                  <div className="flex items-start justify-between">
                    <Icon className="size-5 text-[#f5d27a]" aria-hidden />
                    <span className="text-[10px] tracking-[.16em] text-emerald-300">
                      {common.live}
                    </span>
                  </div>
                  <p className="mt-8 text-xs text-white/45">{gate.label}</p>
                  <p className="mt-2 text-xl font-semibold">{gate.value}</p>
                  <p className="mt-1 text-xs text-white/45">{gate.detail}</p>
                </div>
              );
            })}
          </div>
        </section>

        <div className="mt-4">
          <HaronLayer />
        </div>

        <section aria-labelledby="senses-title" className="sultan-glass mt-4 rounded-2xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs text-[#f5d27a]">{senses.eyebrow}</p>
              <h2 id="senses-title" className="mt-2 text-2xl font-semibold text-balance">
                {senses.title}
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-7 text-white/55">{senses.body}</p>
            </div>
            <Button
              onClick={() => setSensesActive(true)}
              disabled={sensesActive}
              className="sultan-gold-btn rounded-lg"
            >
              {sensesActive ? senses.activated : senses.activate}
            </Button>
          </div>

          <div className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {senses.items.map((sense) => (
              <div
                key={sense.name}
                className={`rounded-xl border p-3 transition-colors ${
                  sensesActive
                    ? "border-emerald-300/25 bg-emerald-300/[.06]"
                    : "border-white/10 bg-black/10"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm">{sense.name}</span>
                  <span
                    aria-hidden
                    className={`size-1.5 rounded-full ${sensesActive ? "bg-emerald-300" : "bg-white/25"}`}
                  />
                </div>
                <p className="mt-2 text-[10px] text-white/40">
                  {senses.surahKey} · {sense.key}
                </p>
                {sensesActive && (
                  <p className="mt-2 text-[10px] text-emerald-200">{senses.synced}</p>
                )}
              </div>
            ))}
          </div>

          <div aria-live="polite">
            {sensesActive && (
              <div className="mt-5 border-t border-white/10 pt-5">
                <p className="text-xs text-[#f5d27a]">{senses.note}</p>
                <QuranVerse id={senses.verseKey} locale={locale} className="mt-3 max-w-2xl" />
              </div>
            )}
          </div>
        </section>

        <section className="mt-4 grid gap-4 lg:grid-cols-[1.25fr_.75fr]">
          <div className="sultan-glass rounded-2xl p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs text-[#f5d27a]">{wealth.eyebrow}</p>
                <h2 className="mt-2 text-2xl font-semibold text-balance">{wealth.title}</h2>
              </div>
              <LockKeyhole className="size-5 text-white/35" aria-hidden />
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {wealth.stats.map((stat) => (
                <div key={stat.label} className="rounded-xl border border-white/10 bg-black/10 p-4">
                  <p className="text-2xl font-semibold text-[#f5d27a]">{stat.value}</p>
                  <p className="mt-2 text-[10px] leading-4 text-white/45">{stat.label}</p>
                </div>
              ))}
            </div>

            <p className="mt-6 text-xs text-[#f5d27a]">{wealth.basisPrefix}</p>
            <QuranVerse id={wealth.verseKey} locale={locale} className="mt-3" />
          </div>

          <div id="payment" className="sultan-glass scroll-mt-8 rounded-2xl p-6">
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-lg bg-[#f5d27a]/10 text-[#f5d27a]">
                <Globe2 className="size-4" aria-hidden />
              </span>
              <div>
                <p className="text-xs text-white/45">{payment.eyebrow}</p>
                <p className="font-medium">{payment.title}</p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-7 text-white/55">{payment.body}</p>

            <div className="mt-5" dir="ltr">
              {wallet === "connected" ? (
                <div dir={dir}>
                  <p className="mb-3 text-xs text-emerald-200">
                    {payment.connectedAs} @{username}
                  </p>
                  <PiPaymentButton userName={username ?? undefined} />
                </div>
              ) : (
                <Button
                  variant="outline"
                  onClick={connectWallet}
                  disabled={wallet === "connecting"}
                  className="w-full border-[#f5d27a]/30 bg-white/5 text-[#f5d27a] hover:bg-[#f5d27a]/10 hover:text-[#f5d27a]"
                >
                  {wallet === "connecting" ? common.connecting : payment.connect}
                </Button>
              )}
            </div>

            <p className="mt-4 text-xs leading-6 text-white/45">{payment.note}</p>
            <p className="mt-4 text-xs text-[#f5d27a]">{payment.verseIntro}</p>
            <QuranVerse id={payment.verseKey} locale={locale} className="mt-2" />
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10 px-5 py-7 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-white/50">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-semibold text-[#f5d27a]">{footer.line1}</span>
              <span aria-hidden>·</span>
              <span>{footer.line2}</span>
            </div>
            <nav aria-label={nav.home} className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <Link to="/contact" className="transition-colors hover:text-[#f5d27a]">
                {nav.contact}
              </Link>
              <Link to="/privacy" className="transition-colors hover:text-[#f5d27a]">
                {nav.privacy}
              </Link>
              <Link to="/terms" className="transition-colors hover:text-[#f5d27a]">
                {nav.terms}
              </Link>
              <a href="#top" className="transition-colors hover:text-[#f5d27a]">
                {footer.backToTop}
              </a>
            </nav>
          </div>
          <p className="text-[11px] text-white/35">
            {footer.citationNote} · {footer.rights}
          </p>
        </div>
      </footer>
    </div>
  );
}
