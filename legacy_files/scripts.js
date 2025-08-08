// Основные функции для маркет-плейса автомобилей

document.addEventListener('DOMContentLoaded', function() {
    // Инициализация всех функций
    initFavorites();
    initSearchForm();
    initCarCards();
    initMobileMenu();
    initSmoothScroll();
    initLazyLoading();
});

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

// Функция для работы с формой поиска
function initSearchForm() {
    const searchForm = document.querySelector('.search-grid');
    if (!searchForm) return;
    
    const brandSelect = searchForm.querySelector('select');
    const modelSelect = searchForm.querySelectorAll('select')[1];
    
    // Данные моделей для разных марок
    const modelsData = {
        'Toyota': ['Camry', 'Corolla', 'RAV4', 'Highlander', 'Land Cruiser', 'Prado'],
        'BMW': ['X3', 'X5', 'X6', '3 Series', '5 Series', '7 Series'],
        'Mercedes-Benz': ['C-Class', 'E-Class', 'S-Class', 'GLC', 'GLE', 'GLS'],
        'Audi': ['A4', 'A6', 'A8', 'Q5', 'Q7', 'Q8'],
        'Lexus': ['ES', 'LS', 'RX', 'NX', 'GX', 'LX'],
        'Volkswagen': ['Tiguan', 'Touareg', 'Passat', 'Golf', 'Polo', 'Jetta']
    };
    
    // Обновление моделей при выборе марки
    brandSelect.addEventListener('change', function() {
        const selectedBrand = this.value;
        modelSelect.innerHTML = '<option>Все модели</option>';
        
        if (selectedBrand !== 'Все марки' && modelsData[selectedBrand]) {
            modelsData[selectedBrand].forEach(model => {
                const option = document.createElement('option');
                option.value = model;
                option.textContent = model;
                modelSelect.appendChild(option);
            });
        }
    });
    
    // Обработка отправки формы
    searchForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const searchParams = new URLSearchParams();
        
        // Собираем данные формы
        const selects = this.querySelectorAll('select');
        selects.forEach(select => {
            if (select.value && select.value !== 'Все марки' && select.value !== 'Все модели' && select.value !== 'Любой') {
                searchParams.append(select.previousElementSibling.textContent.toLowerCase(), select.value);
            }
        });
        
        // Перенаправление на страницу каталога с параметрами
        const catalogUrl = '/catalog?' + searchParams.toString();
        window.location.href = catalogUrl;
    });
}

// Функция для интерактивности карточек автомобилей
function initCarCards() {
    const carCards = document.querySelectorAll('.car-card');
    
    carCards.forEach(card => {
        // Клик по карточке
        card.addEventListener('click', function(e) {
            if (!e.target.closest('.btn-favorite')) {
                const carTitle = this.querySelector('h3').textContent;
                const carPrice = this.querySelector('.price').textContent;
                
                // Здесь можно добавить переход на страницу детального просмотра
                console.log(`Переход к автомобилю: ${carTitle} - ${carPrice}`);
                
                // Временная заглушка - показываем модальное окно
                showCarDetails(carTitle, carPrice);
            }
        });
        
        // Hover эффекты
        card.addEventListener('mouseenter', function() {
            this.style.cursor = 'pointer';
        });
    });
}

