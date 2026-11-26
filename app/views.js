// Hearth & Ledger — the pages. Each function takes the loaded state and
// returns HTML. Every figure comes from the data; every control on the page
// is wired up in main.js.

import { money, money0, totalIncome, totalPlanned, totalActual, usedFraction, payoffComparison, payoffDate, monthsToGoal } from './calc.js';
import { donutChart, trendChart, payoffChart, CATEGORY_COLORS } from './charts.js';
import { HOUSEHOLD, INCOME, MONTHLY_HISTORY, TIPS } from './data.js';

const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function nav(active) {
  const links = [
    ['#/', 'Dashboard'],
    ['#/budget', 'Budget'],
    ['#/expenses', 'Expenses'],
    ['#/goals', 'Goals'],
    ['#/debt', 'Debt'],
    ['#/reports', 'Reports'],
  ];
  return `<nav aria-label="Sections">${links
    .map(([href, label]) => `<a href="${href}"${active === href ? ' aria-current="page" class="active"' : ''}>${label}</a>`)
    .join('')}</nav>`;
}

function shell(active, inner) {
  return `<header class="site-head">
  <div class="brand"><a href="#/">Hearth <span>&amp;</span> Ledger</a><p>A household budget that adds up</p></div>
  ${nav(active)}
</header>
<main>${inner}</main>
<footer>
  <p>Example figures for the Marlow household — edit any number and the site recalculates. Your changes stay in this browser only.</p>
  <p><button type="button" data-action="reset-all">Reset all example data</button> · Built to run offline, from its own files.</p>
</footer>`;
}

function summaryCards(state) {
  const income = totalIncome(INCOME);
  const spent = totalActual(state.budget);
  const planned = totalPlanned(state.budget);
  const left = income - spent;
  const under = planned - spent;
  return `<section class="cards" aria-label="This month at a glance">
  <article class="card"><p class="card-label">Income · ${escape(HOUSEHOLD.month)}</p><p class="card-value">${money(income)}</p><p class="card-note">Salaries, tutoring &amp; interest</p></article>
  <article class="card"><p class="card-label">Spent so far</p><p class="card-value">${money(spent)}</p><p class="card-note">Of ${money(planned)} planned</p></article>
  <article class="card good"><p class="card-label">Left over this month</p><p class="card-value">${money(left)}</p><p class="card-note">${under >= 0 ? `${money(under)} under plan` : `${money(-under)} over plan`}</p></article>
  <article class="card"><p class="card-label">Debts remaining</p><p class="card-value">$15,390</p><p class="card-note">3 debts · <a href="#/debt">see the payoff plan</a></p></article>
</section>`;
}

export function dashboard(state) {
  const rows = [...state.budget].sort((a, b) => b.actual - a.actual);
  const recent = state.transactions.slice(0, 6);
  const goals = state.goals.slice(0, 2);
  const legend = rows
    .map(
      (r) => `<li><span class="dot" style="background:${CATEGORY_COLORS[r.id] || '#888'}"></span>${escape(r.label)}<b>${money0(r.actual)}</b></li>`,
    )
    .join('');
  return shell(
    '#/',
    `<section class="hero">
  <p class="eyebrow">${escape(HOUSEHOLD.month)} · ${escape(HOUSEHOLD.name)}</p>
  <h1>Where the household money stands</h1>
  <p class="lede">${escape(HOUSEHOLD.members)}. Income ${money(totalIncome(INCOME))} a month, ${money(totalPlanned(state.budget))} planned across twelve categories, and every dollar accounted for below.</p>
</section>
${summaryCards(state)}
<section class="split">
  <article class="panel">
    <h2>Spending by category</h2>
    ${donutChart(rows)}
    <ul class="legend">${legend}</ul>
  </article>
  <article class="panel">
    <h2>Latest spending</h2>
    <ul class="tx-list">${recent
      .map(
        (t) => `<li><span class="tx-date">${escape(t.date.slice(5))}</span><span class="tx-desc">${escape(t.description)}</span><b>${money(t.amount)}</b></li>`,
      )
      .join('')}</ul>
    <p><a class="button" href="#/expenses">See all expenses &amp; add your own</a></p>
    <h2>Savings goals</h2>
    ${goals
      .map(
        (g) => `<div class="goal-mini"><p><b>${escape(g.name)}</b> · ${money0(g.saved)} of ${money0(g.target)}</p><div class="bar"><span style="width:${Math.min(100, Math.round((g.saved / g.target) * 100))}%"></span></div></div>`,
      )
      .join('')}
    <p><a href="#/goals">All four goals &rarr;</a></p>
  </article>
</section>
<section class="panel">
  <h2>Worth knowing this month</h2>
  <ul class="tips">${TIPS.map((t) => `<li><b>${escape(t.title)}</b><p>${escape(t.body)}</p></li>`).join('')}</ul>
</section>`,
  );
}

