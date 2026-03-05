import { useState } from 'react';
import { UiIcon, IconName, UIInfoBlock, UiConfirmModal } from '@/shared/ui';
import { GlobalControlBlock } from './blocks/GlobalControlBlock';
import { DomainRulesSection } from './sections/DomainRulesSection';
import { DomainListSection } from './sections/DomainListSection';
import { DomainRuleModal } from './modals/DomainRuleModal';
import { AddDomainModal } from './modals/AddDomainModal';
import { useTabControl } from '../hooks/useTabControl';
import type { DomainRule, LimitBehavior } from '../types';

interface TabControlModuleProps {
    isLocked?: boolean;
}

export function TabControlModule({ isLocked = false }: TabControlModuleProps) {
    const {
        settings,
        rules,
        isLoading,
        updateSettings,
        createRule,
        updateRule,
        deleteRule,
        isUpdatingSettings,
        isCreatingRule,
        isUpdatingRule,
        isDeletingRule,
    } = useTabControl();

    // Modals state
    const [showRuleModal, setShowRuleModal] = useState(false);
    const [editingRule, setEditingRule] = useState<DomainRule | null>(null);
    const [deletingItem, setDeletingItem] = useState<{
        id: string;
        name: string;
    } | null>(null);

    // Loading state
    if (isLoading) {
        return (
            <div className="min-h-full w-full bg-neutral-50 dark:bg-neutral-950 flex items-center justify-center">
                <div className="text-neutral-600 dark:text-neutral-400">Загрузка...</div>
            </div>
        );
    }

    if (!settings) {
        return (
            <div className="min-h-full w-full bg-neutral-50 dark:bg-neutral-950 flex items-center justify-center">
                <div className="text-red-600 dark:text-red-400">Ошибка загрузки настроек</div>
            </div>
        );
    }

    // Handlers for Settings
    const handleToggle = (enabled: boolean) => {
        updateSettings({ isEnabled: enabled });
    };

    const handleLimitChange = (limit: number) => {
        updateSettings({ globalLimit: limit });
    };

    const handleBehaviorChange = (behavior: LimitBehavior) => {
        updateSettings({ behaviorWhenLimitExceeded: behavior });
    };

    // Handlers for Domain Rules
    const handleRuleToggle = (id: string, ruleEnabled: boolean) => {
        updateRule({ id, data: { isEnabled: ruleEnabled } });
    };

    const handleRuleSave = (
        ruleData: Omit<DomainRule, 'id' | 'userId' | 'createdAt' | 'updatedAt'>
    ) => {
        if (editingRule) {
            updateRule({
                id: editingRule.id,
                data: {
                    domain: ruleData.domain,
                    limit: ruleData.limit,
                    behaviorWhenLimitExceeded: ruleData.behaviorWhenLimitExceeded,
                    isEnabled: ruleData.isEnabled,
                },
            });
        } else {
            createRule({
                domain: ruleData.domain,
                limit: ruleData.limit,
                behaviorWhenLimitExceeded: ruleData.behaviorWhenLimitExceeded,
                isEnabled: ruleData.isEnabled,
            });
        }
        setShowRuleModal(false);
        setEditingRule(null);
    };

    // Delete Handler
    const confirmDelete = () => {
        if (!deletingItem) return;
        deleteRule(deletingItem.id);
        setDeletingItem(null);
    };

    return (
        <div className="min-h-full w-full bg-neutral-50 dark:bg-neutral-950 pb-10">
            <div className="max-w-5xl mx-auto px-6">
                <header className="flex items-center justify-between py-6">
                    <h1 className="text-2xl font-semibold text-neutral-900 dark:text-white">
                        Управление вкладками
                    </h1>
                </header>

                <div className="w-full mb-6 flex items-center justify-between">
                    <UIInfoBlock className="w-full">
                        Закреплённые вкладки, вкладки в других окнах и режим инкогнито не
                        учитываются при подсчете лимитов.
                    </UIInfoBlock>
                </div>

                <GlobalControlBlock
                    enabled={settings.isEnabled}
                    onToggle={handleToggle}
                    limit={settings.globalLimit || 0}
                    onLimitChange={handleLimitChange}
                    behavior={settings.behaviorWhenLimitExceeded}
                    onBehaviorChange={handleBehaviorChange}
                    disabled={isLocked || isUpdatingSettings}
                />

                <div
                    className={`transition-opacity duration-300 ${
                        !settings.isEnabled ? 'opacity-50 pointer-events-none' : ''
                    }`}
                >
                    <DomainRulesSection
                        rules={rules}
                        onAddClick={() => {
                            setEditingRule(null);
                            setShowRuleModal(true);
                        }}
                        onToggle={handleRuleToggle}
                        onEdit={(rule) => {
                            setEditingRule(rule);
                            setShowRuleModal(true);
                        }}
                        onDelete={(id) =>
                            setDeletingItem({
                                id,
                                name: rules.find((r) => r.id === id)?.domain || '',
                            })
                        }
                        disabled={isLocked || isUpdatingRule}
                    />
                </div>

                {/* Modals */}
                {/* Modals */}
                <DomainRuleModal
                    isOpen={showRuleModal}
                    onClose={() => {
                        setShowRuleModal(false);
                        setEditingRule(null);
                    }}
                    onSave={handleRuleSave}
                    editingRule={editingRule}
                />

                <UiConfirmModal
                    isOpen={deletingItem !== null}
                    title="Удаление"
                    message={`Вы уверены, что хотите удалить «${deletingItem?.name}»?`}
                    confirmLabel="Удалить"
                    cancelLabel="Отмена"
                    variant="danger"
                    onConfirm={confirmDelete}
                    onCancel={() => setDeletingItem(null)}
                />
            </div>
        </div>
    );
}
