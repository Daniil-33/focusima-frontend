import { UiIcon, IconName, UIInfoBlock } from '@/shared/ui';
import { DomainListItem } from '../cards/DomainListItem';
import type { DomainEntry } from '../../types';

interface DomainListSectionProps {
    title: string;
    description: string;
    items: DomainEntry[];
    onAddClick: () => void;
    onToggle: (id: string, enabled: boolean) => void;
    onDelete: (id: string) => void;
    disabled?: boolean;
    variant: 'whitelist' | 'blacklist';
}

export function DomainListSection({
    title,
    description,
    items,
    onAddClick,
    onToggle,
    onDelete,
    disabled = false,
    variant,
}: DomainListSectionProps) {
    return (
        <section className="mb-8">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-md font-semibold text-neutral-50 dark:text-neutral-50 flex items-center gap-2">
                    {variant === 'whitelist' ? '○ ' : '● '}
                    {title}
                </h3>
                <button
                    onClick={onAddClick}
                    disabled={disabled}
                    className={`
                        flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg font-medium text-xs
                        transition-all duration-200
                        ${
                            disabled
                                ? 'bg-neutral-700 dark:bg-neutral-700 text-neutral-500 dark:text-neutral-500 cursor-not-allowed'
                                : 'bg-neutral-800 dark:bg-neutral-800 text-neutral-300 dark:text-neutral-300 hover:text-neutral-50 hover:bg-neutral-700 dark:hover:text-neutral-50 dark:hover:bg-neutral-700 border border-neutral-700 dark:border-neutral-700'
                        }
                    `}
                >
                    <UiIcon icon={IconName.PLUS} size={14} />
                    Добавить
                </button>
            </div>

            <div className="mb-4">
                <UIInfoBlock>{description}</UIInfoBlock>
            </div>

            {items.length === 0 ? (
                <div className="p-6 text-center border border-dashed border-neutral-700 dark:border-neutral-700 rounded-lg bg-neutral-800/20 dark:bg-neutral-800/20">
                    <p className="text-sm text-neutral-500 dark:text-neutral-500">Список пуст</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {items.map((item, index) => (
                        <DomainListItem
                            key={item.id}
                            id={item.id}
                            domain={item.domain}
                            enabled={item.enabled}
                            onToggle={onToggle}
                            onDelete={onDelete}
                            disabled={disabled}
                            index={index}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}
