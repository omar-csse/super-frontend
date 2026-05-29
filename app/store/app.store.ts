import { create } from 'zustand';

//
//

type Locale = 'en' | 'ar';
type Direction = 'ltr' | 'rtl';

//
//

interface AppState {
  loading: boolean;
  locale: Locale;
  dir: Direction;
  isEn: boolean;
  isAr: boolean;
  isLTR: boolean;
  isRTL: boolean;
  setLoading: (loading: boolean) => void;
  setLocaleInfo: (locale: Locale) => void;
}

//
//

function getLocaleInfo(locale: Locale) {
  const isAr = locale === 'ar';

  return {
    locale,
    dir: isAr ? ('rtl' as Direction) : ('ltr' as Direction),
    isEn: !isAr,
    isAr,
    isLTR: !isAr,
    isRTL: isAr,
  };
}

//
//

export const useAppStore = create<AppState>((set) => ({
  loading: false,
  ...getLocaleInfo('en'),

  setLoading: (loading) => set({ loading }),
  setLocaleInfo: (locale) => set(getLocaleInfo(locale)),
}));