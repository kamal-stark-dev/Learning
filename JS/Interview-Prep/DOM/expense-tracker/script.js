const addTransactionForm = document.getElementById("transaction-form");
const transactionsList = document.getElementById(
  "transaction-history-container",
);

const totalBalance = document.getElementById("total-balance");
const totalIncome = document.getElementById("total-income");
const totalExpense = document.getElementById("total-expense");

// Load existing transactions from localStorage
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function saveTransactions() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

// Calculate and update Total Balance, Income, and Expense
function updateTotals() {
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const balance = income - expense;

  // Format negative balance cleanly as -$50.00 instead of $-50.00
  totalBalance.textContent =
    balance < 0
      ? `-$${Math.abs(balance).toFixed(2)}`
      : `$${balance.toFixed(2)}`;
  totalIncome.textContent = `$${income.toFixed(2)}`;
  totalExpense.textContent = `$${expense.toFixed(2)}`;
}

function getTransactionHTML(transaction) {
  const { type, amount, date, title } = transaction;
  return `
  <i class="transaction-icon ${type} ri-arrow-${type === "income" ? "up" : "down"}-long-line"></i>
  <div class="info">
    <p class="transaction-type">${title}</p>
    <p class="transaction-date">${date}</p>
  </div>
  <div class="right">
    <p class="transaction-amount ${type}">$${Number(amount).toFixed(2)}</p>
    <button type="button" class="remove-btn">Remove</button>
  </div>
  `;
}

function renderTransaction(transaction) {
  const newTransaction = document.createElement("div");
  newTransaction.className = "transaction-card";
  newTransaction.dataset.id = transaction.id;

  newTransaction.innerHTML = getTransactionHTML(transaction);
  transactionsList.append(newTransaction);
}

// Remove transaction and recalculate totals
transactionsList.addEventListener("click", (event) => {
  if (event.target.classList.contains("remove-btn")) {
    const card = event.target.closest(".transaction-card");
    const idToRemove = Number(card.dataset.id);

    transactions = transactions.filter((t) => t.id !== idToRemove);
    saveTransactions();
    updateTotals();

    card.remove();
  }
});

// Add transaction and recalculate totals
addTransactionForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const type = event.target["transaction-type"].value;
  const amount = Number(event.target["transaction-amount"].value);
  const rawDate = event.target["transaction-date"].value;
  const title = event.target["transaction-title"].value;

  const dateObj = new Date(`${rawDate}T00:00:00`);
  const date = dateObj.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });

  const newTransactionObj = {
    id: Date.now(),
    type,
    amount,
    date,
    title,
  };

  transactions.push(newTransactionObj);
  saveTransactions();
  renderTransaction(newTransactionObj);
  updateTotals();

  addTransactionForm.reset();
});

// Initial render & calculation on page load
transactions.forEach((transaction) => renderTransaction(transaction));
updateTotals();
