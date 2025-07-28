// Форма добавления объявления
// Разделение для частных лиц и дилеров

let currentStep = 1;
let totalSteps = 5;
let sellerType = 'private';
let uploadedPhotos = [];

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    initializeForm();
    setupEventListeners();
});

// Инициализация формы
function initializeForm() {
    // Настройка выбора типа продавца
    const sellerCards = document.querySelectorAll('.seller-type-card');
    sellerCards.forEach(card => {
        card.addEventListener('click', function() {
            const type = this.dataset.sellerType;
            selectSellerType(type);
        });
    });

    // Настройка загрузки фотографий
    setupPhotoUpload();
    
    // Настройка счетчика символов
    setupCharCounter();
    
    // Настройка зависимых полей
    setupDependentFields();
    
    // Очистка тестовых значений при загрузке
    clearTestValues();
}

// Настройка обработчиков событий
function setupEventListeners() {
    // Обработка изменения типа продавца
    document.addEventListener('change', function(e) {
        if (e.target.id === 'brand') {
            updateModels(e.target.value);
        }
    });

    // Обработка изменения цены
    const priceInput = document.getElementById('price');
    priceInput.addEventListener('input', function(e) {
        clearTimeout(this.formatTimeout);
        this.formatTimeout = setTimeout(() => {
            formatPrice(e.target);
        }, 100);
    });
    
    priceInput.addEventListener('blur', function(e) {
        formatPrice(e.target);
    });
    
    priceInput.addEventListener('focus', function(e) {
        if (this.value.trim() === '' || this.value === '0') {
            this.value = '';
        }
    });

    // Обработка изменения пробега
    const mileageInput = document.getElementById('mileage');
    mileageInput.addEventListener('input', function(e) {
        clearTimeout(this.formatTimeout);
        this.formatTimeout = setTimeout(() => {
            formatMileage(e.target);
        }, 100);
    });
    
    mileageInput.addEventListener('blur', function(e) {
        formatMileage(e.target);
    });
    
    mileageInput.addEventListener('focus', function(e) {
        if (this.value.trim() === '' || this.value === '0') {
            this.value = '';
        }
    });
    
    // Обработка изменения телефонов
    const phoneInputs = ['seller_phone', 'dealer_contact_phone', 'company-phone'];
    phoneInputs.forEach(id => {
        const input = document.getElementById(id);
        if (input) {
            input.addEventListener('input', function(e) {
                formatPhone(e.target);
            });
        }
    });
}

// Выбор типа продавца
function selectSellerType(type) {
    sellerType = type;
    
    // Обновление интерфейса
    updateSellerTypeUI(type);
    
    // Показ формы
    showForm();
    
    // Обновление прогресс-бара
    updateProgressBar();
    
    // Показ уведомления
    showNotification(`Выбран тип: ${type === 'private' ? 'Частное лицо' : 'Дилер'}`, 'success');
}

// Обновление UI для типа продавца
function updateSellerTypeUI(type) {
    // Обновление количества шагов
    totalSteps = type === 'dealer' ? 5 : 5; // Оба типа имеют 5 шагов, но разное содержимое
    
    // Показ/скрытие шага для дилеров
    const dealerStep = document.querySelector('.progress-step[data-step="5"]');
    const dealerFormSteps = document.querySelectorAll('.dealer-only');
    const privateFormSteps = document.querySelectorAll('.form-step:not(.dealer-only)');
    
    if (type === 'dealer') {
        dealerStep.style.display = 'flex';
        dealerFormSteps.forEach(step => step.style.display = 'block');
        // Скрываем шаг 5 для частных лиц
        const step5Private = document.getElementById('step5');
        if (step5Private) step5Private.style.display = 'none';
    } else {
        dealerStep.style.display = 'none';
        dealerFormSteps.forEach(step => step.style.display = 'none');
        // Показываем шаг 5 для частных лиц
        const step5Private = document.getElementById('step5');
        if (step5Private) step5Private.style.display = 'block';
    }
}

// Показ формы
function showForm() {
    document.querySelector('.seller-type-section').style.display = 'none';
    document.getElementById('progressBar').style.display = 'block';
    document.getElementById('formActions').style.display = 'flex';
    showCurrentStep();
}

// Изменение типа продавца
function changeSellerType() {
    document.querySelector('.seller-type-section').style.display = 'flex';
    document.getElementById('progressBar').style.display = 'none';
    document.getElementById('formActions').style.display = 'none';
    currentStep = 1;
    updateProgressBar();
}

// Навигация по шагам
function nextStep() {
    if (currentStep < totalSteps) {
        currentStep++;
        updateProgressBar();
        showCurrentStep();
    }
}

function prevStep() {
    if (currentStep > 1) {
        currentStep--;
        updateProgressBar();
        showCurrentStep();
    }
}

// Обновление прогресс-бара
function updateProgressBar() {
    const steps = document.querySelectorAll('.progress-step');
    
    steps.forEach((step, index) => {
        const stepNumber = index + 1;
        
        step.classList.remove('active', 'completed');
        
        if (stepNumber < currentStep) {
            step.classList.add('completed');
        } else if (stepNumber === currentStep) {
            step.classList.add('active');
        }
    });
}