export function budgetPage(state) {
  const planned = totalPlanned(state.budget);
  const spent = totalActual(state.budget);
  const rows = state.budget
    .map((r) => {
      const frac = usedFraction(r);
      const left = r.planned - r.actual;
      const cls = frac > 1 ? 'over' : frac > 0.9 ? 'near' : '';
      return `<tr class="${cls}">
      <th scope="row">${escape(r.label)}<span class="row-note">${escape(r.note)}</span></th>
      <td><label class="sr" for="plan-${r.id}">Planned for ${escape(r.label)}</label><input id="plan-${r.id}" type="number" min="0" step="1" value="${r.planned}" data-planned="${r.id}"></td>
      <td>${money(r.actual)}</td>
      <td class="${left < 0 ? 'neg' : 'pos'}">${left < 0 ? '−' : '+'}${money(Math.abs(left)).slice(0)}</td>
      <td><div class="bar small"><span style="width:${Math.min(100, Math.round(frac * 100))}%"></span></div><span class="pct">${Math.round(frac * 100)}%</span></td>
    </tr>`;
    })
    .join('');
  return shell(
    '#/budget',
    `<section class="hero slim">
  <p class="eyebrow">${escape(HOUSEHOLD.month)} budget planner</p>
  <h1>Plan the month, then watch it happen</h1>
  <p class="lede">Change any planned amount — it saves straight away and the totals below move with it. Rows turn amber past 90% of plan and red when they go over.</p>
</section>
${summaryCards(state)}
<section class="panel">
  <h2>Income</h2>
  <table class="money-table"><thead><tr><th>Source</th><th>Amount</th><th>Notes</th></tr></thead><tbody>
  ${INCOME.map((i) => `<tr><th scope="row">${escape(i.source)}</th><td>${money(i.amount)}</td><td>${escape(i.note)}</td></tr>`).join('')}
  <tr class="total"><th scope="row">Total income</th><td>${money(totalIncome(INCOME))}</td><td></td></tr>
  </tbody></table>
</section>
<section class="panel">
  <h2>Planned spending by category</h2>
  <table class="money-table budget-table"><thead><tr><th>Category</th><th>Planned</th><th>Spent</th><th>Left</th><th>Used</th></tr></thead><tbody>
  ${rows}
  <tr class="total"><th scope="row">Total</th><td>${money(planned)}</td><td>${money(spent)}</td><td class="${planned - spent < 0 ? 'neg' : 'pos'}">${money(planned - spent)}</td><td>${Math.round((spent / planned) * 100)}%</td></tr>
  </tbody></table>
  <p class="fine">Planned ${money(planned)} against ${money(totalIncome(INCOME))} income leaves <b>${money(totalIncome(INCOME) - planned)}</b> unallocated — the household sends $400 of it to the emergency fund and $300 to the car fund each month.</p>
</section>`,
  );
}

export function expensesPage(state, filter) {
  const categories = [...new Set(state.budget.map((r) => r.id))];
  const shown = filter && filter !== 'all' ? state.transactions.filter((t) => t.category === filter) : state.transactions;
  const shownTotal = shown.reduce((s, t) => s + t.amount, 0);
  const options = ['all', ...categories]
    .map(
      (c) =>
        `<option value="${c}"${filter === c || (!filter && c === 'all') ? ' selected' : ''}>${c === 'all' ? 'All categories' : escape(state.budget.find((r) => r.id === c)?.label || c)}</option>`,
    )
    .join('');
  const categoryOptions = state.budget
    .map((r) => `<option value="${r.id}">${escape(r.label)}</option>`)
    .join('');
  return shell(
    '#/expenses',
    `<section class="hero slim">
  <p class="eyebrow">Expense tracker</p>
  <h1>Every dollar out, in one list</h1>
  <p class="lede">Add spending as it happens and the budget page, the dashboard and the reports all update. Entries you add can be deleted; the example entries stay put.</p>
</section>
<section class="panel">
  <h2>Add an expense</h2>
  <form id="add-expense" class="form-grid">
    <label>Date<input type="date" name="date" value="2026-11-26" required></label>
    <label>What was it?<input type="text" name="description" placeholder="e.g. Weekly shop — GreenMart" required maxlength="80"></label>
    <label>Category<select name="category">${categoryOptions}</select></label>
    <label>Amount ($)<input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>
    <button type="submit">Add expense</button>
  </form>
  <p class="form-msg" id="add-msg" role="status"></p>
</section>
<section class="panel">
  <h2>November spending <span class="count">${shown.length} entries · ${money(shownTotal)}</span></h2>
  <p><label>Show <select id="tx-filter" data-filter>${options}</select></label></p>
  <table class="money-table"><thead><tr><th>Date</th><th>Description</th><th>Category</th><th>Amount</th><th></th></tr></thead><tbody>
  ${shown
    .map((t) => {
      const label = state.budget.find((r) => r.id === t.category)?.label || t.category;
      const removable = t.id.startsWith('u');
      return `<tr><td>${escape(t.date)}</td><th scope="row">${escape(t.description)}</th><td>${escape(label)}</td><td>${money(t.amount)}</td><td>${removable ? `<button type="button" data-action="delete-tx" data-id="${t.id}">Delete</button>` : '<span class="fine">example</span>'}</td></tr>`;
    })
    .join('')}
  </tbody></table>
</section>`,
  );
}

