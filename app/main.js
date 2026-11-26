// Hearth & Ledger — the router and the wiring. Hash routes, one page per
// section, every control on every page doing what it says. The state lives
// in store.js; the pages live in views.js.
//
//   #/            Dashboard
//   #/budget      Monthly budget planner
//   #/expenses    Expense tracker
//   #/goals       Savings goals
//   #/debt        Debt payoff calculator
//   #/reports     Six-month reports
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { loadState, setPlanned, addTransaction, removeTransaction, addToGoal, addGoal, resetAll } from './store.js';
import { actualsFromTransactions } from './calc.js';
import { dashboard, budgetPage, expensesPage, goalsPage, debtPage, reportsPage, missingPage } from './views.js';

const app = document.getElementById('app');
const state = loadState();

// The budget page's "spent" column comes from the transactions, so an added
// or deleted expense moves the budget too.
function refreshActuals() {
  state.budget = actualsFromTransactions(state.budget, state.transactions);
}

let expenseFilter = 'all';
let debtId = 'd-card';
let debtExtra = 60;

function route() {
  const hash = location.hash || '#/';
  const [path] = hash.split('?');
  return path;
}

function render() {
  window.__shotReady = false;
  refreshActuals();
  const path = route();
  let html;
  let title = 'Hearth & Ledger — a household budget that adds up';
  if (path === '#/' || path === '#') {
    html = dashboard(state);
  } else if (path === '#/budget') {
    html = budgetPage(state);
    title = 'Budget planner | Hearth & Ledger';
  } else if (path === '#/expenses') {
    html = expensesPage(state, expenseFilter);
    title = 'Expense tracker | Hearth & Ledger';
  } else if (path === '#/goals') {
    html = goalsPage(state);
    title = 'Savings goals | Hearth & Ledger';
  } else if (path === '#/debt') {
    html = debtPage(state, debtId, debtExtra);
    title = 'Debt payoff calculator | Hearth & Ledger';
  } else if (path === '#/reports') {
    html = reportsPage(state);
    title = 'Reports | Hearth & Ledger';
  } else {
    html = missingPage();
    title = 'Not found | Hearth & Ledger';
  }
  document.title = title;
  app.innerHTML = html;
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

// --- Controls ---------------------------------------------------------------

// Budget planner: editing a planned amount saves it at once.
app.addEventListener('input', (event) => {
  const planned = event.target.closest('[data-planned]');
  if (planned) {
    const amount = Number(planned.value);
    if (Number.isFinite(amount) && amount >= 0) setPlanned(state, planned.dataset.planned, amount);
    return;
  }
  if (event.target.id === 'extra-range') {
    debtExtra = Number(event.target.value);
    const label = document.getElementById('extra-label');
    if (label) label.textContent = '$' + debtExtra;
    // Re-render the calculator panel only when the slider settles.
  }
});

app.addEventListener('change', (event) => {
  if (event.target.id === 'extra-range') render();
  if (event.target.id === 'debt-select') {
    debtId = event.target.value;
    render();
  }
  if (event.target.id === 'tx-filter') {
    expenseFilter = event.target.value;
    render();
  }
  // A planned amount typed then left: refresh the totals row.
  if (event.target.closest('[data-planned]')) render();
});

// Add an expense.
app.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.target;
  const msg = document.getElementById('add-msg');
  if (form.id === 'add-expense') {
    const data = new FormData(form);
    addTransaction(state, {
      date: String(data.get('date')),
      description: String(data.get('description')).trim(),
      category: String(data.get('category')),
      amount: Number(data.get('amount')),
    });
    if (msg) msg.textContent = 'Added — the budget, dashboard and reports have updated.';
    form.reset();
    form.querySelector('[name="date"]').value = '2026-11-26';
    render();
    const after = document.getElementById('add-msg');
    if (after) after.textContent = 'Added — the budget, dashboard and reports have updated.';
    return;
  }
  if (form.id === 'add-goal') {
    const data = new FormData(form);
    addGoal(state, { name: String(data.get('name')).trim(), target: Number(data.get('target')) });
    render();
    const after = document.getElementById('goal-msg');
    if (after) after.textContent = 'Goal created — add your first savings to it below.';
    return;
  }
  const goalForm = form.closest('[data-goal]');
  if (goalForm) {
    const data = new FormData(form);
    addToGoal(state, goalForm.dataset.goal, Number(data.get('amount')));
    render();
  }
});

// Delete an added expense, or reset all example data.
app.addEventListener('click', (event) => {
  const del = event.target.closest('[data-action="delete-tx"]');
  if (del) {
    removeTransaction(state, del.dataset.id);
    render();
    return;
  }
  if (event.target.closest('[data-action="reset-all"]')) {
    if (window.confirm('Reset everything to the original example figures?')) {
      const fresh = resetAll();
      state.budget = fresh.budget;
      state.goals = fresh.goals;
      state.transactions = fresh.transactions;
      state.extraTransactions = fresh.extraTransactions;
      state.extraGoals = fresh.extraGoals;
      state.plannedOverrides = fresh.plannedOverrides;
      state.savedOverrides = fresh.savedOverrides;
      expenseFilter = 'all';
      render();
    }
  }
});

window.addEventListener('hashchange', render);
render();
