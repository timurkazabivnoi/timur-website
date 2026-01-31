// ===== 1. Переключение темы =====
const themeToggleBtn = document.getElementById('themeToggle');
const icon = themeToggleBtn ? themeToggleBtn.querySelector('i') : null;

if (themeToggleBtn && icon) {
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    }

    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        
        if (document.body.classList.contains('dark-theme')) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
            localStorage.setItem('theme', 'dark');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
            localStorage.setItem('theme', 'light');
        }
    });
}

// ===== 2. Обработка формы на странице контактов =====
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm && formMessage) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const contact = document.getElementById('contact').value.trim();
        const service = document.getElementById('service').value;
        const message = document.getElementById('message').value.trim();
        
        // Валидация
        if (!name || !contact || !message) {
            showMessage('Пожалуйста, заполните все обязательные поля!', 'error');
            return;
        }
        
        // Здесь будет отправка на сервер
        // Пока просто показываем успешное сообщение
        showMessage(`Спасибо, ${name}! Ваша заявка на "${getServiceName(service)}" отправлена. Я свяжусь с вами в течение дня.`, 'success');
        
        // Можно сохранить в localStorage для демонстрации
        const order = {
            name: name,
            contact: contact,
            service: service,
            message: message,
            date: new Date().toLocaleString()
        };
        
        saveOrder(order);
        contactForm.reset();
    });
}

function getServiceName(value) {
    const services = {
        'montage': 'Монтаж видео',
        'photoshop': 'Графика в Photoshop',
        'roblox': 'Игра/разработка в Roblox',
        'other': 'Другая услуга'
    };
    return services[value] || 'Услуга';
}

function saveOrder(order) {
    let orders = JSON.parse(localStorage.getItem('timur_orders') || '[]');
    orders.push(order);
    localStorage.setItem('timur_orders', JSON.stringify(orders));
    console.log('Заказ сохранен:', order);
}

function showMessage(text, type) {
    if (!formMessage) return;
    
    formMessage.textContent = text;
    formMessage.className = `message ${type}`;
    formMessage.style.display = 'block';
    
    // Прокручиваем к сообщению
    formMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    setTimeout(() => {
        formMessage.style.display = 'none';
    }, 7000);
}

// ===== 3. Обновление года в подвале =====
const currentYearElement = document.getElementById('currentYear');
if (currentYearElement) {
    currentYearElement.textContent = new Date().getFullYear();
}

// ===== 4. Анимация карточек при прокрутке =====
function animateOnScroll() {
    const cards = document.querySelectorAll('.skill-card, .work-card');
    cards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (cardTop < windowHeight - 100) {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }
    });
}

// Изначально скрываем карточки для анимации
document.querySelectorAll('.skill-card, .work-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
});

// Запускаем анимацию
window.addEventListener('scroll', animateOnScroll);
window.addEventListener('load', animateOnScroll);

// ===== 5. Подсветка активной страницы в навигации =====
function highlightCurrentPage() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const linkHref = link.getAttribute('href');
        
        if (linkHref === currentPage || 
            (currentPage === '' && linkHref === 'index.html') ||
            (linkHref === 'index.html' && currentPage.includes('index'))) {
            link.classList.add('active');
        }
    });
}

// Вызываем при загрузке страницы
window.addEventListener('load', highlightCurrentPage);

// ===== 6. Простая защита от спама =====
if (contactForm) {
    let submitTime = 0;
    
    contactForm.addEventListener('submit', function(e) {
        const now = Date.now();
        
        if (now - submitTime < 10000) { // 10 секунд между отправками
            e.preventDefault();
            showMessage('Пожалуйста, подождите 10 секунд перед следующей отправкой', 'error');
            return;
        }
        
        submitTime = now;
    });
}

// ===== 7. Плавная прокрутка для якорных ссылок =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        if (href === '#' || !href.startsWith('#') || href.startsWith('#!')) {
            return;
        }
        
        e.preventDefault();
        const targetElement = document.querySelector(href);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 100,
                behavior: 'smooth'
            });
        }
    });
});