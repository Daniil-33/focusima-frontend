import { OAUTH_ENDPOINTS } from '@/shared/consts/api.constants';

/**
 * OAuth helper functions
 */

/**
 * Инициирует OAuth авторизацию через Google
 * Перенаправляет пользователя на страницу авторизации Google
 */
export const initiateGoogleOAuth = (): void => {
    window.location.href = OAUTH_ENDPOINTS.GOOGLE;
};

/**
 * Проверяет, является ли текущий URL callback'ом от OAuth
 */
export const isOAuthCallback = (): boolean => {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.has('accessToken') && urlParams.has('refreshToken');
};

/**
 * Получает токены из URL (для OAuth callback)
 */
export const getTokensFromUrl = (): { accessToken: string; refreshToken: string } | null => {
    const urlParams = new URLSearchParams(window.location.search);
    const accessToken = urlParams.get('accessToken');
    const refreshToken = urlParams.get('refreshToken');

    if (accessToken && refreshToken) {
        return { accessToken, refreshToken };
    }

    return null;
};