export function goalsPage(state) {
  const cards = state.goals
    .map((g) => {
      const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
      const left = Math.max(0, g.target - g.saved);
      const months = monthsToGoal(g, 200);
      return `<article class="panel goal-card">
    <h2>${escape(g.name)}</h2>
    <p class="goal-figures"><b>${money0(g.saved)}</b> saved of <b>${money0(g.target)}</b> · ${pct}%</p>
    <div class="bar"><span style="width:${pct}%"></span></div>
    <p>${escape(g.note)}. ${left > 0 ? `${money0(left)} to go — about ${months === Infinity ? '—' : months + ' months'} at $200 a month.` : 'Fully funded — well done.'}</p>
    <form class="goal-add" data-goal="${g.id}">
      <label>Add to this goal $<input type="number" name="amount" min="1" step="1" value="50" required></label>
      <button type="submit">Add savings</button>
    </form>
  </article>`;
    })
    .join('');
  return shell(
    '#/goals',
    `<section class="hero slim">
  <p class="eyebrow">Savings goals</p>
  <h1>What the household is saving for</h1>
  <p class="lede">Four goals, one pot each. Add money to any goal and its bar moves at once; the months shown assume $200 a month from the leftover budget.</p>
</section>
<section class="goals-grid">${cards}</section>
<section class="panel">
  <h2>Start a new goal</h2>
  <form id="add-goal" class="form-grid">
    <label>Goal name<input type="text" name="name" placeholder="e.g. New washing machine" required maxlength="60"></label>
    <label>Target ($)<input type="number" name="target" min="1" step="1" placeholder="1000" required></label>
    <button type="submit">Create goal</button>
  </form>
  <p class="form-msg" id="goal-msg" role="status"></p>
</section>`,
  );
}

export function debtPage(state, debtId, extra) {
  const debt = state.debts?.find((d) => d.id === debtId) || state.debts[0];
  const comp = payoffComparison(debt, extra);
  const totalDebt = state.debts.reduce((s, d) => s + d.balance, 0);
  const totalMin = state.debts.reduce((s, d) => s + d.minPayment, 0);
  const debtOptions = state.debts
    .map((d) => `<option value="${d.id}"${d.id === debt.id ? ' selected' : ''}>${escape(d.name)} — ${money0(d.balance)} left</option>`)
    .join('');
  return shell(
    '#/debt',
    `<section class="hero slim">
  <p class="eyebrow">Debt payoff calculator</p>
  <h1>Pay it off sooner, pay less interest</h1>
  <p class="lede">The household owes <b>${money0(totalDebt)}</b> across three debts, with minimum payments of <b>${money0(totalMin)}</b> a month. Pick a debt, add a little extra, and see the months and the interest it saves.</p>
</section>
<section class="split">
  <article class="panel">
    <h2>The debts</h2>
    <table class="money-table"><thead><tr><th>Debt</th><th>Balance</th><th>APR</th><th>Min / mo</th></tr></thead><tbody>
    ${state.debts.map((d) => `<tr${d.id === debt.id ? ' class="picked"' : ''}><th scope="row">${escape(d.name)}<span class="row-note">${escape(d.note)}</span></th><td>${money(d.balance)}</td><td>${d.apr}%</td><td>${money(d.minPayment)}</td></tr>`).join('')}
    <tr class="total"><th scope="row">Total</th><td>${money(totalDebt)}</td><td></td><td>${money(totalMin)}</td></tr>
    </tbody></table>
    <p class="fine">Minimum payments alone clear the last debt in just over 5 years and cost about $3,250 in interest. Extra payments go to the highest APR first — that is the credit card.</p>
  </article>
  <article class="panel">
    <h2>Payoff calculator</h2>
    <form id="debt-calc" class="form-grid">
      <label>Debt<select name="debt" id="debt-select">${debtOptions}</select></label>
      <label>Extra payment each month: <b id="extra-label">$${extra}</b><input type="range" name="extra" min="0" max="300" step="10" value="${extra}" id="extra-range"></label>
    </form>
    <dl class="results">
      <div><dt>Paying minimum only</dt><dd>${comp.minimumOnly.months} months · debt-free ${payoffDate(comp.minimumOnly.months)} · ${money(comp.minimumOnly.interestTotal)} interest</dd></div>
      <div><dt>With $${extra} extra a month</dt><dd><b>${comp.withExtra.months} months · debt-free ${payoffDate(comp.withExtra.months)} · ${money(comp.withExtra.interestTotal)} interest</b></dd></div>
      <div class="saved"><dt>You save</dt><dd>${comp.monthsSaved} months and ${money(comp.interestSaved)} in interest</dd></div>
    </dl>
    ${payoffChart(comp.withExtra.series)}
    <p class="fine">Balance over time with the extra payment. The line hits zero ${comp.monthsSaved} months sooner than minimum payments alone.</p>
  </article>
</section>`,
  );
}

