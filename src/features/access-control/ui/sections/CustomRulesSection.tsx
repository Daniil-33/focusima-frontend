import { UiIcon, IconName } from '@/shared/ui';
import { CustomRule } from '@/types';
import { InfoBlock } from '../blocks/InfoBlock';
import { RuleCard } from '../blocks/RuleCard';
import { EmptyState } from '../blocks/EmptyState';
import { UIButton } from '@/shared/ui/';

interface CustomRulesSectionProps {
    rules: CustomRule[];
    onAddClick: () => void;
    onToggle: (id: string, enabled: boolean) => void;
    onEdit: (rule: CustomRule) => void;
    onDelete: (id: string) => void;
    disabled?: boolean;
}

export function CustomRulesSection({
    rules,
    onAddClick,
    onToggle,
    onEdit,
    onDelete,
    disabled = false,
}: CustomRulesSectionProps) {
    return (
        <section>
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-neutral-900 dark:text-white">
                    Кастомные правила
                </h2>
                <UIButton onClick={onAddClick} disabled={disabled} variant="primary" size="sm">
                    <UiIcon icon={IconName.PLUS} size={16} />
                    Добавить правило
                </UIButton>
            </div>

            <div className="mb-4">
                <InfoBlock>
                    Правила исключения имеют более высокий приоритет, чем правила блокировки.
                </InfoBlock>
            </div>

            {rules.length === 0 ? (
                <EmptyState onCreateClick={onAddClick} disabled={disabled} />
            ) : (
                <div className="space-y-3">
                    {rules.map((rule, index) => (
                        <RuleCard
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
