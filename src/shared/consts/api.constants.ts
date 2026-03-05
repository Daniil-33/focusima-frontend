export const API_BASE_URL = 'http://localhost:3000';

/**
 * Frontend URL for OAuth callbacks
 */
export const FRONTEND_URL = 'http://localhost:5174';

/**
 * OAuth endpoints
 */
export const OAUTH_ENDPOINTS = {
    GOOGLE: `${API_BASE_URL}/auth/google`,
} as const;
