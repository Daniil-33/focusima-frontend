import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { authApi } from '../api/auth.api';
import { TokensStorage } from '../model/tokens.storage';
import type { AuthResponse, LoginDto, RegisterDto } from '../types';
import { AppRoutes } from '@/shared/consts/router.constants';

/**
 * Hook для работы с авторизацией
 * Использует TanStack Query для управления состоянием
 */
export const useAuth = () => {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    /**
     * Query для получения текущего пользователя
     */
    const {
        data: user,
        isLoading: isLoadingUser,
        error: userError,
    } = useQuery({
        queryKey: ['auth', 'me'],
        queryFn: async () => {
            try {
                const result = await authApi.getCurrentUser();
                return result;
            } catch (error: any) {
                console.error('Error fetching current user:', error);
                // Если 401 - очищаем токены и инвалидируем query
                if (error.response?.status === 401) {
                    TokensStorage.clearTokens();
                    queryClient.setQueryData(['auth', 'me'], null);
                    queryClient.removeQueries({ queryKey: ['auth', 'me'] });
                }
                throw error;
            }
        },
        enabled: TokensStorage.hasAccessToken(),
        retry: false,
        staleTime: 5 * 60 * 1000, // 5 минут
        refetchOnWindowFocus: false, // Не рефетчить при фокусе окна
        refetchOnMount: false, // Не рефетчить при монтировании если есть данные
    });

    /**
     * Mutation для login
     */
    const loginMutation = useMutation({
        mutationFn: (data: LoginDto) => authApi.login(data),
        onSuccess: (data: AuthResponse) => {
            // Сохраняем токены через tokenStorage
            TokensStorage.setTokens(data.accessToken, data.refreshToken);

            // Инвалидируем и обновляем user query
            queryClient.setQueryData(['auth', 'me'], data.user);

            // Редирект на главную
            navigate(AppRoutes.ACCESS_CONTROL);
        },
        onError: (error: any) => {
            console.error('Login error:', error);
        },
    });

    /**
     * Mutation для register
     */
    const registerMutation = useMutation({
        mutationFn: (data: RegisterDto) => authApi.register(data),
        onSuccess: (data: AuthResponse) => {
            // Сохраняем токены через tokenStorage
            TokensStorage.setTokens(data.accessToken, data.refreshToken);

            // Инвалидируем и обновляем user query
            queryClient.setQueryData(['auth', 'me'], data.user);

            // Редирект на главную
            navigate(AppRoutes.ACCESS_CONTROL);
        },
        onError: (error) => {
            console.error('Registration error:', error);
        },
    });

    /**
     * Logout - очистка токенов и редирект
     */
    const logout = () => {
        TokensStorage.clearTokens();
        queryClient.setQueryData(['auth', 'me'], null);
        queryClient.clear();
        navigate(AppRoutes.LOGIN);
    };

    /**
     * Проверка авторизации
     */
    const isAuthenticated = !!user && TokensStorage.hasAccessToken();

    return {
        // User data
        user,
        isLoadingUser,
        userError,
        isAuthenticated,

        // Login
        login: loginMutation.mutate,
        isLoginLoading: loginMutation.isPending,
        loginError: loginMutation.error,

        // Register
        register: registerMutation.mutate,
        isRegisterLoading: registerMutation.isPending,
        registerError: registerMutation.error,

        // Logout
        logout,
    };
};
