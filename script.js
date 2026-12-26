const tg = window.Telegram.WebApp;
tg.ready();

const helloBtn = document.getElementById('helloBtn');
const upgradeBtn = document.getElementById('upgradeBtn');
const modal = document.getElementById('upgrade-modal');
const closeModalBtn = document.getElementById('closeModalBtn');
const snowContainer = document.getElementById('snow-container');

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

// Снегопад на чистом CSS-анимации
function createSnow() {
  const flake = document.createElement('div');
  flake.classList.add('snowflake');
  flake.textContent = '❄';

  // Случайная позиция по горизонтали
  flake.style.left = Math.random() * 100 + 'vw';

  // Старт с разной высоты, чтобы не было «толпы» наверху
  flake.style.top = (Math.random() * 15 - 5) + 'vh';

  // Разный размер снежинок
  flake.style.fontSize = (10 + Math.random() * 12) + 'px';

  // Разная скорость падения: 4–8 секунд
  const duration = Math.random() * 4 + 4;
  flake.style.animationDuration = duration + 's';

  snowContainer.appendChild(flake);

  // Удаляем снежинку после падения
  flake.addEventListener('animationend', () => flake.remove());

  // Страховка: если animationend не сработает, убираем по таймеру
  setTimeout(() => flake.remove(), duration * 1000 + 1000);
}

setInterval(createSnow, 250);
