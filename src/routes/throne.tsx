import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { ThroneGate } from "@/components/ThroneGate";
import { ThroneInterface } from "@/components/ThroneInterface";
import { COVENANT } from "@/lib/covenant";
import { useLocale } from "@/lib/locale-context";
import { THRONE_TAG, throneCopy } from "@/lib/throne";

export const Route = createFileRoute("/throne")({
  head: () => ({
    meta: [
      { title: "واجهة العرش — لوحة السيادة | سلطان" },
      {
        name: "description",
        content:
          "لوحة سيادة سلطان: نبض الرعاة، ومجرى الزكاة على شبكة Pi، ورادار الإعمار لغزة والسودان، وطبقة الحماية 114، وأمر OPEN_GATES.",
      },
      { property: "og:title", content: "واجهة العرش — لوحة السيادة | سلطان" },
      {
        property: "og:description",
        content:
          "لوحة سيادة سلطان: نبض الرعاة، ومجرى الزكاة على شبكة Pi، ورادار الإعمار لغزة والسودان، وطبقة الحماية 114، وأمر OPEN_GATES.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { property: "og:url", content: "https://sultan-sovereignty.vercel.app/throne" },
    ],
    links: [{ rel: "canonical", href: "https://sultan-sovereignty.vercel.app/throne" }],
  }),
  component: ThronePage,
});

function ThronePage() {
  const { locale, dir } = useLocale();
  const copy = throneCopy(locale);
  const [unlocked, setUnlocked] = useState(false);

  return (
    <div
      dir={dir}
      lang={locale}
      className="sultan-bg relative min-h-screen overflow-hidden text-white"
    >
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 opacity-30 [background-image:linear-gradient(rgba(245,210,122,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(245,210,122,.06)_1px,transparent_1px)] [background-size:72px_72px]"
      />

      <header className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-5 lg:px-12">
        <Link to="/" className="flex items-center gap-3" aria-label={COVENANT.lockedTerms.brand}>
          <span className="grid size-10 place-items-center rounded-xl border border-[#f5d27a]/40 bg-[#f5d27a]/10 text-lg font-bold text-[#f5d27a] shadow-[0_0_24px_rgba(245,210,122,.2)]">
            س
          </span>
          <span className="block">
            <span className="block text-base font-semibold leading-none">
              {COVENANT.lockedTerms.brand}
            </span>
            <span
              className="mt-1 block font-mono text-[10px] uppercase tracking-[.25em] text-white/45"
              dir="ltr"
            >
              {THRONE_TAG}
            </span>
          </span>
        </Link>

        <LanguageSwitcher />
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-5 pb-16 pt-8 lg:px-12 lg:pt-12">
        {unlocked ? <ThroneInterface /> : <ThroneGate onUnlock={() => setUnlocked(true)} />}
      </main>

      <footer className="relative z-10 border-t border-white/10 px-5 py-6 lg:px-12">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 text-xs text-white/45">
          <span className="text-[11px]">
            <span className="font-semibold text-[#f5d27a]/80">{COVENANT.lockedTerms.key}</span>{" "}
            <span className="font-mono" dir="ltr">
              · YS-361
            </span>
          </span>
          <Link to="/" className="transition-colors hover:text-[#f5d27a]">
            {copy.panel.backHome}
          </Link>
        </div>
      </footer>
    </div>
  );
}
