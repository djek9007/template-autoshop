#!/bin/bash

# Скрипт для исправления мобильной версии header'а во всех Tailwind страницах
echo "🔧 Исправляем мобильную версию header'а..."

# Список файлов для обработки (исключаем уже исправленные)
files=(
    "car-details-tailwind.html"
    "add-car-tailwind.html"
    "login-tailwind.html"
    "register-tailwind.html"
    "dealers-tailwind.html"
    "dealer-details-tailwind.html"
    "how-it-works-tailwind.html"
)

for file in "${files[@]}"; do
    if [ -f "$file" ]; then
        echo "📱 Обрабатываем $file..."
        
        # Создаем временный файл
        temp_file=$(mktemp)
        
        # Обрабатываем файл
        awk '
        BEGIN { in_header = 0; header_replaced = 0 }
        
        # Начало header секции
        /<header class="header">/ {
            in_header = 1
            print $0
            next
        }
        
        # Конец header секции
        /<\/header>/ {
            in_header = 0
            print $0
            next
        }
        
        # Если мы внутри header и еще не заменили
        in_header && !header_replaced && /<div class="header-content">/ {
            print "        <div class=\"header-content\">"
            print "            <!-- Top row: Logo, Navigation, Icons -->"
            print "            <div class=\"flex items-center justify-between w-full\">"
            
            # Читаем до конца header-content и заменяем структуру
            while ((getline next_line) > 0) {
                if (next_line ~ /<\/div>$/ && next_line !~ /class=/) {
                    # Это закрывающий div для header-content
                    print "                <!-- Desktop actions -->"
                    print "                <div class=\"hidden md:flex items-center gap-3\">"
                    print "                    <button class=\"btn-icon\">"
                    print "                        <i class=\"fas fa-heart text-gray-600\"></i>"
                    print "                    </button>"
                    print "                    <a href=\"login-tailwind.html\" class=\"btn-icon\">"
                    print "                        <i class=\"fas fa-user text-gray-600\"></i>"
                    print "                    </a>"
                    print "                    <a href=\"add-car-tailwind.html\" class=\"btn btn-primary\">"
                    print "                        <i class=\"fas fa-plus mr-2\"></i>"
                    print "                        Разместить объявление"
                    print "                    </a>"
                    print "                </div>"
                    print ""
                    print "                <!-- Mobile icons (without add car button) -->"
                    print "                <div class=\"flex md:hidden items-center gap-3\">"
                    print "                    <button class=\"btn-icon\">"
                    print "                        <i class=\"fas fa-heart text-gray-600\"></i>"
                    print "                    </button>"
                    print "                    <a href=\"login-tailwind.html\" class=\"btn-icon\">"
                    print "                        <i class=\"fas fa-user text-gray-600\"></i>"
                    print "                    </a>"
                    print ""
                    print "                    <!-- Mobile menu button -->"
                    print "                    <button class=\"btn-icon\" id=\"mobileMenuBtn\">"
                    print "                        <i class=\"fas fa-bars text-gray-600\"></i>"
                    print "                    </button>"
                    print "                </div>"
                    print "            </div>"
                    print ""
                    print "            <!-- Mobile: Add car button on second row -->"
                    print "            <div class=\"md:hidden mt-3 flex justify-center\">"
                    print "                <a href=\"add-car-tailwind.html\" class=\"btn btn-primary text-sm px-4 py-2\">"
                    print "                    <i class=\"fas fa-plus mr-2\"></i>"
                    print "                    Разместить объявление"
                    print "                </a>"
                    print "            </div>"
                    print "        </div>"
                    header_replaced = 1
                    break
                } else if (next_line ~ /<div class="logo">/) {
                    # Сохраняем logo секцию
                    print "                <div class=\"logo\">"
                    while ((getline logo_line) > 0 && logo_line !~ /<\/div>$/) {
                        print logo_line
                    }
                    print "                </div>"
                    print ""
                } else if (next_line ~ /<nav class="hidden md:flex/) {
                    # Сохраняем навигацию
                    print "                <nav class=\"hidden md:flex items-center gap-2\">"
                    while ((getline nav_line) > 0 && nav_line !~ /<\/nav>$/) {
                        print nav_line
                    }
                    print "                </nav>"
                    print ""
                }
            }
            next
        }
        
        # Печатаем все остальные строки как есть
        { print $0 }
        ' "$file" > "$temp_file"
        
        # Заменяем оригинальный файл
        mv "$temp_file" "$file"
        echo "✅ $file обработан"
    else
        echo "❌ Файл $file не найден"
    fi
done

echo ""
echo "🎉 Мобильная версия header'а исправлена во всех файлах!"
echo "📱 Теперь кнопка 'Разместить объявление' отображается на отдельной строке на мобильных устройствах"
