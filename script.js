const tg = window.Telegram.WebApp;
tg.expand(); // раскрывает приложение на весь экран

document.getElementById('helloBtn').addEventListener('click', () => {
  tg.showAlert('Привет! 👋');
});