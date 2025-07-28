// Car Details Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initGallery();
    initCreditCalculator();
    initSellerActions();
    initQuickActions();
    initSimilarCars();
    initCarActions(); // Добавляем инициализацию новых кнопок действий
});

// Инициализация галереи
function initGallery() {
    const mainImage = document.getElementById('mainImage');
    const thumbnails = document.querySelectorAll('.thumbnail');
    const prevBtn = document.querySelector('.gallery-nav.prev');
    const nextBtn = document.querySelector('.gallery-nav.next');
    
    const images = [
        'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1621007947382-bb3c3994ca3b?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=600&fit=crop&crop=center'
    ];
    
    let currentIndex = 0;
    
    // Функция для показа изображения
    function showImage(index) {
        if (index >= 0 && index < images.length) {
            currentIndex = index;
            mainImage.src = images[index];
            
            // Обновляем активный thumbnail
            thumbnails.forEach((thumb, i) => {
                thumb.classList.toggle('active', i === index);
            });
        }
    }
    
    // Обработчики для thumbnails
    thumbnails.forEach((thumbnail, index) => {
        thumbnail.addEventListener('click', () => {
            showImage(index);
        });
    });
    
    // Обработчики для кнопок навигации
    if (prevBtn) {
        prevBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const newIndex = currentIndex > 0 ? currentIndex - 1 : images.length - 1;
            showImage(newIndex);
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const newIndex = currentIndex < images.length - 1 ? currentIndex + 1 : 0;
            showImage(newIndex);
        });
    }
    
    // Обработчик для переключения фото при клике на основное изображение
    const mainImageContainer = document.querySelector('.main-image');
    if (mainImageContainer) {
        mainImageContainer.addEventListener('click', function(e) {
            // Не переключаем, если кликнули на кнопки навигации
            if (e.target.closest('.gallery-nav')) {
                return;
            }
            
            // Переключаем на следующее фото
            const newIndex = currentIndex < images.length - 1 ? currentIndex + 1 : 0;
            showImage(newIndex);
        });
    }
    
    // Обработчик для оверлея (увеличение при клике)
    const overlay = document.querySelector('.gallery-overlay');
    if (overlay) {
        overlay.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            openFullscreenGallery();
        });
    }
    
    // Обработчик для двойного клика (увеличение)
    mainImageContainer.addEventListener('dblclick', function(e) {
        if (!e.target.closest('.gallery-nav')) {
            e.preventDefault();
            openFullscreenGallery();
        }
    });
}

// Открытие полноэкранной галереи
function openFullscreenGallery() {
    const modal = document.createElement('div');
    modal.className = 'fullscreen-gallery';
    
    // Получаем текущее изображение
    const currentImage = document.getElementById('mainImage').src;
    const currentIndex = getCurrentImageIndex();
    
    modal.innerHTML = `
        <div class="fullscreen-content">
            <button class="fullscreen-close">&times;</button>
            <img src="${currentImage}" alt="BMW X5" id="fullscreenImage">
            <div class="fullscreen-nav">
                <button class="fullscreen-prev"><i class="fas fa-chevron-left"></i></button>
                <button class="fullscreen-next"><i class="fas fa-chevron-right"></i></button>
            </div>
            <div class="fullscreen-indicator">
                <span class="current-index">${currentIndex + 1}</span>
                <span class="separator">/</span>
                <span class="total-count">6</span>
            </div>
        </div>
    `;
    
    // Стили для полноэкранной галереи
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.95);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
    `;
    
    const content = modal.querySelector('.fullscreen-content');
    content.style.cssText = `
        position: relative;
        max-width: 90%;
        max-height: 90%;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    const img = content.querySelector('img');
    img.style.cssText = `
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
        border-radius: 8px;
    `;
    
    const closeBtn = content.querySelector('.fullscreen-close');
    closeBtn.style.cssText = `
        position: absolute;
        top: -50px;
        right: 0;
        background: none;
        border: none;
        color: white;
        font-size: 32px;
        cursor: pointer;
        transition: opacity 0.3s;
    `;
    
    const nav = content.querySelector('.fullscreen-nav');
    nav.style.cssText = `
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        width: 100%;
        display: flex;
        justify-content: space-between;
        padding: 0 20px;
        pointer-events: none;
    `;
    
    const navButtons = nav.querySelectorAll('button');
    navButtons.forEach(btn => {
        btn.style.cssText = `
            background: rgba(0, 0, 0, 0.5);
            color: white;
            border: none;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.3s;
            font-size: 18px;
            pointer-events: auto;
        `;
    });
    
    const indicator = content.querySelector('.fullscreen-indicator');
    indicator.style.cssText = `
        position: absolute;
        bottom: -40px;
        left: 50%;
        transform: translateX(-50%);
        color: white;
        font-size: 16px;
        font-weight: 600;
    `;
    
    // Обработчики для полноэкранной галереи
    let fullscreenCurrentIndex = currentIndex;
    const images = [
        'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1621007947382-bb3c3994ca3b?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=600&fit=crop&crop=center'
    ];
    
    function updateFullscreenImage(index) {
        if (index >= 0 && index < images.length) {
            fullscreenCurrentIndex = index;
            img.src = images[index];
            indicator.querySelector('.current-index').textContent = index + 1;
        }
    }
    
    // Обработчики для кнопок навигации в полноэкранном режиме
    const prevBtn = content.querySelector('.fullscreen-prev');
    const nextBtn = content.querySelector('.fullscreen-next');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            const newIndex = fullscreenCurrentIndex > 0 ? fullscreenCurrentIndex - 1 : images.length - 1;
            updateFullscreenImage(newIndex);
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            const newIndex = fullscreenCurrentIndex < images.length - 1 ? fullscreenCurrentIndex + 1 : 0;
            updateFullscreenImage(newIndex);
        });
    }
    
    // Обработчик для клика по изображению в полноэкранном режиме
    img.addEventListener('click', () => {
        const newIndex = fullscreenCurrentIndex < images.length - 1 ? fullscreenCurrentIndex + 1 : 0;
        updateFullscreenImage(newIndex);
    });
    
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

