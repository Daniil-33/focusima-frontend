import axios from 'axios';
import type { InternalAxiosRequestConfig } from 'axios';

import {
    isAuthRequest,
    getAuthAccessToken,
    getAuthRefreshToken,
    setAuthTokens,
    clearAuthTokens,
    refreshAuthTokens,
    redirectToLogin,
} from './api.utils';

/**
 * Базовый axios instance с настройками
 */
export const apiClient = axios.create();

/**
 * Request interceptor - добавляет токен в headers
 */
apiClient.interceptors.request.use(
    async (config) => {
        const token = getAuthAccessToken();

        if (token && config.headers) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

/**
 * Response interceptor - обрабатывает ошибки и обновляет токены
 * Использует lazy import чтобы избежать циклических зависимостей
 */
let isRefreshing = false;

apiClient.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

        // Если 401 и это не запрос на refresh и не запрос на login/register
        const _isAuthRequest = await isAuthRequest(originalRequest.url);

        if (error.response?.status === 401 && !originalRequest._retry && !_isAuthRequest) {
            originalRequest._retry = true;

            // Защита от бесконечного цикла refresh
            if (isRefreshing) {
                clearAuthTokens();
                redirectToLogin();
                return Promise.reject(error);
            }

            const refreshToken = getAuthRefreshToken();

            if (!refreshToken) {
                // Нет refresh токена - редирект на login (только если не на странице логина)
                clearAuthTokens();
                redirectToLogin();

                return Promise.reject(error);
            }

            try {
                isRefreshing = true;

                // Используем метод из auth API модуля
                const tokensResponse = await refreshAuthTokens(refreshToken);

                if (tokensResponse === null) {
                    throw new Error('Failed to refresh tokens');
                }

                const { accessToken, refreshToken: newRefreshToken } = tokensResponse;

                // Сохраняем новые токены через tokenStorage
                setAuthTokens(accessToken, newRefreshToken);

                // Повторяем original request с новым токеном
                if (originalRequest.headers) {
                    originalRequest.headers.Authorization = `Bearer ${accessToken}`;
                }

                isRefreshing = false;
                return apiClient(originalRequest);
            } catch (refreshError) {
                // Refresh токен невалидный - logout
                isRefreshing = false;
                clearAuthTokens();
                redirectToLogin();

                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);
