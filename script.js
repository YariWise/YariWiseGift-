window.onerror = (msg, url, line) => alert('Ошибка: ' + msg + ' строка ' + line);
const tg = window.Telegram.WebApp;
tg.ready();

let isSpinning = false; // крутится ли сейчас колесо

const snowContainer = document.getElementById('snow-container');

// ----- Общие элементы страниц -----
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

  tg.BackButton.show();
  tg.BackButton.onClick(goBack);
}

function goBack() {
  if (tg) tg.HapticFeedback.impactOccurred('light');
  tg.BackButton.hide();
  const homeUrl = new URL('index.html', window.location.href);
  window.location.href = homeUrl.href;
}

// ----- Стрелка: вращение -----
const pointer = document.getElementById('pointer');
const spinBtn = document.getElementById('spinBtn');

let rotation = 0;   // накопленный угол поворота стрелки
let spinning = false;

if (pointer && spinBtn) {
  spinBtn.addEventListener('click', () => {
  // Сразу скрываем системную кнопку Telegram, чтобы её нельзя было нажать
  if (tg) tg.BackButton.hide();

  // Добавляем класс на body (на случай, если позже добавишь свою HTML-кнопку)
  document.body.classList.add('spinning');

  if (spinning) return; // защита от двойного клика
  spinning = true;
  spinBtn.disabled = true;

  if (tg) tg.HapticFeedback.impactOccurred('medium');

  const turns = 4 + Math.random() * 3;
  const randomAngle = Math.random() * 360;
  rotation += turns * 360 + randomAngle;

  pointer.style.transform = `rotate(${rotation}deg)`;

  setTimeout(() => {
    spinBtn.disabled = false;
    spinning = false;

    // Возвращаем системную кнопку Telegram
    if (tg) tg.BackButton.show();

    // Убираем класс
    document.body.classList.remove('spinning');
  }, 5200);
});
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
// ----- Риски на колесе -----
const wheelArea = document.querySelector('.wheel-area');

if (wheelArea) {
  const tickCount = 64; // теперь полосочек вдвое больше


  const radius = 123;         // на каком расстоянии от центра

    for (let i = 0; i < tickCount; i++) {
    const tick = document.createElement('div');
    tick.classList.add('tick');
    const angle = (360 / tickCount) * i + 360 / tickCount / 2;

    // метки между секторами, чтобы не попадать под стрелку

    tick.style.transform = `translate(-50%, -50%) rotate(${angle}deg) translateY(-${radius}px)`;
    wheelArea.appendChild(tick);
  }                                  // <-- закрыли цикл

  // Зелёная выигрышная зона — половина колеса
  const winZone = document.createElement('div');
  winZone.classList.add('win-zone');
  wheelArea.appendChild(winZone);
}                                    // <-- закрыли if (wheelArea), и всё!

// Кнопки шанса: x2 — половина колеса, x3 — треть
const oddsBtns = document.querySelectorAll('.odds-btn');

oddsBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    if (isSpinning()) return;
    oddsBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const zone = document.querySelector('.win-zone');
    if (!zone) return;

    if (btn.dataset.mult === '2') {
      // 180° — нижняя половина
      zone.style.background = 'conic-gradient(from 90deg, #2ecc71 0deg 180deg, transparent 180deg 360deg)';
    } else {
      // 120° — нижняя треть (33%)
      zone.style.background = 'conic-gradient(from 120deg, #2ecc71 0deg 120deg, transparent 120deg 360deg)';
    }
  });
});
// Блокировка шансов во время вращения колеса
let spinningCount = 0;
const oddsBlock = document.querySelector('.odds');

document.querySelectorAll('.wheel, .pointer').forEach(el => {
  el.addEventListener('transitionstart', () => {
    spinningCount++;
    oddsBlock?.classList.add('locked');
  });
  el.addEventListener('transitionend', () => {
    spinningCount = Math.max(0, spinningCount - 1);
    if (spinningCount === 0) oddsBlock?.classList.remove('locked');
  });
});

function isSpinning() {
  return spinningCount > 0;
}

