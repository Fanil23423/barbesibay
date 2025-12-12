const tg = window.Telegram.WebApp;
tg.expand();

// Включаем нативную кнопку Telegram
tg.BackButton.show();
tg.BackButton.onClick(() => {
    tg.close();  // Возвращение назад
});
