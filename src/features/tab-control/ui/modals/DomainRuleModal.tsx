import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UiIcon, IconName, UIInput, UIButton } from '@/shared/ui';
import type { DomainRule, LimitBehavior } from '../../types';

interface DomainRuleModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (rule: Omit<DomainRule, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => void;
    editingRule: DomainRule | null;
}

export function DomainRuleModal({ isOpen, onClose, onSave, editingRule }: DomainRuleModalProps) {
    const [domain, setDomain] = useState('');
    const [limit, setLimit] = useState(5);
    const [behavior, setBehavior] = useState<LimitBehavior | null>(null);

    useEffect(() => {
        if (editingRule) {
            setDomain(editingRule.domain);
            setLimit(editingRule.limit);
            setBehavior(editingRule.behaviorWhenLimitExceeded);
        } else {
            setDomain('');
            setLimit(5);
            setBehavior(null);
        }
    }, [editingRule, isOpen]);

    const handleSave = () => {
        if (!domain.trim()) return;

        onSave({
            domain: domain.trim().toLowerCase(),
            limit,
            behaviorWhenLimitExceeded: behavior,
            isEnabled: editingRule?.isEnabled ?? true,
        });
        onClose();
    };

    const isValid = domain.trim().length > 0 && limit > 0;

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center p-4"
                >
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        onClick={onClose}
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                        className="relative w-full max-w-md bg-neutral-800 dark:bg-neutral-800 rounded-xl border border-neutral-700 dark:border-neutral-700 shadow-2xl"
                    >
                        <div className="flex items-center justify-between p-6 border-b border-neutral-700 dark:border-neutral-700">
                            <h2 className="text-lg font-semibold text-neutral-50 dark:text-neutral-50">
                                {editingRule
                                    ? 'Редактирование правила'
                                    : 'Новое правило для домена'}
                            </h2>
                            <button
                                onClick={onClose}
                                className="p-2 rounded-lg text-neutral-400 dark:text-neutral-400 hover:text-neutral-50 hover:bg-neutral-700 dark:hover:text-neutral-50 dark:hover:bg-neutral-700 transition-colors"
                            >
                                <UiIcon icon={IconName.X} size={20} />
                            </button>
                        </div>

                        <div className="p-6 space-y-5">
                            <div>
                                <label className="block text-sm font-medium text-neutral-300 dark:text-neutral-300 mb-2">
                                    Домен
                                </label>
                                <UIInput
                                    type="text"
                                    value={domain}
                                    onChange={(e) => setDomain(e.target.value)}
                                    placeholder="example.com"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-neutral-300 dark:text-neutral-300 mb-2">
                                    Лимит вкладок
                                </label>
                                <input
                                    type="number"
                                    min="1"
                                    max="99"
                                    value={limit}
                                    onChange={(e) => setLimit(parseInt(e.target.value) || 1)}
                                    className="w-full px-4 py-2.5 rounded-lg bg-neutral-900 dark:bg-neutral-900 border border-neutral-700 dark:border-neutral-700 text-neutral-50 dark:text-neutral-50 focus:outline-none focus:ring-2 focus:ring-neutral-500 focus:border-transparent"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-neutral-300 dark:text-neutral-300 mb-2">
                                    Поведение при превышении
                                </label>
                                <select
                                    value={behavior || ''}
                                    onChange={(e) =>
                                        setBehavior(
                                            e.target.value
                                                ? (e.target.value as LimitBehavior)
                                                : null
                                        )
                                    }
                                    className="w-full px-4 py-2.5 rounded-lg bg-neutral-900 dark:bg-neutral-900 border border-neutral-700 dark:border-neutral-700 text-neutral-50 dark:text-neutral-50 focus:outline-none focus:ring-2 focus:ring-neutral-500 focus:border-transparent appearance-none"
                                >
                                    <option value="">Наследовать глобальное поведение</option>
                                    <option value="redirect_to_tab_control">
                                        Перенаправить на страницу Tab Control
                                    </option>
                                    <option value="close_oldest_tab">
                                        Закрыть самую старую вкладку
                                    </option>
                                    <option value="close_newest_tab">
                                        Закрыть самую новую вкладку
                                    </option>
                                    <option value="show_warning">
                                        Показать страницу предупреждения
                                    </option>
                                    <option value="allow_ignore">
                                        Разрешить игнорировать (на 1 вкладку)
                                    </option>
                                </select>
                            </div>
                        </div>

                        <div className="flex items-center justify-end gap-3 p-6 border-t border-neutral-700 dark:border-neutral-700">
                            <UIButton onClick={onClose} variant="ghost">
                                Отмена
                            </UIButton>
                            <UIButton onClick={handleSave} disabled={!isValid} variant="primary">
                                Сохранить
                            </UIButton>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
