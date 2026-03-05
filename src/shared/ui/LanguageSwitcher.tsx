import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { UiIcon, IconName } from './UIIcon';
import { LANGUAGES, Language } from '@/shared/config/i18n/languages';

/**
 * Переключатель языка
 * Dropdown с выбором языка из списка поддерживаемых
 */
export function LanguageSwitcher() {
    const { i18n, t } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);

    const currentLanguage = i18n.language as Language;
    const currentLangInfo = LANGUAGES.find((lang) => lang.code === currentLanguage);

    const handleLanguageChange = (langCode: Language) => {
        i18n.changeLanguage(langCode);
        setIsOpen(false);
    };

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="
          flex items-center gap-2 px-3 py-2 rounded-lg
          text-neutral-700 dark:text-neutral-300
          hover:bg-neutral-100 dark:hover:bg-neutral-800
          transition-colors
        "
                title={t('language.toggle')}
            >
                <UiIcon icon={IconName.GLOBE} size={20} />
                <span className="text-xl">{currentLangInfo?.flag}</span>
                <span className="text-sm font-medium hidden sm:inline">
                    {currentLangInfo?.code.toUpperCase()}
                </span>
            </button>

            {isOpen && (
                <>
                    {/* Backdrop */}
                    <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />

                    {/* Dropdown */}
                    <div
                        className="
            absolute right-0 mt-2 w-48 z-20
            bg-white dark:bg-neutral-800
            border border-neutral-200 dark:border-neutral-700
            rounded-lg shadow-lg
            overflow-hidden
          "
                    >
                        {LANGUAGES.map((lang) => {
                            const isActive = lang.code === currentLanguage;

                            return (
                                <button
                                    key={lang.code}
                                    onClick={() => handleLanguageChange(lang.code)}
                                    className={`
                    w-full flex items-center gap-3 px-4 py-3
                    text-left transition-colors
                    ${
                        isActive
                            ? 'bg-neutral-100 dark:bg-neutral-700 text-neutral-900 dark:text-white'
                            : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-750'
                    }
                  `}
                                >
                                    <span className="text-xl">{lang.flag}</span>
                                    <div className="flex-1">
                                        <div className="text-sm font-medium">{lang.nativeName}</div>
                                        <div className="text-xs text-neutral-500 dark:text-neutral-400">
                                            {lang.name}
                                        </div>
                                    </div>
                                    {isActive && (
                                        <span className="text-xs text-neutral-500 dark:text-neutral-400">
                                            ✓
                                        </span>
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </>
            )}
        </div>
    );
}
