import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Globe2, LockKeyhole, Network, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CoreValuesAlignment } from "@/components/CoreValuesAlignment";
import { GenesisRevelation } from "@/components/GenesisRevelation";
import { HaronLayer } from "@/components/HaronLayer";
import { NumericalAlignment } from "@/components/NumericalAlignment";
import { PalaceHero } from "@/components/PalaceHero";
import { PiPaymentButton } from "@/components/PiPaymentButton";
import { QuranVerse } from "@/components/QuranVerse";
import { ReconstructionRadar } from "@/components/ReconstructionRadar";
import { SevenSenses } from "@/components/SevenSenses";
import { SignalSyncProvider } from "@/components/SignalSyncProvider";
import { SovereignHeader, type WalletState } from "@/components/SovereignHeader";
import { useLocale } from "@/lib/locale-context";
import { authenticatePi, establishSession, initPi } from "@/lib/pi-client";
import { sovereignCopy } from "@/lib/sovereign";
import { throneCopy } from "@/lib/throne";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "سلطان — صرح السلام | كن فيكون يس" },
      {
        name: "description",
        content:
          "سلطان: صرح السلام الممرد على شبكة Pi بوضع «كن فيكون يس» — تسلسل بداية التنزيل (العلق، القلم، المزمل، المدثر، الفاتحة)، والحواس السبع، ورادار الإعمار لغزة والسودان، والرقيمات الـ19 والوحدات الـ114، ومفتاح السيادة YS-361، ومواءمة أركان الدين الخمسة بوحدات المنظومة العاملة، مع طبقة هارون للوضوح والتحقق، وكل آية قرآنية تُذكر بمرجعها.",
      },
    ],
  }),
  component: Index,
});

const GATE_ICONS = [Sparkles, Network, ShieldCheck] as const;

function Index() {
  const { locale, dir, copy } = useLocale();
  const { gates, wealth, payment, footer, nav, common } = copy;
  const sovereign = sovereignCopy(locale);

  const [wallet, setWallet] = useState<WalletState>("idle");
  const [username, setUsername] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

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

  return (
    <div
      id="top"
      dir={dir}
      lang={locale}
      className="sultan-bg min-h-screen overflow-hidden text-white"
    >
      <div className="pointer-events-none fixed inset-0 opacity-30 [background-image:linear-gradient(rgba(245,210,122,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(245,210,122,.06)_1px,transparent_1px)] [background-size:72px_72px]" />

      <SovereignHeader wallet={wallet} username={username} onConnect={connectWallet} />

      <main className="relative z-10 mx-auto max-w-7xl px-5 pb-16 pt-12 lg:px-12 lg:pt-20">
        <PalaceHero error={error} onDismissError={() => setError(null)} />

        <GenesisRevelation />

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

        <SignalSyncProvider>
          <div className="mt-4">
            <SevenSenses />
          </div>

          <ReconstructionRadar />
        </SignalSyncProvider>

        <NumericalAlignment />

        <div className="mt-4">
          <HaronLayer />
        </div>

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

        <CoreValuesAlignment />
      </main>

      <footer className="relative z-10 border-t border-white/10 px-5 py-7 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-4">
          <div>
            <p className="mb-2 text-xs text-[#f5d27a]">{sovereign.footerVerse.intro}</p>
            <QuranVerse id={sovereign.footerVerse.verseKey} locale={locale} className="max-w-3xl" />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-white/50">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-semibold text-[#f5d27a]">{footer.line1}</span>
              <span aria-hidden>·</span>
              <span>{footer.line2}</span>
            </div>
            <nav aria-label={nav.home} className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <Link to="/throne" className="transition-colors hover:text-[#f5d27a]">
                {throneCopy(locale).nav}
              </Link>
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
