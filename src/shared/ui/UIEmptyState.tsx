import { UiIcon, IconName } from './UIIcon';
import { UIButton } from './UIButton';

interface UIEmptyStateProps {
    onCreateClick: () => void;
    disabled?: boolean;
}

export function UIEmptyState({ onCreateClick, disabled = false }: UIEmptyStateProps) {
    return (
        <div className="flex flex-col items-center justify-center py-16 px-4">
            <div className="w-16 h-16 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center mb-4">
                <UiIcon icon={IconName.SHIELD_OFF} size={32} color="rgb(115, 115, 115)" />
            </div>
            <h3 className="text-neutral-900 dark:text-white font-medium mb-2">
                У вас нет кастомных правил
            </h3>
            <p className="text-neutral-600 dark:text-neutral-400 text-sm mb-6 text-center">
                Создайте правило для блокировки или исключения конкретных сайтов
            </p>
            <UIButton onClick={onCreateClick} disabled={disabled} variant="primary" size="md">
                <UiIcon icon={IconName.PLUS} size={16} />
                Создать первое правило
            </UIButton>
        </div>
    );
}
