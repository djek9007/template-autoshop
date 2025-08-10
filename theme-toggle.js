// Универсальный скрипт для переключения темной темы
(function() {
    'use strict';

    // Функция переключения темы
    function toggleTheme() {
        const html = document.documentElement;
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        if (newTheme === 'dark') {
            html.setAttribute('data-theme', 'dark');
            html.classList.add('dark');
            updateThemeIcon('sun');
            showNotification('Включена темная тема', 'info');
        } else {
            html.removeAttribute('data-theme');
            html.classList.remove('dark');
            updateThemeIcon('moon');
            showNotification('Включена светлая тема', 'info');
        }
        
        localStorage.setItem('theme', newTheme);
    }

    // Обновление иконки темы
    function updateThemeIcon(iconType) {
        const themeIcons = document.querySelectorAll('#themeIcon, .theme-icon');
        themeIcons.forEach(icon => {
            if (iconType === 'sun') {
                icon.className = icon.className.replace('fa-moon', 'fa-sun');
            } else {
                icon.className = icon.className.replace('fa-sun', 'fa-moon');
            }
        });
    }

    // Инициализация темы из localStorage
    function initTheme() {
        const savedTheme = localStorage.getItem('theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
        
        if (initialTheme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
            document.documentElement.classList.add('dark');
            updateThemeIcon('sun');
        } else {
            updateThemeIcon('moon');
        }
    }

    // Простая система уведомлений
    function showNotification(message, type = 'info') {
        // Проверяем, есть ли уже функция showNotification на странице
        if (window.showNotification && typeof window.showNotification === 'function') {
            return window.showNotification(message, type);
        }

        // Создаем простое уведомление
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 px-4 py-3 rounded-lg text-white font-medium shadow-lg z-50 max-w-sm transition-all duration-300`;
        
        // Цвета в зависимости от типа
        const colors = {
            info: 'bg-blue-500',
            success: 'bg-green-500',
            warning: 'bg-yellow-500',
            error: 'bg-red-500'
        };
        
        notification.classList.add(colors[type] || colors.info);
        notification.textContent = message;
        
        // Добавляем на страницу
        document.body.appendChild(notification);
        
        // Анимация появления
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
            notification.style.opacity = '1';
        }, 10);
        
        // Удаляем через 3 секунды
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            notification.style.opacity = '0';
            setTimeout(() => {
                if (notification.parentElement) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    // Добавление кнопки переключения темы в header
    function addThemeToggle() {
        // Ищем header с действиями
        const headerActions = document.querySelector('.header-content .flex.items-center.gap-3');
        
        if (headerActions && !document.getElementById('themeToggleBtn')) {
            // Создаем кнопку переключения темы
            const themeButton = document.createElement('button');
            themeButton.id = 'themeToggleBtn';
            themeButton.className = 'btn-icon';
            themeButton.title = 'Переключить тему';
            themeButton.innerHTML = '<i class="fas fa-moon text-gray-600 theme-icon" id="themeIcon"></i>';
            themeButton.onclick = toggleTheme;
            
            // Вставляем кнопку в начало
            headerActions.insertBefore(themeButton, headerActions.firstChild);
        }
    }

    // Экспортируем функции в глобальную область
    window.toggleTheme = toggleTheme;
    window.updateThemeIcon = updateThemeIcon;
    window.initTheme = initTheme;

    // Инициализация при загрузке DOM
    document.addEventListener('DOMContentLoaded', function() {
        addThemeToggle();
        initTheme();
    });

    // Слушаем изменения системной темы
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e) {
        if (!localStorage.getItem('theme')) {
            if (e.matches) {
                document.documentElement.setAttribute('data-theme', 'dark');
                document.documentElement.classList.add('dark');
                updateThemeIcon('sun');
            } else {
                document.documentElement.removeAttribute('data-theme');
                document.documentElement.classList.remove('dark');
                updateThemeIcon('moon');
            }
        }
    });

})();
