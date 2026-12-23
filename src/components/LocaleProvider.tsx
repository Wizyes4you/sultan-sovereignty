import { useEffect, useMemo, useState } from "react";
import { PRIMARY_LOCALE, dirFor, type Locale } from "@/lib/covenant";
import { COPY } from "@/lib/i18n";
import { LEGAL_COPY } from "@/lib/legal";
import { LocaleContext, type LocaleContextValue } from "@/lib/locale-context";

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>(PRIMARY_LOCALE);
  const dir = dirFor(locale);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = dir;
    root.dataset.locale = locale;
  }, [locale, dir]);

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      dir,
      copy: COPY[locale],
      legal: LEGAL_COPY[locale],
      setLocale,
    }),
    [locale, dir],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}
