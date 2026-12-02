// ============================================
// Практика 020: Функция с проверками и расчетом
// ============================================

// 1. Исходные данные из вашего варианта
const itemName = "Открытка";
const quantityText = "2"; // Количество участников (строка)
const unitValue = 120; // Стоимость материалов одному участнику
const extraValue = 60; // Одна общая подготовка инструментов
const isTraining = true; // Учебный признак

// 2. Са// ============================================
// Практика 020: Функция с проверками и расчетом
// ============================================

// 1. Исходные данные из вашего варианта
const itemName = "Открытка";
const quantityText = "2"; // Количество участников (строка)
const unitValue = 120; // Стоимость материалов одному участнику
const extraValue = 60; // Одна общая подготовка инструментов
const isTraining = true; // Учебный признак

// 2. Самостоятельно собранная функция
function getResult(quantityText, unitAmount, extraAmount) {
    // Проверка до преобразования: пустая строка или одни пробелы
    if (quantityText.trim() === "") {
        return "Ошибка: укажите количество";
    }

    // Преобразование строки в число
    const quantity = Number(quantityText);

    // Проверка после преобразования: нечисловое значение или бесконечность
    if (isNaN(quantity) || !isFinite(quantity)) {
        return "Ошибка: введите число";
    }

    // Проверка на неположительное и нецелое количество
    if (quantity <= 0 || !Number.isInteger(quantity)) {
        return "Ошибка: нужно положительное целое количество";
    }

    // Вычисление итога (сначала умножаем, потом прибавляем добавку)
    const totalAmount = unitAmount * quantity + extraAmount;

    // Возврат сообщения
    return `Итого: ${totalAmount}`;
}

// ============================================
// 3. Одиннадцать подписанных испытаний
// ============================================
console.log("--- Основные 11 испытаний ---");
console.log("Мой вариант:", getResult("2", unitValue, extraValue));
console.log("Одна единица:", getResult("1", unitValue, extraValue));
console.log("Три единицы:", getResult("3", unitValue, extraValue));
console.log("Пустое поле:", getResult("2", unitValue, extraValue));
console.log("Только пробелы:", getResult("2", unitValue, extraValue));
console.log("Слово:", getResult("2", unitValue, extraValue));
console.log("Бесконечность:", getResult("6", unitValue, extraValue));
console.log("Ноль:", getResult("0", unitValue, extraValue));
console.log("Отрицательное:", getResult("-1", unitValue, extraValue));
console.log("Дробное:", getResult("1.5", unitValue, extraValue));
console.log("Пробелы вокруг числа:", getResult(" 2 ", unitValue, extraValue));

// ============================================
// 4. Два дополнительных испытания (меняем числовые аргументы)
// ============================================
console.log("\n--- 2 дополнительных испытания ---");
console.log("Больше на 10 (unit):", getResult("2", 130, extraValue)); // 130 * 2 + 60 = 320
console.log("Больше на 10 (extra):", getResult("2", unitValue, 70)); // 120 * 2 + 70 = 310мостоятельно собранная функция
function getResult(quantityText, unitAmount, extraAmount) {
    // Проверка до преобразования: пустая строка или одни пробелы
    if (quantityText.trim() === "") {
        return "Ошибка: укажите количество";
    }

    // Преобразование строки в число
    const quantity = Number(quantityText);

    // Проверка после преобразования: нечисловое значение или бесконечность
    if (isNaN(quantity) || !isFinite(quantity)) {
        return "Ошибка: введите число";
    }

    // Проверка на неположительное и нецелое количество
    if (quantity <= 0 || !Number.isInteger(quantity)) {
        return "Ошибка: нужно положительное целое количество";
    }

    // Вычисление итога (сначала умножаем, потом прибавляем добавку)
    const totalAmount = unitAmount * quantity + extraAmount;

    // Возврат сообщения
    return `Итого: ${totalAmount}`;
}

// ============================================
// 3. Одиннадцать подписанных испытаний
// ============================================
console.log("--- Основные 11 испытаний ---");
console.log("Мой вариант:", getResult("2", unitValue, extraValue));
console.log("Одна единица:", getResult("1", unitValue, extraValue));
console.log("Три единицы:", getResult("3", unitValue, extraValue));
console.log("Пустое поле:", getResult("2", unitValue, extraValue));
console.log("Только пробелы:", getResult("2", unitValue, extraValue));
console.log("Слово:", getResult("2", unitValue, extraValue));
console.log("Бесконечность:", getResult("6", unitValue, extraValue));
console.log("Ноль:", getResult("0", unitValue, extraValue));
console.log("Отрицательное:", getResult("-1", unitValue, extraValue));
console.log("Дробное:", getResult("1.5", unitValue, extraValue));
console.log("Пробелы вокруг числа:", getResult(" 2 ", unitValue, extraValue));

// ============================================
// 4. Два дополнительных испытания (меняем числовые аргументы)
// ============================================
console.log("\n--- 2 дополнительных испытания ---");
console.log("Больше на 10 (unit):", getResult("2", 130, extraValue)); // 130 * 2 + 60 = 320
console.log("Больше на 10 (extra):", getResult("2", unitValue, 70)); // 120 * 2 + 70 = 310