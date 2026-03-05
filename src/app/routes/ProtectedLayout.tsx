import { Navigate, Outlet } from 'react-router-dom';
import { LayoutWidget } from '@/widgets/';
import { AppRoutes } from '@/shared/consts/router.constants';
import { useAuth } from '@/features/auth/hooks/useAuth';

/**
 * Layout для защищенных страниц
 * Проверяет авторизацию и оборачивает в LayoutWidget
 */
export function ProtectedLayout() {
    const { isAuthenticated, isLoadingUser, user } = useAuth();

    console.log('🛡️ ProtectedLayout check:', { isAuthenticated, isLoadingUser, hasUser: !!user });

    // Показываем loader пока проверяем авторизацию
    if (isLoadingUser) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white dark:bg-neutral-900">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-neutral-200 dark:border-neutral-700 border-t-neutral-900 dark:border-t-white rounded-full animate-spin mx-auto"></div>
                    <p className="mt-4 text-sm text-neutral-600 dark:text-neutral-400">
                        Loading...
                    </p>
                </div>
            </div>
        );
    }

    // Если не авторизован - редирект на login
    if (!isAuthenticated) {
        return <Navigate to={AppRoutes.LOGIN} replace />;
    }

    return (
        <LayoutWidget>
            <Outlet />
        </LayoutWidget>
    );
}
