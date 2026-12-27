import { Link } from "@tanstack/react-router";
import { Radio, Wallet } from "lucide-react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Button } from "@/components/ui/button";
import { COVENANT } from "@/lib/covenant";
import { genesisCopy } from "@/lib/genesis";
import { useLocale } from "@/lib/locale-context";
import { pillarsCopy } from "@/lib/pillars";
import { sovereignCopy } from "@/lib/sovereign";
import { throneCopy } from "@/lib/throne";

export type WalletState = "idle" | "connecting" | "connected";

interface SovereignHeaderProps {
  wallet: WalletState;
  username: string | null;
  onConnect: () => void;
}

export function SovereignHeader({ wallet, username, onConnect }: SovereignHeaderProps) {
  const { locale, copy } = useLocale();
  const { nav, header, common } = copy;
  const sovereignNav = sovereignCopy(locale).nav;
  const genesisNav = genesisCopy(locale).nav;
  const pillarsNav = pillarsCopy(locale).nav;
  const throneNav = throneCopy(locale).nav;

  return (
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
          onClick={onConnect}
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
          <a href="#palace" className="transition-colors hover:text-[#f5d27a]">
            {sovereignNav.palace}
          </a>
          <a href="#genesis" className="transition-colors hover:text-[#f5d27a]">
            {genesisNav}
          </a>
          <a href="#gates" className="transition-colors hover:text-[#f5d27a]">
            {nav.gates}
          </a>
          <a href="#senses" className="transition-colors hover:text-[#f5d27a]">
            {sovereignNav.senses}
          </a>
          <a href="#radar" className="transition-colors hover:text-[#f5d27a]">
            {sovereignNav.radar}
          </a>
          <a href="#alignment" className="transition-colors hover:text-[#f5d27a]">
            {sovereignNav.alignment}
          </a>
          <a href="#values" className="transition-colors hover:text-[#f5d27a]">
            {pillarsNav}
          </a>
          <Link to="/throne" className="transition-colors hover:text-[#f5d27a]">
            {throneNav}
          </Link>
          <a href="#haron" className="transition-colors hover:text-[#f5d27a]">
            {nav.support}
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
  );
}