// Показ текущего шага
function showCurrentStep() {
    const steps = document.querySelectorAll('.form-step');
    
    steps.forEach(step => {
        step.classList.remove('active');
    });
    
    // Показываем соответствующий шаг в зависимости от типа продавца
    let currentStepElement;
    
    if (sellerType === 'dealer') {
        // Для дилеров: шаги 1-3 общие, шаг 4 - услуги дилера, шаг 5 - контакты дилера
        if (currentStep <= 3) {
            currentStepElement = document.querySelector(`.form-step[data-step="${currentStep}"]`);
        } else if (currentStep === 4) {
            currentStepElement = document.getElementById('step4Dealer');
        } else if (currentStep === 5) {
            currentStepElement = document.getElementById('step5Dealer');
        }
    } else {
        // Для частных лиц: шаги 1-4 общие, шаг 5 - контакты
        if (currentStep <= 4) {
            currentStepElement = document.querySelector(`.form-step[data-step="${currentStep}"]`);
        } else if (currentStep === 5) {
            currentStepElement = document.getElementById('step5');
        }
    }
    
    if (currentStepElement) {
        currentStepElement.classList.add('active');
    }
    
    // Обновляем кнопки навигации
    updateNavigationButtons();
}

// Обновление кнопок навигации
function updateNavigationButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    
    // Показываем/скрываем кнопку "Назад"
    if (currentStep === 1) {
        prevBtn.style.display = 'none';
    } else {
        prevBtn.style.display = 'inline-flex';
    }
    
    // Показываем/скрываем кнопки "Далее" и "Отправить"
    if (currentStep === totalSteps) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'inline-flex';
    } else {
        nextBtn.style.display = 'inline-flex';
        submitBtn.style.display = 'none';
    }
}

// Настройка загрузки фотографий
function setupPhotoUpload() {
    const uploadArea = document.getElementById('photoUpload');
    const fileInput = document.getElementById('photoInput');
    const preview = document.getElementById('photoPreviews');
    
    // Клик по области загрузки
    uploadArea.addEventListener('click', () => {
        fileInput.click();
    });
    
    // Drag and drop
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = '#667eea';
        uploadArea.style.background = '#f0f2ff';
    });
    
    uploadArea.addEventListener('dragleave', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = '#e9ecef';
        uploadArea.style.background = '#f8f9fa';
    });
    
    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = '#e9ecef';
        uploadArea.style.background = '#f8f9fa';
        
        const files = e.dataTransfer.files;
        handleFiles(files);
    });
    
    // Выбор файлов
    fileInput.addEventListener('change', (e) => {
        handleFiles(e.target.files);
    });
}

// Обработка файлов
function handleFiles(files) {
    Array.from(files).forEach(file => {
        if (file.type.startsWith('image/')) {
            if (uploadedPhotos.length >= 10) {
                showNotification('Максимум 10 фотографий', 'error');
                return;
            }
            
            if (file.size > 5 * 1024 * 1024) {
                showNotification('Файл слишком большой (максимум 5 МБ)', 'error');
                return;
            }
            
            const reader = new FileReader();
            reader.onload = (e) => {
                addPhotoPreview(e.target.result, file.name);
            };
            reader.readAsDataURL(file);
        }
    });
}

