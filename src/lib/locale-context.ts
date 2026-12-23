import { createContext, useContext } from "react";
import type { Locale, TextDirection } from "./covenant";
import type { AppCopy } from "./i18n";
import type { LegalCopy } from "./legal";

export interface LocaleContextValue {
  locale: Locale;
  dir: TextDirection;
  copy: AppCopy;
  legal: LegalCopy;
  setLocale: (locale: Locale) => void;
}

export const LocaleContext = createContext<LocaleContextValue | null>(null);

export function useLocale(): LocaleContextValue {
  const context = useContext(LocaleContext);
  if (!context) throw new Error("useLocale must be used within LocaleProvider");
  return context;
}
