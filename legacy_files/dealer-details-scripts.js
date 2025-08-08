// Скрипты для страницы деталей дилера
document.addEventListener('DOMContentLoaded', function() {
    
    // Инициализация всех функций
    initContactActions();
    initMapInteraction();
    initCarCards();
    initReviewSystem();
    initSimilarDealers();
    initFavoriteButtons();
    initShareFunctionality();
    
    // Функция инициализации действий контактов
    function initContactActions() {
        const callButton = document.querySelector('.contact-actions .btn:first-child');
        const emailButton = document.querySelector('.contact-actions .btn:nth-child(2)');
        const mapButton = document.querySelector('.contact-actions .btn:last-child');
        
        if (callButton) {
            callButton.addEventListener('click', function(e) {
                e.preventDefault();
                const phoneNumber = this.getAttribute('href').replace('tel:', '');
                showNotification(`Звонок на номер: ${phoneNumber}`, 'success');
                
                // Имитация звонка
                setTimeout(() => {
                    window.location.href = this.getAttribute('href');
                }, 1000);
            });
        }
        
        if (emailButton) {
            emailButton.addEventListener('click', function(e) {
                e.preventDefault();
                const email = this.getAttribute('href').replace('mailto:', '');
                showNotification(`Открытие почты для: ${email}`, 'success');
                
                // Открытие почтового клиента
                setTimeout(() => {
                    window.location.href = this.getAttribute('href');
                }, 1000);
            });
        }
        
        if (mapButton) {
            mapButton.addEventListener('click', function(e) {
                e.preventDefault();
                showNotification('Открытие карты...', 'success');
                
                // Имитация открытия карты
                setTimeout(() => {
                    const address = document.querySelector('.location-info p').textContent;
                    const mapUrl = `https://maps.google.com/?q=${encodeURIComponent(address)}`;
                    window.open(mapUrl, '_blank');
                }, 1000);
            });
        }
    }
    
    // Функция инициализации взаимодействия с картой
    function initMapInteraction() {
        const locationMap = document.querySelector('.location-map');
        
        if (locationMap) {
            locationMap.addEventListener('click', function() {
                const address = document.querySelector('.location-info p').textContent;
                showNotification('Открытие карты в новом окне', 'success');
                
                setTimeout(() => {
                    const mapUrl = `https://maps.google.com/?q=${encodeURIComponent(address)}`;
                    window.open(mapUrl, '_blank');
                }, 500);
            });
            
            // Добавляем курсор pointer для интерактивности
            locationMap.style.cursor = 'pointer';
        }
    }
    
    // Функция инициализации карточек автомобилей
    function initCarCards() {
        const carCards = document.querySelectorAll('.dealer-cars .car-card');
        
        carCards.forEach(card => {
            // Обработчик клика по карточке
            card.addEventListener('click', function(e) {
                // Не переходим если кликнули на кнопку избранного
                if (e.target.closest('.btn-favorite')) {
                    return;
                }
                
                const carName = this.querySelector('.car-info h3').textContent;
                showNotification(`Переход к деталям: ${carName}`, 'success');
                
                // Переход к деталям автомобиля
                setTimeout(() => {
                    window.location.href = 'car-details.html';
                }, 1000);
            });
            
            // Добавляем hover эффект
            card.style.cursor = 'pointer';
        });
    }
    
    // Функция инициализации системы отзывов
    function initReviewSystem() {
        const reviewItems = document.querySelectorAll('.review-item');
        
        reviewItems.forEach(review => {
            // Добавляем возможность лайка отзыва
            const reviewContent = review.querySelector('.review-content');
            if (reviewContent) {
                reviewContent.addEventListener('click', function() {
                    this.classList.toggle('liked');
                    const isLiked = this.classList.contains('liked');
                    showNotification(
                        isLiked ? 'Отзыв добавлен в избранное' : 'Отзыв удален из избранного', 
                        'success'
                    );
                });
                
                // Добавляем стили для лайка
                reviewContent.style.cursor = 'pointer';
                reviewContent.style.transition = 'background-color 0.3s ease';
            }
        });
        
        // Добавляем кнопку "Показать все отзывы"
        const reviewsSection = document.querySelector('.dealer-reviews');
        if (reviewsSection) {
            const showAllButton = document.createElement('button');
            showAllButton.className = 'btn btn-outline';
            showAllButton.textContent = 'Показать все отзывы';
            showAllButton.style.marginTop = '20px';
            
            showAllButton.addEventListener('click', function() {
                showNotification('Загрузка всех отзывов...', 'success');
                
                // Имитация загрузки всех отзывов
                setTimeout(() => {
                    this.textContent = 'Все отзывы загружены';
                    this.disabled = true;
                }, 2000);
            });
            
            reviewsSection.appendChild(showAllButton);
        }
    }
    
    // Функция инициализации похожих дилеров
    function initSimilarDealers() {
        const similarDealers = document.querySelectorAll('.similar-dealer');
        
        similarDealers.forEach(dealer => {
            dealer.addEventListener('click', function(e) {
                e.preventDefault();
                const dealerName = this.querySelector('.similar-dealer-info h4').textContent;
                showNotification(`Переход к дилеру: ${dealerName}`, 'success');
                
                // Переход к дилеру
                setTimeout(() => {
                    window.location.href = 'dealer-details.html';
                }, 1000);
            });
        });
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
                    showNotification('Добавлено в избранное', 'success');
                } else {
                    // Убираем из избранного
                    icon.classList.remove('fas');
                    icon.classList.add('far');
                    this.style.color = '';
                    showNotification('Удалено из избранного', 'success');
                }
            });
        });
    }
    
    // Функция инициализации функциональности поделиться
    function initShareFunctionality() {
        // Добавляем кнопку "Поделиться" в правую колонку
        const contactCard = document.querySelector('.contact-card');
        if (contactCard) {
            const shareButton = document.createElement('button');
            shareButton.className = 'btn btn-outline';
            shareButton.innerHTML = '<i class="fas fa-share-alt"></i> Поделиться';
            shareButton.style.marginTop = '10px';
            
            shareButton.addEventListener('click', function() {
                const dealerName = document.querySelector('.dealer-info-main h1').textContent;
                const dealerUrl = window.location.href;
                
                if (navigator.share) {
                    // Используем нативный API для мобильных устройств
                    navigator.share({
                        title: dealerName,
                        url: dealerUrl
                    });
                } else {
                    // Fallback для десктопа
                    const shareText = `Посмотрите на дилера ${dealerName}: ${dealerUrl}`;
                    navigator.clipboard.writeText(shareText).then(() => {
                        showNotification('Ссылка скопирована в буфер обмена', 'success');
                    });
                }
            });
            
            contactCard.appendChild(shareButton);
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
        
        // Добавляем стили для уведомления
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#4CAF50' : '#f44336'};
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 1000;
            display: flex;
            align-items: center;
            gap: 10px;
            max-width: 300px;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;
        
        // Добавляем в DOM
        document.body.appendChild(notification);
        
        // Показываем уведомление
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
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
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }
    
    // Функция анимации статистики
    function animateStats() {
        const statValues = document.querySelectorAll('.dealer-stats-grid .stat-value');
        
        statValues.forEach(stat => {
            const finalValue = stat.textContent;
            const numericValue = parseInt(finalValue.replace(/\D/g, ''));
            
            if (!isNaN(numericValue)) {
                let currentValue = 0;
                const increment = numericValue / 50;
                
                const timer = setInterval(() => {
                    currentValue += increment;
                    if (currentValue >= numericValue) {
                        currentValue = numericValue;
                        clearInterval(timer);
                    }
                    
                    // Форматируем значение в зависимости от типа
                    if (finalValue.includes('%')) {
                        stat.textContent = Math.floor(currentValue) + '%';
                    } else if (finalValue.includes('ч')) {
                        stat.textContent = Math.floor(currentValue) + 'ч';
                    } else {
                        stat.textContent = Math.floor(currentValue);
                    }
                }, 20);
            }
        });
    }
    
    // Запускаем анимацию статистики при загрузке
    setTimeout(animateStats, 500);
    
    // Добавляем интерактивность к часам работы
    function initWorkingHours() {
        const hourItems = document.querySelectorAll('.hour-item');
        
        hourItems.forEach(item => {
            item.addEventListener('click', function() {
                const day = this.querySelector('.day').textContent;
                const time = this.querySelector('.time').textContent;
                
                showNotification(`Режим работы ${day}: ${time}`, 'success');
            });
            
            // Добавляем hover эффект
            item.style.cursor = 'pointer';
            item.style.transition = 'background-color 0.3s ease';
            
            item.addEventListener('mouseenter', function() {
                this.style.backgroundColor = 'var(--bg-primary)';
            });
            
            item.addEventListener('mouseleave', function() {
                this.style.backgroundColor = 'transparent';
            });
        });
    }
    
    // Инициализируем часы работы
    initWorkingHours();
    
    console.log('Скрипты страницы деталей дилера загружены');
}); 