// Функция для получения текущего индекса изображения
function getCurrentImageIndex() {
    const mainImage = document.getElementById('mainImage');
    const images = [
        'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1621007947382-bb3c3994ca3b?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=600&fit=crop&crop=center'
    ];
    
    return images.indexOf(mainImage.src);
}

// Инициализация кредитного калькулятора
function initCreditCalculator() {
    const rangeSlider = document.querySelector('.range-slider');
    const rangeValue = document.querySelector('.range-value');
    const monthlyPayment = document.querySelector('.monthly-payment .value');
    const totalAmount = document.querySelector('.total-amount .value');
    const termSelect = document.querySelector('.credit-calculator select');
    
    const carPrice = 25000000; // 25,000,000 ₸
    const annualRate = 0.15; // 15% годовых
    
    function calculateCredit() {
        const downPaymentPercent = parseInt(rangeSlider.value);
        const downPayment = (carPrice * downPaymentPercent) / 100;
        const loanAmount = carPrice - downPayment;
        const termMonths = parseInt(termSelect.value) || 24;
        
        // Простой расчет кредита
        const monthlyRate = annualRate / 12;
        const monthlyPaymentAmount = loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, termMonths)) / (Math.pow(1 + monthlyRate, termMonths) - 1);
        const totalPayment = monthlyPaymentAmount * termMonths;
        
        // Обновляем отображение
        rangeValue.textContent = `${downPaymentPercent}% - ₸ ${downPayment.toLocaleString()}`;
        monthlyPayment.textContent = `₸ ${Math.round(monthlyPaymentAmount).toLocaleString()}`;
        totalAmount.textContent = `₸ ${Math.round(totalPayment).toLocaleString()}`;
    }
    
    if (rangeSlider) {
        rangeSlider.addEventListener('input', calculateCredit);
    }
    
    if (termSelect) {
        termSelect.addEventListener('change', calculateCredit);
    }
    
    // Инициализация
    calculateCredit();
}

// Инициализация действий продавца
function initSellerActions() {
    const callBtn = document.querySelector('.seller-actions .btn-primary');
    const messageBtn = document.querySelector('.seller-actions .btn-outline');
    
    if (callBtn) {
        callBtn.addEventListener('click', function() {
            showNotification('Звонок инициирован...', 'info');
            // Здесь будет логика звонка
        });
    }
    
    if (messageBtn) {
        messageBtn.addEventListener('click', function() {
            showNotification('Открытие чата...', 'info');
            // Здесь будет логика открытия чата
        });
    }
}

