// ============================================
// Функция расчёта и проверки (Обновленная)
// ============================================
function getResult(quantityText, unitValue, extraValue, nameText, phoneText) {
    if (!nameText || nameText.trim() === "") return "Ошибка: Укажите ваше имя.";
    if (!phoneText || phoneText.trim() === "") return "Ошибка: Укажите номер телефона.";
    if (!quantityText || quantityText.trim() === "") return "Ошибка: Укажите количество.";

    const quantity = Number(quantityText);
    if (isNaN(quantity)) return "Ошибка: Введите число в поле количества.";
    if (quantity <= 0 || !Number.isInteger(quantity)) return "Ошибка: Нужно положительное целое количество.";

    const total = (quantity * unitValue) + extraValue;
    return "Успешно!\nИмя: " + nameText + "\nТелефон: " + phoneText + "\nИтого: " + total + " руб.";
}

// Числовые константы (изменил для демонстрации)
const unitValue = 650; // Стоимость за 1 человека (было 500)
const extraValue = 150; // Добавка (было 100)

// ============================================
// ЛОГИКА ДЛЯ ФОРМЫ (Практика 24 и 32)
// ============================================

const form = document.querySelector("form");
const result = document.querySelector("#result");

// ОЧИСТКА РЕЗУЛЬТАТА ПРИ ВВОДЕ (Практика 32)
if (form && result) {
    form.addEventListener("input", function () {
        result.textContent = "";
    });
}

if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault(); // Отменяем перезагрузку

        const nameText = document.querySelector("#name").value;
        const phoneText = document.querySelector("#phone").value;
        const quantityText = document.querySelector("#quantity").value;

        const select = document.querySelector("#item");
        const itemName = select.options[select.selectedIndex].text;

        const message = getResult(quantityText, unitValue, extraValue, nameText, phoneText);

        if (message.includes("Успешно")) {
            result.textContent = itemName + ".\n" + message;
            result.style.color = "#2E7D32"; // Зеленый при успехе
        } else {
            result.textContent = message;
            result.style.color = "red"; // Красный при ошибке
        }
    });
}