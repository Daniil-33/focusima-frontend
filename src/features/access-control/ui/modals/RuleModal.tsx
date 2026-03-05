import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UiIcon, IconName } from '@/shared/ui';
import { CustomRule, RuleType, RuleRole } from '@/types';
import { UIInput } from '@/shared/ui/UIInput';
import { UITextarea, UIButton } from '@/shared/ui/';

interface RuleModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (rule: Omit<CustomRule, 'id'>) => void;
    editingRule: CustomRule | null;
}
export function RuleModal({ isOpen, onClose, onSave, editingRule }: RuleModalProps) {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [type, setType] = useState<RuleType>('url');
    const [role, setRole] = useState<RuleRole>('block');
    const [content, setContent] = useState('');
    const [regexError, setRegexError] = useState('');
    useEffect(() => {
        if (editingRule) {
            setName(editingRule.name);
            setDescription(''); // Пока description нет в CustomRule
            setType(editingRule.type);
            setRole(editingRule.role);
            setContent(editingRule.content);
        } else {
            setName('');
            setDescription('');
            setType('url');
            setRole('block');
            setContent('');
        }
        setRegexError('');
    }, [editingRule, isOpen]);
    const validateRegex = (value: string) => {
        if (type !== 'regex') return true;
        try {
            new RegExp(value);
            setRegexError('');
            return true;
        } catch {
            setRegexError('Некорректное регулярное выражение');
            return false;
        }
    };
    const handleSave = () => {
        if (!content.trim() || !name.trim() || !description.trim()) return;
        if (type === 'regex' && !validateRegex(content)) return;
        onSave({
            name: name.trim(),
            description: description.trim(),
            type,
            role,
            content: content.trim(),
            enabled: editingRule?.enabled ?? true,
        });
        onClose();
    };
    const isValid =
        content.trim() && name.trim() && description.trim() && (type !== 'regex' || !regexError);
    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{
                        opacity: 0,
                    }}
                    animate={{
                        opacity: 1,
                    }}
                    exit={{
                        opacity: 0,
                    }}
                    className="fixed inset-0 z-50 flex items-center justify-center p-4"
                >
                    <motion.div
                        initial={{
                            opacity: 0,
                        }}
                        animate={{
                            opacity: 1,
                        }}
                        exit={{
                            opacity: 0,
                        }}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        onClick={onClose}
                    />

                    <motion.div
                        initial={{
                            opacity: 0,
                            scale: 0.95,
                            y: 20,
                        }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                            y: 0,
                        }}
                        exit={{
                            opacity: 0,
                            scale: 0.95,
                            y: 20,
                        }}
                        transition={{
                            type: 'spring',
                            damping: 25,
                            stiffness: 300,
                        }}
                        className="relative w-full max-w-lg bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 shadow-2xl"
                    >
                        <div className="flex items-center justify-between p-6 border-b border-neutral-200 dark:border-neutral-800">
                            <h2 className="text-lg font-semibold text-neutral-900 dark:text-white">
                                {editingRule ? 'Редактирование правила' : 'Создание правила'}
                            </h2>
                            <button
                                onClick={onClose}
                                className="p-2 rounded-lg text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                            >
                                <UiIcon icon={IconName.X} size={20} />
                            </button>
                        </div>

                        <div className="p-6 space-y-6">
                            {/* Name */}
                            <UIInput
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Название правила"
                                label="Название"
                                required
                            />

                            {/* Description */}
                            <UITextarea
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Опишите для чего нужно это правило"
                                rows={2}
                                label="Описание"
                                required
                            />

                            {/* Type */}
                            <div>
                                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                                    Тип правила
                                </label>
                                <div className="flex gap-3">
                                    <button
                                        type="button"
                                        onClick={() => setType('url')}
                                        className={`
                      flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-all
                      ${
                          type === 'url'
                              ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 border border-neutral-900 dark:border-white'
                              : 'bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-300 dark:border-neutral-700 hover:border-neutral-400 dark:hover:border-neutral-600'
                      }
                    `}
                                    >
                                        Список URL
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setType('regex')}
                                        className={`
                      flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-all
                      ${
                          type === 'regex'
                              ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 border border-neutral-900 dark:border-white'
                              : 'bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-300 dark:border-neutral-700 hover:border-neutral-400 dark:hover:border-neutral-600'
                      }
                    `}
                                    >
                                        Regex выражение
                                    </button>
                                </div>
                            </div>

                            {/* Role */}
                            <div>
                                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                                    Роль правила
                                </label>
                                <div className="flex gap-3">
                                    <button
                                        type="button"
                                        onClick={() => setRole('block')}
                                        className={`
                      flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-all
                      ${
                          role === 'block'
                              ? 'bg-red-500/20 text-red-600 dark:text-red-400 border border-red-500/50'
                              : 'bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-300 dark:border-neutral-700 hover:border-neutral-400 dark:hover:border-neutral-600'
                      }
                    `}
                                    >
                                        Блокировать
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setRole('exception')}
                                        className={`
                      flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-all
                      ${
                          role === 'exception'
                              ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/50'
                              : 'bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-300 dark:border-neutral-700 hover:border-neutral-400 dark:hover:border-neutral-600'
                      }
                    `}
                                    >
                                        Исключить из блокировки
                                    </button>
                                </div>
                            </div>

                            {/* Content */}
                            <UITextarea
                                value={content}
                                onChange={(e) => {
                                    setContent(e.target.value);
                                    if (type === 'regex') validateRegex(e.target.value);
                                }}
                                onBlur={() => type === 'regex' && validateRegex(content)}
                                placeholder={
                                    type === 'url'
                                        ? 'example.com\ntwitter.com\n*.instagram.com'
                                        : 'Используйте JavaScript RegExp синтаксис'
                                }
                                rows={type === 'url' ? 5 : 3}
                                className={type === 'regex' ? 'font-mono text-sm' : ''}
                                label={
                                    type === 'url'
                                        ? 'Список URL (по одному на строку)'
                                        : 'Regex выражение'
                                }
                                error={regexError}
                            />
                        </div>

                        <div className="flex items-center justify-end gap-3 p-6 border-t border-neutral-200 dark:border-neutral-800">
                            <UIButton onClick={onClose} variant="ghost" size="md">
                                Отмена
                            </UIButton>
                            <UIButton
                                onClick={handleSave}
                                disabled={!isValid}
                                variant="primary"
                                size="md"
                            >
                                Сохранить
                            </UIButton>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
