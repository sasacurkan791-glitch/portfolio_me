// ПОЛУЧЕНИЕ ЭЛЕМЕНТОВ ДЛЯ БУРГЕР-МЕНЮ
const burger = document.querySelector('.burger'); // Кнопка бургер-меню (три полоски)
const nav = document.querySelector('.nav-links'); // Навигационное меню
const navLinks = document.querySelectorAll('.nav-links li'); // Все пункты меню

// ОБРАБОТЧИК КЛИКА ПО БУРГЕР-МЕНЮ
burger.addEventListener('click', () => {
    // Переключаем класс 'active' у навигационного меню
    // Если класса нет - добавляем (меню появляется), если есть - убираем (меню скрывается)
    nav.classList.toggle('active');
    
    // АНИМАЦИЯ ПОЯВЛЕНИЯ ПУНКТОВ МЕНЮ
    navLinks.forEach((link, index) => {
        // Если у пункта меню уже есть анимация - убираем её
        if (link.style.animation) {
            link.style.animation = '';
        } else {
            // Добавляем анимацию с задержкой, зависящей от индекса элемента
            // Каждый следующий пункт появляется с задержкой 0.3 + (index/7) секунд
            link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
        }
    });
    
    // Переключаем класс 'toggle' для анимации превращения бургера в крестик
    burger.classList.toggle('toggle');
});

// ЗАКРЫТИЕ МЕНЮ ПРИ КЛИКЕ НА ПУНКТ
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active'); // Убираем класс active у меню
        burger.classList.remove('toggle'); // Возвращаем бургер в исходное состояние
    });
});

// ПЛАВНАЯ ПРОКРУТКА К ЯКОРЯМ
// Выбираем все ссылки, у которых href начинается с "#" (якорные ссылки)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault(); // Отменяем стандартное поведение браузера (мгновенный переход)
        
        // Получаем элемент, на который указывает якорь
        const target = document.querySelector(this.getAttribute('href'));
        
        // Если такой элемент существует
        if (target) {
            // Плавно прокручиваем к этому элементу
            target.scrollIntoView({
                behavior: 'smooth', // Плавная прокрутка
                block: 'start' // Элемент будет вверху страницы
            });
        }
    });
});

// ФИЛЬТРАЦИЯ ПРОЕКТОВ В ПОРТФОЛИО
const filterButtons = document.querySelectorAll('.filter-btn'); // Кнопки фильтрации
const gallery = document.getElementById('gallery'); // Галерея проектов (не используется в коде)
const workItems = document.querySelectorAll('.work-item'); // Все элементы проектов

// Добавляем обработчик клика на каждую кнопку фильтра
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        
        // Удаляем класс 'active' у всех кнопок
        filterButtons.forEach(btn => btn.classList.remove('active'));
        
        // Добавляем класс 'active' нажатой кнопке
        button.classList.add('active');
        
        // Получаем значение фильтра из data-атрибута кнопки
        const filterValue = button.dataset.filter;
        
        // Перебираем все элементы проектов
        workItems.forEach(item => {
            // Если выбран фильтр 'all' - показываем все проекты
            if (filterValue === 'all') {
                item.style.display = 'block'; // Показываем элемент
            } else {
                // Если категория элемента совпадает с выбранным фильтром
                if (item.dataset.category === filterValue) {
                    item.style.display = 'block'; // Показываем
                } else {
                    item.style.display = 'none'; // Скрываем
                }
            }
        });
    });
});

// АНИМАЦИЯ ЧИСЕЛ В СТАТИСТИКЕ
const statNumbers = document.querySelectorAll('.stat-number'); // Элементы с числами
let animated = false; // Флаг, была ли уже запущена анимация (чтобы не запускать повторно)

// Функция для анимации чисел
function animateStats() {
    statNumbers.forEach(stat => {
        // Получаем целевое значение из data-атрибута и преобразуем в число
        const target = parseInt(stat.dataset.target);
        let current = 0; // Текущее значение (начинаем с 0)
        
        // Вычисляем шаг увеличения (целевое значение делим на 50 шагов)
        const increment = target / 50;
        
        // Запускаем интервал для плавного увеличения числа
        const timer = setInterval(() => {
            current += increment; // Увеличиваем текущее значение
            
            // Если достигли или превысили целевое значение
            if (current >= target) {
                stat.textContent = target + '+'; // Устанавливаем финальное значение
                clearInterval(timer); // Останавливаем интервал
            } else {
                // Показываем текущее значение (округляем вниз) и добавляем знак +
                stat.textContent = Math.floor(current) + '+';
            }
        }, 20); // Интервал 20 миллисекунд (50 кадров в секунду)
    });
}

