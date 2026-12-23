import { Languages } from "lucide-react";
import { LOCALES } from "@/lib/covenant";
import { useLocale } from "@/lib/locale-context";

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { locale, setLocale, copy } = useLocale();

  return (
    <div
      role="group"
      aria-label={copy.language.aria}
      className={`flex items-center gap-2 ${className}`}
      dir="ltr"
    >
      <Languages aria-hidden className="size-3.5 shrink-0 text-[#f5d27a]" />
      <span className="sr-only">{copy.language.label}</span>
      <div className="flex flex-wrap items-center gap-1">
        {LOCALES.map(({ code, name }) => {
          const active = locale === code;
          return (
            <button
              key={code}
              type="button"
              lang={code}
              title={name}
              aria-label={name}
              aria-pressed={active}
              onClick={() => setLocale(code)}
              className={`rounded-md border px-1.5 py-0.5 text-[10px] font-semibold tracking-[.12em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d27a] ${
                active
                  ? "border-[#f5d27a]/50 bg-[#f5d27a]/15 text-[#f5d27a]"
                  : "border-white/10 bg-white/[.04] text-white/50 hover:border-white/25 hover:text-white"
              }`}
            >
              {code.toUpperCase()}
            </button>
          );
        })}
      </div>
    </div>
  );
}
