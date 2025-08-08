# 🚀 Начало работы с миграцией

## Быстрый старт

### 1. Установка зависимостей
```bash
# Перейдите в директорию проекта
cd "template autoshop"

# Установите зависимости
npm install
```

### 2. Сборка Tailwind CSS
```bash
# Для разработки (с отслеживанием изменений)
npm run dev

# Или для одноразовой сборки
npm run build
```

### 3. Запуск локального сервера
```bash
# В новом терминале
npm run serve
```

### 4. Открытие в браузере
- Откройте http://localhost:8000
- Сравните `home.html` (оригинал) и `home-tailwind.html` (с Tailwind)

## 📁 Структура файлов после настройки

```
template autoshop/
├── dist/
│   └── output.css          # ✨ Собранный Tailwind CSS
├── src/
│   └── input.css           # 🔧 Исходный Tailwind файл
├── node_modules/           # 📦 Зависимости
├── package.json           # 📋 Конфигурация npm
├── tailwind.config.js     # ⚙️ Конфигурация Tailwind
├── home-tailwind.html     # 🎨 Пример с Tailwind
└── migration-plan.md      # 📖 Детальный план
```

## 🎯 Что дальше?

### Этап 1: Сравнение версий
1. Откройте `home.html` - оригинальная версия
2. Откройте `home-tailwind.html` - версия с Tailwind
3. Сравните код и результат

### Этап 2: Конвертация остальных страниц
Следующие файлы нужно конвертировать:
- [ ] `catalog.html` → `catalog-tailwind.html`
- [ ] `add_car_improved.html` → `add-car-tailwind.html`
- [ ] `car-details.html` → `car-details-tailwind.html`
- [ ] `login.html` → `login-tailwind.html`
- [ ] `register.html` → `register-tailwind.html`

### Этап 3: Подготовка к Nuxt.js
```bash
# Когда будете готовы к Nuxt
npm run prepare-nuxt
```

## 🔧 Команды npm

| Команда | Описание |
|---------|----------|
| `npm run dev` | Сборка CSS с отслеживанием изменений |
| `npm run build` | Продакшн сборка CSS |
| `npm run serve` | Локальный HTTP сервер |
| `npm run prepare-nuxt` | Создание Nuxt.js проекта |

## 📝 Советы по разработке

### Работа с Tailwind
1. Редактируйте `src/input.css` для кастомных стилей
2. Используйте `@layer components` для компонентов
3. Настраивайте цвета в `tailwind.config.js`

### Отладка стилей
1. Используйте браузер DevTools
2. Проверяйте `dist/output.css` для финального CSS
3. Используйте Tailwind CSS IntelliSense в VS Code

### Структура компонентов
```html
<!-- Пример карточки автомобиля -->
<div class="car-card group">
  <div class="car-image relative">
    <!-- Изображение -->
  </div>
  <div class="p-6">
    <!-- Контент -->
  </div>
</div>
```

## 🚨 Частые проблемы

### Не собирается CSS
```bash
# Очистите и переустановите
rm -rf node_modules
npm install
npm run build
```

### Не работают стили
1. Проверьте путь к `dist/output.css` в HTML
2. Убедитесь, что CSS собран (`npm run build`)
3. Проверьте `content` в `tailwind.config.js`

### Ошибки в терминале
1. Проверьте синтаксис в `src/input.css`
2. Убедитесь, что все файлы сохранены
3. Перезапустите `npm run dev`

## 📚 Полезные ресурсы

- [Tailwind CSS Cheat Sheet](https://tailwindcomponents.com/cheatsheet/)
- [Tailwind CSS Playground](https://play.tailwindcss.com/)
- [Heroicons](https://heroicons.com/) - иконки для Tailwind
- [Headless UI](https://headlessui.com/) - компоненты для Vue/React

## 📞 Поддержка

Если что-то не работает:
1. Проверьте консоль браузера на ошибки
2. Посмотрите в терминал на сообщения npm
3. Сравните с примером `home-tailwind.html`
4. Изучите `migration-plan.md` для деталей

---

Удачи в миграции! 🎉
