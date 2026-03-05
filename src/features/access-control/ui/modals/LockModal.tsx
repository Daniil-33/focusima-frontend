import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UiIcon, IconName } from '@/shared/ui';

import { LockPreset } from '@/types';
import { UIButton } from '@/shared/ui/UIButton';

interface LockModalProps {
    isOpen: boolean;
    onClose: () => void;
    onLock: (until: Date) => void;
}
const presets: LockPreset[] = [
    {
        label: '30 минут',
        minutes: 30,
    },
    {
        label: '1 час',
        minutes: 60,
    },
    {
        label: '3 часа',
        minutes: 180,
    },
    {
        label: 'До конца дня',
        minutes: -1,
    },
];

export function LockModal({ isOpen, onClose, onLock }: LockModalProps) {
    const [selectedPreset, setSelectedPreset] = useState<number | null>(null);
    const [customDate, setCustomDate] = useState('');
    const [customTime, setCustomTime] = useState('');
    const getEndOfDay = () => {
        const end = new Date();
        end.setHours(23, 59, 59, 999);
        return end;
    };
    const handlePresetClick = (index: number) => {
        setSelectedPreset(index);
        setCustomDate('');
        setCustomTime('');
    };
    const handleCustomChange = () => {
        setSelectedPreset(null);
    };
    const handleLock = () => {
        let lockUntil: Date;
        if (selectedPreset !== null) {
            const preset = presets[selectedPreset];
            if (preset.minutes === -1) {
                lockUntil = getEndOfDay();
            } else {
                lockUntil = new Date(Date.now() + preset.minutes * 60 * 1000);
            }
        } else if (customDate && customTime) {
            lockUntil = new Date(`${customDate}T${customTime}`);
        } else {
            return;
        }
        onLock(lockUntil);
        onClose();
    };
    const isValid = selectedPreset !== null || (customDate && customTime);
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
                        className="relative w-full max-w-md bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 shadow-2xl"
                    >
                        <div className="flex items-center justify-between p-6 border-b border-neutral-200 dark:border-neutral-800">
                            <h2 className="text-lg font-semibold text-neutral-900 dark:text-white">
                                Зафиксировать настройки
                            </h2>
                            <button
                                onClick={onClose}
                                className="p-2 rounded-lg text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                            >
                                <UiIcon icon={IconName.X} size={20} />
                            </button>
                        </div>

                        <div className="p-6 space-y-6">
                            {/* Warning */}
                            <div className="flex items-start gap-3 p-4 rounded-lg bg-neutral-100 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700">
                                <UiIcon icon={IconName.ALERT_TRIANGLE} size={20} />
                                <p className="text-sm text-neutral-700 dark:text-neutral-300">
                                    После активации вы не сможете изменять настройки до окончания
                                    выбранного периода.
                                </p>
                            </div>

                            {/* Presets */}
                            <div>
                                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-3">
                                    Выберите период
                                </label>
                                <div className="grid grid-cols-2 gap-2">
                                    {presets.map((preset, index) => (
                                        <button
                                            key={preset.label}
                                            onClick={() => handlePresetClick(index)}
                                            className={`
                        px-4 py-3 rounded-lg font-medium text-sm transition-all
                        ${
                            selectedPreset === index
                                ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 border border-neutral-900 dark:border-white'
                                : 'bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-300 dark:border-neutral-700 hover:border-neutral-400 dark:hover:border-neutral-600'
                        }
                      `}
                                        >
                                            {preset.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Divider */}
                            <div className="flex items-center gap-4">
                                <div className="flex-1 h-px bg-neutral-300 dark:bg-neutral-700" />
                                <span className="text-sm text-neutral-500">или</span>
                                <div className="flex-1 h-px bg-neutral-300 dark:bg-neutral-700" />
                            </div>

                            {/* Custom */}
                            <div>
                                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-3">
                                    Указать вручную
                                </label>
                                <div className="flex gap-3">
                                    <input
                                        type="date"
                                        value={customDate}
                                        onChange={(e) => {
                                            setCustomDate(e.target.value);
                                            handleCustomChange();
                                        }}
                                        min={new Date().toISOString().split('T')[0]}
                                        className="flex-1 px-4 py-2.5 rounded-lg bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-neutral-500 focus:border-transparent"
                                    />

                                    <input
                                        type="time"
                                        value={customTime}
                                        onChange={(e) => {
                                            setCustomTime(e.target.value);
                                            handleCustomChange();
                                        }}
                                        className="flex-1 px-4 py-2.5 rounded-lg bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-neutral-500 focus:border-transparent"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-end gap-3 p-6 border-t border-neutral-200 dark:border-neutral-800">
                            <UIButton onClick={onClose} variant="ghost" size="md">
                                Отмена
                            </UIButton>
                            <UIButton
                                onClick={handleLock}
                                disabled={!isValid}
                                variant="danger"
                                size="md"
                            >
                                <UiIcon icon={IconName.LOCK} size={16} />
                                Активировать Lock
                            </UIButton>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
