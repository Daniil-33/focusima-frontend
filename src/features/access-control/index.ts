/**
 * Public API модуля Access Control
 * Экспортирует только необходимые части для использования в других слоях
 */

// UI Components
export { AccessControlModule } from './ui/AccessControlModule';

// API
export { accessControlApi } from './api/access-control.api';

// Hooks
export { useAccessControl } from './hooks/useAccessControl';

// Lib
export { getCategoryIcon } from './lib/icon-mapping';

// Types
export type {
    AccessRule,
    CreateAccessRuleDto,
    UpdateAccessRuleDto,
    AccessRuleState,
    AccessRuleWithState,
    Condition,
    ConditionType,
    RuleEffect,
    ScopeType,
    ListConditionData,
    RegexConditionData,
} from './types';
