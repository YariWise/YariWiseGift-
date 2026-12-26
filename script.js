const tg = window.Telegram.WebApp;
tg.ready();

const helloBtn = document.getElementById('helloBtn');
const upgradeBtn = document.getElementById('upgradeBtn');
const modal = document.getElementById('upgrade-modal');
const closeModalBtn = document.getElementById('closeModalBtn');
const snowContainer = document.getElementById('snow-container');

// Проверка наличия элементов перед навешиванием событий
if (helloBtn) {
  helloBtn.addEventListener('click', () => {
    console.log('Кнопка Привет нажата');
    if (tg) tg.HapticFeedback.impactOccurred('medium');
  });
}

if (upgradeBtn && modal) {
  upgradeBtn.addEventListener('click', () => {
    modal.classList.remove('hidden');
    if (tg) tg.HapticFeedback.impactOccurred('medium');
  });
}

if (closeModalBtn && modal) {
  closeModalBtn.addEventListener('click', () => {
    modal.classList.add('hidden');
  });
}

// Снегопад
function createSnow() {
  const flake = document.createElement('div');
  flake.classList.add('snowflake');
  flake.textContent = '❄';

  flake.style.left = Math.random() * 100 + 'vw';
  const startTop = Math.random() * 10 + 'vh';
  const fallDuration = Math.random() * 4 + 4;

  flake.animate(
    [
      { top: startTop, opacity: 1 },
      { top: '110vh', opacity: 0 }
    ],
    {
      duration: fallDuration * 1000,
      iterations: 1,
      easing: 'linear'
    }
  );

  snowContainer.appendChild(flake);

  flake.addEventListener('animationend', () => flake.remove());
}

setInterval(createSnow, Math.random() * 200 + 200);
