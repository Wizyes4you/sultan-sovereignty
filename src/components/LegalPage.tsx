import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { SultanBackdrop } from "@/components/SultanBackdrop";
import { COVENANT } from "@/lib/covenant";
import { useLocale } from "@/lib/locale-context";

export function LegalPage({ kind }: { kind: "privacy" | "terms" }) {
  const { locale, dir, legal } = useLocale();
  const doc = legal[kind];
  const otherPath: "/privacy" | "/terms" = kind === "privacy" ? "/terms" : "/privacy";

  return (
    <main
      dir={dir}
      lang={locale}
      className="sultan-bg relative min-h-screen overflow-hidden text-white"
    >
      <SultanBackdrop />
      <div className="relative z-10 mx-auto flex min-h-screen max-w-4xl flex-col px-4 py-8 sm:px-6 sm:py-14">
        <header className="mb-8 border-b border-amber-200/15 pb-8">
          <nav
            aria-label={legal.navAria}
            className="mb-10 flex flex-wrap items-center justify-between gap-4 text-sm"
          >
            <Link
              to="/"
              className="font-semibold text-amber-200 transition-colors hover:text-white"
            >
              {COVENANT.lockedTerms.brand}
            </Link>
            <div className="flex flex-wrap items-center gap-4 text-white/60">
              <Link
                to="/privacy"
                aria-current={kind === "privacy" ? "page" : undefined}
                className={
                  kind === "privacy" ? "text-amber-200" : "transition-colors hover:text-amber-200"
                }
              >
                {legal.privacyLabel}
              </Link>
              <Link
                to="/terms"
                aria-current={kind === "terms" ? "page" : undefined}
                className={
                  kind === "terms" ? "text-amber-200" : "transition-colors hover:text-amber-200"
                }
              >
                {legal.termsLabel}
              </Link>
              <LanguageSwitcher />
            </div>
          </nav>
          <p className="mb-3 text-sm text-amber-200/75">{doc.eyebrow}</p>
          <h1 className="sultan-gold-text text-3xl font-bold sm:text-5xl">{doc.title}</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/65">{doc.intro}</p>
          <p className="mt-5 text-xs text-white/40">
            {doc.effectiveLabel}: {doc.effectiveDate}
          </p>
        </header>

        <div className="sultan-glass mb-8 rounded-2xl p-5 sm:p-6">
          <p className="text-sm leading-7 text-amber-100/85">{doc.note}</p>
        </div>

        <div className="space-y-4">
          {doc.sections.map((section) => (
            <section key={section.title} className="sultan-glass rounded-2xl p-5 sm:p-7">
              <h2 className="mb-3 text-base font-semibold leading-7 text-amber-100 sm:text-lg">
                {section.title}
              </h2>
              <p className="text-sm leading-7 text-white/75">{section.body}</p>
            </section>
          ))}
        </div>

        <p className="mt-6 text-xs leading-6 text-white/45">{legal.verseNote}</p>

        <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-amber-200/15 pt-6 text-sm text-white/55">
          <Link
            to="/"
            className="inline-flex items-center gap-2 transition-colors hover:text-amber-200"
          >
            <ArrowLeft aria-hidden className="h-4 w-4 rtl:rotate-180" />
            {legal.backHome}
          </Link>
          <Link to={otherPath} className="text-amber-200 transition-colors hover:text-white">
            {doc.otherLabel}
          </Link>
        </footer>
      </div>
    </main>
  );
}
