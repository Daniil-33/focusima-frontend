import { UiIcon, IconName, UIToggle } from '@/shared/ui/';
import { Category } from '@/types';

interface CategoryItemProps {
    category: Category;
    onToggle: (id: string, enabled: boolean) => void;
    disabled?: boolean;
    index: number;
}

const iconMap: Record<string, IconName> = {
    globe: IconName.GLOBE,
    heart: IconName.HEART,
    'shield-alert': IconName.SHIELD_ALERT,
    play: IconName.PLAY,
    'message-circle': IconName.MESSAGE_CIRCLE,
    gamepad: IconName.GAMEPAD,
};

export function CategoryItem({ category, onToggle, disabled = false, index }: CategoryItemProps) {
    const iconName = iconMap[category.icon] || IconName.GLOBE;

    return (
        <div
            style={{
                animationDelay: `${index * 50}ms`,
            }}
            className={`
        flex items-center justify-between p-4 rounded-lg
        bg-white dark:bg-neutral-800/50 border border-neutral-200 dark:border-neutral-700/50
        transition-all hover:scale-[1.02] active:scale-[0.98]
        ${disabled ? 'opacity-60' : ''}
        animate-fade-in
      `}
        >
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-neutral-100 dark:bg-neutral-700/50 flex items-center justify-center">
                    <UiIcon icon={iconName} size={20} color="rgb(163, 163, 163)" />
                </div>
                <div>
                    <h3 className="text-neutral-900 dark:text-white font-medium">
                        {category.name}
                    </h3>
                    <p className={`text-sm text-neutral-600 dark:text-neutral-400`}>
                        {category.enabled ? 'Заблокировано' : 'Доступ разрешен'}
                    </p>
                </div>
            </div>

            <UIToggle
                enabled={category.enabled}
                onChange={(enabled) => onToggle(category.id, enabled)}
                disabled={disabled}
            />
        </div>
    );
}
