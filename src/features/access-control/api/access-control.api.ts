import { RequestService } from '@/shared/services/Request.service';
import { apiClient } from '@/shared/api/axios.config';
import { API_BASE_URL } from '@/shared/consts/api.constants';
import type { RequestConfig } from '@/shared/services/Request.service';
import type {
    AccessRule,
    CreateAccessRuleDto,
    UpdateAccessRuleDto,
    AccessRuleState,
} from '../types';

/**
 * Имена запросов для access-control API
 */
const ACCESS_CONTROL_REQUEST_NAMES = {
    GET_ALL_RULES: 'getAllRules',
    GET_RULE: 'getRule',
    CREATE_RULE: 'createRule',
    UPDATE_RULE: 'updateRule',
    DELETE_RULE: 'deleteRule',
    ENABLE_RULE: 'enableRule',
    DISABLE_RULE: 'disableRule',
    GET_ENABLED_RULES: 'getEnabledRules',
    GET_RULE_STATES: 'getRuleStates',
} as const;

/**
 * Конфигурация запросов для access-control API
 */
const ACCESS_CONTROL_REQUEST_CONFIGS: Record<
    (typeof ACCESS_CONTROL_REQUEST_NAMES)[keyof typeof ACCESS_CONTROL_REQUEST_NAMES],
    RequestConfig
> = {
    [ACCESS_CONTROL_REQUEST_NAMES.GET_ALL_RULES]: {
        url: `/access-control/rules`,
        method: 'GET',
        baseURL: API_BASE_URL,
    },
    [ACCESS_CONTROL_REQUEST_NAMES.GET_RULE]: {
        url: `/access-control/rules/:id`,
        method: 'GET',
        baseURL: API_BASE_URL,
    },
    [ACCESS_CONTROL_REQUEST_NAMES.CREATE_RULE]: {
        url: `/access-control/rules`,
        method: 'POST',
        baseURL: API_BASE_URL,
    },
    [ACCESS_CONTROL_REQUEST_NAMES.UPDATE_RULE]: {
        url: `/access-control/rules/:id`,
        method: 'PUT',
        baseURL: API_BASE_URL,
    },
    [ACCESS_CONTROL_REQUEST_NAMES.DELETE_RULE]: {
        url: `/access-control/rules/:id`,
        method: 'DELETE',
        baseURL: API_BASE_URL,
    },
    [ACCESS_CONTROL_REQUEST_NAMES.ENABLE_RULE]: {
        url: `/access-control/rules/:id/enable`,
        method: 'PUT',
        baseURL: API_BASE_URL,
    },
    [ACCESS_CONTROL_REQUEST_NAMES.DISABLE_RULE]: {
        url: `/access-control/rules/:id/disable`,
        method: 'PUT',
        baseURL: API_BASE_URL,
    },
    [ACCESS_CONTROL_REQUEST_NAMES.GET_ENABLED_RULES]: {
        url: `/access-control/rules/user/:userId/enabled`,
        method: 'GET',
        baseURL: API_BASE_URL,
    },
    [ACCESS_CONTROL_REQUEST_NAMES.GET_RULE_STATES]: {
        url: `/access-control/rules/:id/states`,
        method: 'GET',
        baseURL: API_BASE_URL,
    },
};

/**
 * API модуль для работы с правилами доступа
 * Следует паттерну FSD и использует RequestService для HTTP запросов
 */
class AccessControlApiModule {
    private requestService: RequestService | null = null;

    private getRequestService(): RequestService {
        if (!this.requestService) {
            this.requestService = new RequestService(apiClient);
        }
        return this.requestService;
    }

    /**
     * Получить все правила текущего пользователя
     */
    async getAllRules(): Promise<AccessRule[]> {
        return this.getRequestService().request({
            ...ACCESS_CONTROL_REQUEST_CONFIGS[ACCESS_CONTROL_REQUEST_NAMES.GET_ALL_RULES],
        }) as Promise<AccessRule[]>;
    }

    /**
     * Получить правило по ID
     */
    async getRule(id: string): Promise<AccessRule> {
        return this.getRequestService().request({
            ...ACCESS_CONTROL_REQUEST_CONFIGS[ACCESS_CONTROL_REQUEST_NAMES.GET_RULE],
            params: { id },
        }) as Promise<AccessRule>;
    }

    /**
     * Создать новое правило
     */
    async createRule(data: CreateAccessRuleDto): Promise<AccessRule> {
        return this.getRequestService().request({
            ...ACCESS_CONTROL_REQUEST_CONFIGS[ACCESS_CONTROL_REQUEST_NAMES.CREATE_RULE],
            data,
        }) as Promise<AccessRule>;
    }

    /**
     * Обновить правило
     */
    async updateRule(id: string, data: UpdateAccessRuleDto): Promise<AccessRule> {
        return this.getRequestService().request({
            ...ACCESS_CONTROL_REQUEST_CONFIGS[ACCESS_CONTROL_REQUEST_NAMES.UPDATE_RULE],
            params: { id },
            data,
        }) as Promise<AccessRule>;
    }

    /**
     * Удалить правило
     */
    async deleteRule(id: string): Promise<{ message: string }> {
        return this.getRequestService().request({
            ...ACCESS_CONTROL_REQUEST_CONFIGS[ACCESS_CONTROL_REQUEST_NAMES.DELETE_RULE],
            params: { id },
        }) as Promise<{ message: string }>;
    }

    /**
     * Включить правило для текущего пользователя
     */
    async enableRule(id: string): Promise<AccessRuleState> {
        return this.getRequestService().request({
            ...ACCESS_CONTROL_REQUEST_CONFIGS[ACCESS_CONTROL_REQUEST_NAMES.ENABLE_RULE],
            params: { id },
        }) as Promise<AccessRuleState>;
    }

    /**
     * Выключить правило для текущего пользователя
     */
    async disableRule(id: string): Promise<AccessRuleState> {
        return this.getRequestService().request({
            ...ACCESS_CONTROL_REQUEST_CONFIGS[ACCESS_CONTROL_REQUEST_NAMES.DISABLE_RULE],
            params: { id },
        }) as Promise<AccessRuleState>;
    }

    /**
     * Получить включенные правила пользователя
     */
    async getEnabledRules(userId: string): Promise<AccessRule[]> {
        return this.getRequestService().request({
            ...ACCESS_CONTROL_REQUEST_CONFIGS[ACCESS_CONTROL_REQUEST_NAMES.GET_ENABLED_RULES],
            params: { userId },
        }) as Promise<AccessRule[]>;
    }

    /**
     * Получить состояния правила
     */
    async getRuleStates(id: string): Promise<AccessRuleState[]> {
        return this.getRequestService().request({
            ...ACCESS_CONTROL_REQUEST_CONFIGS[ACCESS_CONTROL_REQUEST_NAMES.GET_RULE_STATES],
            params: { id },
        }) as Promise<AccessRuleState[]>;
    }

    /**
     * Проверка является ли URL эндпоинтом access-control
     */
    isAccessControlEndpoint(url: string): boolean {
        return url.includes('/access-control/');
    }
}

/**
 * Экспортируем singleton instance
 */
export const accessControlApi = new AccessControlApiModule();
