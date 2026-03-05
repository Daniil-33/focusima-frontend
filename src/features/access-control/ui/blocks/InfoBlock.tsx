import { UiIcon, IconName } from '@/shared/ui';

interface InfoBlockProps {
    children: React.ReactNode;
}

export function InfoBlock({ children }: InfoBlockProps) {
    return (
        <div className="flex items-start gap-3 p-4 rounded-lg bg-neutral-100 dark:bg-neutral-800/50 border border-neutral-200 dark:border-neutral-700/50">
            <UiIcon icon={IconName.INFO} size={20} color="rgb(163, 163, 163)" />
            <p className="text-sm text-neutral-700 dark:text-neutral-400">{children}</p>
        </div>
    );
}
