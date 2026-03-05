import { ReactNode, useEffect } from 'react';
import { I18nextProvider } from 'react-i18next';
import i18n from '@/shared/config/i18n/i18n';

interface I18nProviderProps {
  children: ReactNode;
}

/**
 * Провайдер мультиязычности
 * Инициализирует i18next и предоставляет контекст переводов
 */
export function I18nProvider({ children }: I18nProviderProps) {
  useEffect(() => {
    // i18n уже инициализирован в модуле, просто логируем
    console.log('🌍 i18n initialized with language:', i18n.language);
  }, []);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
