// Catalog Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM загружен, инициализируем функции...');
    
    // Добавляем небольшую задержку для полной загрузки
    setTimeout(() => {
        initCatalogFilters();
        initSearchForm();
        initCarCards();
        initPagination();
        initSorting();
        initQuickFilters();
        initPriceRange();
        initFilterCounts();
        initRegionCityMapping();
        initAdvancedFilters();
        initImageGallery();
    }, 100);
});

// Инициализация галереи изображений
function initImageGallery() {
    const galleries = document.querySelectorAll('.image-gallery');
    
    console.log('Инициализация галереи изображений:');
    console.log('Найдено галерей:', galleries.length);
    
    if (galleries.length === 0) {
        console.error('Галереи не найдены! Проверьте HTML структуру.');
        return;
    }
    
    galleries.forEach((gallery, galleryIndex) => {
        // Более точные селекторы
        const slides = gallery.querySelectorAll('.gallery-slide');
        const indicators = gallery.querySelectorAll('.gallery-indicator');
        const prevBtn = gallery.querySelector('.gallery-nav.prev');
        const nextBtn = gallery.querySelector('.gallery-nav.next');
        const photosCount = gallery.querySelector('.car-photos-count');
        
        console.log(`Галерея ${galleryIndex + 1}:`);
        console.log('- Слайдов:', slides.length);
        console.log('- Индикаторов:', indicators.length);
        console.log('- Кнопка "Предыдущий":', prevBtn);
        console.log('- Кнопка "Следующий":', nextBtn);
        console.log('- Счетчик фото:', photosCount);
        
        // Проверяем HTML структуру
        console.log('- HTML галереи:', gallery.innerHTML.substring(0, 300) + '...');
        
        // Проверяем каждый слайд отдельно
        slides.forEach((slide, slideIndex) => {
            console.log(`  Слайд ${slideIndex + 1}:`, slide);
            console.log(`  - Классы:`, slide.className);
            console.log(`  - Стили:`, slide.style.cssText);
        });
        
        let currentSlide = 0;
        const totalSlides = slides.length;
        
        if (totalSlides === 0) {
            console.error(`Галерея ${galleryIndex + 1}: Нет слайдов!`);
            return;
        }
        
        // Функция для показа слайда
        function showSlide(index) {
            console.log(`Показываем слайд ${index + 1} из ${totalSlides}`);
            
            // Скрываем все слайды
            slides.forEach(slide => {
                slide.classList.remove('active');
                slide.classList.remove('fade-in');
                slide.classList.remove('fade-out');
                // Используем visibility вместо display
                slide.style.visibility = 'hidden';
                slide.style.opacity = '0';
            });
            
            // Убираем активный класс со всех индикаторов
            indicators.forEach(indicator => {
                indicator.classList.remove('active');
            });
            
            // Показываем нужный слайд
            if (slides[index]) {
                slides[index].classList.add('active', 'fade-in');
                slides[index].classList.remove('fade-out');
                slides[index].style.visibility = 'visible';
                slides[index].style.opacity = '1';
            }
            
            // Активируем соответствующий индикатор
            if (indicators[index]) {
                indicators[index].classList.add('active');
            }
            
            currentSlide = index;
            
            // Обновляем счетчик фото
            if (photosCount) {
                const countSpan = photosCount.querySelector('span');
                if (countSpan) {
                    countSpan.textContent = `${index + 1}/${totalSlides} фото`;
                }
            }
        }
        
        // Обработчик для кнопки "Предыдущий"
        if (prevBtn) {
            prevBtn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                console.log('Клик по кнопке "Предыдущий"');
                
                const newIndex = currentSlide > 0 ? currentSlide - 1 : totalSlides - 1;
                showSlide(newIndex);
            });
        } else {
            console.warn(`Галерея ${galleryIndex + 1}: Кнопка "Предыдущий" не найдена`);
        }
        
        // Обработчик для кнопки "Следующий"
        if (nextBtn) {
            nextBtn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                console.log('Клик по кнопке "Следующий"');
                
                const newIndex = currentSlide < totalSlides - 1 ? currentSlide + 1 : 0;
                showSlide(newIndex);
            });
        } else {
            console.warn(`Галерея ${galleryIndex + 1}: Кнопка "Следующий" не найдена`);
        }
        
        // Обработчики для индикаторов
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                console.log(`Клик по индикатору ${index + 1}`);
                showSlide(index);
            });
        });
        
        // Обработчик для клика по изображению (показать следующее фото)
        gallery.addEventListener('click', function(e) {
            if (!e.target.closest('.btn-favorite') && 
                !e.target.closest('.gallery-nav') && 
                !e.target.closest('.gallery-indicator')) {
                
                console.log('Клик по изображению');
                const newIndex = currentSlide < totalSlides - 1 ? currentSlide + 1 : 0;
                showSlide(newIndex);
            }
        });
        
        // Автоматическое переключение слайдов при наведении (опционально)
        let autoPlayInterval;
        
        gallery.addEventListener('mouseenter', function() {
            if (totalSlides > 1) {
                autoPlayInterval = setInterval(() => {
                    const newIndex = currentSlide < totalSlides - 1 ? currentSlide + 1 : 0;
                    showSlide(newIndex);
                }, 3000);
            }
        });
        
        gallery.addEventListener('mouseleave', function() {
            if (autoPlayInterval) {
                clearInterval(autoPlayInterval);
            }
        });
        
        // Обработчик для счетчика фото
        if (photosCount) {
            photosCount.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                console.log('Клик по счетчику фото');
                
                // Показываем первое фото при клике на счетчик
                showSlide(0);
            });
        }
        
        // Инициализация первого слайда
        showSlide(0);
        console.log(`Галерея ${galleryIndex + 1} инициализирована`);
    });
}

