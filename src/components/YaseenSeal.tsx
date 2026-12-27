import { useEffect, useRef, useState } from "react";
import { COVENANT } from "@/lib/covenant";

interface YaseenSealProps {
  caption: string;
  hint: string;
  pulseUnit: string;
}

const GLOW_MS = 650;

export function YaseenSeal({ caption, hint, pulseUnit }: YaseenSealProps) {
  const [pulses, setPulses] = useState(0);
  const [burst, setBurst] = useState(0);
  const [glowing, setGlowing] = useState(false);
  const glowTimer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (glowTimer.current !== null) window.clearTimeout(glowTimer.current);
    },
    [],
  );

  const pulse = () => {
    setPulses((count) => count + 1);
    setBurst((count) => count + 1);
    setGlowing(true);
    if (glowTimer.current !== null) window.clearTimeout(glowTimer.current);
    glowTimer.current = window.setTimeout(() => setGlowing(false), GLOW_MS);
  };

  return (
    <button
      type="button"
      onClick={pulse}
      aria-label={`${COVENANT.lockedTerms.key} — ${caption}. ${hint}`}
      className={`absolute inset-[23%] grid cursor-pointer place-items-center rounded-full border border-[#f5d27a]/50 bg-[radial-gradient(circle_at_32%_28%,rgba(245,210,122,.42),rgba(12,15,40,.92)_62%)] text-[#f5d27a] transition-[transform,box-shadow] duration-200 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5d27a] ${
        glowing
          ? "scale-[1.04] shadow-[0_0_90px_rgba(245,210,122,.75),inset_0_0_40px_rgba(245,210,122,.35)]"
          : "shadow-[0_0_45px_rgba(245,210,122,.35),inset_0_0_28px_rgba(245,210,122,.16)]"
      }`}
    >
      <span aria-hidden className="absolute inset-[7px] rounded-full border border-[#f5d27a]/30" />
      <span
        aria-hidden
        className="sultan-spin-slow absolute inset-[13px] rounded-full border border-dashed border-[#f5d27a]/25"
      />
      <span className="relative block">
        <span className="block text-5xl font-semibold leading-none drop-shadow-[0_0_20px_rgba(245,210,122,.7)] sm:text-6xl">
          {COVENANT.lockedTerms.key}
        </span>
        <span className="mt-2 block text-[10px] text-white/60">{caption}</span>
        <span className="mt-1 block font-mono text-[10px] text-[#f5d27a]/85" dir="ltr">
          {pulses} {pulseUnit}
        </span>
      </span>
      {burst > 0 && (
        <span
          key={burst}
          aria-hidden
          className="sultan-seal-burst pointer-events-none absolute inset-0 rounded-full border-2 border-[#f5d27a]/70"
        />
      )}
    </button>
  );
}
