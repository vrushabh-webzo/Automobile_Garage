// src/hooks/useTranslation.js
import { useSelector } from 'react-redux';
import translations from '@/i18n/translations.json';

export function useTranslation() {
  const lang = useSelector((state) => state.ui.lang);
  return {
    lang,
    t: translations[lang] || translations.en,
  };
}
