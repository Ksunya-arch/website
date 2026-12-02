// ============================================
// 1. Данные
// ============================================
const catalog = [{
        position: 1,
        name: "Открытка",
        specs: "Бумага · 60 минут",
        description: "Собственная композиция и поздравление",
        image: "images/item1.png"
    },
    {
        position: 2,
        name: "Роспись значка",
        specs: "Дерево · 90 минут",
        description: "Небольшой рисунок и сочетание цветов",
        image: "images/item2.png"
    },
    {
        position: 3,
        name: "Шопер",
        specs: "Ткань · 120 минут",
        description: "Узор для практичной сумки",
        image: "images/item3.png"
    }
];

// ============================================
// 2. Функция фильтрации
// ============================================
function filterByText(items, query) {
    const normalized = query.trim().toLowerCase();
    if (normalized === "") return items;
    return items.filter(item => item.name.toLowerCase().includes(normalized));
}

// ============================================
// 3. Логика вывода карточек
// ============================================
const catalogList = document.querySelector("#catalog-list");
const statusText = document.querySelector("#status");

function renderCatalog(items) {
    catalogList.replaceChildren();

    for (const item of items) {
        const card = document.createElement("article");
        card.className = "card";

        if (item.image) {
            const imgBox = document.createElement("div");
            imgBox.className = "card-img-box"; // Добавили класс для CSS

            const img = document.createElement("img");
            img.src = item.image;
            img.alt = item.name;

            imgBox.append(img);
            card.append(imgBox);
        }

        const title = document.createElement("h2");
        title.textContent = item.name;

        const specs = document.createElement("p");
        specs.className = "card-specs"; // Добавили класс для CSS
        specs.textContent = item.specs;

        const description = document.createElement("p");
        description.className = "card-desc"; // Добавили класс для CSS
        description.textContent = item.description;

        card.append(title, specs, description);
        catalogList.append(card);
    }

    if (items.length === 0) {
        statusText.textContent = "Ничего не найдено";
    } else {
        statusText.textContent = "Показано: " + items.length + " из " + catalog.length;
    }
}

renderCatalog(catalog);

// ============================================
// 4. Логика поиска
// ============================================
const searchInput = document.querySelector("#search");
searchInput.addEventListener("input", function() {
    const found = filterByText(catalog, searchInput.value);
    renderCatalog(found); // Здесь ошибка исправлена! Передаем found, а не card
});