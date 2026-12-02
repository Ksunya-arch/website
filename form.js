// ============================================
// Функция расчёта и проверки (Обновленная)
// ============================================
// Добавлены параметры: nameText и phoneText
function getResult(quantityText, unitValue, extraValue, nameText, phoneText) {
    // 1. Проверяем имя
    if (!nameText || nameText.trim() === "") {
        return "Ошибка: Укажите ваше имя.";
    }

    // 2. Проверяем телефон
    if (!phoneText || phoneText.trim() === "") {
        return "Ошибка: Укажите номер телефона.";
    }

    // 3. Проверяем количество
    if (!quantityText || quantityText.trim() === "") {
        return "Ошибка: Укажите количество.";
    }

    const quantity = Number(quantityText);

    if (isNaN(quantity)) {
        return "Ошибка: Введите число в поле количества.";
    }

    if (quantity <= 0 || !Number.isInteger(quantity)) {
        return "Ошибка: Нужно положительное целое количество.";
    }

    // 4. Если всё верно — считаем итог
    const total = (quantity * unitValue) + extraValue;

    // Возвращаем красивый текст
    return "Успешно!\nИмя: " + nameText + "\nТелефон: " + phoneText + "\nИтого: " + total + " руб.";
}

// Числовые константы (из пары 20)
const unitValue = 500; // Стоимость за 1 человека
const extraValue = 100; // Добавка

// ============================================
// ЛОГИКА ДЛЯ ФОРМЫ (Практика 24)
// ============================================

const form = document.querySelector("form");
const result = document.querySelector("#result");

if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault(); // Отменяем перезагрузку

        // Читаем все значения из полей
        const nameText = document.querySelector("#name").value;
        const phoneText = document.querySelector("#phone").value;
        const quantityText = document.querySelector("#quantity").value;

        const select = document.querySelector("#item");
        const itemName = select.options[select.selectedIndex].text;

        // Вызываем функцию и передаем ей ВСЕ данные
        const message = getResult(quantityText, unitValue, extraValue, nameText, phoneText);

        // Выводим результат
        if (message.includes("Успешно")) {
            result.textContent = itemName + ".\n" + message;
            result.style.color = "#2E7D32"; // Зеленый при успехе
        } else {
            result.textContent = message;
            result.style.color = "red"; // Красный при ошибке
        }
    });
}