// Инициализация региональной фильтрации
function initRegionCityMapping() {
    const regionSelect = document.getElementById('region');
    const citySelect = document.getElementById('city');
    
    // Проверяем, существуют ли элементы перед добавлением обработчиков
    if (!regionSelect || !citySelect) {
        console.log('Элементы региональной фильтрации не найдены, пропускаем инициализацию');
        return;
    }
    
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

// Инициализация расширенных фильтров
function initAdvancedFilters() {
    console.log('Поиск элементов расширенных фильтров...');
    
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
    
    // Если все еще не найдено, ищем в контейнере поиска
    if (!advancedFilters) {
        const searchContainer = document.querySelector('.search-bar .container');
        if (searchContainer) {
            advancedFilters = searchContainer.querySelector('.advanced-filters');
            console.log('Поиск в контейнере:', advancedFilters);
        }
    }
    
    if (toggleBtn && advancedFilters) {
        console.log('Добавляем обработчик события...');
        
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
        console.error('Не найдены элементы для расширенных фильтров');
        console.error('toggleBtn:', toggleBtn);
        console.error('advancedFilters:', advancedFilters);
        
        // Показываем все элементы с похожими ID
        const allElements = document.querySelectorAll('[id*="advanced"], [id*="filter"]');
        console.log('Похожие элементы:', allElements);
    }
}

// Инициализация фильтров каталога
function initCatalogFilters() {
    // Теперь фильтры находятся в расширенном поиске
    const quickFilters = document.querySelectorAll('.quick-filter');
    
    quickFilters.forEach(filter => {
        filter.addEventListener('click', function() {
            this.classList.toggle('active');
            applyFilters();
        });
    });
}

// Применение фильтров
function applyFilters() {
    const activeFilters = getActiveFilters();
    const carCards = document.querySelectorAll('.car-card');
    
    // Показываем индикатор загрузки
    showLoadingState();
    
    // Имитация задержки загрузки
    setTimeout(() => {
        carCards.forEach(card => {
            const shouldShow = checkCarAgainstFilters(card, activeFilters);
            card.style.display = shouldShow ? 'block' : 'none';
        });
        
        updateResultsCount();
        hideLoadingState();
    }, 500);
}

// Получение активных фильтров
function getActiveFilters() {
    const filters = {};
    
    // Получаем активные быстрые фильтры
    const activeQuickFilters = document.querySelectorAll('.quick-filter.active');
    activeQuickFilters.forEach(filter => {
        const filterType = filter.dataset.filter;
        if (!filters[filterType]) {
            filters[filterType] = [];
        }
        filters[filterType].push(filter.textContent.trim());
    });
    
    // Получаем значения из формы поиска
    const searchForm = document.querySelector('.search-form-extended');
    if (searchForm) {
        const inputs = searchForm.querySelectorAll('input, select');
        inputs.forEach(input => {
            if (input.value && input.value.trim() !== '') {
                const fieldName = input.name || input.id;
                if (fieldName) {
                    filters[fieldName] = input.value;
                }
            }
        });
    }
    
    return filters;
}

// Проверка автомобиля против фильтров
function checkCarAgainstFilters(card, filters) {
    // Здесь будет логика проверки автомобиля против фильтров
    // Пока что возвращаем true для демонстрации
    return true;
}

// Обновление счетчика результатов
function updateResultsCount() {
    const visibleCards = document.querySelectorAll('.car-card[style*="block"], .car-card:not([style*="none"])');
    const resultsCount = document.querySelector('.results-count');
    
    if (resultsCount) {
        resultsCount.textContent = `Найдено ${visibleCards.length} объявлений`;
    }
}

// Показать состояние загрузки
function showLoadingState() {
    const carCards = document.querySelectorAll('.car-card');
    carCards.forEach(card => {
        card.classList.add('loading');
    });
}

// Скрыть состояние загрузки
function hideLoadingState() {
    const carCards = document.querySelectorAll('.car-card');
    carCards.forEach(card => {
        card.classList.remove('loading');
    });
}

// Инициализация формы поиска
function initSearchForm() {
    const searchForm = document.querySelector('.search-form-extended');
    if (!searchForm) return;
    
    // Обработка отправки формы
    searchForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const searchParams = new URLSearchParams();
        
        // Собираем данные формы
        const inputs = this.querySelectorAll('input, select');
        inputs.forEach(input => {
            if (input.value && input.value.trim() !== '') {
                searchParams.append(input.name || input.id, input.value);
            }
        });
        
        // Применяем фильтры
        applyFilters();
        
        // Обновляем URL
        const newUrl = window.location.pathname + '?' + searchParams.toString();
        window.history.pushState({}, '', newUrl);
    });
    
    // Очистка фильтров
    const clearBtn = document.getElementById('clear-filters');
    if (clearBtn) {
        clearBtn.addEventListener('click', function() {
            clearAllFilters();
        });
    }
}

