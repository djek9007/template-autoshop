// Скрипт для главной страницы с расширенным поиском

document.addEventListener('DOMContentLoaded', function() {
    console.log('Инициализация главной страницы...');
    
    // Добавляем небольшую задержку для полной загрузки
    setTimeout(() => {
        initHomeSearchForm();
        initAdvancedFilters();
        initRegionCityMapping();
        initFavorites();
        initCarCards();
        initMobileMenu();
        initSmoothScroll();
        initLazyLoading();
    }, 100);
});

// Инициализация формы поиска на главной странице
function initHomeSearchForm() {
    const searchForm = document.querySelector('.search-form-extended');
    if (!searchForm) {
        console.log('Форма поиска не найдена на главной странице');
        return;
    }
    
    console.log('Инициализация формы поиска на главной странице');
    
    // Обработка отправки формы
    searchForm.addEventListener('submit', function(e) {
        e.preventDefault();
        console.log('Отправка формы поиска');
        
        const formData = new FormData(this);
        const searchParams = new URLSearchParams();
        
        // Собираем данные формы
        const inputs = this.querySelectorAll('input, select');
        inputs.forEach(input => {
            if (input.value && input.value.trim() !== '') {
                searchParams.append(input.name || input.id, input.value);
            }
        });
        
        // Перенаправление на страницу каталога с параметрами
        const catalogUrl = 'catalog.html?' + searchParams.toString();
        console.log('Переход на каталог:', catalogUrl);
        window.location.href = catalogUrl;
    });
    
    // Очистка фильтров
    const clearBtn = document.getElementById('clearFilters');
    if (clearBtn) {
        clearBtn.addEventListener('click', function() {
            console.log('Очистка всех фильтров');
            clearAllFilters();
        });
    }
}

// Инициализация расширенных фильтров
function initAdvancedFilters() {
    console.log('Поиск элементов расширенных фильтров на главной странице...');
    
    // Ищем кнопку
    const toggleBtn = document.getElementById('advancedFilters');
    console.log('Кнопка найдена:', toggleBtn);
    
    // Ищем секцию фильтров
    let advancedFilters = document.getElementById('advancedFiltersSection');
    console.log('Секция фильтров найдена:', advancedFilters);
    
    // Если не найдено по ID, ищем по классу
    if (!advancedFilters) {
        advancedFilters = document.querySelector('.advanced-filters');
        console.log('Альтернативный поиск по классу:', advancedFilters);
    }
    
    if (toggleBtn && advancedFilters) {
        console.log('Добавляем обработчик события для расширенных фильтров...');
        
        toggleBtn.addEventListener('click', function() {
            console.log('Клик по кнопке расширенных фильтров');
            const isVisible = advancedFilters.style.display !== 'none';
            console.log('Текущее состояние:', isVisible ? 'видимо' : 'скрыто');
            console.log('Стиль display:', advancedFilters.style.display);
            
            if (isVisible) {
                advancedFilters.style.display = 'none';
                this.innerHTML = '<i class="fas fa-filter"></i> Расширенный поиск';
                this.classList.remove('active');
                console.log('Скрыли фильтры');
            } else {
                advancedFilters.style.display = 'block';
                this.innerHTML = '<i class="fas fa-filter"></i> Скрыть фильтры';
                this.classList.add('active');
                console.log('Показали фильтры');
            }
        });
        console.log('Обработчик события добавлен');
    } else {
        console.error('Не найдены элементы для расширенных фильтров на главной странице');
        console.error('toggleBtn:', toggleBtn);
        console.error('advancedFilters:', advancedFilters);
    }
}

