/**
 * Типы для модуля Access Control
 */

/**
 * Тип условия (List или Regex)
 */
export type ConditionType = 'List' | 'Regex';

/**
 * Эффект правила (разрешить или заблокировать)
 */
export type RuleEffect = 'allow' | 'block';

/**
 * Тип области действия правила
 */
export type ScopeType = 'User' | 'Group' | 'Global';

/**
 * Данные условия для List типа
 */
export interface ListConditionData {
    values: string[];
}

/**
 * Данные условия для Regex типа
 */
export interface RegexConditionData {
    pattern: string;
}

/**
 * Условие совпадения URL
 */
export interface Condition {
    type: ConditionType;
    data: ListConditionData | RegexConditionData;
}

/**
 * Правило доступа (ответ от API)
 */
export interface AccessRule {
    id: string;
    name: string;
    description: string;
    effect: RuleEffect;
    condition: Condition;
    createdByUserId: string;
    createdAt: string;
    updatedAt: string;
    isSystem: boolean; // Системное правило (категория)
}

/**
 * DTO для создания правила
 */
export interface CreateAccessRuleDto {
    name: string;
    description: string;
    effect: RuleEffect;
    condition: Condition;
}

/**
 * DTO для обновления правила
 */
export interface UpdateAccessRuleDto {
    name?: string;
    description?: string;
    effect?: RuleEffect;
    condition?: Condition;
}

/**
 * Состояние правила для пользователя
 */
export interface AccessRuleState {
    id: string;
    ruleId: string;
    scopeType: ScopeType;
    scopeId: string | null;
    isEnabled: boolean;
    createdAt: string;
    updatedAt: string;
}

/**
 * Правило с состоянием включения
 */
export interface AccessRuleWithState extends AccessRule {
    state?: AccessRuleState;
    isEnabled: boolean;
}
