/* ============================================
   Практика 019: Значения и ввод (Консоль)
   ============================================ */

// Данные из варианта 19
const itemName = "Открытка";
let quantityText = "2";
const unitValue = 120;
const extraValue = 60;
const isTraining = true;

// Преобразование строки в число
const quantity = Number(quantityText);

// Вычисление общей стоимости
const total = (unitValue * quantity) + extraValue;

// Вывод в консоль (выполняется сразу при загрузке страницы)
console.log("Название:", itemName);
console.log("Учебные данные:", isTraining);
console.log("Количество участников:", quantity);
console.log("Общая стоимость:", total, "усл. руб.");
console.log("Тип строки количества:", typeof quantityText);
console.log("Тип количества после преобразования:", typeof quantity);
console.log("Тип итога:", typeof total);
console.log("Тип учебного признака:", typeof isTraining);


/* ============================================
   Логика для работы формы
   ============================================ */
document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById("booking-form");
    const message = document.getElementById("form-message");

    if (!form) return;

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name") ? document.getElementById("name").value.trim() : "";
        const contact = document.getElementById("contact") ? document.getElementById("contact").value.trim() : "";
        const masterclass = document.getElementById("masterclass") ? document.getElementById("masterclass").value : "";
        const participants = document.getElementById("participants") ? document.getElementById("participants").value : 1;

        if (name.length < 2) {
            showMessage("Пожалуйста, укажите имя (минимум 2 символа).", "error");
            return;
        }
        if (contact.length < 5) {
            showMessage("Укажите телефон или e-mail для связи.", "error");
            return;
        }
        if (!masterclass) {
            showMessage("Выберите мастер-класс из списка.", "error");
            return;
        }
        if (participants < 1) {
            showMessage("Количество участников должно быть не менее 1.", "error");
            return;
        }

        showMessage(
            "Спасибо, " + name + "! Заявка на «" + masterclass + "» (участников: " + participants + ") принята. Мы свяжемся с вами.",
            "success"
        );
        form.reset();
    });

    function showMessage(text, type) {
        message.textContent = text;
        message.className = "form-message " + type;
        message.style.display = "block";
    }
});