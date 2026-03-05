import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UiIcon, IconName, UIInput, UIButton } from '@/shared/ui';

interface AddDomainModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAdd: (domain: string) => void;
    title: string;
}

export function AddDomainModal({ isOpen, onClose, onAdd, title }: AddDomainModalProps) {
    const [domain, setDomain] = useState('');

    const handleAdd = () => {
        if (!domain.trim()) return;
        onAdd(domain.trim().toLowerCase());
        setDomain('');
        onClose();
    };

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
                        className="relative w-full max-w-sm bg-neutral-800 dark:bg-neutral-800 rounded-xl border border-neutral-700 dark:border-neutral-700 shadow-2xl"
                    >
                        <div className="flex items-center justify-between p-5 border-b border-neutral-700 dark:border-neutral-700">
                            <h2 className="text-md font-semibold text-neutral-50 dark:text-neutral-50">
                                {title}
                            </h2>
                            <button
                                onClick={onClose}
                                className="p-1.5 rounded-lg text-neutral-400 dark:text-neutral-400 hover:text-neutral-50 hover:bg-neutral-700 dark:hover:text-neutral-50 dark:hover:bg-neutral-700 transition-colors"
                            >
                                <UiIcon icon={IconName.X} size={16} />
                            </button>
                        </div>

                        <div className="p-5">
                            <label className="block text-sm font-medium text-neutral-300 dark:text-neutral-300 mb-2">
                                Домен
                            </label>
                            <UIInput
                                type="text"
                                value={domain}
                                onChange={(e) => setDomain(e.target.value)}
                                placeholder="example.com"
                                autoFocus
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' && domain.trim()) {
                                        handleAdd();
                                    }
                                }}
                            />
                        </div>

                        <div className="flex items-center justify-end gap-3 p-5 border-t border-neutral-700 dark:border-neutral-700">
                            <UIButton onClick={onClose} variant="ghost">
                                Отмена
                            </UIButton>
                            <UIButton
                                onClick={handleAdd}
                                disabled={!domain.trim()}
                                variant="primary"
                            >
                                Добавить
                            </UIButton>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
