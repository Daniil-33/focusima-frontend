import { UiIcon, IconName, UIInfoBlock, UIEmptyState } from '@/shared/ui';
import { DomainRuleCard } from '../cards/DomainRuleCard';
import type { DomainRule } from '../../types';

interface DomainRulesSectionProps {
    rules: DomainRule[];
    onAddClick: () => void;
    onToggle: (id: string, enabled: boolean) => void;
    onEdit: (rule: DomainRule) => void;
    onDelete: (id: string) => void;
    disabled?: boolean;
}

export function DomainRulesSection({
    rules,
    onAddClick,
    onToggle,
    onEdit,
    onDelete,
    disabled = false,
}: DomainRulesSectionProps) {
    return (
        <section className="mb-10">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-neutral-50 dark:text-neutral-50">
                    Лимиты по доменам
                </h2>
                <button
                    onClick={onAddClick}
                    disabled={disabled}
                    className={`
                        flex items-center gap-2 px-3 py-1.5 rounded-lg font-medium text-sm
                        transition-all duration-200
                        ${
                            disabled
                                ? 'bg-neutral-700 dark:bg-neutral-700 text-neutral-500 dark:text-neutral-500 cursor-not-allowed'
                                : 'bg-neutral-700 dark:bg-neutral-700 text-neutral-50 dark:text-neutral-50 hover:bg-neutral-600 dark:hover:bg-neutral-600'
                        }
                    `}
                >
                    <UiIcon icon={IconName.PLUS} size={16} />
                    Добавить правило
                </button>
            </div>

            <div className="mb-4">
                <UIInfoBlock>
                    Глобальный лимит имеет приоритет над доменным. Если глобальный лимит исчерпан,
                    новые вкладки будут блокироваться независимо от доменных правил.
                </UIInfoBlock>
            </div>

            {rules.length === 0 ? (
                <UIEmptyState onCreateClick={onAddClick} disabled={disabled} />
            ) : (
                <div className="space-y-3">
                    {rules.map((rule, index) => (
                        <DomainRuleCard
                            key={rule.id}
                            rule={rule}
                            onToggle={onToggle}
                            onEdit={onEdit}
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
