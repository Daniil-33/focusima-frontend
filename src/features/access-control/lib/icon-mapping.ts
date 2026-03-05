/**
 * Маппинг иконок для категорий (системных правил)
 * На основе названия правила возвращает соответствующую иконку
 */

export type IconName =
    | 'globe'
    | 'heart'
    | 'shield-alert'
    | 'play'
    | 'message-circle'
    | 'gamepad'
    | 'shopping-bag'
    | 'newspaper'
    | 'video'
    | 'users';

/**
 * Маппинг названий категорий на иконки
 */
const CATEGORY_ICON_MAP: Record<string, IconName> = {
    // Соцсети / Social Networks
    social: 'globe',
    соцсети: 'globe',
    'social networks': 'globe',

    // Дейтинг / Dating
    dating: 'heart',
    дейтинг: 'heart',
    знакомства: 'heart',

    // Адалт / Adult
    adult: 'shield-alert',
    адалт: 'shield-alert',
    'взрослый контент': 'shield-alert',

    // Видео / Video
    video: 'play',
    видео: 'play',
    видеохостинги: 'play',
    streaming: 'play',

    // Мессенджеры / Messengers
    messenger: 'message-circle',
    мессенджер: 'message-circle',
    чат: 'message-circle',
    chat: 'message-circle',

    // Игры / Games
    game: 'gamepad',
    игры: 'gamepad',
    gaming: 'gamepad',

    // Шопинг / Shopping
    shop: 'shopping-bag',
    магазин: 'shopping-bag',
    shopping: 'shopping-bag',

    // Новости / News
    news: 'newspaper',
    новости: 'newspaper',

    // Видеозвонки / Video calls
    'video call': 'video',
    видеозвонок: 'video',

    // Форумы / Forums
    forum: 'users',
    форум: 'users',
};

/**
 * Получить иконку для категории по названию
 * Использует нечувствительное к регистру сопоставление
 */
export function getCategoryIcon(name: string): IconName {
    const normalizedName = name.toLowerCase().trim();

    // Ищем точное совпадение
    if (CATEGORY_ICON_MAP[normalizedName]) {
        return CATEGORY_ICON_MAP[normalizedName];
    }

    // Ищем частичное совпадение
    for (const [key, icon] of Object.entries(CATEGORY_ICON_MAP)) {
        if (normalizedName.includes(key) || key.includes(normalizedName)) {
            return icon;
        }
    }

    // Дефолтная иконка
    return 'globe';
}