// Инициализация быстрых действий
function initQuickActions() {
    const favoriteBtn = document.querySelector('.quick-actions .btn-secondary');
    const compareBtn = document.querySelector('.quick-actions .btn-outline:nth-of-type(1)');
    const shareBtn = document.querySelector('.quick-actions .btn-outline:nth-of-type(2)');
    
    if (favoriteBtn) {
        favoriteBtn.addEventListener('click', function() {
            const icon = this.querySelector('i');
            const isFavorite = icon.classList.contains('fas');
            
            if (isFavorite) {
                icon.classList.remove('fas');
                icon.classList.add('far');
                this.innerHTML = '<i class="far fa-heart"></i> В избранное';
                showNotification('Удалено из избранного', 'info');
            } else {
                icon.classList.remove('far');
                icon.classList.add('fas');
                this.innerHTML = '<i class="fas fa-heart"></i> В избранном';
                showNotification('Добавлено в избранное', 'success');
            }
        });
    }
    
    if (compareBtn) {
        compareBtn.addEventListener('click', function() {
            showNotification('Добавлено к сравнению', 'success');
        });
    }
    
    if (shareBtn) {
        shareBtn.addEventListener('click', function() {
            if (navigator.share) {
                navigator.share({
                    title: 'BMW X5 2022',
                    text: 'Отличный BMW X5 2022 года выпуска в идеальном состоянии',
                    url: window.location.href
                });
            } else {
                // Fallback для браузеров без поддержки Web Share API
                const url = window.location.href;
                navigator.clipboard.writeText(url).then(() => {
                    showNotification('Ссылка скопирована в буфер обмена', 'success');
                });
            }
        });
    }
}

// Инициализация похожих автомобилей
function initSimilarCars() {
    const similarCars = document.querySelectorAll('.similar-car');
    
    similarCars.forEach(car => {
        car.addEventListener('click', function() {
            const carTitle = this.querySelector('h4').textContent;
            showNotification(`Переход к ${carTitle}...`, 'info');
            // Здесь будет переход к детальной странице похожего автомобиля
        });
    });
}

// Инициализация действий с автомобилем (избранное и поделиться)
function initCarActions() {
    const favoriteBtn = document.querySelector('.btn-favorite');
    const shareBtn = document.querySelector('.btn-share');
    
    if (favoriteBtn) {
        favoriteBtn.addEventListener('click', function() {
            const icon = this.querySelector('i');
            const isFavorite = icon.classList.contains('fas');
            
            if (isFavorite) {
                // Удаляем из избранного
                icon.classList.remove('fas');
                icon.classList.add('far');
                this.classList.remove('active');
                this.style.color = '#64748b';
                showNotification('Удалено из избранного', 'info');
            } else {
                // Добавляем в избранное
                icon.classList.remove('far');
                icon.classList.add('fas');
                this.classList.add('active');
                this.style.color = '#ef4444';
                showNotification('Добавлено в избранное', 'success');
            }
        });
    }
    
    if (shareBtn) {
        shareBtn.addEventListener('click', function() {
            if (navigator.share) {
                navigator.share({
                    title: 'BMW X5 2022 - Kolesa Pro',
                    text: 'Отличный BMW X5 2022 года выпуска в идеальном состоянии. Посмотрите на Kolesa Pro!',
                    url: window.location.href
                }).then(() => {
                    showNotification('Поделились успешно!', 'success');
                }).catch((error) => {
                    console.log('Ошибка при использовании Web Share API:', error);
                    fallbackShare();
                });
            } else {
                fallbackShare();
            }
        });
    }
}

// Fallback функция для поделиться
function fallbackShare() {
    const url = window.location.href;
    const title = 'BMW X5 2022 - Kolesa Pro';
    const text = 'Отличный BMW X5 2022 года выпуска в идеальном состоянии. Посмотрите на Kolesa Pro!';
    
    // Создаем временный элемент для копирования
    const tempInput = document.createElement('textarea');
    tempInput.value = `${title}\n\n${text}\n\n${url}`;
    document.body.appendChild(tempInput);
    tempInput.select();
    tempInput.setSelectionRange(0, 99999); // Для мобильных устройств
    
    try {
        document.execCommand('copy');
        showNotification('Информация скопирована в буфер обмена', 'success');
    } catch (err) {
        showNotification('Не удалось скопировать информацию', 'error');
    }
    
    document.body.removeChild(tempInput);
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

// Обработка нажатий клавиш для галереи
document.addEventListener('keydown', function(e) {
    const fullscreenGallery = document.querySelector('.fullscreen-gallery');
    if (fullscreenGallery) {
        switch(e.key) {
            case 'Escape':
                fullscreenGallery.remove();
                break;
            case 'ArrowLeft':
                // Переход к предыдущему изображению
                break;
            case 'ArrowRight':
                // Переход к следующему изображению
                break;
        }
    }
});

// Экспорт функций для использования в других модулях
window.CarDetails = {
    initGallery,
    initCreditCalculator,
    initSellerActions,
    initQuickActions,
    initSimilarCars,
    showNotification
}; 