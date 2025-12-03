
//  Sélection des éléments du DOM

const form = document.getElementById("expense-form");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");

const tableBody = document.getElementById("expense-table-body");

const totalAmountEl = document.getElementById("total-amount");
const totalCountEl = document.getElementById("total-count");

const filterButtons = document.querySelectorAll(".filter-btn");

//  Tableau principal des dépenses
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

let activeFilter = "all";

//  Ajouter une dépense
function addExpense(description, amount, category, date) {
    const expense = {
        id: Date.now(), // ID unique
        description,
        amount: Number(amount),
        category,
        date
    };

    expenses.push(expense);
    saveToLocalStorage();
    renderExpenses();
    updateStats();
}

//  Supprimer une dépense
function deleteExpense(id) {
    expenses = expenses.filter(exp => exp.id !== id);
    saveToLocalStorage();
    renderExpenses();
    updateStats();
}

//  Sauvegarde dans Local Storage
function saveToLocalStorage() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

//  Rendu du tableau
function renderExpenses() {
    tableBody.innerHTML = "";

    const filteredExpenses = expenses.filter(exp => {
        if (activeFilter === "all") return true;
        return exp.category === activeFilter;
    });

    filteredExpenses.forEach(exp => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${exp.description}</td>
            <td>${exp.amount.toFixed(2)} €</td>
            <td>${exp.category}</td>
            <td>${exp.date}</td>
            <td>
                <button class="delete-btn" data-id="${exp.id}">Supprimer</button>
            </td>
        `;

        tableBody.appendChild(row);
    });

    // Ajouter les events des boutons supprimer
    document.querySelectorAll(".delete-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = Number(btn.dataset.id);
            deleteExpense(id);
        });
    });
}

//  Mise à jour des statistiques
function updateStats() {
    const totalAmount = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    const totalCount = expenses.length;

    totalAmountEl.textContent = totalAmount.toFixed(2) + " €";
    totalCountEl.textContent = totalCount;
}

//  Gestion du formulaire
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = amountInput.value;
    const category = categoryInput.value;
    const date = dateInput.value;

    if (!description || !amount || !category || !date) {
        alert("Veuillez remplir tous les champs !");
        return;
    }

    addExpense(description, amount, category, date);

    form.reset();
});


//  Système de filtres
filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter;
        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        renderExpenses();
    });
});


//  Initialisation
renderExpenses();
updateStats();
