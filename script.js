const tg = window.Telegram.WebApp;
tg.ready();

const snowContainer = document.getElementById('snow-container');

// Кнопки — только на главной странице
const helloBtn = document.getElementById('helloBtn');
const upgradeBtn = document.getElementById('upgradeBtn');

if (helloBtn) {
  helloBtn.addEventListener('click', () => {
    console.log('Кнопка Привет нажата');
    if (tg) tg.HapticFeedback.impactOccurred('medium');
  });
}

// Upgrade — открывает отдельную страницу
if (upgradeBtn) {
  upgradeBtn.addEventListener('click', () => {
    if (tg) tg.HapticFeedback.impactOccurred('medium');
    // Переход на вторую страницу.
    // Путь рассчитывается от текущего адреса, так что работает и локально, и на GitHub Pages
    const upgradeUrl = new URL('upgrade.html', window.location.href);
    window.location.href = upgradeUrl.href;
  });
}

// Снегопад
function createSnow() {
  const flake = document.createElement('div');
  flake.classList.add('snowflake');
  flake.textContent = '❄';

  flake.style.left = Math.random() * 100 + 'vw';
  flake.style.top = (Math.random() * 15 - 5) + 'vh';
  flake.style.fontSize = (10 + Math.random() * 12) + 'px';

  const duration = Math.random() * 4 + 4;
  flake.style.animationDuration = duration + 's';

  snowContainer.appendChild(flake);

  flake.addEventListener('animationend', () => flake.remove());
  setTimeout(() => flake.remove(), duration * 1000 + 1000);
}

setInterval(createSnow, 250);
