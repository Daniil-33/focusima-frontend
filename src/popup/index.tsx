import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { QueryProvider } from '@/app/providers/QueryProvider';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { I18nProvider } from '@/app/providers/I18nProvider';
import { PopupApp } from './PopupApp';
import '@/index.css';

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <QueryProvider>
            <ThemeProvider>
                <I18nProvider>
                    <PopupApp />
                </I18nProvider>
            </ThemeProvider>
        </QueryProvider>
    </StrictMode>
);
