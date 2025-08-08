@echo off
echo ================================================
echo   АвтоМаркет - Запуск локального сервера
echo ================================================
echo.

:: Проверка установки Node.js
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Node.js не установлен!
    echo Скачайте с https://nodejs.org/
    pause
    exit /b 1
)

:: Проверка зависимостей
if not exist "node_modules" (
    echo 📦 Установка зависимостей...
    call npm install
    if %errorlevel% neq 0 (
        echo ❌ Ошибка при установке зависимостей
        pause
        exit /b 1
    )
)

:: Проверка CSS файла
if not exist "dist\output.css" (
    echo 🎨 Сборка CSS...
    call npm run build
    if %errorlevel% neq 0 (
        echo ❌ Ошибка при сборке CSS
        pause
        exit /b 1
    )
)

echo ✅ Все готово!
echo.
echo 🚀 Запуск сервера на http://localhost:8000
echo.
echo 📄 Доступные страницы:
echo    • Демо и сравнение: http://localhost:8000/demo.html
echo    • Главная (новая):  http://localhost:8000/home-tailwind.html
echo    • Каталог (новый):  http://localhost:8000/catalog-tailwind.html
echo    • Детали (новые):   http://localhost:8000/car-details-tailwind.html
echo    • Форма (новая):    http://localhost:8000/add-car-tailwind.html
echo.
echo 💡 Для остановки сервера нажмите Ctrl+C
echo.

:: Попытка открыть браузер
start http://localhost:8000/demo.html >nul 2>nul

:: Запуск сервера
call npm run serve
