const tg = window.Telegram.WebApp;
tg.expand();

// ===== Переход между экранами =====
const screenStart = document.getElementById('screen-start');
const screenWheel = document.getElementById('screen-wheel');

document.getElementById('upgradeBtn').addEventListener('click', () => {
  screenStart.classList.add('hidden');
  screenWheel.classList.remove('hidden');
});

document.getElementById('backBtn').addEventListener('click', () => {
  screenWheel.classList.add('hidden');
  screenStart.classList.remove('hidden');
});

// ===== Вращение стрелки вокруг колеса =====
const arrowWrap = document.querySelector('.arrow-wrap');

document.getElementById('spinBtn').addEventListener('click', () => {
  arrowWrap.classList.remove('spin');
  void arrowWrap.offsetWidth; // перезапуск анимации
  arrowWrap.classList.add('spin');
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