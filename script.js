const tg = window.Telegram.WebApp;
tg.expand();

// ===== Переход между экранами =====
const screenStart = document.getElementById('screen-start');
const screenWheel = document.getElementById('screen-wheel');

document.getElementById('upgradeBtn').addEventListener('click', () => {
  screenStart.classList.add('hidden');   // прячем первый экран
  screenWheel.classList.remove('hidden'); // показываем колесо
});

// ===== Вращение стрелки по нажатию =====
const arrow = document.querySelector('.arrow');

document.getElementById('spinBtn').addEventListener('click', () => {
  // сброс анимации, чтобы можно было крутить снова
  arrow.classList.remove('spin');
  void arrow.offsetWidth; // хитрость: перезапуск CSS-анимации
  arrow.classList.add('spin');
});

// ===== Тихий снег =====
function createSnowflake() {
  const flake = document.createElement('div');
  flake.className = 'snowflake';
  flake.textContent = '❄';

  flake.style.left = Math.random() * 100 + 'vw';
  flake.style.fontSize = (8 + Math.random() * 10) + 'px';
  flake.style.opacity = 0.4 + Math.random() * 0.4;
  flake.style.animationDuration = (10 + Math.random() * 10) + 's';
  flake.style.animationDelay = '-' + Math.random() * 20 + 's';

  document.body.appendChild(flake);
}

for (let i = 0; i < 40; i++) {
  createSnowflake();
}