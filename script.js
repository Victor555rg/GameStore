// Данные товаров
const products = [
    // Funtime - Валюта
    { id: 1, server: 'funtime', category: 'currency', name: 'Валюта - 10,000,000', price: 99, icon: 'fas fa-coins', description: 'Основная валюта сервера Funtime', stock: 'В наличии 5', rating: 4.9 },
    { id: 2, server: 'funtime', category: 'currency', name: 'Валюта - 500,000,000', price: 1299, icon: 'fas fa-coins', description: 'Большой пакет валюты для продвинутых игроков', stock: 'В наличии 1', rating: 4.8 },
    { id: 3, server: 'funtime', category: 'currency', name: 'Валюта - 1,000,000,000', price: 2499, icon: 'fas fa-coins', description: 'Максимальный пакет для профессионалов', stock: 'В наличии 2', rating: 4.9 },
    
    // Funtime - Аккаунты
    { id: 4, server: 'funtime', category: 'accounts', name: 'Аккаунт Князь', price: 799, icon: 'fas fa-crown', description: 'Аккаунт с премиум статусом и бонусами', stock: 'Осталось 3', rating: 4.7 },
    { id: 5, server: 'funtime', category: 'accounts', name: 'Аккаунт Принц', price: 699, icon: 'fas fa-gem', description: 'Принц аккаунт с эксклюзивными привилегиями', stock: 'Осталось 1', rating: 4.9 },
    
    // HolyWorld - Валюта
    { id: 6, server: 'holyworld', category: 'currency', name: 'Валюта - 500,000', price: 2, icon: 'fas fa-coins', description: 'Основная валюта сервера HolyWorld', stock: 'В наличии 15', rating: 4.8 },
    { id: 7, server: 'holyworld', category: 'currency', name: 'Валюта - 20,000,000', price: 49, icon: 'fas fa-coins', description: 'Крупная сумма для серьезных сделок', stock: 'В наличии 15', rating: 4.9 },
    
    // HolyWorld - Услуги
    { id: 8, server: 'holyworld', category: 'services', name: 'Буст прокачки', price: 899, icon: 'fas fa-chart-line', description: 'Быстрая прокачка до максимального уровня', stock: 'В наличии 2', rating: 4.6 },
    { id: 9, server: 'holyworld', category: 'services', name: 'Прохождение квестов', price: 299, icon: 'fas fa-tasks', description: 'Прохождение сложных квестов', stock: 'В наличии 2', rating: 4.7 },
    
    // ReallyWorld - Валюта
    { id: 10, server: 'reallyworld', category: 'currency', name: 'Валюта - 2,000,000', price: 599, icon: 'fas fa-coins', description: 'Основная валюта сервера ReallyWorld', stock: 'В наличии 2', rating: 4.8 },
    { id: 11, server: 'reallyworld', category: 'currency', name: 'Валюта - 10,000,000', price: 2799, icon: 'fas fa-coins', description: 'Огромный запас валюты', stock: 'В наличии 2', rating: 4.9 },
    
    // ReallyWorld - Предметы
    { id: 12, server: 'reallyworld', category: 'items', name: 'Пвп сет с пасхой', price: 1299, icon: 'fas fa-sword', description: 'Мощное оружие для PvP', stock: 'Осталось 2', rating: 4.9 },
    { id: 13, server: 'reallyworld', category: 'items', name: 'Набор зелий', price: 299, icon: 'fas fa-flask', description: 'Набор из 10 зелий лечения', stock: 'В наличии 4', rating: 4.5 },
    
    // ReallyWorld - Услуги
    { id: 14, server: 'reallyworld', category: 'services', name: 'Защита базы', price: 799, icon: 'fas fa-shield-alt', description: 'Услуги защиты вашей базы на неделю', stock: 'В наличии 1', rating: 4.7 }
];

// Система платежей
const paymentMethods = {     
    sber: {
        name: 'Сбербанк',
        icon: 'fas fa-university',
        instructions: 'Переведите на карту Сбербанка',
        details: '2202 2063 6400 8602',
        type: 'card'
    },      
    ton: {
        name: 'TON',
        icon: 'fas fa-coins',
        instructions: 'Переведите TON на кошелек',
        details: 'UQDPJbNyoKk2TkDKLC8ubTG_PIGe40jinl8WTLVYdp0lx8pZ',
        type: 'crypto'
    }
};

