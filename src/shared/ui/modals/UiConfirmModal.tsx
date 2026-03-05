import { motion, AnimatePresence } from 'framer-motion';
import { UiIcon, IconName } from '../UIIcon';
import { UIButton } from '../UIButton';

interface ConfirmModalProps {
    isOpen: boolean;
    title: string;
    message: string;
    confirmLabel?: string;
    cancelLabel?: string;
    variant?: 'danger' | 'default';
    onConfirm: () => void;
    onCancel: () => void;
}

export function UiConfirmModal({
    isOpen,
    title,
    message,
    confirmLabel = 'Удалить',
    cancelLabel = 'Отмена',
    variant = 'danger',
    onConfirm,
    onCancel,
}: ConfirmModalProps) {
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
                        onClick={onCancel}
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
                        className="relative w-full max-w-sm bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 shadow-2xl"
                    >
                        <div className="flex items-center justify-between p-6 border-b border-neutral-200 dark:border-neutral-800">
                            <h2 className="text-lg font-semibold text-neutral-900 dark:text-white">
                                {title}
                            </h2>

                            <button
                                onClick={onCancel}
                                className="p-2 rounded-lg text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                            >
                                <UiIcon icon={IconName.X} size={20} />
                            </button>
                        </div>

                        <div className="p-6">
                            <div className="flex items-start gap-3">
                                {variant === 'danger' && (
                                    <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center flex-shrink-0">
                                        <UiIcon
                                            icon={IconName.ALERT_TRIANGLE}
                                            size={20}
                                            color="rgb(220, 38, 38)"
                                        />
                                    </div>
                                )}

                                <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed pt-2">
                                    {message}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center justify-end gap-3 p-6 border-t border-neutral-200 dark:border-neutral-800">
                            <UIButton onClick={onCancel} variant="ghost" size="md">
                                {cancelLabel}
                            </UIButton>
                            <UIButton
                                onClick={onConfirm}
                                variant={variant === 'danger' ? 'danger' : 'primary'}
                                size="md"
                            >
                                {confirmLabel}
                            </UIButton>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
