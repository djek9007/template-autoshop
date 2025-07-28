// Скрипт для страницы регистрации
document.addEventListener('DOMContentLoaded', function() {
    // Получаем элементы
    const userTypeCards = document.querySelectorAll('.user-type-card');
    const step1 = document.getElementById('step1');
    const step2 = document.getElementById('step2');
    const registerTitle = document.getElementById('register-title');
    const registerForms = document.querySelectorAll('.register-form');
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    const passwordInputs = document.querySelectorAll('input[type="password"]');
    const innInputs = document.querySelectorAll('input[name="inn"]');
    const forms = document.querySelectorAll('.auth-form');

    // Проверяем, что все необходимые элементы найдены
    if (!step1 || !step2) {
        console.error('Не найдены элементы step1 или step2');
        return;
    }

    // Переключение между типами пользователей
    userTypeCards.forEach(card => {
        card.addEventListener('click', function() {
            const userType = this.dataset.type;
            
            // Убираем активный класс у всех карточек
            userTypeCards.forEach(c => c.classList.remove('active'));
            // Добавляем активный класс к выбранной карточке
            this.classList.add('active');
            
            // Переходим ко второму шагу
            step1.classList.remove('active');
            step2.classList.add('active');
            
            // Обновляем заголовок
            if (userType === 'private') {
                registerTitle.textContent = 'Регистрация частного лица';
            } else {
                registerTitle.textContent = 'Регистрация дилера';
            }
            
            // Показываем нужную форму
            registerForms.forEach(form => form.classList.remove('active'));
            const targetForm = document.getElementById(userType + '-register');
            if (targetForm) {
                targetForm.classList.add('active');
            }
        });
    });

    // Функция возврата к первому шагу
    window.goBack = function() {
        step2.classList.remove('active');
        step1.classList.add('active');
        userTypeCards.forEach(c => c.classList.remove('active'));
    };

    // Инициализация: показываем первый шаг, скрываем второй
    if (step1 && step2) {
        step1.classList.add('active');
        step2.classList.remove('active');
        
        // Убираем активный класс у всех форм
        registerForms.forEach(form => form.classList.remove('active'));
        
        // Убираем активный класс у всех карточек
        userTypeCards.forEach(card => card.classList.remove('active'));
    }
    
    // Анимация карточек выбора типа пользователя
    userTypeCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 200);
    });

    // Обработка нажатия Enter в полях ввода
    document.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const activeForm = document.querySelector('.register-form.active form');
            if (activeForm) {
                activeForm.dispatchEvent(new Event('submit'));
            }
        }
    });

    // Маска для телефонных номеров
    phoneInputs.forEach(input => {
        input.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 0) {
                if (value.length <= 3) {
                    value = '+7 (' + value;
                } else if (value.length <= 6) {
                    value = '+7 (' + value.substring(0, 3) + ') ' + value.substring(3);
                } else if (value.length <= 8) {
                    value = '+7 (' + value.substring(0, 3) + ') ' + value.substring(3, 6) + '-' + value.substring(6);
                } else {
                    value = '+7 (' + value.substring(0, 3) + ') ' + value.substring(3, 6) + '-' + value.substring(6, 8) + '-' + value.substring(8, 10);
                }
            }
            e.target.value = value;
        });
    });

    // Маска для ИИН/БИН
    innInputs.forEach(input => {
        input.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 12) {
                value = value.substring(0, 12);
            }
            e.target.value = value;
        });
    });

    // Переключение видимости пароля
    passwordInputs.forEach(input => {
        const toggleBtn = document.createElement('button');
        toggleBtn.type = 'button';
        toggleBtn.className = 'password-toggle';
        toggleBtn.innerHTML = '<i class="fas fa-eye"></i>';
        
        input.parentNode.style.position = 'relative';
        input.parentNode.appendChild(toggleBtn);
        
        toggleBtn.addEventListener('click', function() {
            const icon = this.querySelector('i');
            if (input.type === 'password') {
                input.type = 'text';
                icon.className = 'fas fa-eye-slash';
            } else {
                input.type = 'password';
                icon.className = 'fas fa-eye';
            }
        });
    });

    // Обработка отправки форм
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const userType = this.closest('.register-form').id.replace('-register', '');
            if (validateRegistrationForm(this, userType)) {
                // Показываем индикатор загрузки
                const submitBtn = this.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'Регистрация...';
                submitBtn.disabled = true;
                submitBtn.classList.add('btn-loading');
                
                // Имитация отправки данных
                setTimeout(() => {
                    showNotification('Регистрация успешно завершена!', 'success');
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    submitBtn.classList.remove('btn-loading');
                    
                    // Перенаправление на главную страницу
                    setTimeout(() => {
                        window.location.href = 'home.html';
                    }, 1500);
                }, 2000);
            }
        });
    });

    // Функция валидации формы регистрации
    function validateRegistrationForm(form, userType) {
        let isValid = true;
        const inputs = form.querySelectorAll('input[required], select[required]');
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                showFieldError(input, 'Это поле обязательно для заполнения');
                isValid = false;
            } else {
                clearFieldError(input);
                
                // Дополнительная валидация для телефона
                if (input.type === 'tel' && input.value) {
                    const phoneRegex = /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/;
                    if (!phoneRegex.test(input.value)) {
                        showFieldError(input, 'Введите корректный номер телефона');
                        isValid = false;
                    }
                }
                
                // Дополнительная валидация для ИИН/БИН
                if (input.name === 'inn' && input.value) {
                    if (input.value.length !== 12) {
                        showFieldError(input, 'ИИН/БИН должен содержать 12 цифр');
                        isValid = false;
                    }
                }
                
                // Дополнительная валидация для пароля
                if (input.type === 'password' && input.value) {
                    if (input.value.length < 6) {
                        showFieldError(input, 'Пароль должен содержать минимум 6 символов');
                        isValid = false;
                    }
                }
            }
        });
        
        // Проверка совпадения паролей
        const password = form.querySelector('input[name="password"]');
        const passwordConfirm = form.querySelector('input[name="passwordConfirm"]');
        
        if (password && passwordConfirm && password.value !== passwordConfirm.value) {
            showFieldError(passwordConfirm, 'Пароли не совпадают');
            isValid = false;
        }
        
        return isValid;
    }

    // Функция показа ошибки поля
    function showFieldError(input, message) {
        clearFieldError(input);
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        errorDiv.textContent = message;
        
        input.parentNode.appendChild(errorDiv);
        input.classList.add('error');
    }

    // Функция очистки ошибки поля
    function clearFieldError(input) {
        const existingError = input.parentNode.querySelector('.field-error');
        if (existingError) {
            existingError.remove();
        }
        input.classList.remove('error');
    }

    // Функция показа уведомлений
    function showNotification(message, type = 'success') {
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => notification.remove());

        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.remove();
        }, 5000);
    }

    // Дополнительная инициализация для гарантии правильного отображения
    setTimeout(() => {
        if (step1 && step2) {
            step1.classList.add('active');
            step2.classList.remove('active');
            userTypeCards.forEach(card => card.classList.remove('active'));
            registerForms.forEach(form => form.classList.remove('active'));
        }
    }, 100);
}); 