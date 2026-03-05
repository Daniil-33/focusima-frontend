import { motion } from 'framer-motion';
import { UiIcon, IconName, UIToggle } from '@/shared/ui';
import type { DomainRule } from '../../types';

interface DomainRuleCardProps {
    rule: DomainRule;
    onToggle: (id: string, enabled: boolean) => void;
    onEdit: (rule: DomainRule) => void;
    onDelete: (id: string) => void;
    disabled?: boolean;
    index: number;
}

const behaviorLabels: Record<string, string> = {
    redirect_to_tab_control: 'Перенаправить',
    close_oldest_tab: 'Закрыть старую',
    close_newest_tab: 'Закрыть новую',
    show_warning: 'Предупреждение',
    allow_ignore: 'Разрешить игнор',
};

export function DomainRuleCard({
    rule,
    onToggle,
    onEdit,
    onDelete,
    disabled = false,
    index,
}: DomainRuleCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className={`
                p-4 rounded-lg bg-neutral-800/50 dark:bg-neutral-800/50 
                border border-neutral-700/50 dark:border-neutral-700/50
                ${disabled ? 'opacity-60' : ''}
                ${!rule.isEnabled && !disabled ? 'opacity-70' : ''}
            `}
        >
            <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                    <UiIcon icon={IconName.GLOBE} size={20} color="rgb(163, 163, 163)" />
                    <div className="flex flex-col min-w-0">
                        <span className="text-neutral-50 dark:text-neutral-50 font-medium truncate">
                            {rule.domain}
                        </span>
                        <div className="flex items-center gap-2 mt-1">
                            <span className="text-sm text-neutral-400 dark:text-neutral-400">
                                Лимит: {rule.limit}
                            </span>
                            {rule.behaviorWhenLimitExceeded && (
                                <>
                                    <span className="text-neutral-600 dark:text-neutral-600">
                                        •
                                    </span>
                                    <span className="text-xs px-2 py-0.5 rounded bg-neutral-700 dark:bg-neutral-700 text-neutral-300 dark:text-neutral-300">
                                        {behaviorLabels[rule.behaviorWhenLimitExceeded] ||
                                            rule.behaviorWhenLimitExceeded}
                                    </span>
                                </>
                            )}
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                    <UIToggle
                        enabled={rule.isEnabled}
                        onChange={(val: boolean) => onToggle(rule.id, val)}
                        disabled={disabled}
                    />
                    <button
                        onClick={() => onEdit(rule)}
                        disabled={disabled}
                        className={`
                            p-2 rounded-md transition-colors
                            ${
                                disabled
                                    ? 'text-neutral-600 dark:text-neutral-600 cursor-not-allowed'
                                    : 'text-neutral-400 dark:text-neutral-400 hover:text-neutral-50 hover:bg-neutral-700 dark:hover:text-neutral-50 dark:hover:bg-neutral-700'
                            }
                        `}
                        aria-label="Редактировать правило"
                    >
                        <UiIcon icon={IconName.PENCIL} size={16} />
                    </button>
                    <button
                        onClick={() => onDelete(rule.id)}
                        disabled={disabled}
                        className={`
                            p-2 rounded-md transition-colors
                            ${
                                disabled
                                    ? 'text-neutral-600 dark:text-neutral-600 cursor-not-allowed'
                                    : 'text-neutral-400 dark:text-neutral-400 hover:text-neutral-50 hover:bg-neutral-700 dark:hover:text-neutral-50 dark:hover:bg-neutral-700'
                            }
                        `}
                        aria-label="Удалить правило"
                    >
                        <UiIcon icon={IconName.TRASH} size={16} />
                    </button>
                </div>
            </div>
        </motion.div>
    );
}
