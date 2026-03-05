import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { tabControlApi } from '../api/tab-control.api';
import type {
    UpdateTabControlSettingsDto,
    CreateDomainRuleDto,
    UpdateDomainRuleDto,
} from '../types';

/**
 * Query keys для Tab Control
 */
export const TAB_CONTROL_QUERY_KEYS = {
    SETTINGS: ['tabControl', 'settings'] as const,
    RULES: ['tabControl', 'rules'] as const,
    RULE: (id: string) => ['tabControl', 'rule', id] as const,
};

/**
 * Хук для работы с Tab Control
 */
export function useTabControl() {
    const queryClient = useQueryClient();

    // Получение настроек
    const {
        data: settings,
        isLoading: isLoadingSettings,
        error: settingsError,
    } = useQuery({
        queryKey: TAB_CONTROL_QUERY_KEYS.SETTINGS,
        queryFn: () => tabControlApi.getSettings(),
        staleTime: 1000 * 60 * 2, // 2 минуты
    });

    // Получение правил
    const {
        data: rules,
        isLoading: isLoadingRules,
        error: rulesError,
    } = useQuery({
        queryKey: TAB_CONTROL_QUERY_KEYS.RULES,
        queryFn: () => tabControlApi.getRules(),
        staleTime: 1000 * 60 * 2, // 2 минуты
    });

    // Обновление настроек
    const updateSettingsMutation = useMutation({
        mutationFn: (data: UpdateTabControlSettingsDto) => tabControlApi.updateSettings(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: TAB_CONTROL_QUERY_KEYS.SETTINGS });
        },
    });

    // Создание правила
    const createRuleMutation = useMutation({
        mutationFn: (data: CreateDomainRuleDto) => tabControlApi.createRule(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: TAB_CONTROL_QUERY_KEYS.RULES });
        },
    });

    // Обновление правила
    const updateRuleMutation = useMutation({
        mutationFn: ({ id, data }: { id: string; data: UpdateDomainRuleDto }) =>
            tabControlApi.updateRule(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: TAB_CONTROL_QUERY_KEYS.RULES });
        },
    });

    // Удаление правила
    const deleteRuleMutation = useMutation({
        mutationFn: (id: string) => tabControlApi.deleteRule(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: TAB_CONTROL_QUERY_KEYS.RULES });
        },
    });

    return {
        // Data
        settings,
        rules: rules || [],

        // Loading states
        isLoadingSettings,
        isLoadingRules,
        isLoading: isLoadingSettings || isLoadingRules,

        // Errors
        settingsError,
        rulesError,

        // Mutations
        updateSettings: updateSettingsMutation.mutate,
        createRule: createRuleMutation.mutate,
        updateRule: updateRuleMutation.mutate,
        deleteRule: deleteRuleMutation.mutate,

        // Mutation states
        isUpdatingSettings: updateSettingsMutation.isPending,
        isCreatingRule: createRuleMutation.isPending,
        isUpdatingRule: updateRuleMutation.isPending,
        isDeletingRule: deleteRuleMutation.isPending,
    };
}
