const catalogData = [
    { name: "Открытка", specs: "Бумага · 60 минут", description: "Собственная композиция", image: "images/item1.png" },
    { name: "Роспись значка", specs: "Дерево · 90 минут", description: "Небольшой рисунок", image: "images/item2.png" },
    { name: "Шопер", specs: "Ткань · 120 минут", description: "Узор для сумки", image: "images/item3.png" }
];

const list = document.querySelector("#catalog-list");
const status = document.querySelector("#status");
const searchInput = document.querySelector("#search");

function render(items) {
    if (!list) return;
    list.replaceChildren();
    items.forEach(item => {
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
        const desc = document.createElement("p");
        desc.className = "card-desc";
        desc.textContent = item.description;

        card.append(title, specs, desc);
        list.append(card);
    });
    if (status) status.textContent = items.length === 0 ? "Ничего не найдено" : "Показано: " + items.length + " из " + catalogData.length;
}

function filter(query) {
    const norm = query.trim().toLowerCase();
    if (!norm) return catalogData;
    return catalogData.filter(item => item.name.toLowerCase().includes(norm));
}

if (searchInput) {
    searchInput.addEventListener("input", () => render(filter(searchInput.value)));
}
render(catalogData);