let cart = [];
let currentCategory = 'all';
let currentPaymentMethod = null;

// Инициализация
document.addEventListener('DOMContentLoaded', function() {
    displayProducts();
    updateCartCount();
});

// Отображение товаров
function displayProducts() {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';

    const filteredProducts = products.filter(product => {
        if (currentCategory === 'all') return true;
        return product.category === currentCategory;
    });

    filteredProducts.forEach(product => {
        const productCard = `
            <div class="product-card" data-server="${product.server}">
                <div class="product-badge">${getServerName(product.server)}</div>
                <div class="product-icon">
                    <i class="${product.icon}"></i>
                </div>
                <h4>${product.name}</h4>
                <p>${product.description}</p>
                <div class="product-price">${product.price} ₽</div>
                <div class="product-meta">
                    <span class="product-stock">${product.stock}</span>
                    <span class="product-rating">
                        <i class="fas fa-star"></i> ${product.rating}
                    </span>
                </div>
                <button class="btn btn-primary btn-block" onclick="addToCart(${product.id})">
                    <i class="fas fa-cart-plus"></i> В корзину
                </button>
            </div>
        `;
        grid.innerHTML += productCard;
    });
}

// Смена категории
function showCategory(category) {
    currentCategory = category;
    
    document.querySelectorAll('.category-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    event.target.classList.add('active');
    
    displayProducts();
}

// Получение названия сервера
function getServerName(server) {
    const names = {
        'funtime': 'Funtime',
        'holyworld': 'HolyWorld',
        'reallyworld': 'ReallyWorld'
    };
    return names[server] || server;
}

// Корзина
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    cart.push(product);
    updateCartCount();
    updateCartDisplay();
    showNotification(`Товар "${product.name}" добавлен в корзину!`, 'success');
}

function updateCartCount() {
    document.querySelector('.cart-count').textContent = cart.length;
}

