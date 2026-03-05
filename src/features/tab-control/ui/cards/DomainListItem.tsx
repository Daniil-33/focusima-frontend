import { motion } from 'framer-motion';
import { UiIcon, IconName, UIToggle } from '@/shared/ui';

interface DomainListItemProps {
    id: string;
    domain: string;
    enabled: boolean;
    onToggle: (id: string, enabled: boolean) => void;
    onDelete: (id: string) => void;
    disabled?: boolean;
    index: number;
}

export function DomainListItem({
    id,
    domain,
    enabled,
    onToggle,
    onDelete,
    disabled = false,
    index,
}: DomainListItemProps) {
    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className={`
                flex items-center justify-between p-3 rounded-lg 
                bg-neutral-800/30 dark:bg-neutral-800/30 
                border border-neutral-700/30 dark:border-neutral-700/30
                ${disabled ? 'opacity-60' : ''}
                ${!enabled && !disabled ? 'opacity-70' : ''}
            `}
        >
            <div className="flex items-center gap-3 min-w-0">
                <UiIcon icon={IconName.GLOBE} size={16} color="rgb(115, 115, 115)" />
                <span className="text-neutral-200 dark:text-neutral-200 font-medium truncate">
                    {domain}
                </span>
            </div>

            <div className="flex items-center gap-3 flex-shrink-0">
                <UIToggle
                    enabled={enabled}
                    onChange={(val: boolean) => onToggle(id, val)}
                    disabled={disabled}
                />
                <button
                    onClick={() => onDelete(id)}
                    disabled={disabled}
                    className={`
                        p-1.5 rounded-md transition-colors
                        ${
                            disabled
                                ? 'text-neutral-600 dark:text-neutral-600 cursor-not-allowed'
                                : 'text-neutral-400 dark:text-neutral-400 hover:text-neutral-50 hover:bg-neutral-700 dark:hover:text-neutral-50 dark:hover:bg-neutral-700'
                        }
                    `}
                    aria-label="Удалить домен"
                >
                    <UiIcon icon={IconName.TRASH} size={16} />
                </button>
            </div>
        </motion.div>
    );
}
