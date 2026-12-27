import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { LockKeyhole, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/lib/locale-context";
import { isThroneAccessCode, THRONE_ACCESS_HINT, THRONE_TAG, throneCopy } from "@/lib/throne";

interface ThroneGateProps {
  onUnlock: () => void;
}

export function ThroneGate({ onUnlock }: ThroneGateProps) {
  const { locale } = useLocale();
  const gate = throneCopy(locale).gate;
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isThroneAccessCode(code)) {
      onUnlock();
      return;
    }
    setError(gate.error);
  };

  return (
    <section
      aria-labelledby="throne-gate-title"
      className="mx-auto flex min-h-[68vh] w-full max-w-md flex-col items-center justify-center py-8 text-center"
    >
      <div className="relative mb-7 grid size-24 place-items-center rounded-full border border-[#f5d27a]/40 bg-[radial-gradient(circle_at_32%_28%,rgba(245,210,122,.35),rgba(10,13,36,.92)_65%)] shadow-[0_0_60px_rgba(245,210,122,.28)]">
        <span
          aria-hidden
          className="sultan-spin-slow absolute inset-1.5 rounded-full border border-dashed border-[#f5d27a]/30"
        />
        <LockKeyhole className="relative size-8 text-[#f5d27a]" aria-hidden />
      </div>

      <p className="font-mono text-[10px] uppercase tracking-[.24em] text-[#f5d27a]/80" dir="ltr">
        {THRONE_TAG}
      </p>
      <h1 id="throne-gate-title" className="mt-3 text-3xl font-semibold text-balance sm:text-4xl">
        {gate.title}
      </h1>
      <p className="mt-3 text-sm leading-7 text-white/60 text-pretty">{gate.body}</p>

      <span className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-[#f5d27a]/25 bg-[#f5d27a]/[.06] px-3 py-1 text-[11px] text-[#f5d27a]">
        <LockKeyhole className="size-3" aria-hidden />
        {gate.badge}
      </span>

      <form onSubmit={submit} noValidate className="mt-7 w-full text-start">
        <label htmlFor="throne-code" className="block text-xs text-white/60">
          {gate.label}
        </label>
        <input
          id="throne-code"
          name="throne-code"
          type="text"
          value={code}
          onChange={(event) => {
            setCode(event.target.value);
            if (error) setError(null);
          }}
          dir="ltr"
          autoComplete="off"
          autoCapitalize="characters"
          autoCorrect="off"
          spellCheck={false}
          maxLength={32}
          placeholder={THRONE_ACCESS_HINT}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "throne-code-error" : undefined}
          className={`mt-2 h-12 w-full rounded-xl border bg-black/30 px-4 text-center font-mono text-base tracking-[.2em] text-[#f5d27a] transition-colors placeholder:text-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d27a] ${
            error ? "border-rose-400/60" : "border-[#f5d27a]/25 focus:border-[#f5d27a]/60"
          }`}
        />
        {error && (
          <p id="throne-code-error" role="alert" className="mt-2 text-xs leading-5 text-rose-300">
            {error}
          </p>
        )}
        <Button type="submit" className="sultan-gold-btn mt-4 h-12 w-full rounded-xl text-sm">
          {gate.submit}
        </Button>
      </form>

      <p className="mt-4 flex items-start gap-2 text-start text-[11px] leading-5 text-white/45">
        <ShieldAlert className="mt-0.5 size-3.5 shrink-0 text-[#f5d27a]/60" aria-hidden />
        {gate.note}
      </p>

      <Link
        to="/"
        className="mt-6 text-xs text-white/55 underline-offset-4 transition-colors hover:text-[#f5d27a] hover:underline"
      >
        {gate.back}
      </Link>
    </section>
  );
}
