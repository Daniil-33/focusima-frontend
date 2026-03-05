import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { TokensStorage } from '@/features/auth';
import { AppRoutes } from '@/shared/consts/router.constants';

/**
 * Страница обработки OAuth callback
 * Получает токены из URL и сохраняет их
 */
export function AuthCallbackPage() {
    const navigate = useNavigate();
    const { t } = useTranslation();

    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        const accessToken = urlParams.get('accessToken');
        const refreshToken = urlParams.get('refreshToken');

        if (accessToken && refreshToken) {
            TokensStorage.setTokens(accessToken, refreshToken);
            navigate(AppRoutes.ACCESS_CONTROL, { replace: true });
        } else {
            navigate(AppRoutes.LOGIN, { replace: true });
        }
    }, [navigate]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-neutral-950">
            <div className="text-center">
                <div className="w-12 h-12 border-4 border-neutral-200 dark:border-neutral-700 border-t-neutral-900 dark:border-t-white rounded-full animate-spin mx-auto"></div>
                <p className="mt-4 text-sm text-neutral-600 dark:text-neutral-400">
                    {t('auth.callback.processing')}
                </p>
            </div>
        </div>
    );
}
