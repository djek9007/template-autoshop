# 🚀 Быстрый запуск проекта

## Вариант 1: Полная настройка (рекомендуется)

### 1. Установка зависимостей
```bash
# Перейдите в директорию проекта
cd "template autoshop"

# Установите зависимости
npm install
```

### 2. Сборка CSS
```bash
# Соберите Tailwind CSS
npm run build

# Или для разработки с отслеживанием изменений
npm run dev
```

### 3. Запуск локального сервера
```bash
# Запустите простой HTTP сервер
npm run serve

# Или используйте Python (если установлен)
python3 -m http.server 8000

# Или PHP (если установлен)
php -S localhost:8000
```

### 4. Открытие в браузере
Откройте один из этих адресов:
- **Демо страница**: http://localhost:8000/demo.html
- **Главная (Tailwind)**: http://localhost:8000/home-tailwind.html
- **Каталог (Tailwind)**: http://localhost:8000/catalog-tailwind.html

---

## Вариант 2: Быстрый старт (без установки)

### Если CSS уже собран (файл dist/output.css существует):

```bash
# Просто запустите сервер
python3 -m http.server 8000
# или
npx serve .
```

Откройте http://localhost:8000/demo.html

---

## Вариант 3: Использование Live Server (VSCode)

1. Установите расширение **Live Server** в VSCode
2. Откройте файл `demo.html`
3. Нажмите **Go Live** в нижней панели VSCode

---

## 📁 Структура страниц

### Новые страницы (Tailwind CSS):
- 🎯 `demo.html` - Демонстрация и сравнение версий
- 🏠 `home-tailwind.html` - Главная страница
- 📋 `catalog-tailwind.html` - Каталог автомобилей
- 🚗 `car-details-tailwind.html` - Детали автомобиля
- ➕ `add-car-tailwind.html` - Форма добавления

### Старые страницы (для сравнения):
- 🏠 `home.html` - Старая главная
- 📋 `catalog.html` - Старый каталог
- 🚗 `car-details.html` - Старые детали
- ➕ `add_car_improved.html` - Старая форма

---

## 🔧 Команды разработки

```bash
# Установка зависимостей
npm install

# Сборка CSS для продакшена (минифицированная)
npm run build

# Разработка с автообновлением CSS
npm run dev

# Запуск локального сервера
npm run serve

# Проверка CSS
npm run lint
```

---

## 🌐 Доступные адреса

После запуска сервера на порту 8000:

| Страница | Старая версия | Новая версия (Tailwind) |
|----------|---------------|-------------------------|
| 🎯 Демо | - | http://localhost:8000/demo.html |
| 🏠 Главная | http://localhost:8000/home.html | http://localhost:8000/home-tailwind.html |
| 📋 Каталог | http://localhost:8000/catalog.html | http://localhost:8000/catalog-tailwind.html |
| 🚗 Детали | http://localhost:8000/car-details.html | http://localhost:8000/car-details-tailwind.html |
| ➕ Добавить | http://localhost:8000/add_car_improved.html | http://localhost:8000/add-car-tailwind.html |

---

## 📱 Тестирование

### Десктоп:
- Откройте в браузере и протестируйте все функции

### Мобильные устройства:
1. Откройте DevTools (F12)
2. Включите режим устройства (Ctrl+Shift+M)
3. Выберите мобильное устройство
4. Тестируйте адаптивность

### Проверка производительности:
1. Откройте DevTools → Network
2. Обновите страницу
3. Сравните размер файлов между версиями

---

## 🎯 Рекомендуемый порядок просмотра

1. **Начните с демо**: `demo.html`
2. **Сравните главные страницы**: `home.html` vs `home-tailwind.html`
3. **Протестируйте каталог**: `catalog-tailwind.html`
4. **Попробуйте формы**: `add-car-tailwind.html`
5. **Посмотрите детали**: `car-details-tailwind.html`

---

## 🐛 Troubleshooting

### CSS не загружается:
```bash
# Пересоберите CSS
npm run build
```

### Порт занят:
```bash
# Используйте другой порт
python3 -m http.server 3000
# или
npx serve . -p 3000
```

### npm команды не работают:
```bash
# Убедитесь что Node.js установлен
node --version
npm --version

# Переустановите зависимости
rm -rf node_modules
npm install
```

---

## 📈 Что можно протестировать

### Функциональность:
- ✅ Адаптивное меню
- ✅ Поиск и фильтры
- ✅ Галереи изображений
- ✅ Многошаговые формы
- ✅ Drag & drop загрузка
- ✅ Уведомления

### Производительность:
- ✅ Время загрузки страниц
- ✅ Размер CSS файлов
- ✅ Плавность анимаций
- ✅ Отзывчивость интерфейса

Наслаждайтесь новой версией! 🎉
