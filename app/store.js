// Hearth & Ledger — the state the household edits: budget plans, extra
// transactions, savings contributions. Everything starts from data.js and
// is kept in localStorage (with an in-memory fallback), so a family's edits
// survive a reload and the site still works with storage off.

import { BUDGET, DEBTS, GOALS, TRANSACTIONS } from './data.js';

const KEY = 'hearth-ledger-v1';

function loadStored() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveStored(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Storage unavailable (private mode, hosting limits): keep working in memory.
  }
}

// Deep copy of the seed data, merged with anything the household saved.
export function loadState() {
  const stored = loadStored() || {};
  const budget = BUDGET.map((row) => ({
    ...row,
    planned: stored.planned?.[row.id] ?? row.planned,
  }));
  const goals = GOALS.map((g) => ({
    ...g,
    saved: stored.saved?.[g.id] ?? g.saved,
  }));
  const extraTransactions = Array.isArray(stored.transactions) ? stored.transactions : [];
  const transactions = [...extraTransactions, ...TRANSACTIONS].sort((a, b) =>
    a.date < b.date ? 1 : a.date > b.date ? -1 : 0,
  );
  const extraGoals = Array.isArray(stored.extraGoals) ? stored.extraGoals : [];
  return {
    budget,
    debts: DEBTS,
    goals: [...goals, ...extraGoals],
    transactions,
    extraTransactions,
    extraGoals,
    plannedOverrides: stored.planned || {},
    savedOverrides: stored.saved || {},
  };
}

export function persist(state) {
  saveStored({
    planned: state.plannedOverrides,
    saved: state.savedOverrides,
    transactions: state.extraTransactions,
    extraGoals: state.extraGoals,
  });
}

export function setPlanned(state, categoryId, amount) {
  const row = state.budget.find((r) => r.id === categoryId);
  if (!row) return;
  row.planned = Math.max(0, Math.round(amount));
  state.plannedOverrides[categoryId] = row.planned;
  persist(state);
}

export function addTransaction(state, { date, description, category, amount }) {
  const entry = {
    id: 'u' + Date.now().toString(36),
    date,
    description,
    category,
    amount: Math.round(amount * 100) / 100,
  };
  state.extraTransactions.unshift(entry);
  state.transactions.unshift(entry);
  state.transactions.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  persist(state);
  return entry;
}

export function removeTransaction(state, id) {
  state.extraTransactions = state.extraTransactions.filter((t) => t.id !== id);
  state.transactions = state.transactions.filter((t) => t.id !== id);
  persist(state);
}

export function addToGoal(state, goalId, amount) {
  const goal = state.goals.find((g) => g.id === goalId);
  if (!goal) return;
  goal.saved = Math.round((goal.saved + amount) * 100) / 100;
  if (goalId.startsWith('g-')) {
    state.savedOverrides[goalId] = goal.saved;
  } else {
    const extra = state.extraGoals.find((g) => g.id === goalId);
    if (extra) extra.saved = goal.saved;
  }
  persist(state);
}

export function addGoal(state, { name, target }) {
  const goal = {
    id: 'u' + Date.now().toString(36),
    name,
    target: Math.round(target),
    saved: 0,
    note: 'Added by the household',
  };
  state.extraGoals.push(goal);
  state.goals.push(goal);
  persist(state);
  return goal;
}

export function resetAll() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // Nothing stored; nothing to clear.
  }
  return loadState();
}
