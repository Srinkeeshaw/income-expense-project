
// Get HTML elements

const form = document.getElementById("transactionForm");
const description = document.getElementById("description");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const category = document.getElementById("category");
const date = document.getElementById("date");

const transactionList = document.getElementById("transactionList");
const totalIncome = document.getElementById("totalIncome");
const totalExpense = document.getElementById("totalExpense");
const balance = document.getElementById("balance");
const errorMessage = document.getElementById("errorMessage");

// Load data from localStorage

let transactions = JSON.parse(
    localStorage.getItem("transactions")
) || [];

// Set today's date

date.value = new Date().toISOString().split("T")[0];

// Add transaction

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const desc = description.value.trim();
    const amt = Number(amount.value);
    const transactionType = type.value;
    const cat = category.value;
    const transactionDate = date.value;

    // Validation

    if (!desc || !amt || amt <= 0 ||
        !transactionType || !cat || !transactionDate) {

        errorMessage.textContent =
            "Please fill all fields with valid details.";

        return;
    }

    if (!Number.isFinite(amt)) {
        errorMessage.textContent = "Enter a valid amount.";
        return;
    }

    errorMessage.textContent = "";

    // Create transaction object

    const transaction = {
        id: Date.now(),
        description: desc,
        amount: amt,
        type: transactionType,
        category: cat,
        date: transactionDate
    };

    transactions.push(transaction);

    saveData();
    displayTransactions();

    form.reset();
    date.value = new Date().toISOString().split("T")[0];
});

// Save data

const saveData = () => {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
};

// Display transactions

function displayTransactions() {

    transactionList.innerHTML = "";

    if (transactions.length === 0) {
        transactionList.innerHTML =
            `<p class="empty">
            No transactions yet. Add your first transaction!
            </p>`;

    } else {

        transactions.forEach(({id, description, amount, type, category, date}) => {

            const item = document.createElement("div");

            item.className = `transaction ${type}`;

            const details = document.createElement("div");

            const title = document.createElement("h3");
            title.textContent = description;

            const info = document.createElement("small");
            info.textContent = `${category} | ${date}`;

            details.append(title, info);

            const right = document.createElement("div");

            const money = document.createElement("span");
            money.className = "amount";

            money.textContent =
                `${type === "income" ? "+" : "-"}₹${amount.toFixed(2)}`;

            const deleteButton = document.createElement("button");
            deleteButton.className = "delete-btn";
            deleteButton.textContent = "Delete";

            deleteButton.addEventListener("click", () => {
                deleteTransaction(id);
            });

            right.append(money, document.createTextNode(" "), deleteButton);

            item.append(details, right);

            transactionList.appendChild(item);
        });
    }

    updateSummary();
}

// Update summary

function updateSummary() {

    const income = transactions
        .filter(t => t.type === "income")
        .reduce((sum, t) => sum + t.amount, 0);

    const expense = transactions
        .filter(t => t.type === "expense")
        .reduce((sum, t) => sum + t.amount, 0);

    const total = income - expense;

    totalIncome.textContent = `₹${income.toFixed(2)}`;
    totalExpense.textContent = `₹${expense.toFixed(2)}`;
    balance.textContent = `₹${total.toFixed(2)}`;
}

// Delete transaction

function deleteTransaction(id) {

    transactions = transactions.filter(
        transaction => transaction.id !== id
    );

    saveData();
    displayTransactions();
}

// Dark mode

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    themeToggle.textContent =
        isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
});

// Initial display

displayTransactions();