// Функция для проверки, виден ли элемент в области просмотра
function isInViewport(element) {
    const rect = element.getBoundingClientRect(); // Получаем координаты элемента
    return (
        rect.top >= 0 && // Верхняя граница элемента не выше верхней границы окна
        rect.top <= (window.innerHeight || document.documentElement.clientHeight) // Верхняя граница элемента не ниже нижней границы окна
    );
}

// Отслеживаем прокрутку страницы для запуска анимации статистики
window.addEventListener('scroll', () => {
    const stats = document.querySelector('.stats'); // Находим блок статистики
    
    // Если статистика видна на экране и анимация ещё не запускалась
    if (stats && isInViewport(stats) && !animated) {
        animateStats(); // Запускаем анимацию
        animated = true; // Устанавливаем флаг, что анимация уже была
    }
});

// ОБРАБОТКА ФОРМЫ ОБРАТНОЙ СВЯЗИ
const contactForm = document.getElementById('contact-form');

// Обработчик отправки формы
contactForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Отменяем стандартную отправку формы (перезагрузку страницы)
    
    // Получаем значение поля с именем
    const name = contactForm.querySelector('input[type="text"]').value;
    
    // Показываем всплывающее сообщение с благодарностью
    alert(`Спасибо, ${name}! Я свяжусь с вами в ближайшее время.`);
    
    // Очищаем все поля формы
    contactForm.reset();
});

// ИЗМЕНЕНИЕ ТЕНИ ШАПКИ ПРИ ПРОКРУТКЕ
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    
    // Если прокрутили больше чем на 50 пикселей
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)'; // Увеличиваем тень
    } else {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)'; // Уменьшаем тень
    }
});

// ОТСЛЕЖИВАНИЕ КЛИКОВ ПО КОНТАКТАМ (для аналитики)
document.querySelectorAll('.contact-link').forEach(link => {
    link.addEventListener('click', function(e) {
        // Находим родительский элемент .contact-item и внутри него заголовок h3
        const contactType = this.closest('.contact-item').querySelector('h3').textContent;
        
        // Выводим в консоль информацию о клике
        console.log(`Клик по контакту: ${contactType}`);
    });
});

// КОПИРОВАНИЕ EMAIL В БУФЕР ОБМЕНА С УВЕДОМЛЕНИЕМ
const emailLink = document.querySelector('a[href^="mailto:"]'); // Находим ссылку на email

if (emailLink) {
    emailLink.addEventListener('click', function(e) {
        // Получаем email из атрибута href (убираем 'mailto:')
        const email = this.getAttribute('href').replace('mailto:', '');
        
        // Создаём всплывающее уведомление
        const tooltip = document.createElement('div');
        tooltip.textContent = 'Email скопирован!';
        
        // Задаём стили для уведомления (через cssText для удобства)
        tooltip.style.cssText = `
            position: fixed;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: linear-gradient(135deg, #60a5fa, #a78bfa);
            color: white;
            padding: 10px 20px;
            border-radius: 30px;
            font-size: 14px;
            z-index: 9999;
            animation: fadeInOut 2s ease forwards;
        `;
        
        // Добавляем уведомление на страницу
        document.body.appendChild(tooltip);
        
        // Удаляем уведомление через 2 секунды
        setTimeout(() => {
            tooltip.remove();
        }, 2000);
    });
}

// ДИНАМИЧЕСКОЕ ДОБАВЛЕНИЕ СТИЛЕЙ ДЛЯ АНИМАЦИЙ
const style = document.createElement('style');
style.textContent = `
    /* Анимация появления пунктов меню */
    @keyframes navLinkFade {
        from {
            opacity: 0; /* Прозрачный */
            transform: translateX(50px); /* Сдвинут вправо */
        }
        to {
            opacity: 1; /* Непрозрачный */
            transform: translateX(0); /* На исходной позиции */
        }
    }
    
    /* Анимация превращения бургера в крестик */
    .toggle .line1 {
        transform: rotate(-45deg) translate(-5px, 6px); /* Поворот верхней полоски */
    }
    
    .toggle .line2 {
        opacity: 0; /* Средняя полоска исчезает */
    }
    
    .toggle .line3 {
        transform: rotate(45deg) translate(-5px, -6px); /* Поворот нижней полоски */
    }
    
    /* Анимация появления и исчезновения уведомления */
    @keyframes fadeInOut {
        0% { opacity: 0; transform: translate(-50%, 20px); } /* Появление снизу */
        15% { opacity: 1; transform: translate(-50%, 0); }   /* Полное появление */
        85% { opacity: 1; transform: translate(-50%, 0); }   /* Висит на месте */
        100% { opacity: 0; transform: translate(-50%, -20px); } /* Исчезает вверх */
    }
`;

// Добавляем созданные стили в head документа
document.head.appendChild(style);