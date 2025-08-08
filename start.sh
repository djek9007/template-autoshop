#!/bin/bash

echo "================================================"
echo "   АвтоМаркет - Запуск локального сервера"
echo "================================================"
echo

# Цвета для вывода
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Проверка установки Node.js
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js не установлен!${NC}"
    echo "Скачайте с https://nodejs.org/"
    exit 1
fi

# Проверка зависимостей
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}📦 Установка зависимостей...${NC}"
    npm install
    if [ $? -ne 0 ]; then
        echo -e "${RED}❌ Ошибка при установке зависимостей${NC}"
        exit 1
    fi
fi

# Проверка CSS файла
if [ ! -f "dist/output.css" ]; then
    echo -e "${YELLOW}🎨 Сборка CSS...${NC}"
    npm run build
    if [ $? -ne 0 ]; then
        echo -e "${RED}❌ Ошибка при сборке CSS${NC}"
        exit 1
    fi
fi

echo -e "${GREEN}✅ Все готово!${NC}"
echo
echo -e "${BLUE}🚀 Запуск сервера на http://localhost:8000${NC}"
echo
echo "📄 Доступные страницы:"
echo "   • Демо и сравнение: http://localhost:8000/demo.html"
echo "   • Главная (новая):  http://localhost:8000/home-tailwind.html"
echo "   • Каталог (новый):  http://localhost:8000/catalog-tailwind.html"
echo "   • Детали (новые):   http://localhost:8000/car-details-tailwind.html"
echo "   • Форма (новая):    http://localhost:8000/add-car-tailwind.html"
echo
echo "💡 Для остановки сервера нажмите Ctrl+C"
echo

# Попытка открыть браузер (macOS)
if command -v open &> /dev/null; then
    open http://localhost:8000/demo.html
# Попытка открыть браузер (Linux)
elif command -v xdg-open &> /dev/null; then
    xdg-open http://localhost:8000/demo.html
fi

# Запуск сервера
if command -v npm &> /dev/null && npm run serve &> /dev/null; then
    npm run serve
elif command -v python3 &> /dev/null; then
    python3 -m http.server 8000
elif command -v python &> /dev/null; then
    python -m http.server 8000
else
    echo -e "${RED}❌ Не удалось найти Python или npm для запуска сервера${NC}"
    exit 1
fi
