# Popup Mode

Popup режим предназначен для браузерного расширения и предоставляет быстрый доступ к основным настройкам.

## Структура

```
src/popup/
├── index.tsx                          # Entry point с провайдерами
├── PopupApp.tsx                       # Главный компонент popup
└── components/
    ├── QuickTabControl.tsx           # Быстрое управление контролем вкладок
    └── QuickAccessControl.tsx        # Быстрое управление контролем доступа
```

## Функциональность

### QuickTabControl

- Переключатель вкл/выкл контроля вкладок
- Отображение текущего лимита
- Отображение статуса (активно/отключено)
- Loading state

### QuickAccessControl

- Переключатель вкл/выкл контроля доступа
- Отображение текущего режима (черный/белый список)
- Отображение статуса (активно/отключено)
- Loading state

## Технические детали

- **Размер:** 360px ширина, минимум 500px высота
- **Стиль:** Минималистичный UI с toggle switches
- **Провайдеры:** QueryProvider, ThemeProvider, I18nProvider
- **API:** Использует те же хуки что и dashboard (`useTabControl`, `useAccessControl`)
- **Build:** Отдельный entry point через Vite multi-build

## Локальная разработка

```bash
# Development
npm run dev

# Production build
npm run build
```

Файлы в `dist/`:

- `popup.html` - HTML entry point для popup
- `assets/popup-*.js` - JS bundle для popup
- `index.html` - HTML entry point для dashboard
- `assets/main-*.js` - JS bundle для dashboard

## Интеграция с расширением

В `manifest.json` браузерного расширения:

```json
{
    "action": {
        "default_popup": "popup.html"
    }
}
```
