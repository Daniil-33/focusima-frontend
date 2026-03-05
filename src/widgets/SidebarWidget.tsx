import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { UiIcon, IconName } from '@/shared/ui';

import { AppRoutes as AppRoutePaths } from '@/shared/consts/router.constants';

export type ModuleType = 'focus' | 'settings' | 'analytics';

export function SidebarWidget() {
    const location = useLocation();
    const { t } = useTranslation();
    const [isCollapsed, setIsCollapsed] = useState(false);

    const menuItems = [
        {
            path: AppRoutePaths.ACCESS_CONTROL,
            icon: IconName.SHIELD,
            label: t('nav.accessControl'),
        },
        { path: AppRoutePaths.TAB_CONTROL, icon: IconName.TABS, label: t('nav.tabControl') },
        { path: AppRoutePaths.ANALYTICS, icon: IconName.CHART_BAR, label: t('nav.analytics') },
        { path: AppRoutePaths.SETTINGS, icon: IconName.SETTINGS, label: t('nav.settings') },
    ];

    return (
        <aside
            className={`
        h-screen bg-white dark:bg-neutral-900 
        border-r border-neutral-200 dark:border-neutral-800
        transition-all duration-300 ease-in-out
        ${isCollapsed ? 'w-16' : 'w-64'}
      `}
        >
            <div className="flex flex-col h-full">
                {/* Header */}
                <div className="h-16 flex items-center justify-between px-4 border-b border-neutral-200 dark:border-neutral-800">
                    {!isCollapsed && (
                        <h1 className="text-xl font-bold text-neutral-900 dark:text-white">
                            {t('app.name')}
                        </h1>
                    )}
                    <button
                        onClick={() => setIsCollapsed(!isCollapsed)}
                        className="p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300 transition-colors"
                    >
                        <UiIcon icon={IconName.MENU} size={20} />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 p-4 space-y-2">
                    {menuItems.map((item) => {
                        const isActive = location.pathname === item.path;

                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={`
                  w-full flex items-center gap-3 px-3 py-2.5 rounded-lg
                  transition-all duration-150
                  ${
                      isActive
                          ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-900'
                          : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                  }
                `}
                            >
                                <UiIcon icon={item.icon} size={20} />
                                {!isCollapsed && (
                                    <span className="text-sm font-medium">{item.label}</span>
                                )}
                            </NavLink>
                        );
                    })}
                </nav>
            </div>
        </aside>
    );
}
