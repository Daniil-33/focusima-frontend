import { UiIcon, IconName } from '@/shared/ui';

interface LockBannerProps {
    lockUntil: Date;
}

export function LockBanner({ lockUntil }: LockBannerProps) {
    const formatLockTime = (date: Date) => {
        return date.toLocaleString('ru-RU', {
            day: 'numeric',
            month: 'long',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    return (
        <div className="bg-neutral-100 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-lg px-4 py-3 mb-6 animate-fade-in">
            <div className="flex items-center gap-3">
                <UiIcon icon={IconName.LOCK} size={20} />
                <span className="text-neutral-900 dark:text-white text-sm font-medium">
                    Настройки заблокированы до {formatLockTime(lockUntil)}
                </span>
            </div>
        </div>
    );
}
