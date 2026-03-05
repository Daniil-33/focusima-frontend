import { RequestService } from '@/shared/services/Request.service';
import { apiClient } from '@/shared/api/axios.config';
import { API_BASE_URL } from '@/shared/consts/api.constants';
import type { RequestConfig } from '@/shared/services/Request.service';
import type {
    TabControlSettings,
    UpdateTabControlSettingsDto,
    DomainRule,
    CreateDomainRuleDto,
    UpdateDomainRuleDto,
} from '../types';

/**
 * Имена запросов для Tab Control API
 */
const TAB_CONTROL_REQUEST_NAMES = {
    GET_SETTINGS: 'getTabControlSettings',
    UPDATE_SETTINGS: 'updateTabControlSettings',
    GET_RULES: 'getTabControlRules',
    CREATE_RULE: 'createTabControlRule',
    UPDATE_RULE: 'updateTabControlRule',
    DELETE_RULE: 'deleteTabControlRule',
} as const;

/**
 * Конфигурация запросов для Tab Control API
 */
const TAB_CONTROL_REQUEST_CONFIGS: Record<
    (typeof TAB_CONTROL_REQUEST_NAMES)[keyof typeof TAB_CONTROL_REQUEST_NAMES],
    RequestConfig
> = {
    [TAB_CONTROL_REQUEST_NAMES.GET_SETTINGS]: {
        url: `/tab-control/settings`,
        method: 'GET',
        baseURL: API_BASE_URL,
    },
    [TAB_CONTROL_REQUEST_NAMES.UPDATE_SETTINGS]: {
        url: `/tab-control/settings`,
        method: 'PUT',
        baseURL: API_BASE_URL,
    },
    [TAB_CONTROL_REQUEST_NAMES.GET_RULES]: {
        url: `/tab-control/rules`,
        method: 'GET',
        baseURL: API_BASE_URL,
    },
    [TAB_CONTROL_REQUEST_NAMES.CREATE_RULE]: {
        url: `/tab-control/rules`,
        method: 'POST',
        baseURL: API_BASE_URL,
    },
    [TAB_CONTROL_REQUEST_NAMES.UPDATE_RULE]: {
        url: `/tab-control/rules/:id`,
        method: 'PUT',
        baseURL: API_BASE_URL,
    },
    [TAB_CONTROL_REQUEST_NAMES.DELETE_RULE]: {
        url: `/tab-control/rules/:id`,
        method: 'DELETE',
        baseURL: API_BASE_URL,
    },
};

/**
 * API модуль для работы с Tab Control
 * Следует паттерну FSD и использует RequestService для HTTP запросов
 */
class TabControlApiModule {
    private requestService: RequestService | null = null;

    private getRequestService(): RequestService {
        if (!this.requestService) {
            this.requestService = new RequestService(apiClient);
        }
        return this.requestService;
    }

    /**
     * Получить настройки Tab Control
     */
    async getSettings(): Promise<TabControlSettings> {
        return this.getRequestService().request({
            ...TAB_CONTROL_REQUEST_CONFIGS[TAB_CONTROL_REQUEST_NAMES.GET_SETTINGS],
        }) as Promise<TabControlSettings>;
    }

    /**
     * Обновить настройки Tab Control
     */
    async updateSettings(data: UpdateTabControlSettingsDto): Promise<TabControlSettings> {
        return this.getRequestService().request({
            ...TAB_CONTROL_REQUEST_CONFIGS[TAB_CONTROL_REQUEST_NAMES.UPDATE_SETTINGS],
            data,
        }) as Promise<TabControlSettings>;
    }

    /**
     * Получить все правила для доменов
     */
    async getRules(): Promise<DomainRule[]> {
        return this.getRequestService().request({
            ...TAB_CONTROL_REQUEST_CONFIGS[TAB_CONTROL_REQUEST_NAMES.GET_RULES],
        }) as Promise<DomainRule[]>;
    }

    /**
     * Создать правило для домена
     */
    async createRule(data: CreateDomainRuleDto): Promise<DomainRule> {
        return this.getRequestService().request({
            ...TAB_CONTROL_REQUEST_CONFIGS[TAB_CONTROL_REQUEST_NAMES.CREATE_RULE],
            data,
        }) as Promise<DomainRule>;
    }

    /**
     * Обновить правило для домена
     */
    async updateRule(id: string, data: UpdateDomainRuleDto): Promise<DomainRule> {
        return this.getRequestService().request({
            ...TAB_CONTROL_REQUEST_CONFIGS[TAB_CONTROL_REQUEST_NAMES.UPDATE_RULE],
            params: { id },
            data,
        }) as Promise<DomainRule>;
    }

    /**
     * Удалить правило для домена
     */
    async deleteRule(id: string): Promise<void> {
        return this.getRequestService().request({
            ...TAB_CONTROL_REQUEST_CONFIGS[TAB_CONTROL_REQUEST_NAMES.DELETE_RULE],
            params: { id },
        }) as Promise<void>;
    }

    /**
     * Проверка является ли URL эндпоинтом tab-control
     */
    isTabControlEndpoint(url: string): boolean {
        return url.includes('/tab-control/');
    }
}

/**
 * Экспортируем singleton instance
 */
export const tabControlApi = new TabControlApiModule();
