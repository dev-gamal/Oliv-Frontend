import { useCallback, useEffect, useMemo, useState } from 'react';
import { STORAGE_KEYS } from '../constants';
import { I18nContext } from './i18nContextDef';
import { translations } from './translations';

function resolveInitialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.LANG);
    if (saved === 'ar' || saved === 'fr') return saved;
  } catch {
    // ignore storage errors
  }
  return 'fr';
}

function getByPath(obj, path) {
  return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
}

export const I18nProvider = ({ children }) => {
  const [lang, setLangState] = useState(resolveInitialLang);

  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    try {
      localStorage.setItem(STORAGE_KEYS.LANG, lang);
    } catch {
      // ignore
    }
  }, [lang, dir]);

  const setLang = useCallback((nextLang) => {
    setLangState(nextLang === 'ar' ? 'ar' : 'fr');
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === 'fr' ? 'ar' : 'fr'));
  }, []);

  const t = useCallback(
    (key, fallback) => {
      const dict = translations[lang] || translations.fr;
      const value = getByPath(dict, key);
      if (value !== undefined) return value;
      const frValue = getByPath(translations.fr, key);
      return frValue !== undefined ? frValue : fallback || key;
    },
    [lang]
  );

  const value = useMemo(
    () => ({
      lang,
      dir,
      isRtl: dir === 'rtl',
      setLang,
      toggleLang,
      t,
    }),
    [lang, dir, setLang, toggleLang, t]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export default I18nProvider;