// Инициализация региональной фильтрации
function initRegionCityMapping() {
    const regionSelect = document.getElementById('region');
    const citySelect = document.getElementById('city');
    
    // Проверяем, существуют ли элементы перед добавлением обработчиков
    if (!regionSelect || !citySelect) {
        console.log('Элементы региональной фильтрации не найдены на главной странице, пропускаем инициализацию');
        return;
    }
    
    console.log('Инициализация региональной фильтрации на главной странице');
    
    // Данные регионов и городов
    const regionCityData = {
        'almaty-region': {
            name: 'Алматинская область',
            cities: ['Талдыкорган', 'Капчагай', 'Есик', 'Текели', 'Уштобе', 'Жаркент', 'Сарканд', 'Усек', 'Каратал', 'Кербулак', 'Райымбек', 'Панфилов', 'Алматы']
        },
        'astana-region': {
            name: 'Акмолинская область',
            cities: ['Кокшетау', 'Щучинск', 'Степногорск', 'Макинск', 'Атбасар', 'Ерейментау', 'Есиль', 'Жаксы', 'Жаркаин', 'Зеренда', 'Коргалжын', 'Сандыктау', 'Целиноград', 'Шортанды', 'Астана']
        },
        'shymkent-region': {
            name: 'Южно-Казахстанская область',
            cities: ['Туркестан', 'Сарыагаш', 'Кентау', 'Арысь', 'Жетысай', 'Казыгурт', 'Мактааральский', 'Отырар', 'Сауран', 'Толеби', 'Шардара', 'Шымкент']
        },
        'aktobe-region': {
            name: 'Актюбинская область',
            cities: ['Актобе', 'Хромтау', 'Алга', 'Жем', 'Кандыагаш', 'Каргалы', 'Мартук', 'Мугалжар', 'Ойыл', 'Темир', 'Уил', 'Шалкар']
        },
        'karaganda-region': {
            name: 'Карагандинская область',
            cities: ['Караганда', 'Темиртау', 'Балхаш', 'Жезказган', 'Сарань', 'Абай', 'Приозерск', 'Актогай', 'Бухар-Жырау', 'Жанаарка', 'Каркаралинск', 'Нура', 'Осакаровский', 'Улытау', 'Шетский']
        },
        'pavlodar-region': {
            name: 'Павлодарская область',
            cities: ['Павлодар', 'Экибастуз', 'Аксу', 'Баянаул', 'Щербакты', 'Актогай', 'Железинский', 'Иртышский', 'Качирский', 'Лебяжинский', 'Майский', 'Успенский']
        },
        'kyzylorda-region': {
            name: 'Кызылординская область',
            cities: ['Кызылорда', 'Байконур', 'Аральск', 'Казалинск', 'Шиели', 'Жалагаш', 'Жанакорган', 'Сырдарьинский', 'Теренозек', 'Чиилийский']
        },
        'west-kazakhstan': {
            name: 'Западно-Казахстанская область',
            cities: ['Уральск', 'Аксай', 'Чапаев', 'Дарьинское', 'Бокейординский', 'Бурлинский', 'Жангалинский', 'Жанибекский', 'Казталовский', 'Каратобинский', 'Сырымский', 'Таскалинский', 'Теректинский', 'Чингирлауский']
        },
        'east-kazakhstan': {
            name: 'Восточно-Казахстанская область',
            cities: ['Усть-Каменогорск', 'Семей', 'Риддер', 'Зыряновск', 'Аягоз', 'Абайский', 'Аксуатский', 'Алтайский', 'Бескарагайский', 'Бородулихинский', 'Глубоковский', 'Жарминский', 'Зайсанский', 'Кокпектинский', 'Курчумский', 'Тарбагатайский', 'Уланский', 'Шемонаихинский']
        },
        'kostanay-region': {
            name: 'Костанайская область',
            cities: ['Костанай', 'Рудный', 'Лисаковск', 'Аркалык', 'Тобыл', 'Алтынсаринский', 'Амангельдинский', 'Аулиекольский', 'Денисовский', 'Джангельдинский', 'Житикаринский', 'Камыстинский', 'Карабалыкский', 'Карасуский', 'Костанайский', 'Мендыкаринский', 'Наурзумский', 'Сарыкольский', 'Тарановский', 'Узункольский', 'Федоровский']
        },
        'north-kazakhstan': {
            name: 'Северо-Казахстанская область',
            cities: ['Петропавловск', 'Булаево', 'Мамлютка', 'Сергеевка', 'Айыртауский', 'Акжарский', 'Аккайынский', 'Есильский', 'Жамбылский', 'Кызылжарский', 'Мамлютский', 'Район Магжана Жумабаева', 'Район Шал акына', 'Тайыншинский', 'Тимирязевский', 'Уалихановский']
        },
        'atyrau-region': {
            name: 'Атырауская область',
            cities: ['Атырау', 'Кульсары', 'Индербор', 'Махамбет', 'Жылыойский', 'Исатайский', 'Курмангазинский', 'Макатский']
        },
        'zhambyl-region': {
            name: 'Жамбылская область',
            cities: ['Тараз', 'Шу', 'Каратау', 'Жанатас', 'Сарыкемер', 'Байзакский', 'Жамбылский', 'Жуалынский', 'Кордайский', 'Меркенский', 'Мойынкумский', 'Райымбекский', 'Сарысуский', 'Таласский', 'Турар Рыскулов']
        },
        'akmola-region': {
            name: 'Акмолинская область',
            cities: ['Кокшетау', 'Щучинск', 'Степногорск', 'Макинск', 'Атбасар', 'Ерейментау', 'Есиль', 'Жаксы', 'Жаркаин', 'Зеренда', 'Коргалжын', 'Сандыктау', 'Целиноград', 'Шортанды', 'Астана']
        },
        'mangystau-region': {
            name: 'Мангистауская область',
            cities: ['Актау', 'Жанаозен', 'Форт-Шевченко', 'Бейнеу', 'Каракиянский', 'Мангистауский', 'Мунайлинский', 'Тупкараганский']
        },
        'almaty-city': {
            name: 'г. Алматы',
            cities: ['Алматы']
        },
        'astana-city': {
            name: 'г. Астана',
            cities: ['Астана']
        },
        'shymkent-city': {
            name: 'г. Шымкент',
            cities: ['Шымкент']
        }
    };
    
    // Обработчик изменения региона
    regionSelect.addEventListener('change', function() {
        const selectedRegion = this.value;
        citySelect.innerHTML = '<option value="">Выберите город</option>';
        citySelect.disabled = true;
        
        if (selectedRegion && regionCityData[selectedRegion]) {
            citySelect.disabled = false;
            regionCityData[selectedRegion].cities.forEach(city => {
                const option = document.createElement('option');
                option.value = city.toLowerCase().replace(/\s+/g, '-');
                option.textContent = city;
                citySelect.appendChild(option);
            });
        }
    });
}

