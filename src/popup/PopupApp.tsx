import { UIIcon } from '@/shared/ui/UIIcon';
import { QuickAccessControl } from './components/QuickAccessControl';
import { QuickTabControl } from './components/QuickTabControl';

export function PopupApp() {
    return (
        <div className="w-[360px] min-h-[500px] bg-gray-50 dark:bg-gray-900">
            {/* Header */}
            <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <UIIcon icon="FOCUS" size={20} className="text-blue-600" />
                        <h1 className="text-lg font-semibold text-gray-900 dark:text-white">
                            Focusima
                        </h1>
                    </div>
                    <a
                        href="/index.html"
                        target="_blank"
                        className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
                    >
                        <UIIcon icon="EXTERNAL_LINK" size={18} />
                    </a>
                </div>
            </div>

            {/* Quick Settings */}
            <div className="p-4 space-y-4">
                <QuickTabControl />
                <QuickAccessControl />
            </div>

            {/* Footer */}
            <div className="px-4 py-3 mt-4 border-t border-gray-200 dark:border-gray-700">
                <a
                    href="/index.html"
                    target="_blank"
                    className="flex items-center justify-center gap-2 text-sm text-blue-600 dark:text-blue-400 hover:underline"
                >
                    <UIIcon icon="SETTINGS_2" size={16} />
                    <span>Открыть полные настройки</span>
                </a>
            </div>
        </div>
    );
}
