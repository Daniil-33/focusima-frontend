import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { accessControlApi } from '../api/access-control.api';
import type {
    CreateAccessRuleDto,
    UpdateAccessRuleDto,
    AccessRule,
    AccessRuleState,
} from '../types';
import { useAuth } from '@/features/auth/hooks/useAuth';

/**
 * Hook для работы с правилами доступа
 * Использует TanStack Query для управления состоянием и кэшированием
 */
export const useAccessControl = () => {
    const queryClient = useQueryClient();
    const { user } = useAuth();

    /**
     * Query для получения всех правил
     * Кэш: 2 минуты
     */
    const {
        data: rules,
        isLoading: isLoadingRules,
        error: rulesError,
        refetch: refetchRules,
    } = useQuery({
        queryKey: ['access-control', 'rules'],
        queryFn: () => accessControlApi.getAllRules(),
        staleTime: 2 * 60 * 1000, // 2 минуты
        gcTime: 5 * 60 * 1000, // 5 минут (бывший cacheTime)
    });

    /**
     * Query для получения включенных правил пользователя
     * Используется для определения состояния isEnabled
     */
    const { data: enabledRulesData, isLoading: isLoadingEnabledRules } = useQuery({
        queryKey: ['access-control', 'enabled-rules', user?.id],
        queryFn: () => accessControlApi.getEnabledRules(user?.id || ''),
        enabled: !!user?.id,
        staleTime: 2 * 60 * 1000,
        gcTime: 5 * 60 * 1000,
    });

    // Создаем Set из ID включенных правил для быстрого поиска
    const enabledRuleIds = new Set(enabledRulesData?.map((rule) => rule.id) || []);

    /**
     * Разделение правил на категории (isSystem) и пользовательские
     * Добавляем информацию о состоянии isEnabled из enabledRuleIds
     */
    const categories =
        rules
            ?.filter((rule) => rule.isSystem)
            .map((rule) => ({
                ...rule,
                isEnabled: enabledRuleIds.has(rule.id),
            })) || [];

    const customRules =
        rules
            ?.filter((rule) => !rule.isSystem)
            .map((rule) => ({
                ...rule,
                isEnabled: enabledRuleIds.has(rule.id),
            })) || [];

    /**
     * Mutation для создания правила
     */
    const createRuleMutation = useMutation({
        mutationFn: (data: CreateAccessRuleDto) => accessControlApi.createRule(data),
        onSuccess: () => {
            // Инвалидируем кэш правил
            queryClient.invalidateQueries({ queryKey: ['access-control', 'rules'] });
        },
        onError: (error) => {
            console.error('Create rule error:', error);
        },
    });

    /**
     * Mutation для обновления правила
     */
    const updateRuleMutation = useMutation({
        mutationFn: ({ id, data }: { id: string; data: UpdateAccessRuleDto }) =>
            accessControlApi.updateRule(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['access-control', 'rules'] });
        },
        onError: (error) => {
            console.error('Update rule error:', error);
        },
    });

    /**
     * Mutation для удаления правила
     */
    const deleteRuleMutation = useMutation({
        mutationFn: (id: string) => accessControlApi.deleteRule(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['access-control', 'rules'] });
            queryClient.invalidateQueries({ queryKey: ['access-control', 'enabled-rules'] });
        },
        onError: (error) => {
            console.error('Delete rule error:', error);
        },
    });

    /**
     * Mutation для включения правила
     */
    const enableRuleMutation = useMutation({
        mutationFn: (id: string) => accessControlApi.enableRule(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['access-control', 'rules'] });
            queryClient.invalidateQueries({ queryKey: ['access-control', 'enabled-rules'] });
        },
        onError: (error) => {
            console.error('Enable rule error:', error);
        },
    });

    /**
     * Mutation для выключения правила
     */
    const disableRuleMutation = useMutation({
        mutationFn: (id: string) => accessControlApi.disableRule(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['access-control', 'rules'] });
            queryClient.invalidateQueries({ queryKey: ['access-control', 'enabled-rules'] });
        },
        onError: (error) => {
            console.error('Disable rule error:', error);
        },
    });

    /**
     * Переключение состояния правила (enable/disable)
     */
    const toggleRule = async (id: string, isEnabled: boolean) => {
        if (isEnabled) {
            await disableRuleMutation.mutateAsync(id);
        } else {
            await enableRuleMutation.mutateAsync(id);
        }
    };

    return {
        // Все правила
        rules,
        isLoadingRules,
        rulesError,
        refetchRules,

        // Разделенные правила
        categories, // Системные правила (isSystem: true)
        customRules, // Пользовательские правила (isSystem: false)

        // CRUD операции
        createRule: createRuleMutation.mutate,
        createRuleAsync: createRuleMutation.mutateAsync,
        isCreatingRule: createRuleMutation.isPending,
        createRuleError: createRuleMutation.error,

        updateRule: updateRuleMutation.mutate,
        updateRuleAsync: updateRuleMutation.mutateAsync,
        isUpdatingRule: updateRuleMutation.isPending,
        updateRuleError: updateRuleMutation.error,

        deleteRule: deleteRuleMutation.mutate,
        deleteRuleAsync: deleteRuleMutation.mutateAsync,
        isDeletingRule: deleteRuleMutation.isPending,
        deleteRuleError: deleteRuleMutation.error,

        // Enable/Disable
        enableRule: enableRuleMutation.mutate,
        enableRuleAsync: enableRuleMutation.mutateAsync,
        isEnablingRule: enableRuleMutation.isPending,

        disableRule: disableRuleMutation.mutate,
        disableRuleAsync: disableRuleMutation.mutateAsync,
        isDisablingRule: disableRuleMutation.isPending,

        toggleRule,
    };
};
