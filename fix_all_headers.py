#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import re
import os

# Список файлов для обработки
files_to_fix = [
    'dealer-details-tailwind.html',
    'how-it-works-tailwind.html',
    'add-car-tailwind.html',
    'login-tailwind.html',
    'register-tailwind.html'
]

# Шаблон для поиска старой структуры header-content
old_pattern = r'<div class="header-content">(.*?)</div>\s*<\/div>'

# Новая структура с inline CSS
new_header_content = '''<div class="header-content" style="display: block !important;">
            <style>
                @media (min-width: 768px) {
                    .header-content {
                        display: flex !important;
                        align-items: center !important;
                        justify-content: space-between !important;
                        height: 4rem !important;
                    }
                }
            </style>
            <!-- Top row: Logo, Navigation, Icons -->
            <div class="flex items-center justify-between w-full mb-2 md:mb-0">
                <div class="logo">
                    <a href="home-tailwind.html" class="flex items-center gap-2 text-xl font-bold text-secondary-900 hover:text-primary-600 transition-colors duration-200">
                        <i class="fas fa-car text-primary-500"></i>
                        <span>Авто-Маркет</span>
                    </a>
                </div>
                
                <nav class="hidden md:flex items-center gap-2">
                    <a href="home-tailwind.html" class="nav-link">Главная</a>
                    <a href="catalog-tailwind.html" class="nav-link">Каталог</a>
                    <a href="dealers-tailwind.html" class="nav-link">Дилеры</a>
                    <a href="how-it-works-tailwind.html" class="nav-link">Как это работает</a>
                </nav>
                
                <!-- Desktop actions -->
                <div class="hidden md:flex items-center gap-3">
                    <button class="btn-icon">
                        <i class="fas fa-heart text-gray-600"></i>
                    </button>
                    <a href="login-tailwind.html" class="btn-icon">
                        <i class="fas fa-user text-gray-600"></i>
                    </a>
                    <a href="add-car-tailwind.html" class="btn btn-primary">
                        <i class="fas fa-plus mr-2"></i>
                        Разместить объявление
                    </a>
                </div>
                
                <!-- Mobile icons (without add car button) -->
                <div class="flex md:hidden items-center gap-3">
                    <button class="btn-icon">
                        <i class="fas fa-heart text-gray-600"></i>
                    </button>
                    <a href="login-tailwind.html" class="btn-icon">
                        <i class="fas fa-user text-gray-600"></i>
                    </a>
                    
                    <!-- Mobile menu button -->
                    <button class="btn-icon" id="mobileMenuBtn">
                        <i class="fas fa-bars text-gray-600"></i>
                    </button>
                </div>
            </div>
            
            <!-- Mobile: Add car button on second row -->
            <div class="md:hidden flex justify-center w-full">
                <a href="add-car-tailwind.html" class="btn btn-primary text-sm px-6 py-2.5 w-full max-w-xs">
                    <i class="fas fa-plus mr-2"></i>
                    Разместить объявление
                </a>
            </div>
        </div>
        </div>'''

def fix_file(filename):
    print(f"🔧 Обрабатываем {filename}...")
    
    if not os.path.exists(filename):
        print(f"❌ Файл {filename} не найден")
        return False
        
    with open(filename, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Проверяем, нужно ли исправление
    if 'display: block !important' in content:
        print(f"✅ {filename} уже исправлен")
        return True
    
    # Ищем секцию header-content и заменяем её
    lines = content.split('\n')
    result_lines = []
    skip_until_end = False
    header_found = False
    
    for i, line in enumerate(lines):
        if '<div class="header-content">' in line and not header_found:
            header_found = True
            result_lines.append('        ' + new_header_content.split('\n')[0])
            
            # Добавляем остальные строки новой структуры
            for new_line in new_header_content.split('\n')[1:]:
                if new_line.strip():
                    result_lines.append('        ' + new_line)
                else:
                    result_lines.append('')
            
            # Пропускаем старую структуру до закрывающего </div>
            j = i + 1
            depth = 1
            while j < len(lines) and depth > 0:
                if '<div' in lines[j]:
                    depth += lines[j].count('<div')
                if '</div>' in lines[j]:
                    depth -= lines[j].count('</div>')
                j += 1
            
            # Устанавливаем индекс для продолжения
            i = j - 1
            continue
        elif not skip_until_end:
            result_lines.append(line)
    
    # Записываем результат
    with open(filename, 'w', encoding='utf-8') as f:
        f.write('\n'.join(result_lines))
    
    print(f"✅ {filename} успешно исправлен")
    return True

def main():
    print("🚀 Запуск массового исправления мобильных header'ов...")
    print()
    
    success_count = 0
    for filename in files_to_fix:
        if fix_file(filename):
            success_count += 1
        print()
    
    print(f"🎉 Обработано: {success_count}/{len(files_to_fix)} файлов")
    print("📱 Мобильные header'ы исправлены!")

if __name__ == "__main__":
    main()

