import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import ar from '~/i18n/locales/ar';
import en from '~/i18n/locales/en';
import { useAppStore } from '~/store';

//
//

export type Locale = 'en' | 'ar';
export type Direction = 'ltr' | 'rtl';

type Translations = Record<string, Record<string, string>>;

//
//

const translations: Record<Locale, Translations> = { en, ar };

//
//

interface I18nContextValue {
  locale: Locale;
  dir: Direction;
  t: (key: string) => string;
  setLocale: (locale: Locale) => void;
}

//
//

const I18nContext = createContext<I18nContextValue | null>(null);

//
//

interface I18nProviderProps {
  children: ReactNode;
  defaultLocale?: Locale;
}

//
//

export function I18nProvider({ children, defaultLocale = 'en' }: I18nProviderProps) {
  const [locale, setLocaleState] = useState<Locale>(defaultLocale);
  const setLocaleInfo = useAppStore((state) => state.setLocaleInfo);

  const dir: Direction = locale === 'ar' ? 'rtl' : 'ltr';

  //
  //

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale, dir]);

  //
  //

  useEffect(() => {
    setLocaleInfo(defaultLocale);
  }, [defaultLocale, setLocaleInfo]);

  //
  //

  const t = useCallback(
    (key: string): string => {
      const [section, field] = key.split('.');

      return translations[locale][section]?.[field] ?? key;
    },
    [locale],
  );

  //
  //

  const setLocale = useCallback(
    (newLocale: Locale) => {
      setLocaleState(newLocale);
      setLocaleInfo(newLocale);
    },
    [setLocaleInfo],
  );

  //
  //

  const value = useMemo(
    () => ({ locale, dir, t, setLocale }),
    [locale, dir, t, setLocale],
  );

  return (
    <I18nContext.Provider value={value}>
      {children}
    </I18nContext.Provider>
  );
}

//
//

export function useI18n() {
  const ctx = useContext(I18nContext);

  if (!ctx) {
    throw new Error('useI18n must be used within an I18nProvider');
  }

  return ctx;
}

//
//

export function useTranslation() {
  const { t } = useI18n();

  return { t };
}