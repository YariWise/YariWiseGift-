const tg = window.Telegram.WebApp;
tg.ready();

const btn = document.getElementById('helloBtn');
const snowContainer = document.getElementById('snow-container');

btn.addEventListener('click', () => {
  console.log('Кнопка нажата');
  if (tg) tg.HapticFeedback.impactOccurred('medium');
});

function createSnow() {
  const flake = document.createElement('div');
  flake.classList.add('snowflake');
  flake.textContent = '❄';

  // Случайная позиция по горизонтали
  flake.style.left = Math.random() * 100 + 'vw';

  // Старт чуть ниже верхнего края (от 0 до 10vh) — так не будет «толпы» наверху
  const startTop = Math.random() * 10 + 'vh';

  // Длительность падения: от 4 до 8 секунд (чтобы скорости были разными)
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

// Чуть реже создаём снежинки — так будет спокойнее и без «кучи» наверху
setInterval(createSnow, Math.random() * 200 + 200);
