# 🚀 Добавление роутинга в проект (FSD)

## Что было сделано

### 1. Установка зависимостей
```bash
npm install react-router-dom
npm install -D @types/react-router-dom
```

### 2. Создана структура app/ слоя

```
src/app/
├── index.tsx              # Корневой App компонент
├── providers/
│   ├── index.tsx          # AppProviders композиция
│   └── RouterProvider.tsx # React Router provider
└── routes/
    └── routes.tsx         # Конфигурация роутов
```

**app/index.tsx** - главный файл приложения:
```tsx
export function App() {
  return (
    <AppProviders>
      <LayoutWidget>
        <AppRoutes />
      </LayoutWidget>
    </AppProviders>
  );
}
```

### 3. Создан pages/ слой

```
src/pages/
├── focus/
│   ├── FocusPage.tsx
│   └── index.ts
├── analytics/
│   ├── AnalyticsPage.tsx
│   └── index.ts
└── settings/
    ├── SettingsPage.tsx
    └── index.ts
```

Каждая страница - это композиция features и widgets.

**Пример FocusPage:**
```tsx
import { AccessControlModule } from '@/features/access-control';

export function FocusPage() {
  return <AccessControlModule />;
}
```

### 4. Обновлены widgets

**SidebarWidget** - теперь использует `react-router-dom`:
```tsx
import { NavLink, useLocation } from 'react-router-dom';

const menuItems = [
  { path: '/focus', icon: ShieldIcon, label: 'Фокус' },
  { path: '/analytics', icon: ChartBarIcon, label: 'Аналитика' },
  { path: '/settings', icon: SettingsIcon, label: 'Настройки' },
];

<NavLink to={item.path}>...</NavLink>
```

**LayoutWidget** - получает заголовок из URL:
```tsx
import { useLocation } from 'react-router-dom';

const location = useLocation();
const currentTitle = pageTitles[location.pathname] || 'Focusima';
```

### 5. Обновлен index.tsx

```tsx
import { App } from "./app";  // Теперь из app/ слоя

root.render(
  <React.StrictMode>
    <App />  // Внутри уже все провайдеры
  </React.StrictMode>
);
```

---

## Структура проекта после добавления роутинга

```
src/
├── app/                    # 🆕 Слой приложения (FSD)
│   ├── index.tsx           # Корневой App
│   ├── providers/          # Провайдеры (Router, Theme, etc)
│   └── routes/             # Конфигурация роутов
│
├── pages/                  # 🆕 Слой страниц (FSD)
│   ├── focus/              # Страница Focus Mode
│   ├── analytics/          # Страница Analytics
│   └── settings/           # Страница Settings
│
├── widgets/                # Композитные UI блоки
│   ├── LayoutWidget.tsx
│   ├── SidebarWidget.tsx   # 🔄 Обновлен (NavLink)
│   └── TopBarWidget.tsx
│
├── features/               # Бизнес-фичи
│   └── access-control/
│
├── shared/                 # Переиспользуемый код
│   ├── ui/                 # UI компоненты
│   └── hooks/
│
├── contexts/               # Контексты (TODO: переместить в shared/lib)
│   └── ThemeContext.tsx
│
├── types/                  # Типы (TODO: переместить в shared/types)
│
├── index.tsx               # 🔄 Обновлен (импорт из app/)
└── index.css
```

---

## Роуты приложения

| Путь | Компонент | Описание |
|------|-----------|----------|
| `/` | Redirect → `/focus` | Главная (редирект) |
| `/focus` | `FocusPage` | Управление блокировкой |
| `/analytics` | `AnalyticsPage` | Статистика (Coming Soon) |
| `/settings` | `SettingsPage` | Настройки (Coming Soon) |
| `*` | Redirect → `/focus` | 404 (редирект) |

---

## Как работает роутинг

### 1. Точка входа (index.tsx)
```tsx
import { App } from "./app";

<App />  // App из app/index.tsx
```

### 2. Корневой App (app/index.tsx)
```tsx
<AppProviders>          // ThemeProvider + RouterProvider
  <LayoutWidget>         // Layout с сайдбаром
    <AppRoutes />        // Роутинг
  </LayoutWidget>
</AppProviders>
```

### 3. Провайдеры (app/providers/index.tsx)
```tsx
<ThemeProvider>         // Тема (dark/light)
  <RouterProvider>      // React Router
    {children}
  </RouterProvider>
</ThemeProvider>
```

