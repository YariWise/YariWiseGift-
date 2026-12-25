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

// ===== Колесо: множители, зона выигрыша, рандом =====
const arrowWrap = document.querySelector('.arrow-wrap');
const winZone = document.getElementById('winZone');
const result = document.getElementById('result');
const multBtns = document.querySelectorAll('.mult-btn');

// размер зоны выигрыша в градусах для каждого множителя
const zoneWidths = {
  'x1.1': 90,
  'x1.5': 60,
  'x2':   40,
  'x3':   25,
  'x5':   12
};

let selectedMult = 'x1.1';
let rotation = 0;
let spinning = false;

function setMultiplier(mult) {
  selectedMult = mult;
  const half = zoneWidths[mult] / 2;

  // зелёная зона СНИЗУ колеса: от (180 - half) до (180 + half) градусов
  winZone.style.background =
    'conic-gradient(transparent 0deg ' + (180 - half) + 'deg, ' +
    '#00E676 ' + (180 - half) + 'deg ' + (180 + half) + 'deg, ' +
    'transparent ' + (180 + half) + 'deg 360deg)';

  multBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.mult === mult);
  });
}

multBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    setMultiplier(btn.dataset.mult);
  });
});

setMultiplier('x1.1'); // зона по умолчанию

document.getElementById('spinBtn').addEventListener('click', () => {
  if (spinning) return;
  spinning = true;
  result.textContent = '';
  result.className = '';

  const target = rotation + 5 * 360 + Math.random() * 360;
  rotation = target;

  arrowWrap.style.transition = 'transform 3s cubic-bezier(0.1, 0.7, 0.2, 1)';
  arrowWrap.style.transform = 'rotate(' + rotation + 'deg)';

  setTimeout(() => {
    // угол стрелки: 0 = верх колеса, 180 = низ
    const angle = ((rotation % 360) + 360) % 360;

    // расстояние от низа колеса (180°)
    let dist = Math.abs(angle - 180);
    if (dist > 180) dist = 360 - dist;

    const half = zoneWidths[selectedMult] / 2;
    const isWin = dist <= half;

    if (isWin) {
      result.textContent = 'Выигрыш ' + selectedMult + '! 🎉';
      result.className = 'win';
    } else {
      result.textContent = 'Проигрыш';
      result.className = 'lose';
    }
    spinning = false;
  }, 3100);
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