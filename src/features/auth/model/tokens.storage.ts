import { LocalStorageService } from '@/shared/services/LocalStorage.service';

const localStorageService = new LocalStorageService();

export const AUTH_TOKEN_KEYS = {
    accessToken: 'accessToken',
    refreshToken: 'refreshToken',
} as const;

export const TokensStorage = {
    setTokens(accessToken: string, refreshToken: string): void {
        localStorageService.setItem(AUTH_TOKEN_KEYS.accessToken, accessToken);
        localStorageService.setItem(AUTH_TOKEN_KEYS.refreshToken, refreshToken);
    },

    getAccessToken(): string | null {
        return localStorageService.getItem(AUTH_TOKEN_KEYS.accessToken);
    },

    getRefreshToken(): string | null {
        return localStorageService.getItem(AUTH_TOKEN_KEYS.refreshToken);
    },

    clearTokens(): void {
        localStorageService.removeItem(AUTH_TOKEN_KEYS.accessToken);
        localStorageService.removeItem(AUTH_TOKEN_KEYS.refreshToken);
    },

    hasAccessToken(): boolean {
        return !!localStorageService.getItem(AUTH_TOKEN_KEYS.accessToken);
    },
};
