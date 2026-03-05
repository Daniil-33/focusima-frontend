import { UiIcon, IconName } from '@/shared/ui';
import { useTheme } from '@/contexts/ThemeContext';
import { LanguageSwitcher } from '@/shared/ui/LanguageSwitcher';

interface TopBarProps {
    title: string;
}

export function TopBarWidget({ title }: TopBarProps) {
    const { theme, toggleTheme } = useTheme();

    return (
        <header className="h-16 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
            <div className="h-full px-6 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-neutral-900 dark:text-white">{title}</h2>

                <div className="flex items-center gap-2">
                    <LanguageSwitcher />

                    <button
                        onClick={toggleTheme}
                        className="p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300 transition-colors"
                        aria-label="Toggle theme"
                    >
                        {theme === 'dark' ? (
                            <UiIcon icon={IconName.SUN} size={20} />
                        ) : (
                            <UiIcon icon={IconName.MOON} size={20} />
                        )}
                    </button>
                </div>
            </div>
        </header>
    );
}
