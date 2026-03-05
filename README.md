# Focusima - Focus Management System

Система управления фокусом и блокировки отвлекающих сайтов с модульной архитектурой и поддержкой светлой/темной темы.

## 🚀 Быстрый старт

```bash
# Установка зависимостей
npm install

# Запуск dev сервера
npm run dev

# Сборка для продакшена
npm run build
```

## ✨ Основные возможности

- 🎯 **Модульная архитектура** - легко расширяемая система модулей
- 🎨 **Светлая/Темная тема** - черно-белый UI с поддержкой обеих тем
- 📱 **Адаптивный Layout** - сворачиваемый sidebar
- 🔧 **UI Компоненты** - переиспользуемые компоненты с префиксом UI
- ⚡ **Оптимизированная производительность** - минимальное использование Framer Motion

## 📂 Структура проекта

```
src/
├── components/
│   ├── ui/                    # UI компоненты (UIButton, UIInput, etc.)
│   ├── layout/                # Layout (Sidebar, TopBar)
│   └── [domain]               # Domain-специфичные компоненты
├── contexts/                  # React contexts (ThemeContext)
├── modules/                   # Модули приложения
│   ├── FocusModule.tsx        # Основной функционал
│   ├── AnalyticsModule.tsx    # Аналитика
│   └── SettingsModule.tsx     # Настройки
├── types/                     # TypeScript типы
└── App.tsx                    # Главный компонент
```

## 🎨 UI Компоненты

### Доступные компоненты:

- `UIButton` - кнопки (primary, secondary, danger, ghost)
- `UIInput` - текстовые поля с валидацией
- `UITextarea` - текстовые области
- `UIToggle` - переключатель (без Framer Motion)
- `UIBadge` - бейджи для статусов

Все компоненты поддерживают light/dark темы.

## 🌓 Темизация

Переключатель темы находится в правом верхнем углу TopBar.
Тема сохраняется в localStorage.

```tsx
// Использование темы в компонентах
import { useTheme } from './contexts/ThemeContext';

function Component() {
  const { theme, toggleTheme } = useTheme();
  // ...
}
```

## 📦 Технологии

- **React 18** - UI фреймворк
- **TypeScript** - типизация
- **Vite** - сборщик
- **Tailwind CSS** - стилизация
- **Framer Motion** - анимации (минимальное использование)
- **Lucide React** - иконки

## 📚 Документация

- [`SUMMARY.md`](./SUMMARY.md) - резюме всех изменений
- [`REFACTORING.md`](./REFACTORING.md) - подробное описание рефакторинга
- [`FRAMER_MOTION_USAGE.md`](./FRAMER_MOTION_USAGE.md) - анализ Framer Motion
- [`MIGRATION_CHECKLIST.md`](./MIGRATION_CHECKLIST.md) - чеклист миграции компонентов

## 🎯 Модули

### Доступные модули:

1. **Фокус** - управление категориями и правилами блокировки
2. **Аналитика** - статистика использования (в разработке)
3. **Настройки** - общие настройки приложения (в разработке)

Навигация между модулями через Sidebar.

## 🔧 Разработка

### Добавление нового модуля:

```tsx
// 1. Создать компонент в src/modules/
export function MyModule() {
  return <div>My Module</div>;
}

// 2. Добавить в Sidebar.tsx
const menuItems = [
  // ...existing
  { id: 'mymodule', icon: MyIcon, label: 'Мой модуль' },
];

// 3. Добавить роутинг в App.tsx
const renderModule = () => {
  switch (currentModule) {
    // ...existing
    case 'mymodule':
      return <MyModule />;
  }
};
```

## 🎨 Цветовая палитра

```css
/* Light Mode */
background: neutral-50 (#fafafa)
surface: white
text: neutral-900 (#171717)

/* Dark Mode */
background: neutral-950 (#0a0a0a)
surface: neutral-900 (#171717)
text: white
```

## 📝 Лицензия

Private

---

**Сгенерировано с помощью:** [Magic Patterns](https://magicpatterns.com)  
**Рефакторинг:** GitHub Copilot (18 февраля 2026 г.)