### 4. Роуты (app/routes/routes.tsx)
```tsx
<Routes>
  <Route path="/focus" element={<FocusPage />} />
  <Route path="/analytics" element={<AnalyticsPage />} />
  <Route path="/settings" element={<SettingsPage />} />
</Routes>
```

### 5. Навигация (widgets/SidebarWidget.tsx)
```tsx
<NavLink to="/focus">Фокус</NavLink>
<NavLink to="/analytics">Аналитика</NavLink>
<NavLink to="/settings">Настройки</NavLink>
```

---

## Преимущества такого подхода

### ✅ FSD методология
- `app/` - конфигурация приложения (роутинг, провайдеры)
- `pages/` - страницы как композиция features
- Четкое разделение ответственности

### ✅ Масштабируемость
Добавить новую страницу:
```bash
mkdir src/pages/profile
touch src/pages/profile/ProfilePage.tsx
touch src/pages/profile/index.ts
```

Добавить в роуты:
```tsx
// app/routes/routes.tsx
<Route path="/profile" element={<ProfilePage />} />
```

### ✅ Декларативная навигация
```tsx
// Вместо onClick с setState
<NavLink to="/analytics">Аналитика</NavLink>

// Программная навигация
import { useNavigate } from 'react-router-dom';
const navigate = useNavigate();
navigate('/settings');
```

### ✅ URL-based состояние
- URL отражает текущую страницу
- Работают back/forward в браузере
- Можно шарить прямые ссылки

---

## Как добавить новую страницу

### Шаг 1: Создать page
```tsx
// src/pages/profile/ProfilePage.tsx
export function ProfilePage() {
  return <div>Profile</div>;
}

// src/pages/profile/index.ts
export { ProfilePage } from './ProfilePage';
```

### Шаг 2: Добавить роут
```tsx
// src/app/routes/routes.tsx
import { ProfilePage } from '@/pages/profile';

<Route path="/profile" element={<ProfilePage />} />
```

### Шаг 3: Добавить в сайдбар (опционально)
```tsx
// src/widgets/SidebarWidget.tsx
const menuItems = [
  // ...
  { path: '/profile', icon: UserIcon, label: 'Профиль' },
];
```

### Шаг 4: Добавить заголовок (опционально)
```tsx
// src/widgets/LayoutWidget.tsx
const pageTitles: Record<string, string> = {
  // ...
  '/profile': 'Профиль пользователя',
};
```

---

## Дополнительные возможности

### 1. Защищенные роуты
```tsx
// app/routes/ProtectedRoute.tsx
function ProtectedRoute({ children }: { children: ReactNode }) {
  const isAuthenticated = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return <>{children}</>;
}

// В routes.tsx
<Route 
  path="/settings" 
  element={<ProtectedRoute><SettingsPage /></ProtectedRoute>} 
/>
```

### 2. Параметры в URL
```tsx
// Роут с параметром
<Route path="/rule/:id" element={<RuleDetailPage />} />

// Получение параметра
import { useParams } from 'react-router-dom';
const { id } = useParams();
```

### 3. Query параметры
```tsx
import { useSearchParams } from 'react-router-dom';

const [searchParams, setSearchParams] = useSearchParams();
const filter = searchParams.get('filter'); // ?filter=active
setSearchParams({ filter: 'active' });
```

### 4. Nested роуты
```tsx
<Route path="/settings" element={<SettingsLayout />}>
  <Route path="general" element={<GeneralSettings />} />
  <Route path="privacy" element={<PrivacySettings />} />
</Route>
```

---

## Запуск проекта

```bash
npm run dev
# Откройте http://localhost:5174/

# Доступные URL:
# http://localhost:5174/          → редирект на /focus
# http://localhost:5174/focus     → Focus Mode
# http://localhost:5174/analytics → Analytics (Coming Soon)
# http://localhost:5174/settings  → Settings (Coming Soon)
```

---

## Что дальше?

### ✅ Завершено:
- Установлен React Router
- Создан app/ слой с провайдерами
- Создан pages/ слой со страницами
- Обновлены widgets для роутинга
- Настроена навигация через NavLink

### 🔜 Следующие шаги:
1. Реализовать AnalyticsPage
2. Реализовать SettingsPage
3. Добавить защищенные роуты (если нужна авторизация)
4. Добавить breadcrumbs
5. Добавить прелоадеры страниц

---

## 🎯 Итог

Роутинг добавлен **по FSD методологии**:
- ✅ `app/` слой для конфигурации
- ✅ `pages/` слой для страниц
- ✅ Декларативная навигация
- ✅ URL-based состояние
- ✅ Легко масштабируется

**Проект готов к добавлению новых страниц!** 🚀