// Функция для мобильного меню
function initMobileMenu() {
    const header = document.querySelector('.header');
    const nav = document.querySelector('.nav');
    
    // Создаем кнопку мобильного меню
    const mobileMenuBtn = document.createElement('button');
    mobileMenuBtn.className = 'mobile-menu-btn';
    mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    mobileMenuBtn.style.display = 'none';
    
    header.querySelector('.header-actions').prepend(mobileMenuBtn);
    
    // Показываем кнопку на мобильных устройствах
    function toggleMobileMenu() {
        if (window.innerWidth <= 768) {
            mobileMenuBtn.style.display = 'block';
            nav.style.display = 'none';
        } else {
            mobileMenuBtn.style.display = 'none';
            nav.style.display = 'flex';
        }
    }
    
    // Обработчик клика по кнопке мобильного меню
    mobileMenuBtn.addEventListener('click', function() {
        nav.style.display = nav.style.display === 'none' ? 'flex' : 'none';
        this.innerHTML = nav.style.display === 'none' ? '<i class="fas fa-bars"></i>' : '<i class="fas fa-times"></i>';
    });
    
    // Инициализация и обработчик изменения размера окна
    toggleMobileMenu();
    window.addEventListener('resize', toggleMobileMenu);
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
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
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

// Функция для показа деталей автомобиля (временная заглушка)
function showCarDetails(title, price) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>${title}</h3>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <p>Цена: ${price}</p>
                <p>Детальная информация о автомобиле будет здесь...</p>
            </div>
        </div>
    `;
    
    // Стили для модального окна
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
    `;
    
    const modalContent = modal.querySelector('.modal-content');
    modalContent.style.cssText = `
        background: white;
        padding: 30px;
        border-radius: 12px;
        max-width: 500px;
        width: 90%;
        position: relative;
    `;
    
    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.style.cssText = `
        position: absolute;
        top: 15px;
        right: 20px;
        background: none;
        border: none;
        font-size: 24px;
        cursor: pointer;
        color: #64748b;
    `;
    
    closeBtn.addEventListener('click', () => {
        document.body.removeChild(modal);
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
    
    document.body.appendChild(modal);
}

// Функция для анимации счетчиков
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent.replace(/\D/g, ''));
        const increment = target / 100;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current).toLocaleString() + '+';
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString() + '+';
            }
        };
        
        updateCounter();
    });
}

// Запуск анимации счетчиков при появлении в поле зрения
const statsSection = document.querySelector('.stats');
if (statsSection) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                observer.unobserve(entry.target);
            }
        });
    });
    
    observer.observe(statsSection);
}

// Функция для работы с фильтрами (для будущего использования)
function initFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filterType = this.dataset.filter;
            const filterValue = this.dataset.value;
            
            // Здесь будет логика фильтрации
            console.log(`Применен фильтр: ${filterType} = ${filterValue}`);
            
            // Обновление активного состояния кнопки
            this.parentElement.querySelectorAll('.filter-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            this.classList.add('active');
        });
    });
}

// Функция для работы с корзиной сравнения
function initComparison() {
    const compareButtons = document.querySelectorAll('.btn-compare');
    
    compareButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const carId = this.dataset.carId;
            const carTitle = this.closest('.car-card').querySelector('h3').textContent;
            
            // Добавление в корзину сравнения
            addToComparison(carId, carTitle);
        });
    });
}

function addToComparison(carId, carTitle) {
    // Получаем текущий список сравнения из localStorage
    let comparisonList = JSON.parse(localStorage.getItem('comparisonList') || '[]');
    
    // Проверяем, не превышает ли лимит (4 автомобиля)
    if (comparisonList.length >= 4) {
        showNotification('Максимум 4 автомобиля для сравнения', 'warning');
        return;
    }
    
    // Проверяем, не добавлен ли уже этот автомобиль
    if (!comparisonList.find(item => item.id === carId)) {
        comparisonList.push({
            id: carId,
            title: carTitle,
            addedAt: new Date().toISOString()
        });
        
        localStorage.setItem('comparisonList', JSON.stringify(comparisonList));
        showNotification(`${carTitle} добавлен к сравнению`, 'success');
    } else {
        showNotification('Этот автомобиль уже добавлен к сравнению', 'info');
    }
}

// Экспорт функций для использования в других модулях
window.KolesaPro = {
    showNotification,
    addToComparison,
    initFilters,
    initComparison
};

// Функция для работы с FAQ секцией
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        if (question && answer) {
            question.addEventListener('click', function() {
                const isActive = item.classList.contains('active');
                
                // Закрываем все FAQ элементы
                faqItems.forEach(faqItem => {
                    faqItem.classList.remove('active');
                });
                
                // Открываем текущий элемент, если он не был активен
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        }
    });
}

// Инициализация FAQ при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    // Проверяем, находимся ли мы на странице "Как это работает"
    if (document.querySelector('.faq-list')) {
        initFAQ();
    }
}); 