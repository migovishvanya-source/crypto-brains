document.addEventListener('DOMContentLoaded', () => {
    console.log("Crypto Brains site loaded!");

    // Плавний скрол для посилань
    const links = document.querySelectorAll('nav a');
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Ефект появи карток
    const cards = document.querySelectorAll('.card');
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => {
        card.style.opacity = 0;
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.6s ease-out';
        observer.observe(card);
    });
});

// Відкриття модалки при кліку на кнопку "Приєднатися"
const authBtn = document.querySelector('.btn-main');
const modal = document.getElementById('auth-modal');
const closeModal = document.querySelector('.close-modal');

authBtn.onclick = () => modal.style.display = "block";
closeModal.onclick = () => modal.style.display = "none";

// Перемикання між Входом та Реєстрацією
function toggleAuth() {
    const login = document.getElementById('login-form');
    const signup = document.getElementById('signup-form');
    if (login.style.display === "none") {
        login.style.display = "block";
        signup.style.display = "none";
    } else {
        login.style.display = "none";
        signup.style.display = "block";
    }
}

// Функція обробки (імітація)
function handleAuth(type) {
    const email = type === 'login' ? document.getElementById('login-email').value : document.getElementById('reg-email').value;
    
    if (email) {
        alert(type === 'login' ? `Вітаємо, ${email}!` : "Аккаунт створено!");
        modal.style.display = "none";
        
        // Міняємо кнопку на "Вихід"
        authBtn.innerHTML = "Вийти";
        authBtn.onclick = () => location.reload(); // Простий вихід через перезавантаження
    } else {
        alert("Заповни поля, бро!");
    }
}

// Закриття при кліку поза вікном
window.onclick = (event) => {
    if (event.target == modal) modal.style.display = "none";
}

document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('auth-modal');
    const openBtn = document.getElementById('open-auth'); // Шукаємо по ID
    const closeBtn = document.querySelector('.close-modal');

    // Перевіряємо, чи кнопка взагалі існує в DOM
    if (openBtn) {
        openBtn.onclick = function(e) {
            e.preventDefault();
            modal.style.display = "block";
        };
    }

    if (closeBtn) {
        closeBtn.onclick = function() {
            modal.style.display = "none";
        };
    }

    // Закриття при кліку поза вікном
    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    };
});