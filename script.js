const spinBtn = document.getElementById('spinBtn');
const arrow = document.getElementById('arrow');
const resultEl = document.getElementById('result');
const tg = window.Telegram && window.Telegram.WebApp;

let chance = 25;   // стартовый шанс
let rotation = 0;
let spinning = false;

// кнопки выбора шанса
document.querySelectorAll('.chance-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    chance = Number(btn.dataset.chance);
  });
});

spinBtn.addEventListener('click', () => {
    if (spinning) return;
    spinning = true;
    spinBtn.disabled = true;
    resultEl.textContent = '';
    if (tg) tg.HapticFeedback.impactOccurred('medium');

    const win = Math.random() * 100 < chance;
    const winDeg = chance * 3.6;

    const sectorAngle = win
        ? Math.random() * winDeg
        : winDeg + Math.random() * (360 - winDeg);

    const base = rotation - (rotation % 360);
    const delta = (sectorAngle - 270 + 360) % 360;
    rotation = base + 360 * 5 + delta;
    arrow.style.transform = 'translateX(-50%) rotate(' + rotation + 'deg)';

    setTimeout(() => {
        spinning = false;
        spinBtn.disabled = false;
        resultEl.textContent = win ? 'Победа!' : 'Проигрыш';
        if (win && tg) tg.HapticFeedback.notificationOccurred('success');

        setTimeout(() => {
            arrow.style.transition = 'none';
            arrow.style.transform = 'translateX(-50%)';
            rotation = 0;
            void arrow.offsetWidth;
            arrow.style.transition = 'transform 4s cubic-bezier(0.2, 0.8, 0.2, 1)';
        }, 1500);
    }, 4100);
});