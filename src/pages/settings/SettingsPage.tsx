import { useTranslation } from 'react-i18next';

/**
 * Страница Settings
 * Настройки приложения
 */
export function SettingsPage() {
  const { t } = useTranslation();

  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-50 mb-2">
          ⚙️ {t('settings.title')}
        </h1>
        <p className="text-neutral-600 dark:text-neutral-400 mb-8">
          {t('settings.subtitle')}
        </p>
        
        <div className="bg-neutral-100 dark:bg-neutral-800 rounded-lg p-12 text-center border-2 border-dashed border-neutral-300 dark:border-neutral-700">
          <div className="text-6xl mb-4">🔧</div>
          <h2 className="text-xl font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
            {t('settings.comingSoon.title')}
          </h2>
          <p className="text-neutral-500 dark:text-neutral-500">
            {t('settings.comingSoon.description')}
          </p>
        </div>
      </div>
    </div>
  );
}
