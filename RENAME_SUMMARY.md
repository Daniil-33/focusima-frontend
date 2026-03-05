# ✅ Исправление: focus → access-control

## 🔄 Что изменено

### 1. Константы роутов
```typescript
// Было:
FOCUS = '/focus'

// Стало:
ACCESS_CONTROL = '/access-control'
```

**Файл:** `src/shared/consts/router.constants.ts`

### 2. Ключи переводов

#### EN (en.ts)
```typescript
// Было:
nav: { focus: 'Focus', ... }
pages: { focus: 'Focus Management', ... }
focus: { ... }

// Стало:
nav: { accessControl: 'Access Control', ... }
pages: { accessControl: 'Access Control', ... }
accessControl: { ... }
```

#### RU (ru.ts)
```typescript
// Было:
nav: { focus: 'Фокус', ... }
pages: { focus: 'Управление фокусом', ... }
focus: { ... }

// Стало:
nav: { accessControl: 'Контроль доступа', ... }
pages: { accessControl: 'Управление доступом', ... }
accessControl: { ... }
```

### 3. Компоненты

**LayoutWidget.tsx:**
```tsx
// Было:
[AppRoutePaths.FOCUS]: t('pages.focus')

// Стало:
[AppRoutePaths.ACCESS_CONTROL]: t('pages.accessControl')
```

**SidebarWidget.tsx:**
```tsx
// Было:
{ path: AppRoutePaths.FOCUS, icon: ShieldIcon, label: t('nav.focus') }

// Стало:
{ path: AppRoutePaths.ACCESS_CONTROL, icon: ShieldIcon, label: t('nav.accessControl') }
```

**routes.tsx:**
```tsx
// Было:
<Route path="/" element={<Navigate to={AppRoutePaths.FOCUS} replace />} />
<Route path={AppRoutePaths.FOCUS} element={<AccessControlPage />} />

// Стало:
<Route path="/" element={<Navigate to={AppRoutePaths.ACCESS_CONTROL} replace />} />
<Route path={AppRoutePaths.ACCESS_CONTROL} element={<AccessControlPage />} />
```

---

## 📊 Новая структура URL

| Старый URL | Новый URL | Страница |
|------------|-----------|----------|
| `/` | `/` → `/access-control` | Редирект |
| `/focus` | `/access-control` | Access Control |
| `/analytics` | `/analytics` | Analytics |
| `/settings` | `/settings` | Settings |
| `*` | `*` → `/access-control` | 404 редирект |

---

## 🌍 Новые переводы

### Навигация (Sidebar)
| Ключ | EN | RU |
|------|----|----|
| `nav.accessControl` | Access Control | Контроль доступа |
| `nav.analytics` | Analytics | Аналитика |
| `nav.settings` | Settings | Настройки |

### Заголовки страниц (TopBar)
| Ключ | EN | RU |
|------|----|----|
| `pages.accessControl` | Access Control | Управление доступом |
| `pages.analytics` | Analytics | Аналитика |
| `pages.settings` | Settings | Настройки |

### Access Control модуль
Все ключи `focus.*` переименованы в `accessControl.*`:
- `accessControl.header.title`
- `accessControl.lockBanner.title`
- `accessControl.categories.social`
- `accessControl.rules.title`
- `accessControl.modal.lock.title`
- и т.д.

---

## ✅ Проверка

### Dev server:
```bash
npm run dev
# http://localhost:5174/
```

### Тестирование:
1. ✅ Откройте http://localhost:5174/
2. ✅ Должен редиректить на http://localhost:5174/access-control
3. ✅ В сайдбаре: "Access Control" / "Контроль доступа"
4. ✅ В заголовке: "Access Control" / "Управление доступом"
5. ✅ Переключите язык (🌍) - все тексты меняются

---

## 📝 Обновленные файлы

### Конфигурация:
- ✅ `src/shared/consts/router.constants.ts`
- ✅ `src/shared/config/i18n/locales/en.ts`
- ✅ `src/shared/config/i18n/locales/ru.ts`

### Компоненты:
- ✅ `src/widgets/LayoutWidget.tsx`
- ✅ `src/widgets/SidebarWidget.tsx`
- ✅ `src/app/routes/routes.tsx`

### Документация:
- ✅ `I18N_SUMMARY.md`

---

## 🎯 Соответствие FSD

Теперь структура полностью соответствует FSD:
```
src/
├── pages/
│   └── access-control/      ✅ Правильное название
│       └── AccessControlPage.tsx
│
├── features/
│   └── access-control/      ✅ Соответствует
│       └── ui/
│           └── AccessControlModule.tsx
│
└── shared/
    └── consts/
        └── router.constants.ts
            └── ACCESS_CONTROL = '/access-control'  ✅ Согласовано
```

---

## 💡 Рекомендации

### Использование в коде:
```tsx
// ✅ Правильно:
import { AppRoutes } from '@/shared/consts/router.constants';
<Navigate to={AppRoutes.ACCESS_CONTROL} />

// ❌ Неправильно:
<Navigate to="/focus" />
```

### Переводы:
```tsx
// ✅ Правильно:
{t('nav.accessControl')}
{t('pages.accessControl')}
{t('accessControl.header.title')}

// ❌ Неправильно:
{t('nav.focus')}
{t('pages.focus')}
{t('focus.header.title')}
```

---

## 🚀 Готово!

Все ссылки на `focus` заменены на `accessControl`:
- ✅ URL: `/access-control`
- ✅ Константы: `ACCESS_CONTROL`
- ✅ Переводы: `accessControl.*`
- ✅ Компоненты обновлены
- ✅ Документация обновлена

**Приложение работает на:** http://localhost:5174/access-control 🎉
