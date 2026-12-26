const tg = window.Telegram.WebApp;
tg.ready();

const btn = document.getElementById('helloBtn');
const snowContainer = document.getElementById('snow-container');

// Кнопка «Привет»
btn.addEventListener('click', () => {
  // Здесь будет логика твоего приложения (например, переход на экран с колесом)
  console.log('Кнопка нажата');
  if (tg) tg.HapticFeedback.impactOccurred('medium');
});

// Снегопад
function createSnow() {
  const flake = document.createElement('div');
  flake.classList.add('snowflake');
  flake.textContent = '❄';

  // Случайная позиция по горизонтали
  flake.style.left = Math.random() * 100 + 'vw';

  // Анимация падения
  const fallDuration = Math.random() * 3 + 5; // 5–8 секунд
  flake.animate(
    [
      { top: '-10px', opacity: 1 },
      { top: '110vh', opacity: 0 }
    ],
    {
      duration: fallDuration * 1000,
      iterations: 1,
      easing: 'linear'
    }
  );

  snowContainer.appendChild(flake);

  // Удалить снежинку после анимации
  flake.addEventListener('animationend', () => flake.remove());
}

// Создаём снежинки каждые 150–300 мс
setInterval(createSnow, Math.random() * 150 + 150);
