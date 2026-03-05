import { useTranslation as useI18nTranslation } from 'react-i18next';
import { Language } from '@/shared/config/i18n/languages';

/**
 * Хук для работы с переводами
 * Расширяет стандартный useTranslation из react-i18next
 */
export function useTranslation() {
  const { t, i18n } = useI18nTranslation();

  const changeLanguage = (lang: Language) => {
    i18n.changeLanguage(lang);
  };

  const currentLanguage = i18n.language as Language;

  return {
    t,
    i18n,
    changeLanguage,
    currentLanguage,
  };
}
