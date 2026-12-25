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
}