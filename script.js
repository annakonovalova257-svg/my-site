// ============================================================
// 1. ФРАЗЫ КОТИКА
// ============================================================
const catMessages = [
    'Мяу... Привет! Я звёздный кот 🐱✨',
    'Звёзды сегодня особенно яркие! 🌟',
    'Ты художник? Я тоже люблю рисовать! 🎨',
    'Мяу... Луна сегодня полная 🌙',
    'Космос — это бесконечное вдохновение ✨',
    'Хочешь, покажу тебе созвездие кота? 😸',
    'Ты молодец, что создаёшь красоту! 💫'
];

let currentMessage = 0;
let bubbleVisible = false;

function getCatMessage() {
    const msg = catMessages[currentMessage % catMessages.length];
    currentMessage++;
    return msg;
}

function toggleCatBubble() {
    const bubble = document.getElementById('catBubble');
    const msg = document.getElementById('catMessage');
    if (bubbleVisible) {
        bubble.classList.remove('visible');
        bubbleVisible = false;
    } else {
        msg.textContent = getCatMessage();
        bubble.classList.add('visible');
        bubbleVisible = true;
    }
}

function nextCatMessage() {
    const msg = document.getElementById('catMessage');
    msg.textContent = getCatMessage();
}

// Показываем котика через 2 секунды
setTimeout(() => { toggleCatBubble(); }, 2000);

// ============================================================
// 2. ПЕРЕКЛЮЧЕНИЕ ВКЛАДОК
// ============================================================

const buttons = document.querySelectorAll('.nav-links button');
const pages = {
    home: document.getElementById('page-home'),
    gallery: document.getElementById('page-gallery'),
    about: document.getElementById('page-about'),
    contact: document.getElementById('page-contact')
};

let currentPage = 'home';

function switchPage(pageId) {
    buttons.forEach(b => {
        b.classList.remove('active');
        if (b.dataset.page === pageId) b.classList.add('active');
    });
    Object.keys(pages).forEach(key => {
        pages[key].classList.toggle('active', key === pageId);
    });
    currentPage = pageId;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    drawBackground(pageId);
}

buttons.forEach(btn => {
    btn.addEventListener('click', function() {
        switchPage(this.dataset.page);
    });
});

// ============================================================
// 3. ФОН НА CANVAS
// ============================================================

const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let W, H;

function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
    drawBackground(currentPage);
}

const themes = {
    home: { bg: ['#0E1233', '#080A22'] },
    gallery: { bg: ['#1A0A2E', '#0D0618'] },
    about: { bg: ['#0A1A2E', '#050D1A'] },
    contact: { bg: ['#1A0A1A', '#0D050D'] }
};

function drawBackground(page) {
    const theme = themes[page] || themes.home;
    const grad = ctx.createRadialGradient(W * 0.5, H * 0.3, 0, W * 0.5, H * 0.3, W * 0.8);
    grad.addColorStop(0, theme.bg[0]);
    grad.addColorStop(1, theme.bg[1]);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
}

window.addEventListener('resize', resize);
window.addEventListener('load', () => {
    resize();
    drawBackground('home');
});

// ============================================================
// 4. ★★★ ВРАЩЕНИЕ ОБОДКА ПРИ СКРОЛЛЕ ★★★
// ============================================================

const moonRing = document.getElementById('moonRing');

function updateRingRotation() {
    if (!moonRing) return;
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const percent = maxScroll > 0 ? scrollY / maxScroll : 0;
    const angle = percent * 720; // 2 полных оборота
    moonRing.style.transform = `rotate(${angle}deg)`;
}

// Обновляем при скролле
window.addEventListener('scroll', updateRingRotation);

// Обновляем при изменении размера окна
window.addEventListener('resize', () => {
    setTimeout(updateRingRotation, 100);
});

// Обновляем при загрузке
window.addEventListener('load', () => {
    setTimeout(updateRingRotation, 200);
});

// ============================================================
// 5. ГЕНЕРАЦИЯ ПЕРЕДНИХ ЗВЁЗД (SPARKLE)
// ============================================================

const container = document.getElementById('starsForeground');
if (container) {
    const sparkleImages = ['✨', '⭐', '✦', '★'];
    for (let i = 0; i < 15; i++) {
        const el = document.createElement('div');
        el.className = 'sparkle-star';
        el.textContent = sparkleImages[i % sparkleImages.length];
        el.style.left = Math.random() * 95 + '%';
        el.style.top = Math.random() * 95 + '%';
        el.style.fontSize = (Math.random() * 20 + 12) + 'px';
        el.style.animationDelay = (Math.random() * 3) + 's';
        el.style.animationDuration = (Math.random() * 2 + 2) + 's';
        el.style.color = ['#FFD36F', '#FFE08A', '#fff', '#A7A9F5'][i % 4];
        container.appendChild(el);
    }
}

console.log('✨ Starlight Pack с прокруткой загружен!');