// Данные
const catalog = [
    { position: 1, name: "Открытка", specs: "Бумага · 60 минут", description: "Собственная композиция" },
    { position: 2, name: "Роспись значка", specs: "Дерево · 90 минут", description: "Небольшой рисунок" },
    { position: 3, name: "Шопер", specs: "Ткань · 120 минут", description: "Узор для сумки" }
];

// Консольные задания
console.table(catalog);
console.log("Имена:", catalog.map(item => item.name));

// DOM
const status = document.querySelector("#status");
const showButton = document.querySelector("#show-names");
const namesList = document.querySelector("#names");
const mainTitle = document.querySelector("#main-title");

if (mainTitle) mainTitle.textContent = "Сделайте вещь своими руками: " + catalog[0].name;
if (status) status.textContent = catalog[0].name + " — " + catalog.length + " записей";

if (showButton) {
    showButton.addEventListener("click", () => {
        namesList.replaceChildren();
        catalog.forEach(item => {
            const li = document.createElement("li");
            li.textContent = item.name;
            namesList.append(li);
        });
    });
}