// Очистка всех фильтров
function clearAllFilters() {
    console.log('Очистка всех фильтров на главной странице');
    
    // Очищаем форму поиска
    const searchForm = document.querySelector('.search-form-extended');
    if (searchForm) {
        searchForm.reset();
        
        // Сбрасываем зависимые поля
        const citySelect = document.getElementById('city');
        const modelSelect = document.getElementById('model');
        if (citySelect) citySelect.disabled = true;
        if (modelSelect) modelSelect.disabled = true;
    }
    
    // Скрываем расширенные фильтры
    const advancedFilters = document.getElementById('advancedFiltersSection');
    const toggleBtn = document.getElementById('advancedFilters');
    if (advancedFilters) {
        advancedFilters.style.display = 'none';
        if (toggleBtn) toggleBtn.innerHTML = '<i class="fas fa-filter"></i> Расширенный поиск';
        if (toggleBtn) toggleBtn.classList.remove('active');
    }
    
    showNotification('Фильтры очищены', 'info');
}

// Функция для работы с избранным
function initFavorites() {
    const favoriteButtons = document.querySelectorAll('.btn-favorite');
    
    favoriteButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const icon = this.querySelector('i');
            const isFavorite = icon.classList.contains('fas');
            
            if (isFavorite) {
                icon.classList.remove('fas');
                icon.classList.add('far');
                this.style.color = '#64748b';
                showNotification('Удалено из избранного', 'info');
            } else {
                icon.classList.remove('far');
                icon.classList.add('fas');
                this.style.color = '#ef4444';
                showNotification('Добавлено в избранное', 'success');
            }
            
            // Анимация кнопки
            this.style.transform = 'scale(1.2)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
    });
}

// Функция для интерактивности карточек автомобилей
function initCarCards() {
    const carCards = document.querySelectorAll('.car-card');
    
    carCards.forEach(card => {
        // Клик по карточке (исключая избранное)
        card.addEventListener('click', function(e) {
            if (!e.target.closest('.btn-favorite')) {
                const carTitle = this.querySelector('h3').textContent;
                const carPrice = this.querySelector('.car-price').textContent;
                
                // Переход на страницу детального просмотра
                showCarDetails(carTitle, carPrice);
            }
        });
    });
}

// Функция для мобильного меню
function initMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const overlay = document.querySelector('.mobile-overlay');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
            document.body.classList.toggle('menu-open');
            
            if (overlay) {
                overlay.classList.toggle('active');
            }
        });
        
        // Закрытие меню при клике на оверлей
        if (overlay) {
            overlay.addEventListener('click', function() {
                mobileMenu.classList.remove('active');
                document.body.classList.remove('menu-open');
                overlay.classList.remove('active');
            });
        }
        
        // Закрытие меню при клике на ссылки
        const mobileMenuLinks = mobileMenu.querySelectorAll('a');
        mobileMenuLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.remove('active');
                document.body.classList.remove('menu-open');
                if (overlay) overlay.classList.remove('active');
            });
        });
    }
}

// Функция для плавной прокрутки
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Функция для ленивой загрузки изображений
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Функция для показа деталей автомобиля
function showCarDetails(title, price) {
    // Перенаправляем на страницу детального просмотра
    const carId = Math.floor(Math.random() * 1000) + 1; // Генерируем ID автомобиля
    const carSlug = title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    const url = `car-details.html?id=${carId}&slug=${carSlug}`;
    
    // Показываем уведомление о переходе
    showNotification('Переход к детальному просмотру...', 'info');
    
    // Переход на страницу детального просмотра
    setTimeout(() => {
        window.location.href = url;
    }, 500);
}

// Функция для показа уведомлений
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Стили для уведомления
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 12px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 600;
        z-index: 1000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    // Цвета для разных типов уведомлений
    const colors = {
        success: '#10b981',
        error: '#ef4444',
        warning: '#f59e0b',
        info: '#3b82f6'
    };
    
    notification.style.background = colors[type] || colors.info;
    
    document.body.appendChild(notification);
    
    // Анимация появления
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Автоматическое удаление
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
} 