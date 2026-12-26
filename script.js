const tg = window.Telegram.WebApp;
tg.ready();

const snowContainer = document.getElementById('snow-container');

// ----- Общие элементы обеих страниц -----
const helloBtn = document.getElementById('helloBtn');
const upgradeBtn = document.getElementById('upgradeBtn');
const backBtn = document.getElementById('backBtn');

// Кнопка «Привет» — только на главной
if (helloBtn) {
  helloBtn.addEventListener('click', () => {
    console.log('Кнопка Привет нажата');
    if (tg) tg.HapticFeedback.impactOccurred('medium');
  });
}

// Кнопка «Upgrade» — переход на страницу upgrade.html
if (upgradeBtn) {
  upgradeBtn.addEventListener('click', () => {
    if (tg) tg.HapticFeedback.impactOccurred('medium');
    const upgradeUrl = new URL('upgrade.html', window.location.href);
    window.location.href = upgradeUrl.href;
  });
}

// Кнопка «Назад» — возврат на index.html
if (backBtn) {
  backBtn.addEventListener('click', goBack);

  // Плюс родная кнопка «Назад» Telegram (появится в шапке Mini App)
  tg.BackButton.show();
  tg.BackButton.onClick(goBack);
}

function goBack() {
  if (tg) tg.HapticFeedback.impactOccurred('light');
  tg.BackButton.hide();
  const homeUrl = new URL('index.html', window.location.href);
  window.location.href = homeUrl.href;
}

// ----- Снегопад -----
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
