import { RequestService, RequestConfig } from '@/shared/services/Request.service';
import { API_BASE_URL } from '@/shared/consts/api.constants';
import { apiClient } from '@/shared/api/axios.config';

import {
    LoginDto,
    RegisterDto,
    AuthResponse,
    RefreshTokenDto,
    RefreshTokenResponse,
} from '../types';

export const AUTH_REQUEST_NAMES = {
    LOGIN: 'login',
    REGISTER: 'register',
    GET_CURRRENT_USER: 'getCurrentUser',
    REFRESH_TOKEN: 'refreshToken',
} as const;

export const AUTH_REQUEST_CONFIGS: Record<
    (typeof AUTH_REQUEST_NAMES)[keyof typeof AUTH_REQUEST_NAMES],
    RequestConfig
> = {
    [AUTH_REQUEST_NAMES.LOGIN]: {
        method: 'POST',
        baseURL: API_BASE_URL,
        url: '/auth/login',
    },
    [AUTH_REQUEST_NAMES.REGISTER]: {
        method: 'POST',
        baseURL: API_BASE_URL,
        url: '/auth/register',
    },
    [AUTH_REQUEST_NAMES.GET_CURRRENT_USER]: {
        method: 'GET',
        baseURL: API_BASE_URL,
        url: '/auth/me',
    },
    [AUTH_REQUEST_NAMES.REFRESH_TOKEN]: {
        method: 'POST',
        baseURL: API_BASE_URL,
        url: '/auth/refresh',
    },
};

class AuthApiModule {
    private requestService: RequestService | null = null;

    private getRequestService(): RequestService {
        if (!this.requestService) {
            this.requestService = new RequestService(apiClient);
        }
        return this.requestService;
    }

    isAuthEndpoint(url: string): boolean {
        // Только login, register, refresh должны быть исключены из refresh логики
        // /auth/me должен иметь возможность обновить токен
        const excludedEndpoints = [
            AUTH_REQUEST_CONFIGS[AUTH_REQUEST_NAMES.LOGIN].url,
            AUTH_REQUEST_CONFIGS[AUTH_REQUEST_NAMES.REGISTER].url,
            AUTH_REQUEST_CONFIGS[AUTH_REQUEST_NAMES.REFRESH_TOKEN].url,
        ];
        return excludedEndpoints.some((endpoint) => url.includes(endpoint));
    }

    async login(data: LoginDto): Promise<AuthResponse> {
        const config = AUTH_REQUEST_CONFIGS[AUTH_REQUEST_NAMES.LOGIN];
        return this.getRequestService().request({
            ...config,
            data: { email: data.email, password: data.password },
        });
    }

    async register(data: RegisterDto): Promise<AuthResponse> {
        const config = AUTH_REQUEST_CONFIGS[AUTH_REQUEST_NAMES.REGISTER];
        return this.getRequestService().request({
            ...config,
            data: { email: data.email, password: data.password, name: data.name },
        });
    }

    async getCurrentUser(): Promise<{ id: string; email: string }> {
        const config = AUTH_REQUEST_CONFIGS[AUTH_REQUEST_NAMES.GET_CURRRENT_USER];
        return this.getRequestService().request(config);
    }

    async refreshToken(data: RefreshTokenDto): Promise<RefreshTokenResponse> {
        const config = AUTH_REQUEST_CONFIGS[AUTH_REQUEST_NAMES.REFRESH_TOKEN];

        return this.getRequestService().requestRaw({
            ...config,
            data: { refreshToken: data.refreshToken },
        });
    }
}

export const authApi = new AuthApiModule();
