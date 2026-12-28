const tg = window.Telegram.WebApp;
tg.ready();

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

   const zoneMap = {
  '2': [180, 90],   // 50% — нижняя половина
  '3': [120, 120],  // 33% — нижняя треть
  '4': [90, 135],   // 25% — нижняя четверть
};
const conf = zoneMap[btn.dataset.mult];
if (conf) animateZone(conf[0], conf[1]);

  });
});

// Плавная анимация выигрышной зоны
let curSweep = 180;  // текущий размер зоны в градусах
let curStart = 90;   // текущий стартовый угол
let zoneAnim = null;

function animateZone(targetSweep, targetStart) {
  const zone = document.querySelector('.win-zone');
  if (!zone) return;

  cancelAnimationFrame(zoneAnim);
  const fromSweep = curSweep;
  const fromStart = curStart;
  const t0 = performance.now();
  const dur = 400; // длительность анимации в мс

  function step(now) {
    const p = Math.min(1, (now - t0) / dur);
    const e = 1 - Math.pow(1 - p, 3); // плавное замедление в конце
    curSweep = fromSweep + (targetSweep - fromSweep) * e;
    curStart = fromStart + (targetStart - fromStart) * e;
    zone.style.background =
      `conic-gradient(from ${curStart}deg, #2ecc71 0deg ${curSweep}deg, transparent ${curSweep}deg 360deg)`;
    if (p < 1) zoneAnim = requestAnimationFrame(step);
  }
  zoneAnim = requestAnimationFrame(step);
}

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

// --- БАЛАНС (верхний правый угол) ---
let balance = parseInt(localStorage.getItem('balance')) || 0;

const balanceEl = document.createElement('div');
balanceEl.id = 'balance';

// HTML: плюс в кружке справа
balanceEl.innerHTML = `
  <span>⭐ ${balance}</span>
  <span class="balance-plus-circle">+</span>
`;

document.body.appendChild(balanceEl);

function addBalance(amount) {
  balance += amount;
  localStorage.setItem('balance', balance);
  updateBalanceDisplay();
}

function updateBalanceDisplay() {
  const span = balanceEl.querySelector('span:first-child');
  if (span) {
    span.textContent = `⭐ ${balance}`;
  }
}

// --- ПОП-АП ПОПОЛНЕНИЯ (стекло, снизу) ---
const overlay = document.createElement('div');
overlay.id = 'topupOverlay';
document.body.appendChild(overlay);

const sheet = document.createElement('div');
sheet.id = 'topupSheet';
sheet.innerHTML = `
  <div class="topup-title">Пополнить баланс ⭐</div>
  <div class="topup-options">
    <div class="topup-opt" data-amount="10">+10</div>
    <div class="topup-opt" data-amount="50">+50</div>
    <div class="topup-opt" data-amount="100">+100</div>
    <div class="topup-opt" data-amount="500">+500</div>
  </div>
  <button class="topup-close">Закрыть</button>
`;
document.body.appendChild(sheet);

const plusBtn = balanceEl.querySelector('.balance-plus-circle');

function openSheet() {
  sheet.classList.add('open');
  overlay.classList.add('open');
}
function closeSheet() {
  sheet.classList.remove('open');
  overlay.classList.remove('open');
}

plusBtn.addEventListener('click', openSheet);
sheet.querySelector('.topup-close').addEventListener('click', closeSheet);
overlay.addEventListener('click', closeSheet);

// Пока просто начисляем — позже тут будет оплата
sheet.querySelectorAll('.topup-opt').forEach(btn => {
  btn.addEventListener('click', () => {
    addBalance(parseInt(btn.dataset.amount));
    closeSheet();
  });
});

// --- АДМИН-ПАНЕЛЬ (видна только @yariwise) ---
const ADMIN_USERNAME = 'yariwise';
const user = tg.initDataUnsafe?.user;

const isAdmin = user && user.username && user.username.toLowerCase() === ADMIN_USERNAME;

if (isAdmin) {

  // Кнопка админки
  const adminBtn = document.createElement('button');
  adminBtn.id = 'adminBtn';
  adminBtn.textContent = '⚙️ Админ-панель';
  document.body.appendChild(adminBtn);

  // Панель (пока пустая)
  const adminPanel = document.createElement('div');
  adminPanel.id = 'adminPanel';
  adminPanel.innerHTML = `
    <div class="admin-header">
      <span>Админ-панель</span>
      <button id="adminClose">✕</button>
    </div>
    <div class="admin-body">
      <p>Здесь пока пусто — скоро тут появятся настройки</p>
    </div>`;
  document.body.appendChild(adminPanel);

  adminBtn.addEventListener('click', () => {
  if (adminBtn.dataset.moved === '1') {
    adminBtn.dataset.moved = '0';
    return;
  }
  adminPanel.classList.add('open');
});

  document.getElementById('adminClose').addEventListener('click', () => {
    adminPanel.classList.remove('open');
  });
    makeDraggable(adminBtn);
  makeDraggable(adminPanel);
}

// --- Перетаскивание кнопки и панели ---
function makeDraggable(el) {
  if (!el) return;
  let startX = 0, startY = 0, startLeft = 0, startTop = 0, dragging = false;

  el.style.position = 'fixed';

  el.addEventListener('pointerdown', (e) => {
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    const rect = el.getBoundingClientRect();
    startLeft = rect.left;
    startTop = rect.top;
    el.setPointerCapture(e.pointerId);
    el.style.transition = 'none';
  });

  el.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const newLeft = Math.min(Math.max(0, startLeft + e.clientX - startX), window.innerWidth - el.offsetWidth);
    const newTop = Math.min(Math.max(0, startTop + e.clientY - startY), window.innerHeight - el.offsetHeight);
    el.style.left = newLeft + 'px';
    el.style.top = newTop + 'px';
    el.style.right = 'auto';
    el.style.bottom = 'auto';
  });

  el.addEventListener('pointerup', (e) => {
    if (Math.abs(e.clientX - startX) > 5 || Math.abs(e.clientY - startY) > 5) {
      el.dataset.moved = '1';
    }
    dragging = false;
    el.style.transition = 'left 0.3s ease, top 0.3s ease';
    localStorage.setItem(el.id + '_pos', JSON.stringify({ left: el.style.left, top: el.style.top }));
  });

  const saved = localStorage.getItem(el.id + '_pos');
  if (saved) {
    const pos = JSON.parse(saved);
    el.style.left = pos.left;
    el.style.top = pos.top;
    el.style.right = 'auto';
    el.style.bottom = 'auto';
  }
}
