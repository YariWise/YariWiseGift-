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
});