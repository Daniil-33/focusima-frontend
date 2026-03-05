import { UiIcon, IconName } from '@/shared/ui';
import { UIButton } from '@/shared/ui/';

interface HeaderProps {
    isLocked: boolean;
    lockUntil: Date | null;
    onLockClick: () => void;
}

export function Header({ isLocked, lockUntil, onLockClick }: HeaderProps) {
    const formatLockTime = (date: Date) => {
        return date.toLocaleString('ru-RU', {
            day: 'numeric',
            month: 'short',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    return (
        <header className="flex items-center justify-between py-6">
            <h1 className="text-2xl font-semibold text-neutral-900 dark:text-white">Блокировки</h1>

            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                    {isLocked ? (
                        <>
                            <UiIcon icon={IconName.LOCK} size={16} />
                            <span className="text-sm text-neutral-700 dark:text-neutral-300">
                                Locked до {lockUntil ? formatLockTime(lockUntil) : '—'}
                            </span>
                        </>
                    ) : (
                        <>
                            <span className="w-2 h-2 rounded-full bg-neutral-900 dark:bg-white" />
                            <span className="text-sm text-neutral-700 dark:text-neutral-300">
                                Свободный режим
                            </span>
                        </>
                    )}
                </div>

                <UIButton
                    onClick={onLockClick}
                    disabled={isLocked}
                    variant={isLocked ? 'secondary' : 'primary'}
                    size="md"
                >
                    {isLocked ? (
                        <>
                            <UiIcon icon={IconName.LOCK} size={16} />
                            Locked
                        </>
                    ) : (
                        <>
                            <UiIcon icon={IconName.UNLOCK} size={16} />
                            Активировать Lock
                        </>
                    )}
                </UIButton>
            </div>
        </header>
    );
}