// Добавление превью фотографии
function addPhotoPreview(src, filename) {
    const preview = document.getElementById('photoPreviews');
    const photoItem = document.createElement('div');
    photoItem.className = 'photo-item';
    photoItem.innerHTML = `
        <img src="${src}" alt="${filename}">
        <button class="remove-photo" onclick="removePhoto(this)">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    preview.appendChild(photoItem);
    uploadedPhotos.push({ src, filename });
}

// Удаление фотографии
function removePhoto(button) {
    const photoItem = button.parentElement;
    const index = Array.from(photoItem.parentElement.children).indexOf(photoItem);
    
    uploadedPhotos.splice(index, 1);
    photoItem.remove();
}

// Настройка счетчика символов
function setupCharCounter() {
    const textarea = document.getElementById('description');
    const counter = document.getElementById('charCount');
    
    textarea.addEventListener('input', () => {
        const length = textarea.value.length;
        counter.textContent = length;
        
        if (length > 1800) {
            counter.style.color = '#f44336';
        } else if (length > 1500) {
            counter.style.color = '#ff9800';
        } else {
            counter.style.color = '#666';
        }
    });
}

// Настройка зависимых полей
function setupDependentFields() {
    // Модели в зависимости от марки
    const brandModels = {
        toyota: ['Camry', 'Corolla', 'RAV4', 'Highlander', 'Land Cruiser', 'Prado', 'Hilux', 'Fortuner'],
        bmw: ['X3', 'X5', 'X7', '3 Series', '5 Series', '7 Series', 'X1', 'X6'],
        mercedes: ['C-Class', 'E-Class', 'S-Class', 'GLC', 'GLE', 'GLS', 'A-Class', 'CLA'],
        audi: ['A4', 'A6', 'Q5', 'Q7', 'A3', 'Q3', 'Q8', 'RS'],
        lexus: ['RX', 'NX', 'ES', 'LS', 'GX', 'LX', 'IS', 'GS'],
        volkswagen: ['Passat', 'Tiguan', 'Touareg', 'Golf', 'Polo', 'Jetta', 'Arteon', 'ID.4'],
        honda: ['CR-V', 'Pilot', 'Accord', 'Civic', 'HR-V', 'Odyssey', 'Passport', 'Ridgeline'],
        nissan: ['Qashqai', 'X-Trail', 'Murano', 'Altima', 'Sentra', 'Rogue', 'Pathfinder', 'Frontier'],
        hyundai: ['Tucson', 'Santa Fe', 'Sonata', 'Elantra', 'Kona', 'Palisade', 'Venue', 'Staria'],
        kia: ['Sportage', 'Sorento', 'Optima', 'Rio', 'Stinger', 'Telluride', 'Seltos', 'Carnival']
    };
    
    window.updateModels = function(brand) {
        const modelSelect = document.getElementById('model');
        modelSelect.innerHTML = '<option value="">Выберите модель</option>';
        
        if (brandModels[brand]) {
            brandModels[brand].forEach(model => {
                const option = document.createElement('option');
                option.value = model.toLowerCase().replace(' ', '_');
                option.textContent = model;
                modelSelect.appendChild(option);
            });
            modelSelect.disabled = false;
        } else {
            modelSelect.disabled = true;
        }
    };
}

// Форматирование цены
function formatPrice(input) {
    const cursorPosition = input.selectionStart;
    let value = input.value.replace(/[^\d]/g, '');
    
    if (value === '') {
        return;
    }
    
    const numericValue = parseInt(value) || 0;
    const formatted = new Intl.NumberFormat('ru-RU').format(numericValue);
    
    input.value = formatted;
    
    const newCursorPosition = cursorPosition + (formatted.length - input.value.length);
    input.setSelectionRange(newCursorPosition, newCursorPosition);
}

// Форматирование пробега
function formatMileage(input) {
    const cursorPosition = input.selectionStart;
    let value = input.value.replace(/[^\d]/g, '');
    
    if (value === '') {
        return;
    }
    
    const numericValue = parseInt(value) || 0;
    const formatted = new Intl.NumberFormat('ru-RU').format(numericValue);
    
    input.value = formatted;
    
    const newCursorPosition = cursorPosition + (formatted.length - input.value.length);
    input.setSelectionRange(newCursorPosition, newCursorPosition);
}

// Форматирование телефона
function formatPhone(input) {
    let value = input.value.replace(/\D/g, '');
    
    if (value.length > 0) {
        if (value.length <= 3) {
            value = '+7 ' + value;
        } else if (value.length <= 6) {
            value = '+7 ' + value.slice(0, 3) + ' ' + value.slice(3);
        } else if (value.length <= 8) {
            value = '+7 ' + value.slice(0, 3) + ' ' + value.slice(3, 6) + ' ' + value.slice(6);
        } else {
            value = '+7 ' + value.slice(0, 3) + ' ' + value.slice(3, 6) + ' ' + value.slice(6, 8) + ' ' + value.slice(8, 10);
        }
    }
    
    input.value = value;
}

// Показ уведомлений
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Обработка отправки формы
document.getElementById('addCarForm').addEventListener('submit', function(e) {
    e.preventDefault();
    submitForm();
});

// Отправка формы
function submitForm() {
    const submitButton = document.querySelector('button[type="submit"]');
    const originalText = submitButton.innerHTML;
    
    // Показ индикатора загрузки
    submitButton.innerHTML = '<div class="loading"></div> Отправка...';
    submitButton.disabled = true;
    
    // Сбор данных формы
    const formData = new FormData(document.getElementById('addCarForm'));
    formData.append('seller_type', sellerType);
    formData.append('photos', JSON.stringify(uploadedPhotos));
    
    // Имитация отправки (замените на реальный API)
    setTimeout(() => {
        showNotification('Объявление успешно размещено!', 'success');
        
        // Сброс формы
        document.getElementById('addCarForm').reset();
        uploadedPhotos = [];
        document.getElementById('photoPreviews').innerHTML = '';
        currentStep = 1;
        updateProgressBar();
        showCurrentStep();
        
        // Возврат к выбору типа продавца
        setTimeout(() => {
            changeSellerType();
        }, 2000);
        
        // Восстановление кнопки
        submitButton.innerHTML = originalText;
        submitButton.disabled = false;
    }, 2000);
}

// Очистка тестовых значений
function clearTestValues() {
    const priceInput = document.getElementById('price');
    const mileageInput = document.getElementById('mileage');
    
    if (priceInput && (priceInput.value === '53' || priceInput.value === '0')) {
        priceInput.value = '';
    }
    
    if (mileageInput && (mileageInput.value === '543' || mileageInput.value === '0')) {
        mileageInput.value = '';
    }
}

// Глобальные функции для HTML
window.nextStep = nextStep;
window.prevStep = prevStep;
window.removePhoto = removePhoto;
window.changeSellerType = changeSellerType; 