const tg = window.Telegram?.WebApp;
if (tg) {
    tg.ready();      // сообщаем Telegram, что приложение загрузилось
    tg.expand();     // растягиваем окно на весь экран
}

const btn = document.getElementById('helloBtn');
btn.addEventListener('click', () => {
    if (tg) {
        tg.HapticFeedback.impactOccurred('light'); // лёгкая вибрация
    }
    btn.textContent = 'Привет, ' + (tg?.initDataUnsafe?.user?.first_name || 'друг') + '!';
});// --- Снежинки ---
const SNOWFLAKE_COUNT = 30;

for (let i = 0; i < SNOWFLAKE_COUNT; i++) {
    const flake = document.createElement('div');
    flake.className = 'snowflake';
    flake.textContent = '❄';

    // случайный размер, позиция, скорость
    const size = 10 + Math.random() * 20;          // от 10 до 30 пикселей
    flake.style.fontSize = size + 'px';
    flake.style.left = Math.random() * 100 + 'vw'; // случайная ширина экрана
    flake.style.animationDuration = (5 + Math.random() * 8) + 's'; // 5–13 сек падения
    flake.style.animationDelay = -Math.random() * 13 + 's';        // старт со смещением

    document.body.appendChild(flake);
}// --- Экран Upgrade ---
const mainScreen = document.getElementById('mainScreen');
const upgradeScreen = document.getElementById('upgradeScreen');
const wheel = document.getElementById('wheel');
const arrow = document.getElementById('arrow');
const spinBtn = document.getElementById('spinBtn');
const backBtn = document.getElementById('backBtn');
const resultEl = document.getElementById('result');

let chance = 25;      // текущий шанс (по умолчанию 25%)
let rotation = 0;     // суммарный поворот колеса
let spinning = false; // крутится ли колесо прямо сейчас

upgradeBtn.addEventListener('click', () => {
    mainScreen.classList.add('hidden');
    upgradeScreen.classList.remove('hidden');
    buildWheel();
});

backBtn.addEventListener('click', () => {
    upgradeScreen.classList.add('hidden');
    mainScreen.classList.remove('hidden');
});

// выбор шанса
document.querySelectorAll('.chance-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        if (spinning) return;
        document.querySelectorAll('.chance-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        chance = Number(btn.dataset.chance);
        buildWheel();
    });
});

// рисуем колесо: зелёный сектор = шанс, остальное — стекло
function buildWheel() {
    const deg = chance * 3.6; // 100% = 360 градусов
    wheel.style.background = 'conic-gradient(#2ecc71 0deg ' + deg + 'deg, rgba(255,255,255,0.15) ' + deg + 'deg 360deg)';
}

// вращение
spinBtn.addEventListener('click', () => {
    if (spinning) return;
    spinning = true;
    spinBtn.disabled = true;
    resultEl.textContent = '';
    if (tg) tg.HapticFeedback.impactOccurred('medium');

    // решаем судьбу заранее: победа с вероятностью chance
    const win = Math.random() * 100 < chance;
    const winDeg = chance * 3.6;

    // угол сектора, который должен встать под стрелку (стрелка сверху)
    const sectorAngle = win
        ? Math.random() * winDeg
        : winDeg + Math.random() * (360 - winDeg);

    // докручиваем: 5 полных оборотов плюс нужный угол
    const base = rotation - (rotation % 360);
    rotation = base + 360 * 5 + (360 - sectorAngle);
    arrow.style.transform = 'translateX(-50%) rotate(' + rotation + 'deg)';

    setTimeout(() => {
        spinning = false;
        spinBtn.disabled = false;
        resultEl.textContent = win ? '🎉 Победа!' : 'Проигрыш';
        if (win && tg) tg.HapticFeedback.notificationOccurred('success');
    }, 4100); // чуть больше, чем 4 секунды анимации
});