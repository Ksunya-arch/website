// ============================================
// 1. Данные (ИЗМЕНЕНО ДЛЯ ЭКЗАМЕНА)
// ============================================
const catalogData = [
    { 
        position: 1, 
        name: "Настольная игра «Мастер»", // Измененное название
        specs: "Картон · 90 минут", 
        description: "Стратегическая игра для компании", 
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
    if (!catalogList) return;
    catalogList.replaceChildren();

    for (const item of items) {
        const card = document.createElement("article");
        card.className = "card";

        if (item.image) {
            const imgBox = document.createElement("div");
            imgBox.className = "card-img-box"; 

            const img = document.createElement("img");
            img.src = item.image;
            img.alt = item.name;

            imgBox.append(img);
            card.append(imgBox);
        }

        const title = document.createElement("h2");
        title.textContent = item.name;

        const specs = document.createElement("p");
        specs.className = "card-specs";
        specs.textContent = item.specs;

        const description = document.createElement("p");
        description.className = "card-desc";
        description.textContent = item.description;

        card.append(title, specs, description);
        catalogList.append(card);
    }

    if (statusText) {
        if (items.length === 0) {
            statusText.textContent = "Ничего не найдено";
        } else {
            statusText.textContent = "Показано: " + items.length + " из " + catalogData.length;
        }
    }
}

renderCatalog(catalogData);

// ============================================
// 4. Логика поиска
// ============================================
const searchInput = document.querySelector("#search");
if (searchInput) {
    searchInput.addEventListener("input", function() {
        const found = filterByText(catalogData, searchInput.value);
        renderCatalog(found);
    });
}