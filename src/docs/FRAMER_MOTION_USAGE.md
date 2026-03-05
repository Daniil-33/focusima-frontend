# Использование Framer Motion в проекте

## Текущее использование

Framer Motion используется в следующих компонентах:

### 1. **Toggle.tsx** (можно заменить на CSS)
- Анимация движения переключателя
- **Влияние**: низкое
- **Альтернатива**: CSS `transition` с `transform: translateX()`
- **Рекомендация**: Заменить на CSS для уменьшения зависимостей

### 2. **CategoryItem.tsx** 
- `whileHover` анимация при наведении
- `whileTap` анимация при клике
- **Влияние**: среднее
- **Альтернатива**: CSS `:hover` и `:active` с transitions
- **Рекомендация**: Можно заменить на CSS

### 3. **RuleCard.tsx**
- `whileHover` анимация при наведении
- `whileTap` анимация при клике
- **Влияние**: среднее
- **Альтернатива**: CSS `:hover` и `:active` с transitions
- **Рекомендация**: Можно заменить на CSS

### 4. **LockBanner.tsx**
- `initial`, `animate`, `exit` анимации появления/исчезновения
- **Влияние**: низкое
- **Альтернатива**: CSS transitions или React Transition Group
- **Рекомендация**: Можно заменить на CSS

### 5. **Модальные окна** (RuleModal, LockModal, ConfirmModal)
- `AnimatePresence` для появления/исчезновения
- `initial`, `animate`, `exit` с backdrop blur
- **Влияние**: высокое - обеспечивает плавное появление модалок
- **Альтернатива**: React Transition Group или простой CSS
- **Рекомендация**: **Оставить** - модальные окна критичны для UX

## Рекомендации по минимизации

### Оптимальный подход:
1. **Удалить** из Toggle, CategoryItem, RuleCard, LockBanner
2. **Оставить** только для модальных окон
3. Использовать CSS transitions для простых анимаций

### Примеры замены:

#### Toggle (CSS вместо Framer Motion):
```tsx
// Вместо motion.span с animate
<span
  style={{
    transform: \`translateX(\${enabled ? 20 : 0}px)\`,
    transition: 'transform 0.2s ease-in-out'
  }}
/>
```

#### Hover эффекты (CSS):
```tsx
// Вместо whileHover/whileTap
<div className="transition-all hover:scale-105 active:scale-95">
  {/* content */}
</div>
```

## Финальная оценка

- **Текущий размер пакета**: ~53KB (gzipped)
- **После оптимизации**: Можно сохранить только для модалок (~20KB)
- **Выгода**: -33KB, но модальные окна останутся плавными

## Действия

Если нужно минимизировать:
1. Создать `UIToggle` без Framer Motion (уже сделано в новой версии)
2. Обновить CategoryItem, RuleCard на CSS transitions
3. Оставить AnimatePresence только для модальных окон
