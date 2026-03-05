import { UiIcon, IconName } from '@/shared/ui';
import { CustomRule } from '@/types';
import { UIToggle, UIBadge } from '@/shared/ui/index';

interface RuleCardProps {
    rule: CustomRule;
    onToggle: (id: string, enabled: boolean) => void;
    onEdit: (rule: CustomRule) => void;
    onDelete: (id: string) => void;
    disabled?: boolean;
    index: number;
}

export function RuleCard({
    rule,
    onToggle,
    onEdit,
    onDelete,
    disabled = false,
    index,
}: RuleCardProps) {
    const getContentPreview = () => {
        if (rule.type === 'url') {
            const lines = rule.content.split('\n').filter(Boolean);
            const preview = lines.slice(0, 2).join(', ');
            const remaining = lines.length - 2;
            return remaining > 0 ? `${preview} + ${remaining} ещё` : preview;
        }
        return rule.content.length > 50 ? `${rule.content.slice(0, 50)}...` : rule.content;
    };

    return (
        <div
            style={{
                animationDelay: `${index * 50}ms`,
            }}
            className={`
        p-4 rounded-lg bg-white dark:bg-neutral-800/50 border border-neutral-200 dark:border-neutral-700/50
        transition-all hover:scale-[1.01] active:scale-[0.99]
        ${disabled ? 'opacity-60' : ''}
        ${!rule.enabled && !disabled ? 'opacity-70' : ''}
        animate-fade-in
      `}
        >
            <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <h3 className="text-neutral-900 dark:text-white font-medium truncate">
                            {rule.name || 'Без названия'}
                        </h3>
                        <UIBadge variant={rule.role}>
                            {rule.role === 'block' ? 'Block' : 'Exception'}
                        </UIBadge>
                        <UIBadge variant={rule.type}>
                            {rule.type === 'url' ? 'URL List' : 'Regex'}
                        </UIBadge>
                    </div>
                    <p
                        className={`text-sm ${rule.type === 'regex' ? 'font-mono' : ''} text-neutral-600 dark:text-neutral-400 truncate`}
                    >
                        {getContentPreview()}
                    </p>
                </div>

                <div className="flex items-center gap-3 flex-shrink-0">
                    <UIToggle
                        enabled={rule.enabled}
                        onChange={(enabled) => onToggle(rule.id, enabled)}
                        disabled={disabled}
                    />

                    <button
                        onClick={() => onEdit(rule)}
                        disabled={disabled}
                        className={`
              p-2 rounded-lg transition-colors
              ${
                  disabled
                      ? 'text-neutral-400 dark:text-neutral-600 cursor-not-allowed'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-700'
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
              p-2 rounded-lg transition-colors
              ${
                  disabled
                      ? 'text-neutral-400 dark:text-neutral-600 cursor-not-allowed'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-neutral-100 dark:hover:bg-neutral-700'
              }
            `}
                        aria-label="Удалить правило"
                    >
                        <UiIcon icon={IconName.TRASH} size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
}
