const tg = window.Telegram.WebApp;
tg.expand();

document.getElementById('helloBtn').addEventListener('click', () => {
  tg.showAlert('Привет! 👋');
});