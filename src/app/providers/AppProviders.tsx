import { ReactNode } from 'react';
import { I18nProvider } from './I18nProvider';
import { QueryProvider } from './QueryProvider';
import { ThemeProvider } from './ThemeProvider';

interface AppProvidersProps {
    children: ReactNode;
}

/**
 * Объединяет все провайдеры приложения (без Router)
 */
export function AppProviders({ children }: AppProvidersProps) {
    return (
        <ThemeProvider>
            <QueryProvider>
                <I18nProvider>{children}</I18nProvider>
            </QueryProvider>
        </ThemeProvider>
    );
}
