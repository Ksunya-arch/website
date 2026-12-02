function getResult(quantityText, unitValue, extraValue, nameText, phoneText) {
    if (!nameText || nameText.trim() === "") return "Ошибка: Укажите имя.";
    if (!phoneText || phoneText.trim() === "") return "Ошибка: Укажите телефон.";
    if (!quantityText || quantityText.trim() === "") return "Ошибка: Укажите количество.";
    const quantity = Number(quantityText);
    if (isNaN(quantity)) return "Ошибка: Введите число.";
    if (quantity <= 0 || !Number.isInteger(quantity)) return "Ошибка: Нужно положительное целое количество.";
    const total = (quantity * unitValue) + extraValue;
    return "Успешно!\nИмя: " + nameText + "\nТелефон: " + phoneText + "\nИтого: " + total + " руб.";
}

const form = document.querySelector("form");
const result = document.querySelector("#result");

if (form) {
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.querySelector("#name").value;
        const phone = document.querySelector("#phone").value;
        const qty = document.querySelector("#quantity").value;
        const select = document.querySelector("#item");
        const itemName = select.options[select.selectedIndex].text;
        const msg = getResult(qty, 500, 100, name, phone);

        if (msg.includes("Успешно")) {
            result.textContent = itemName + ".\n" + msg;
            result.style.color = "#2E7D32";
        } else {
            result.textContent = msg;
            result.style.color = "red";
        }
    });
}