// Очистка всех фильтров
function clearAllFilters() {
    // Очищаем форму поиска
    const searchForm = document.querySelector('.search-form-extended');
    if (searchForm) {
        searchForm.reset();
        
        // Сбрасываем зависимые поля
        const citySelect = document.getElementById('city-select');
        const modelSelect = document.getElementById('model-select');
        if (citySelect) citySelect.disabled = true;
        if (modelSelect) modelSelect.disabled = true;
    }
    
    // Сбрасываем быстрые фильтры
    const quickFilters = document.querySelectorAll('.quick-filter');
    quickFilters.forEach(filter => {
        filter.classList.remove('active');
    });
    
    // Скрываем расширенные фильтры
    const advancedFilters = document.getElementById('advancedFiltersSection');
    const toggleBtn = document.getElementById('advancedFilters');
    if (advancedFilters) {
        advancedFilters.style.display = 'none';
        if (toggleBtn) toggleBtn.innerHTML = '<i class="fas fa-filter"></i> Расширенный поиск';
        if (toggleBtn) toggleBtn.classList.remove('active');
    }
    
    // Показываем все карточки
    const carCards = document.querySelectorAll('.car-card');
    carCards.forEach(card => {
        card.style.display = 'block';
    });
    
    updateResultsCount();
}

// Инициализация карточек автомобилей
function initCarCards() {
    const carCards = document.querySelectorAll('.car-card');
    
    carCards.forEach(card => {
        // Клик по карточке (исключая галерею и избранное)
        card.addEventListener('click', function(e) {
            if (!e.target.closest('.btn-favorite') && 
                !e.target.closest('.image-gallery') &&
                !e.target.closest('.gallery-nav') &&
                !e.target.closest('.gallery-indicator')) {
                
                const carTitle = this.querySelector('h3').textContent;
                const carPrice = this.querySelector('.car-price').textContent;
                
                // Переход на страницу детального просмотра
                showCarDetails(carTitle, carPrice);
            }
        });
        
        // Избранное
        const favoriteBtn = card.querySelector('.btn-favorite');
        if (favoriteBtn) {
            favoriteBtn.addEventListener('click', function(e) {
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
        }
    });
}

// Инициализация пагинации
function initPagination() {
    const paginationBtns = document.querySelectorAll('.pagination-btn');
    
    paginationBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            if (this.classList.contains('prev') || this.classList.contains('next')) {
                // Логика навигации по страницам
                const currentPage = getCurrentPage();
                const newPage = this.classList.contains('prev') ? currentPage - 1 : currentPage + 1;
                
                if (newPage >= 1 && newPage <= 25) {
                    navigateToPage(newPage);
                }
            } else {
                // Переход на конкретную страницу
                const pageNumber = parseInt(this.textContent);
                navigateToPage(pageNumber);
            }
        });
    });
}

