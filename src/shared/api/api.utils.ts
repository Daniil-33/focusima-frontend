import { TokensStorage } from '@/features/auth';
import { AppRoutes } from '@/shared/consts/router.constants';

export const isAuthRequest = async (url: string | undefined): Promise<boolean> => {
    if (!url) return false;

    const { authApi } = await import('@/features/auth/api/auth.api');
    return authApi.isAuthEndpoint(url);
};

export const getAuthAccessToken = (): string | null => {
    return TokensStorage.getAccessToken();
};

export const getAuthRefreshToken = (): string | null => {
    return TokensStorage.getRefreshToken();
};

export const setAuthTokens = (accessToken: string, refreshToken: string): void => {
    TokensStorage.setTokens(accessToken, refreshToken);
};

export const clearAuthTokens = (): void => {
    TokensStorage.clearTokens();
};

export const refreshAuthTokens = async (
    refreshToken: string
): Promise<{
    accessToken: string;
    refreshToken: string;
} | null> => {
    const { authApi } = await import('@/features/auth/api/auth.api');

    try {
        const response = await authApi.refreshToken({ refreshToken });
        const { accessToken, refreshToken: newRefreshToken } = response;

        return { accessToken, refreshToken: newRefreshToken };
    } catch (error) {
        console.error('Error refreshing tokens:', error);
        return null;
    }
};

export const redirectToLogin = (): void => {
    if (!window.location.pathname.includes(AppRoutes.LOGIN)) {
        window.location.href = AppRoutes.LOGIN;
    }
};
