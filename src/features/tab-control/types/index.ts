/**
 * Типы для модуля Tab Control
 */

/**
 * Поведение при превышении лимита вкладок (из API)
 */
export type LimitBehavior =
    | 'redirect_to_tab_control' // Перенаправить на страницу Tab Control
    | 'close_oldest_tab' // Закрыть самую старую вкладку
    | 'close_newest_tab' // Закрыть самую новую вкладку
    | 'show_warning' // Показать страницу предупреждения
    | 'allow_ignore'; // Разрешить игнорировать (на 1 вкладку)

/**
 * Тип превышения лимита
 */
export type LimitExceededType = 'global' | 'domain' | 'blacklist';

/**
 * Настройки Tab Control (из API)
 */
export interface TabControlSettings {
    id: string;
    userId: string;
    isEnabled: boolean;
    globalLimit: number | null;
    behaviorWhenLimitExceeded: LimitBehavior;
    createdAt: string;
    updatedAt: string;
}

/**
 * DTO для обновления настроек
 */
export interface UpdateTabControlSettingsDto {
    isEnabled?: boolean;
    globalLimit?: number | null;
    behaviorWhenLimitExceeded?: LimitBehavior;
}

/**
 * Правило лимита для домена (из API)
 */
export interface DomainRule {
    id: string;
    userId: string;
    domain: string;
    limit: number;
    behaviorWhenLimitExceeded: LimitBehavior | null;
    isEnabled: boolean;
    createdAt: string;
    updatedAt: string;
}

/**
 * DTO для создания правила домена
 */
export interface CreateDomainRuleDto {
    domain: string;
    limit: number;
    behaviorWhenLimitExceeded?: LimitBehavior | null;
    isEnabled?: boolean;
}

/**
 * DTO для обновления правила домена
 */
export interface UpdateDomainRuleDto {
    domain?: string;
    limit?: number;
    behaviorWhenLimitExceeded?: LimitBehavior | null;
    isEnabled?: boolean;
}

/**
 * Запись в whitelist
 */
export interface WhitelistEntry {
    id: string;
    domain: string;
    enabled: boolean;
}

/**
 * Запись в blacklist
 */
export interface BlacklistEntry {
    id: string;
    domain: string;
    enabled: boolean;
}

/**
 * Общий тип для записей в списках
 */
export interface DomainEntry {
    id: string;
    domain: string;
    enabled: boolean;
}
