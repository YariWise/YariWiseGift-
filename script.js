const tg = window.Telegram.WebApp;
tg.expand();

document.getElementById('helloBtn').addEventListener('click', () => {
  tg.showAlert('Привет! 👋');
});

// ===== Тихий снег =====
function createSnowflake() {
  const flake = document.createElement('div');
  flake.className = 'snowflake';
  flake.textContent = '❄';

  // случайное место появления, размер и скорость
  flake.style.left = Math.random() * 100 + 'vw';
  flake.style.fontSize = (8 + Math.random() * 10) + 'px';        // размер 8–18px
  flake.style.opacity = 0.4 + Math.random() * 0.4;               // прозрачность 0.4–0.8
  flake.style.animationDuration = (10 + Math.random() * 10) + 's'; // падение 10–20 секунд
  flake.style.animationDelay = '-' + Math.random() * 20 + 's';   // чтобы снег шёл сразу

  document.body.appendChild(flake);
}

// создаём 40 снежинок — спокойно, без метели
for (let i = 0; i < 40; i++) {
  createSnowflake();
}