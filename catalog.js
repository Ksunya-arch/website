// ============================================
// Массив карточек (Вариант 19)
// ============================================
const catalog = [{
        position: 1,
        name: "Открытка",
        specs: "Бумага · 60 минут",
        description: "Собственная композиция и поздравление"
    },
    {
        position: 2,
        name: "Роспись значка",
        specs: "Дерево · 90 минут",
        description: "Небольшой рисунок и сочетание цветов"
    },
    {
        position: 3,
        name: "Шопер",
        specs: "Ткань · 120 минут",
        description: "Узор для практичной сумки"
    }
];

// ============================================
// Функция расчёта (из пары 20)
// ============================================
function getResult(item) {
    return item.description;
}

// ============================================
// Задание 6: Функция фильтрации по тексту
// ============================================
function filterByText(items, query) {
    const normalized = query.trim().toLowerCase();
    if (normalized === "") {
        return items;
    }
    return items.filter(item => item.name.toLowerCase().includes(normalized));
}

// ============================================
// ВЫПОЛНЕНИЕ ПРАКТИКИ 22 (вывод в консоль)
// ============================================

console.log("=== 1. Таблица всех карточек ===");
console.table(catalog);

console.log("=== 2. Массив названий (map) ===");
const names = catalog.map(item => item.name);
console.log(names);
console.log("Длина массива названий:", names.length);

console.log("=== 3. Отбор записей по условию (filter) ===");
const longNames = catalog.filter(item => item.name.length > 7);
console.log("Названия длиннее 7 символов:", longNames.map(item => item.name));
console.log("Их количество:", longNames.length);

const fabricItems = catalog.filter(item => item.specs.includes("Ткань"));
console.log("Записи, где используется Ткань:", fabricItems.map(item => item.name));

console.log("=== 4. Поиск одной записи (find) ===");
const selectedName = "Роспись значка";
const found = catalog.find(item => item.name === selectedName);

if (found) {
    console.log(`Найдена запись: ${found.name}`);
    console.log(`Характеристика: ${found.specs}`);
    console.log(`Описание: ${found.description}`);
} else {
    console.log("Запись не найдена");
}

const notFound = catalog.find(item => item.name === "Роспись Значка");
console.log("Поиск с ошибкой в регистре:", notFound);

console.log("=== 5. Проверка filterByText ===");
console.log("Пустой запрос (всего записей):", filterByText(catalog, "").length);
console.log("Запрос 'откр':", filterByText(catalog, "откр").map(item => item.name));
console.log("Запрос с пробелами и регистром '  ШОПЕР  ':", filterByText(catalog, "  ШОПЕР  ").length);
console.log("Несуществующий текст 'нет такой':", filterByText(catalog, "нет такой").length);

console.log("=== 6. Дополнительные задания ===");
const reversedNames = catalog.map(item => item.name).reverse();
console.log("Названия в обратном порядке:", reversedNames);

function findByPosition(items, position) {
    return items.find(item => item.position === position);
}
console.log("Поиск по позиции 2:", findByPosition(catalog, 2));
console.log("Поиск по позиции 99 (которой нет):", findByPosition(catalog, 99));

// ============================================
// ПРАКТИКА 23: DOM и события (выполнение)
// ============================================

// 1. Находим элементы на странице
const status = document.querySelector("#status");
const showButton = document.querySelector("#show-names");
const namesList = document.querySelector("#names");
const mainTitle = document.querySelector("#main-title");

// 2. Меняем его текст через textContent
if (mainTitle) {

    mainTitle.textContent = "Сделайте вещь своими руками: " + catalog[0].name;
}
// 2. Выводим текст в абзац сразу при загрузке (задание 4)
if (status) {
    const first = catalog[0].name;
    status.textContent = first + " — " + catalog.length + " записей";
}

// 3. Функция для создания списка (задание 5)
function renderNames() {
    if (!namesList) return;

    // Очищаем список, чтобы не было дублей
    namesList.replaceChildren();

    // Перебираем массив и создаем элементы <li>
    for (const item of catalog) {
        const line = document.createElement("li");
        line.textContent = item.name;
        namesList.append(line);
    }
}

// 4. Вешаем обработчик клика на кнопку (задание 6)
if (showButton) {
    showButton.addEventListener("click", renderNames);
}