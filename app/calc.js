// Hearth & Ledger — the maths behind the site: totals, variances and the
// debt-payoff calculator. Pure functions, no DOM here, so the reports page
// and the debt page share the same numbers.

export function money(n) {
  return '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function money0(n) {
  return '$' + Math.round(Number(n)).toLocaleString('en-US');
}

export function totalIncome(income) {
  return income.reduce((sum, row) => sum + row.amount, 0);
}

export function totalPlanned(budget) {
  return budget.reduce((sum, row) => sum + row.planned, 0);
}

export function totalActual(budget) {
  return budget.reduce((sum, row) => sum + row.actual, 0);
}

// Recompute each category's actual spend from the transaction list.
export function actualsFromTransactions(budget, transactions) {
  const byCategory = {};
  for (const t of transactions) byCategory[t.category] = (byCategory[t.category] || 0) + t.amount;
  return budget.map((row) => ({ ...row, actual: Math.round((byCategory[row.id] || 0) * 100) / 100 }));
}

// How much of a category's plan is used, as a 0..1+ fraction.
export function usedFraction(row) {
  if (!row.planned) return 0;
  return row.actual / row.planned;
}

// --- Debt payoff -----------------------------------------------------------
// Simulate paying a debt month by month. `monthly` is the amount paid each
// month (at least the minimum). Returns the months to clear it, total
// interest paid, and a monthly balance series for the chart.
export function payoffPlan(debt, monthly) {
  const monthlyRate = debt.apr / 100 / 12;
  let balance = debt.balance;
  let months = 0;
  let interestTotal = 0;
  const series = [Math.round(balance)];
  const pay = Math.max(monthly, debt.minPayment);
  if (pay <= balance * monthlyRate) {
    // The payment never covers the interest: it would never clear.
    return { months: Infinity, interestTotal: Infinity, series, pay };
  }
  while (balance > 0 && months < 600) {
    const interest = balance * monthlyRate;
    interestTotal += interest;
    balance = balance + interest - pay;
    months += 1;
    series.push(Math.max(0, Math.round(balance)));
  }
  return { months, interestTotal: Math.round(interestTotal), series, pay };
}

// Compare paying the minimum with paying minimum + extra each month.
export function payoffComparison(debt, extra) {
  const minimumOnly = payoffPlan(debt, debt.minPayment);
  const withExtra = payoffPlan(debt, debt.minPayment + extra);
  return {
    minimumOnly,
    withExtra,
    monthsSaved: minimumOnly.months - withExtra.months,
    interestSaved: minimumOnly.interestTotal - withExtra.interestTotal,
  };
}

// Months from now until a debt-free date, as "Mar 2028".
export function payoffDate(months) {
  if (!Number.isFinite(months)) return 'never at this payment';
  const d = new Date(2026, 10 + months, 1); // November 2026 + months
  return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

// Project a savings goal: months left at the current monthly contribution.
export function monthsToGoal(goal, monthlyContribution) {
  const left = goal.target - goal.saved;
  if (left <= 0) return 0;
  if (!monthlyContribution || monthlyContribution <= 0) return Infinity;
  return Math.ceil(left / monthlyContribution);
}