function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    cartItems.innerHTML = '';
    let total = 0;
    
    cart.forEach((item, index) => {
        total += item.price;
        cartItems.innerHTML += `
            <div class="cart-item">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${item.price} ₽</div>
                </div>
                <button class="btn btn-outline" onclick="removeFromCart(${index})" style="padding: 5px 10px;">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    });
    
    cartTotal.textContent = total + ' ₽';
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartCount();
    updateCartDisplay();
}

function toggleCart() {
    document.getElementById('cartSidebar').classList.toggle('active');
}

// Оформление заказа с системой оплаты
function checkout() {
    if (cart.length === 0) {
        showNotification('Корзина пуста!', 'warning');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    const orderId = 'GM' + Date.now().toString().slice(-6);
    
    showPaymentMethods(total, orderId);
}

// Показ способов оплаты
function showPaymentMethods(total, orderId) {
    let paymentMethodsHTML = '';
    
    Object.entries(paymentMethods).forEach(([key, method]) => {
        paymentMethodsHTML += `
            <div class="payment-method" onclick="selectPaymentMethod('${key}')">
                <div class="payment-icon">
                    <i class="${method.icon}"></i>
                </div>
                <div class="payment-name">${method.name}</div>
            </div>
        `;
    });
    
    const paymentModal = `
        <div class="modal-header">
            <h2><i class="fas fa-credit-card"></i> Выберите способ оплаты</h2>
            <button class="modal-close" onclick="closeModal()">&times;</button>
        </div>
        <div style="text-align: center;">
            <h3>Сумма к оплате: <strong>${total} ₽</strong></h3>
            <p>Заказ #${orderId}</p>
            
            <div class="payment-methods">
                ${paymentMethodsHTML}
            </div>
            
            <div id="paymentInstructions" style="display: none; margin-top: 20px;">
                <!-- Инструкции по оплате будут здесь -->
            </div>
            
            <button class="btn btn-primary btn-block" onclick="processPayment(${total}, '${orderId}')" 
                    style="margin-top: 20px; display: none;" id="payButton">
                <i class="fas fa-check"></i> Перейти к оплате
            </button>
        </div>
    `;
    
    openModal(paymentModal);
}

// Выбор способа оплаты
function selectPaymentMethod(method) {
    currentPaymentMethod = method;
    
    // Сбрасываем выделение
    document.querySelectorAll('.payment-method').forEach(el => {
        el.classList.remove('active');
    });
    
    // Выделяем выбранный метод
    event.target.closest('.payment-method').classList.add('active');
    
    const payment = paymentMethods[method];
    const instructions = `
        <div class="payment-details">
            <h4>${payment.instructions}</h4>
            <div class="payment-address" id="paymentAddress">
                ${payment.details}
            </div>
            <button class="copy-btn" onclick="copyToClipboard('${payment.details}')">
                <i class="fas fa-copy"></i> Скопировать
            </button>
            <p style="margin-top: 10px; font-size: 14px; color: #666;">
                После оплаты нажмите "Я оплатил" в чате с поддержкой
            </p>
        </div>
    `;
    
    document.getElementById('paymentInstructions').innerHTML = instructions;
    document.getElementById('paymentInstructions').style.display = 'block';
    document.getElementById('payButton').style.display = 'block';
}

// Копирование в буфер обмена
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification('Скопировано в буфер обмена!', 'success');
    });
}

// Обработка платежа
function processPayment(total, orderId) {
    if (!currentPaymentMethod) {
        showNotification('Выберите способ оплаты!', 'warning');
        return;
    }
    
    closeModal();
    showNotification(`Инструкции по оплате отправлены! Сумма: ${total} ₽`, 'info');
    
    // Очищаем корзину
    cart = [];
    updateCartCount();
    updateCartDisplay();
    
    // Открываем чат с поддержкой
    setTimeout(() => {
        openSupportChat(orderId, total, currentPaymentMethod);
    }, 2000);
}

// Чат с поддержкой
function openSupportChat(orderId, total, paymentMethod) {
    const chatContainer = document.getElementById('chatContainer');
    const chatMessages = document.getElementById('chatMessages');
    const payment = paymentMethods[paymentMethod];
    
    chatMessages.innerHTML = `
        <div class="message message-support">
            Здравствуйте! Вижу ваш заказ #${orderId} на сумму ${total} ₽.
        </div>
        <div class="message message-support">
            Вы выбрали оплату через ${payment.name}. Реквизиты для оплаты:<br>
            <strong>${payment.details}</strong><br>
            Сумма: <strong>${total} ₽</strong><br>
            Комментарий: <strong>${orderId}</strong>
        </div>
        <div class="message message-support">
            После оплаты нажмите кнопку "Я оплатил" ниже 👇
        </div>
    `;
    
    // Добавляем кнопку "Я оплатил"
    setTimeout(() => {
        chatMessages.innerHTML += `
            <div style="text-align: center; margin: 10px 0;">
                <button class="btn btn-primary" onclick="confirmPayment('${orderId}', ${total})" 
                        style="padding: 10px 20px; font-size: 14px;">
                    <i class="fas fa-check-circle"></i> Я оплатил
                </button>
            </div>
        `;
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 1000);
    
    chatContainer.classList.add('active');
}

function confirmPayment(orderId, total) {
    const chatMessages = document.getElementById('chatMessages');
    
    chatMessages.innerHTML += `
        <div class="message message-user">
            Я оплатил заказ #${orderId}
        </div>
    `;
    
    setTimeout(() => {
        chatMessages.innerHTML += `
            <div class="message message-support">
                Отлично! Проверяю оплату... ✅
            </div>
            <div class="message message-support">
                Оплата подтверждена! Начинаю доставку вашего заказа. Обычно это занимает 5-15 минут.
            </div>
            <div class="message message-support">
                Для ускорения доставки, укажите ваш игровой никнейм и сервер.
            </div>
        `;
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 2000);
}

function closeChat() {
    document.getElementById('chatContainer').classList.remove('active');
}

function sendMessage() {
    const chatInput = document.getElementById('chatInput');
    const chatMessages = document.getElementById('chatMessages');
    const message = chatInput.value.trim();
    
    if (message === '') return;
    
    chatMessages.innerHTML += `
        <div class="message message-user">
            ${message}
        </div>
    `;
    
    chatInput.value = '';
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Имитация ответа поддержки
    setTimeout(() => {
        const responses = [
            "Напишите вас Никнейм и анархию!"
            "Понял вас. Проверяю статус доставки...",
            "Ваш заказ уже в процессе доставки!",
            "Можете предоставить ваш игровой никнейм?",
            "Спасибо за ожидание! Доставка почти завершена.",
            "Для ускорения можете перезайти на сервер."
        ];
        
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        
        chatMessages.innerHTML += `
            <div class="message message-support">
                ${randomResponse}
            </div>
        `;
        
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 1000 + Math.random() * 2000);
}

// Отправка сообщения по Enter
document.getElementById('chatInput')?.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// Модальные окна
function openModal(content) {
    document.getElementById('modalContent').innerHTML = content;
    document.getElementById('modalOverlay').classList.add('active');
}

function closeModal() {
    document.getElementById('modalOverlay').classList.remove('active');
    currentPaymentMethod = null;
}

// Отзывы
function openReviews() {
    document.getElementById('reviews').scrollIntoView({ behavior: 'smooth' });
}

function openAddReview() {
    const reviewForm = `
        <div class="modal-header">
            <h2><i class="fas fa-pen"></i> Оставить отзыв</h2>
            <button class="modal-close" onclick="closeModal()">&times;</button>
        </div>
        <form onsubmit="submitReview(event)">
            <div class="form-group">
                <label for="reviewName">Ваше имя</label>
                <input type="text" id="reviewName" class="form-control" required>
            </div>
            <div class="form-group">
                <label for="reviewRating">Оценка</label>
                <select id="reviewRating" class="form-control" required>
                    <option value="">Выберите оценку</option>
                    <option value="5">★★★★★ Отлично</option>
                    <option value="4">★★★★☆ Хорошо</option>
                    <option value="3">★★★☆☆ Удовлетворительно</option>
                    <option value="2">★★☆☆☆ Плохо</option>
                    <option value="1">★☆☆☆☆ Очень плохо</option>
                </select>
            </div>
            <div class="form-group">
                <label for="reviewText">Текст отзыва</label>
                <textarea id="reviewText" class="form-control" placeholder="Расскажите о вашем опыте..." required></textarea>
            </div>
            <button type="submit" class="btn btn-primary btn-block">
                <i class="fas fa-paper-plane"></i> Отправить отзыв
            </button>
        </form>
    `;
    openModal(reviewForm);
}

function submitReview(event) {
    event.preventDefault();
    showNotification('Спасибо за ваш отзыв! Он будет опубликован после проверки.', 'success');
    closeModal();
}

// Поддержка
function openSupport() {
    const supportForm = `
        <div class="modal-header">
            <h2><i class="fas fa-headset"></i> Служба поддержки</h2>
            <button class="modal-close" onclick="closeModal()">&times;</button>
        </div>
        <div style="margin-bottom: 20px;">
            <p>Выберите удобный способ связи:</p>
            <div style="display: flex; gap: 10px; margin-top: 15px; flex-wrap: wrap;">
                <button class="btn btn-outline" onclick="contactSupport('telegram')">
                    <i class="fab fa-telegram"></i> Telegram
                </button>
                <button class="btn btn-outline" onclick="contactSupport('email')">
                    <i class="fas fa-envelope"></i> Email
                </button>
                <button class="btn btn-outline" onclick="contactSupport('chat')">
                    <i class="fas fa-comments"></i> Чат
                </button>
            </div>
        </div>
        <form onsubmit="submitSupportRequest(event)">
            <div class="form-group">
                <label for="supportName">Ваше имя</label>
                <input type="text" id="supportName" class="form-control" required>
            </div>
            <div class="form-group">
                <label for="supportEmail">Email для ответа</label>
                <input type="email" id="supportEmail" class="form-control" required>
            </div>
            <div class="form-group">
                <label for="supportTopic">Тема обращения</label>
                <select id="supportTopic" class="form-control" required>
                    <option value="">Выберите тему</option>
                    <option value="problem">Проблема с заказом</option>
                    <option value="refund">Возврат средств</option>
                    <option value="technical">Техническая проблема</option>
                    <option value="other">Другое</option>
                </select>
            </div>
            <div class="form-group">
                <label for="supportMessage">Сообщение</label>
                <textarea id="supportMessage" class="form-control" placeholder="Опишите вашу проблему подробно..." required></textarea>
            </div>
            <button type="submit" class="btn btn-primary btn-block">
                <i class="fas fa-paper-plane"></i> Отправить запрос
            </button>
        </form>
        <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #eee;">
            <h4>Контакты поддержки:</h4>
            <p><i class="fas fa-envelope"></i> support@gamemarket.ru</p>
            <p><i class="fab fa-telegram"></i> @gamemarket_support</p>
            <p><i class="fas fa-phone"></i> +7 (999) 123-45-67</p>
        </div>
    `;
    openModal(supportForm);
}

function contactSupport(method) {
    const methods = {
        'telegram': 'Telegram: @gamemarket_support',
        'email': 'Email: support@gamemarket.ru',
        'chat': 'Онлайн-чат (доступен с 9:00 до 21:00)'
    };
    showNotification(`Свяжитесь с нами через: ${methods[method]}`, 'info');
    closeModal();
}

function submitSupportRequest(event) {
    event.preventDefault();
    showNotification('Ваш запрос отправлен! Мы ответим в течение 24 часов.', 'success');
    closeModal();
}

// Логин
function openLogin() {
    const loginForm = `
        <div class="modal-header">
            <h2><i class="fas fa-user"></i> Вход в аккаунт</h2>
            <button class="modal-close" onclick="closeModal()">&times;</button>
        </div>
        <form onsubmit="handleLogin(event)">
            <div class="form-group">
                <label for="loginEmail">Email</label>
                <input type="email" id="loginEmail" class="form-control" required>
            </div>
            <div class="form-group">
                <label for="loginPassword">Пароль</label>
                <input type="password" id="loginPassword" class="form-control" required>
            </div>
            <button type="submit" class="btn btn-primary btn-block">
                <i class="fas fa-sign-in-alt"></i> Войти
            </button>
        </form>
        <div style="text-align: center; margin-top: 20px;">
            <p>Нет аккаунта? <a href="#" onclick="openRegister()" style="color: var(--primary);">Зарегистрироваться</a></p>
        </div>
    `;
    openModal(loginForm);
}

function openRegister() {
    const registerForm = `
        <div class="modal-header">
            <h2><i class="fas fa-user-plus"></i> Регистрация</h2>
            <button class="modal-close" onclick="closeModal()">&times;</button>
        </div>
        <form onsubmit="handleRegister(event)">
            <div class="form-group">
                <label for="regName">Имя</label>
                <input type="text" id="regName" class="form-control" required>
            </div>
            <div class="form-group">
                <label for="regEmail">Email</label>
                <input type="email" id="regEmail" class="form-control" required>
            </div>
            <div class="form-group">
                <label for="regPassword">Пароль</label>
                <input type="password" id="regPassword" class="form-control" required>
            </div>
            <div class="form-group">
                <label for="regConfirmPassword">Подтвердите пароль</label>
                <input type="password" id="regConfirmPassword" class="form-control" required>
            </div>
            <button type="submit" class="btn btn-primary btn-block">
                <i class="fas fa-user-plus"></i> Зарегистрироваться
            </button>
        </form>
    `;
    openModal(registerForm);
}

function handleLogin(event) {
    event.preventDefault();
    showNotification('Вход выполнен успешно!', 'success');
    closeModal();
}

function handleRegister(event) {
    event.preventDefault();
    showNotification('Регистрация завершена! Проверьте вашу почту.', 'success');
    closeModal();
}

// Уведомления
function showNotification(message, type = 'info') {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.className = 'notification show';
    
    if (type === 'success') {
        notification.style.background = '#4CAF50';
        notification.style.color = 'white';
    } else if (type === 'warning') {
        notification.style.background = '#FF9800';
        notification.style.color = 'white';
    } else {
        notification.style.background = 'white';
        notification.style.color = '#333';
    }
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Закрытие модального окна при клике на overlay
document.getElementById('modalOverlay').addEventListener('click', function(e) {
    if (e.target === this) {
        closeModal();
    }
});