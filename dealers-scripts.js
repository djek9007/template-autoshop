// Скрипты для страницы списка дилеров
document.addEventListener('DOMContentLoaded', function() {
    
    // Инициализация всех функций
    initDealerSearch();
    initQuickFilters();
    initSorting();
    initPagination();
    initFavoriteButtons();
    initDealerActions();
    
    // Функция инициализации поиска дилеров
    function initDealerSearch() {
        const searchInput = document.getElementById('dealer-search');
        const regionSelect = document.getElementById('dealer-region');
        const citySelect = document.getElementById('dealer-city');
        const brandSelect = document.getElementById('dealer-brand');
        const searchButton = document.querySelector('.btn-search');
        
        if (searchButton) {
            searchButton.addEventListener('click', function() {
                performDealerSearch();
            });
        }
        
        // Поиск при нажатии Enter
        if (searchInput) {
            searchInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    performDealerSearch();
                }
            });
        }
        
        // Автоматический поиск при изменении фильтров
        [regionSelect, citySelect, brandSelect].forEach(select => {
            if (select) {
                select.addEventListener('change', function() {
                    performDealerSearch();
                });
            }
        });
        
        function performDealerSearch() {
            const searchTerm = searchInput ? searchInput.value.trim() : '';
            const region = regionSelect ? regionSelect.value : '';
            const city = citySelect ? citySelect.value : '';
            const brand = brandSelect ? brandSelect.value : '';
            
            // Показываем индикатор загрузки
            showLoading();
            
            // Имитация API запроса
            setTimeout(() => {
                filterDealers(searchTerm, region, city, brand);
                hideLoading();
                updateResultsCount();
            }, 500);
        }
    }
    
    // Функция инициализации быстрых фильтров
    function initQuickFilters() {
        const quickFilters = document.querySelectorAll('.quick-filter');
        
        quickFilters.forEach(filter => {
            filter.addEventListener('click', function() {
                // Убираем активный класс у всех фильтров
                quickFilters.forEach(f => f.classList.remove('active'));
                
                // Добавляем активный класс к выбранному фильтру
                this.classList.add('active');
                
                // Применяем фильтр
                applyQuickFilter(this.textContent.trim());
            });
        });
        
        function applyQuickFilter(filterType) {
            const dealerCards = document.querySelectorAll('.dealer-card');
            
            dealerCards.forEach(card => {
                const dealerType = card.querySelector('.dealer-type span').textContent;
                const isVerified = card.querySelector('.badge-verified');
                
                let shouldShow = true;
                
                switch(filterType) {
                    case 'Все дилеры':
                        shouldShow = true;
                        break;
                    case 'Официальные дилеры':
                        shouldShow = dealerType.includes('Официальный дилер');
                        break;
                    case 'Автосалоны':
                        shouldShow = dealerType.includes('Автосалон');
                        break;
                    case 'Автосервисы':
                        shouldShow = dealerType.includes('Автосервис');
                        break;
                    case 'С проверкой':
                        shouldShow = isVerified !== null;
                        break;
                }
                
                card.style.display = shouldShow ? 'block' : 'none';
            });
            
            updateResultsCount();
        }
    }
    
    // Функция инициализации сортировки
    function initSorting() {
        const sortSelect = document.getElementById('sort-dealers');
        
        if (sortSelect) {
            sortSelect.addEventListener('change', function() {
                const sortType = this.value;
                sortDealers(sortType);
            });
        }
        
        function sortDealers(sortType) {
            const dealersGrid = document.querySelector('.dealers-grid');
            const dealerCards = Array.from(document.querySelectorAll('.dealer-card'));
            
            dealerCards.sort((a, b) => {
                switch(sortType) {
                    case 'rating':
                        const ratingA = parseFloat(a.querySelector('.rating-score').textContent);
                        const ratingB = parseFloat(b.querySelector('.rating-score').textContent);
                        return ratingB - ratingA;
                        
                    case 'cars':
                        const carsA = parseInt(a.querySelector('.stat-value').textContent);
                        const carsB = parseInt(b.querySelector('.stat-value').textContent);
                        return carsB - carsA;
                        
                    case 'name':
                        const nameA = a.querySelector('.dealer-info h3').textContent.toLowerCase();
                        const nameB = b.querySelector('.dealer-info h3').textContent.toLowerCase();
                        return nameA.localeCompare(nameB);
                        
                    case 'new':
                        // Сортировка по дате добавления (имитация)
                        return Math.random() - 0.5;
                        
                    default:
                        return 0;
                }
            });
            
            // Перестраиваем DOM
            dealerCards.forEach(card => dealersGrid.appendChild(card));
        }
    }
    
    // Функция инициализации пагинации
    function initPagination() {
        const paginationButtons = document.querySelectorAll('.pagination-btn');
        
        paginationButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Убираем активный класс у всех кнопок
                paginationButtons.forEach(btn => btn.classList.remove('active'));
                
                // Добавляем активный класс к выбранной кнопке
                this.classList.add('active');
                
                // Имитация загрузки новой страницы
                loadDealerPage(this.textContent);
            });
        });
        
        function loadDealerPage(pageNumber) {
            showLoading();
            
            setTimeout(() => {
                // Здесь будет загрузка данных с сервера
                console.log(`Загрузка страницы ${pageNumber}`);
                hideLoading();
            }, 500);
        }
    }
    
    // Функция инициализации кнопок избранного
    function initFavoriteButtons() {
        const favoriteButtons = document.querySelectorAll('.btn-favorite');
        
        favoriteButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                const icon = this.querySelector('i');
                
                if (icon.classList.contains('far')) {
                    // Добавляем в избранное
                    icon.classList.remove('far');
                    icon.classList.add('fas');
                    this.style.color = '#f44336';
                    showNotification('Дилер добавлен в избранное', 'success');
                } else {
                    // Убираем из избранного
                    icon.classList.remove('fas');
                    icon.classList.add('far');
                    this.style.color = '';
                    showNotification('Дилер удален из избранного', 'success');
                }
            });
        });
    }
    
    // Функция инициализации действий с дилерами
    function initDealerActions() {
        const showCarsButtons = document.querySelectorAll('.dealer-actions .btn-primary');
        
        showCarsButtons.forEach(button => {
            button.addEventListener('click', function() {
                const dealerName = this.closest('.dealer-card').querySelector('.dealer-info h3').textContent;
                showNotification(`Переход к автомобилям дилера: ${dealerName}`, 'success');
                
                // Здесь будет переход на страницу с автомобилями дилера
                setTimeout(() => {
                    window.location.href = 'catalog.html?dealer=' + encodeURIComponent(dealerName);
                }, 1000);
            });
        });
    }
    
    // Функция фильтрации дилеров
    function filterDealers(searchTerm, region, city, brand) {
        const dealerCards = document.querySelectorAll('.dealer-card');
        
        dealerCards.forEach(card => {
            const dealerName = card.querySelector('.dealer-info h3').textContent.toLowerCase();
            const dealerLocation = card.querySelector('.dealer-location span').textContent.toLowerCase();
            const dealerBrands = Array.from(card.querySelectorAll('.brand-tag')).map(tag => tag.textContent.toLowerCase());
            
            let shouldShow = true;
            
            // Фильтр по поисковому запросу
            if (searchTerm && !dealerName.includes(searchTerm.toLowerCase())) {
                shouldShow = false;
            }
            
            // Фильтр по региону
            if (region) {
                const regionMap = {
                    'almaty-region': 'алматинская',
                    'astana-region': 'акмолинская',
                    'south-kazakhstan': 'южно-казахстанская',
                    'aktobe-region': 'актюбинская',
                    'karaganda-region': 'карагандинская',
                    'east-kazakhstan': 'восточно-казахстанская',
                    'west-kazakhstan': 'западно-казахстанская',
                    'north-kazakhstan': 'северо-казахстанская',
                    'pavlodar-region': 'павлодарская',
                    'kostanay-region': 'костанайская',
                    'kyzylorda-region': 'кызылординская',
                    'mangystau-region': 'мангыстауская',
                    'zhambyl-region': 'жамбылская',
                    'almaty-city': 'алматы',
                    'astana-city': 'астана',
                    'shymkent-city': 'шымкент'
                };
                
                const selectedRegion = regionMap[region];
                if (selectedRegion && !dealerLocation.includes(selectedRegion)) {
                    shouldShow = false;
                }
            }
            
            // Фильтр по городу
            if (city && !dealerLocation.includes(city.toLowerCase())) {
                shouldShow = false;
            }
            
            // Фильтр по бренду
            if (brand && !dealerBrands.includes(brand.toLowerCase())) {
                shouldShow = false;
            }
            
            // Показываем/скрываем карточку с анимацией
            if (shouldShow) {
                card.style.display = 'block';
                card.style.opacity = '0';
                setTimeout(() => {
                    card.style.opacity = '1';
                }, 50);
            } else {
                card.style.opacity = '0';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    }
    
    // Функция обновления счетчика результатов
    function updateResultsCount() {
        const visibleCards = document.querySelectorAll('.dealer-card[style*="display: block"], .dealer-card:not([style*="display: none"])');
        const resultsCount = document.querySelector('.results-count');
        
        if (resultsCount) {
            resultsCount.textContent = `Найдено ${visibleCards.length} дилеров`;
        }
    }
    
    // Функция показа индикатора загрузки
    function showLoading() {
        const dealersGrid = document.querySelector('.dealers-grid');
        if (dealersGrid) {
            dealersGrid.style.opacity = '0.5';
            dealersGrid.style.pointerEvents = 'none';
        }
    }
    
    // Функция скрытия индикатора загрузки
    function hideLoading() {
        const dealersGrid = document.querySelector('.dealers-grid');
        if (dealersGrid) {
            dealersGrid.style.opacity = '1';
            dealersGrid.style.pointerEvents = 'auto';
        }
    }
    
    // Функция показа уведомлений
    function showNotification(message, type = 'success') {
        // Удаляем существующие уведомления
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => notification.remove());
        
        // Создаем новое уведомление
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close">
                <i class="fas fa-times"></i>
            </button>
        `;
        
        // Добавляем в DOM
        document.body.appendChild(notification);
        
        // Показываем уведомление
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        // Автоматически скрываем через 3 секунды
        setTimeout(() => {
            hideNotification(notification);
        }, 3000);
        
        // Обработчик закрытия
        const closeButton = notification.querySelector('.notification-close');
        if (closeButton) {
            closeButton.addEventListener('click', () => {
                hideNotification(notification);
            });
        }
    }
    
    // Функция скрытия уведомления
    function hideNotification(notification) {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }
    
    // Инициализация счетчика результатов при загрузке
    updateResultsCount();
    
    console.log('Скрипты страницы дилеров загружены');
}); 