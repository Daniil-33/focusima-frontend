import { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { SidebarWidget } from './SidebarWidget';
import { TopBarWidget } from './TopBarWidget';

import { AppRoutes as AppRoutePaths } from '@/shared/consts/router.constants';

interface LayoutProps {
  children: ReactNode;
}

export function LayoutWidget({ children }: LayoutProps) {
  const location = useLocation();
  const { t } = useTranslation();

  const pageTitles: Record<string, string> = {
    [AppRoutePaths.ACCESS_CONTROL]: t('pages.accessControl'),
    [AppRoutePaths.ANALYTICS]: t('pages.analytics'),
    [AppRoutePaths.SETTINGS]: t('pages.settings'),
  };

  const currentTitle = pageTitles[location.pathname] || t('app.name');

  return (
    <div className="flex h-screen bg-neutral-50 dark:bg-neutral-950">
      <SidebarWidget />

      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBarWidget title={currentTitle} />

        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
