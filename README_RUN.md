# 🚀 Как запустить проект

## Самый простой способ:

### 1. Двойной клик по файлу:
- **Windows**: `start.bat`
- **Mac/Linux**: `start.sh`

### 2. Или в терминале:
```bash
# Windows
start.bat

# Mac/Linux
./start.sh

# Или вручную
python3 -m http.server 8000
```

### 3. Откройте в браузере:
**http://localhost:8000/demo.html** 

---

## 📄 Что посмотреть:

| Страница | Описание | Ссылка |
|----------|----------|--------|
| 🎯 **Демо** | Сравнение версий | [demo.html](http://localhost:8000/demo.html) |
| 🏠 **Главная** | Новая главная страница | [home-tailwind.html](http://localhost:8000/home-tailwind.html) |
| 📋 **Каталог** | Каталог с галереями | [catalog-tailwind.html](http://localhost:8000/catalog-tailwind.html) |
| 🚗 **Детали** | Страница автомобиля | [car-details-tailwind.html](http://localhost:8000/car-details-tailwind.html) |
| ➕ **Форма** | Добавление объявления | [add-car-tailwind.html](http://localhost:8000/add-car-tailwind.html) |

---

## 🔧 Если что-то не работает:

1. **Установите Node.js**: https://nodejs.org/
2. **Установите зависимости**:
   ```bash
   npm install
   ```
3. **Соберите CSS**:
   ```bash
   npm run build
   ```
4. **Запустите сервер**:
   ```bash
   npm run serve
   ```

---

## 📱 Для тестирования мобильной версии:

1. Откройте DevTools (F12)
2. Включите Device Mode (Ctrl+Shift+M)
3. Выберите мобильное устройство
4. Протестируйте все функции

**Готово!** 🎉