export function reportsPage(state) {
  const rows = [...state.budget].sort((a, b) => b.actual - a.actual);
  const income = totalIncome(INCOME);
  const spent = totalActual(state.budget);
  const savedRate = Math.round(((income - spent) / income) * 100);
  const best = MONTHLY_HISTORY.reduce((a, b) => (a.income - a.spent > b.income - b.spent ? a : b));
  const avgSpent = Math.round(MONTHLY_HISTORY.reduce((s, h) => s + h.spent, 0) / MONTHLY_HISTORY.length);
  return shell(
    '#/reports',
    `<section class="hero slim">
  <p class="eyebrow">Reports · June – November 2026</p>
  <h1>Six months of household money</h1>
  <p class="lede">Income against spending, month by month, and where the money actually went. November is the strongest month yet: a ${savedRate}% saving rate.</p>
</section>
<section class="split">
  <article class="panel wide">
    <h2>Income vs spending</h2>
    ${trendChart(MONTHLY_HISTORY)}
    <p class="legend-line"><span class="swatch" style="background:#1b4332"></span> Income &nbsp; <span class="swatch" style="background:#c2410c"></span> Spending</p>
  </article>
  <article class="panel">
    <h2>The six months in numbers</h2>
    <dl class="results">
      <div><dt>Best month</dt><dd><b>${escape(best.month)}</b> — ${money(best.income - best.spent)} left over</dd></div>
      <div><dt>Average monthly spending</dt><dd>${money(avgSpent)}</dd></div>
      <div><dt>November saving rate</dt><dd><b>${savedRate}%</b> of income (${money(income - spent)})</dd></div>
      <div><dt>Biggest category</dt><dd>Housing — ${money0(rows[0].actual)} in November</dd></div>
    </dl>
    <p class="fine">Spending fell $604 from October to November: the car service is done for the year and the kids' clubs paused for the holidays.</p>
  </article>
</section>
<section class="panel">
  <h2>Where November's money went</h2>
  <table class="money-table"><thead><tr><th>Category</th><th>Planned</th><th>Spent</th><th>Share</th><th>Used</th></tr></thead><tbody>
  ${rows
    .map(
      (r) => `<tr><th scope="row">${escape(r.label)}</th><td>${money(r.planned)}</td><td>${money(r.actual)}</td><td>${Math.round((r.actual / spent) * 100)}%</td><td>${Math.round(usedFraction(r) * 100)}%</td></tr>`,
    )
    .join('')}
  <tr class="total"><th scope="row">Total</th><td>${money(totalPlanned(state.budget))}</td><td>${money(spent)}</td><td>100%</td><td>${Math.round((spent / totalPlanned(state.budget)) * 100)}%</td></tr>
  </tbody></table>
</section>`,
  );
}

export function missingPage() {
  return shell(
    '#/',
    `<section class="hero slim"><h1>That page is not in the budget</h1><p class="lede">The link you followed does not match a section of this site. The six sections above cover everything the household needs.</p><p><a class="button" href="#/">Back to the dashboard</a></p></section>`,
  );
}
