// Этот код выполнится на странице АВТОМАТИЧЕСКИ
console.log("=== МОД РАБОТАЕТ НА ЭТОЙ СТРАНИЦЕ ===");

// Функция, которая находит заголовки и красит их в красный
function paintHeaders() {
    const headers = document.querySelectorAll('h1, h2, h3');
    headers.forEach(h => {
        h.style.setProperty('color', 'red', 'important');
    });
}

// Запускаем покраску сразу при загрузке скрипта
paintHeaders();

// На случай, если сайт современный (как YouTube) и подгружает контент постепенно,
// мы будем проверять страницу на появление новых заголовков каждые 2 секунды
setInterval(paintHeaders, 2000);