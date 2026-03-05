import { motion } from 'framer-motion';
import { UiIcon, IconName, UIToggle } from '@/shared/ui';
import type { LimitBehavior } from '../../types';

interface GlobalControlBlockProps {
    enabled: boolean;
    onToggle: (enabled: boolean) => void;
    limit: number;
    onLimitChange: (limit: number) => void;
    behavior: LimitBehavior;
    onBehaviorChange: (behavior: LimitBehavior) => void;
    disabled?: boolean;
}

export function GlobalControlBlock({
    enabled,
    onToggle,
    limit,
    onLimitChange,
    behavior,
    onBehaviorChange,
    disabled = false,
}: GlobalControlBlockProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`
                p-6 rounded-xl bg-neutral-800/80 dark:bg-neutral-800/80 
                border border-neutral-700 dark:border-neutral-700 
                shadow-lg mb-8
                ${disabled ? 'opacity-60' : ''}
            `}
        >
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-neutral-700 dark:bg-neutral-700 flex items-center justify-center">
                        <UiIcon icon={IconName.SETTINGS_2} size={20} color="rgb(212, 212, 212)" />
                    </div>
                    <div>
                        <h2 className="text-lg font-semibold text-neutral-50 dark:text-neutral-50">
                            Глобальный контроль
                        </h2>
                        <p className="text-sm text-neutral-400 dark:text-neutral-400">
                            Управление общим лимитом вкладок
                        </p>
                    </div>
                </div>
                <UIToggle enabled={enabled} onChange={onToggle} disabled={disabled} />
            </div>

            <div
                className={`grid grid-cols-1 md:grid-cols-2 gap-6 transition-opacity duration-300 ${
                    !enabled ? 'opacity-50 pointer-events-none' : ''
                }`}
            >
                <div>
                    <label className="block text-sm font-medium text-neutral-300 dark:text-neutral-300 mb-2">
                        Максимальное количество вкладок
                    </label>
                    <input
                        type="number"
                        min="1"
                        max="999"
                        value={limit}
                        onChange={(e) => onLimitChange(parseInt(e.target.value) || 1)}
                        disabled={disabled || !enabled}
                        className="w-full px-4 py-2.5 rounded-lg bg-neutral-900 dark:bg-neutral-900 border border-neutral-700 dark:border-neutral-700 text-neutral-50 dark:text-neutral-50 focus:outline-none focus:ring-2 focus:ring-neutral-500 focus:border-transparent"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-neutral-300 dark:text-neutral-300 mb-2">
                        Поведение при превышении
                    </label>
                    <select
                        value={behavior}
                        onChange={(e) => onBehaviorChange(e.target.value as LimitBehavior)}
                        disabled={disabled || !enabled}
                        className="w-full px-4 py-2.5 rounded-lg bg-neutral-900 dark:bg-neutral-900 border border-neutral-700 dark:border-neutral-700 text-neutral-50 dark:text-neutral-50 focus:outline-none focus:ring-2 focus:ring-neutral-500 focus:border-transparent appearance-none"
                    >
                        <option value="redirect_to_tab_control">
                            Перенаправить на страницу Tab Control
                        </option>
                        <option value="close_oldest_tab">Закрыть самую старую вкладку</option>
                        <option value="close_newest_tab">Закрыть самую новую вкладку</option>
                        <option value="show_warning">Показать страницу предупреждения</option>
                        <option value="allow_ignore">Разрешить игнорировать (на 1 вкладку)</option>
                    </select>
                </div>
            </div>
        </motion.div>
    );
}
