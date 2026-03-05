import { useState } from 'react';
import { Category, CustomRule } from '@/types';
import { useAccessControl } from '../hooks/useAccessControl';
import type { AccessRuleWithState } from '../types';
import { getCategoryIcon } from '../lib/icon-mapping';

import { Header } from './blocks/Header';
import { LockBanner } from './blocks/LockBanner';

import { RuleModal } from './modals/RuleModal';
import { LockModal } from './modals/LockModal';

import { CategoriesSection } from './sections/CategoriesSection';
import { CustomRulesSection } from './sections/CustomRulesSection';

import { UiConfirmModal } from '@/shared/ui/';

export function AccessControlModule() {
    // Получаем данные из API
    const {
        categories: apiCategories,
        customRules: apiCustomRules,
        isLoadingRules,
        toggleRule,
        deleteRuleAsync,
        createRuleAsync,
        updateRuleAsync,
    } = useAccessControl();

    // Локальное состояние для UI
    const [isLocked, setIsLocked] = useState(false);
    const [lockUntil, setLockUntil] = useState<Date | null>(null);
    const [showRuleModal, setShowRuleModal] = useState(false);
    const [editingRule, setEditingRule] = useState<CustomRule | null>(null);
    const [showLockModal, setShowLockModal] = useState(false);
    const [deletingRuleId, setDeletingRuleId] = useState<string | null>(null);

    // Преобразуем API данные в формат для UI
    const categories: Category[] =
        apiCategories?.map((rule: AccessRuleWithState) => ({
            id: rule.id,
            name: rule.name,
            icon: getCategoryIcon(rule.name),
            enabled: rule.isEnabled,
        })) || [];

    const customRules: CustomRule[] =
        apiCustomRules?.map((rule: AccessRuleWithState) => {
            const isRegex = rule.condition.type === 'Regex';
            const content = isRegex
                ? (rule.condition.data as { pattern: string }).pattern
                : (rule.condition.data as { values: string[] }).values.join('\n');

            return {
                id: rule.id,
                name: rule.name,
                description: rule.description,
                type: isRegex ? 'regex' : 'url',
                role: rule.effect === 'block' ? 'block' : 'exception',
                content,
                enabled: rule.isEnabled,
            };
        }) || [];

    const handleCategoryToggle = async (id: string, enabled: boolean) => {
        try {
            await toggleRule(id, !enabled);
        } catch (error) {
            console.error('Failed to toggle category:', error);
        }
    };

    const handleRuleEdit = (rule: CustomRule) => {
        setEditingRule(rule);
        setShowRuleModal(true);
    };

    const handleRuleDelete = (id: string) => {
        setDeletingRuleId(id);
    };

    const confirmRuleDelete = async () => {
        if (deletingRuleId) {
            try {
                await deleteRuleAsync(deletingRuleId);
                setDeletingRuleId(null);
            } catch (error) {
                console.error('Failed to delete rule:', error);
            }
        }
    };

    const handleRuleSave = async (ruleData: Omit<CustomRule, 'id'>) => {
        try {
            if (editingRule) {
                // Обновление существующего правила
                await updateRuleAsync({
                    id: editingRule.id,
                    data: {
                        name: ruleData.name,
                        description: ruleData.description,
                        effect: ruleData.role === 'block' ? 'block' : 'allow',
                        condition: {
                            type: ruleData.type === 'regex' ? 'Regex' : 'List',
                            data:
                                ruleData.type === 'regex'
                                    ? { pattern: ruleData.content }
                                    : { values: ruleData.content.split('\n').filter(Boolean) },
                        },
                    },
                });
            } else {
                // Создание нового правила
                await createRuleAsync({
                    name: ruleData.name,
                    description: ruleData.description || ruleData.name,
                    effect: ruleData.role === 'block' ? 'block' : 'allow',
                    condition: {
                        type: ruleData.type === 'regex' ? 'Regex' : 'List',
                        data:
                            ruleData.type === 'regex'
                                ? { pattern: ruleData.content }
                                : { values: ruleData.content.split('\n').filter(Boolean) },
                    },
                });
            }
            setEditingRule(null);
            setShowRuleModal(false);
        } catch (error) {
            console.error('Failed to save rule:', error);
        }
    };

    const handleRuleToggle = async (id: string, enabled: boolean) => {
        try {
            await toggleRule(id, !enabled);
        } catch (error) {
            console.error('Failed to toggle rule:', error);
        }
    };

    const handleAddRule = () => {
        setEditingRule(null);
        setShowRuleModal(true);
    };

    const handleLock = (until: Date) => {
        setIsLocked(true);
        setLockUntil(until);
    };

    if (isLoadingRules) {
        return (
            <div className="min-h-full w-full bg-neutral-50 dark:bg-neutral-950 flex items-center justify-center">
                <div className="text-neutral-600 dark:text-neutral-400">Загрузка...</div>
            </div>
        );
    }

    return (
        <div className="min-h-full w-full bg-neutral-50 dark:bg-neutral-950">
            <div className="max-w-5xl mx-auto px-6 pb-16">
                <Header
                    isLocked={isLocked}
                    lockUntil={lockUntil}
                    onLockClick={() => setShowLockModal(true)}
                />

                {isLocked && lockUntil && <LockBanner lockUntil={lockUntil} />}

                <CategoriesSection
                    categories={categories}
                    onToggle={handleCategoryToggle}
                    disabled={isLocked}
                />

                <CustomRulesSection
                    rules={customRules}
                    onAddClick={handleAddRule}
                    onToggle={handleRuleToggle}
                    onEdit={handleRuleEdit}
                    onDelete={handleRuleDelete}
                    disabled={isLocked}
                />

                <RuleModal
                    isOpen={showRuleModal}
                    onClose={() => {
                        setShowRuleModal(false);
                        setEditingRule(null);
                    }}
                    onSave={handleRuleSave}
                    editingRule={editingRule}
                />

                <LockModal
                    isOpen={showLockModal}
                    onClose={() => setShowLockModal(false)}
                    onLock={handleLock}
                />

                <UiConfirmModal
                    isOpen={deletingRuleId !== null}
                    title="Удаление правила"
                    message={`Вы уверены, что хотите удалить правило «${
                        customRules.find((r) => r.id === deletingRuleId)?.name || 'Без названия'
                    }»? Это действие нельзя отменить.`}
                    confirmLabel="Удалить"
                    cancelLabel="Отмена"
                    variant="danger"
                    onConfirm={confirmRuleDelete}
                    onCancel={() => setDeletingRuleId(null)}
                />
            </div>
        </div>
    );
}
