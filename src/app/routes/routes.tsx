import { Route, Routes, Navigate } from 'react-router-dom';
import { AccessControlPage } from '@/pages/access-control';
import { TabControlPage } from '@/pages/tab-control';
import { AnalyticsPage } from '@/pages/analytics';
import { SettingsPage } from '@/pages/settings';
import { LoginPage, RegisterPage, AuthCallbackPage } from '@/pages/auth';
import { ProtectedLayout } from './ProtectedLayout';

import { AppRoutes as AppRoutePaths } from '@/shared/consts/router.constants';

/**
 * Конфигурация всех роутов приложения
 */
export function AppRoutes() {
    return (
        <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Navigate to={AppRoutePaths.LOGIN} replace />} />
            <Route path={AppRoutePaths.LOGIN} element={<LoginPage />} />
            <Route path={AppRoutePaths.REGISTER} element={<RegisterPage />} />
            <Route path={AppRoutePaths.AUTH_CALLBACK} element={<AuthCallbackPage />} />

            {/* Protected Routes (with Layout) */}
            <Route element={<ProtectedLayout />}>
                <Route path={AppRoutePaths.ACCESS_CONTROL} element={<AccessControlPage />} />
                <Route path={AppRoutePaths.TAB_CONTROL} element={<TabControlPage />} />
                <Route path={AppRoutePaths.ANALYTICS} element={<AnalyticsPage />} />
                <Route path={AppRoutePaths.SETTINGS} element={<SettingsPage />} />
            </Route>

            {/* 404 */}
            <Route path="*" element={<Navigate to={AppRoutePaths.LOGIN} replace />} />
        </Routes>
    );
}
