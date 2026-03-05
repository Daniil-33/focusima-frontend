import { useTranslation } from 'react-i18next';
import { Navigate } from 'react-router-dom';
import { RegisterForm, useAuth } from '@/features/auth';
import { AppRoutes } from '@/shared/consts/router.constants';

/**
 * Страница регистрации
 */
export function RegisterPage() {
    const { t } = useTranslation();
    const { isAuthenticated, isLoadingUser } = useAuth();

    // Если пользователь уже авторизован - редирект
    if (isAuthenticated) {
        return <Navigate to={AppRoutes.ACCESS_CONTROL} replace />;
    }

    // Показываем loader во время проверки
    if (isLoadingUser) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-neutral-950">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-neutral-200 dark:border-neutral-700 border-t-neutral-900 dark:border-t-white rounded-full animate-spin mx-auto"></div>
                    <p className="mt-4 text-sm text-neutral-600 dark:text-neutral-400">
                        Loading...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-neutral-950 px-4 py-12">
            <div className="w-full max-w-md">
                {/* Logo */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-neutral-900 dark:text-white mb-2">
                        {t('app.name')}
                    </h1>
                    <p className="text-neutral-600 dark:text-neutral-400">{t('app.tagline')}</p>
                </div>

                {/* Card */}
                <div className="bg-white dark:bg-neutral-900 rounded-2xl shadow-lg border border-neutral-200 dark:border-neutral-800 p-8">
                    {/* Header */}
                    <div className="mb-6">
                        <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-2">
                            {t('auth.register.title')}
                        </h2>
                        <p className="text-neutral-600 dark:text-neutral-400">
                            {t('auth.register.subtitle')}
                        </p>
                    </div>

                    {/* Form */}
                    <RegisterForm />
                </div>

                {/* Footer */}
                <p className="text-center text-sm text-neutral-500 dark:text-neutral-500 mt-8">
                    © 2026 Focusima. All rights reserved.
                </p>
            </div>
        </div>
    );
}