// Получение текущей страницы
function getCurrentPage() {
    const urlParams = new URLSearchParams(window.location.search);
    return parseInt(urlParams.get('page')) || 1;
}

// Навигация на страницу
function navigateToPage(page) {
    const url = new URL(window.location);
    url.searchParams.set('page', page);
    window.location.href = url.toString();
}

// Инициализация сортировки
function initSorting() {
    const sortSelect = document.querySelector('.sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            const sortValue = this.value;
            sortResults(sortValue);
        });
    }
}

// Сортировка результатов
function sortResults(sortType) {
    const resultsGrid = document.querySelector('.results-grid');
    const carCards = Array.from(resultsGrid.querySelectorAll('.car-card'));
    
    carCards.sort((a, b) => {
        switch (sortType) {
            case 'price-asc':
                return getPriceValue(a) - getPriceValue(b);
            case 'price-desc':
                return getPriceValue(b) - getPriceValue(a);
            case 'year-new':
                return getYearValue(b) - getYearValue(a);
            case 'year-old':
                return getYearValue(a) - getYearValue(b);
            case 'mileage':
                return getMileageValue(a) - getMileageValue(b);
            case 'name':
                return getCarName(a).localeCompare(getCarName(b));
            case 'date-new':
                return getDateValue(b) - getDateValue(a);
            case 'date-old':
                return getDateValue(a) - getDateValue(b);
            default:
                return 0;
        }
    });
    
    // Переставляем карточки
    carCards.forEach(card => {
        resultsGrid.appendChild(card);
    });
}

// Получение числового значения цены
function getPriceValue(card) {
    const priceText = card.querySelector('.car-price').textContent;
    return parseInt(priceText.replace(/[^\d]/g, ''));
}

// Получение года автомобиля
function getYearValue(card) {
    const title = card.querySelector('h3').textContent;
    const yearMatch = title.match(/\d{4}/);
    return yearMatch ? parseInt(yearMatch[0]) : 0;
}

// Получение пробега
function getMileageValue(card) {
    const mileageText = card.querySelector('.car-details span').textContent;
    const mileageMatch = mileageText.match(/\d+/);
    return mileageMatch ? parseInt(mileageMatch[0]) : 0;
}

// Получение названия автомобиля
function getCarName(card) {
    return card.querySelector('h3').textContent;
}

// Получение даты (заглушка)
function getDateValue(card) {
    return Math.random(); // Для демонстрации
}

// Инициализация быстрых фильтров
function initQuickFilters() {
    const quickFilters = document.querySelectorAll('.quick-filter');
    
    quickFilters.forEach(filter => {
        filter.addEventListener('click', function() {
            this.classList.toggle('active');
            applyQuickFilters();
        });
    });
}

// Применение быстрых фильтров
function applyQuickFilters() {
    const activeQuickFilters = document.querySelectorAll('.quick-filter.active');
    const filters = Array.from(activeQuickFilters).map(filter => filter.dataset.filter);
    
    // Логика применения быстрых фильтров
    console.log('Применены быстрые фильтры:', filters);
    
    // Применяем фильтры
    applyFilters();
}

// Инициализация диапазона цен (заглушка)
function initPriceRange() {
    // Слайдер диапазона цен будет добавлен позже
    console.log('Инициализация диапазона цен');
}

// Инициализация счетчиков фильтров (заглушка)
function initFilterCounts() {
    // Счетчики фильтров будут добавлены позже
    console.log('Инициализация счетчиков фильтров');
}

// Функция для показа деталей автомобиля
function showCarDetails(title, price) {
    // Перенаправляем на страницу детального просмотра
    const carId = Math.floor(Math.random() * 1000) + 1; // Генерируем ID автомобиля
    const carSlug = title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    const url = `/car-details.html?id=${carId}&slug=${carSlug}`;
    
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

// Экспорт функций для использования в других модулях
window.CatalogPro = {
    applyFilters,
    clearAllFilters,
    sortResults,
    showCarDetails,
    showNotification,
    initImageGallery
}; 