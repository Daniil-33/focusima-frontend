import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { en, ru } from './locales';

/**
 * Конфигурация i18next
 * - Автоматическое определение языка браузера
 * - Сохранение выбранного языка в localStorage
 * - Fallback на английский
 */
i18n
  .use(LanguageDetector) // Автоопределение языка
  .use(initReactI18next) // React интеграция
  .init({
    resources: {
      en: { translation: en.translation },
      ru: { translation: ru.translation },
    },
    fallbackLng: 'en',
    debug: false,
    
    interpolation: {
      escapeValue: false, // React уже защищает от XSS
    },

    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
  });

export default i18n;
