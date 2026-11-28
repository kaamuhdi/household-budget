// HomeLedger views: hash router plus the dashboard, expenses, goals and
// guide pages. The planner page lives in planner.js. Every figure on every
// page is computed from the same state, so the numbers always agree.

import {
  SAMPLE_MONTH,
  HOUSEHOLD_NOTE,
  GROUP_LABELS,
  GROUP_BLURBS,
  money,
  pct,
  sumActual,
  sumPlanned,
  categoryById,
  refreshActuals,
  monthsLeft,
  MONTH_HISTORY,
} from './data.js';
import { donutSVG, barsSVG, monthBarsSVG } from './charts.js';
import { renderPlanner } from './planner.js';

const app = document.getElementById('app');
let expenseFilter = 'all';

function route() {
  const hash = location.hash.replace(/^#\/?/, '');
  return hash.split('/')[0] || '';
}

function setActiveNav(current) {
  document.querySelectorAll('nav.main-nav a').forEach((a) => {
    a.classList.toggle('active', (a.dataset.route || '') === current);
  });
}

function sampleNote() {
  return `<p class="sample-note">${HOUSEHOLD_NOTE} Every figure below is computed live from those numbers.</p>`;
}

// --- dashboard -------------------------------------------------------------

function renderDashboard(state) {
  const income = state.income;
  const spent = sumActual(state, 'needs') + sumActual(state, 'wants');
  const saved = sumActual(state, 'savings');
  const left = income - spent - saved;
  const plannedTotal = sumPlanned(state);
  const unassigned = income - plannedTotal;
  const over = state.categories.filter(
    (c) => c.group !== 'savings' && c.actual > c.planned,
  );

  const donut = donutSVG(
    [
      { label: 'Needs', value: sumActual(state, 'needs'), color: '#276738' },
      { label: 'Wants', value: sumActual(state, 'wants'), color: '#e8a317' },
      { label: 'Savings', value: saved, color: '#c96f3b' },
    ],
    'out in Nov',
  );

  const bars = barsSVG(
    state.categories
      .filter((c) => c.group !== 'savings')
      .map((c) => ({ label: c.name, value: c.actual, max: c.planned, over: c.actual > c.planned })),
  );

  const trend = monthBarsSVG(MONTH_HISTORY.map((m) => ({ label: m.month, value: m.spent })));

  const overList = over.length
    ? `<p><strong>Over budget this month:</strong> ${over
        .map((c) => `${c.name} (${money(c.actual)} of ${money(c.planned)})`)
        .join(', ')}. The ${money(unassigned)} unassigned covers it — nothing is hidden.</p>`
    : '<p>No category is over budget this month.</p>';

  app.innerHTML = `
    <section class="hero">
      <h1>${SAMPLE_MONTH} at a glance</h1>
      <p>Take-home pay ${money(income)}. Planned ${money(plannedTotal)} of it, leaving ${money(unassigned)} unassigned. So far ${money(spent)} is spent and ${money(saved)} moved to savings.</p>
      <div class="hero-figures">
        <div class="hf"><div class="label">Income</div><div class="value">${money(income)}</div></div>
        <div class="hf"><div class="label">Spent</div><div class="value">${money(spent)}</div></div>
        <div class="hf"><div class="label">Saved</div><div class="value">${money(saved)}</div></div>
        <div class="hf"><div class="label">Left in the account</div><div class="value">${money(left)}</div></div>
      </div>
    </section>
    ${sampleNote()}
    <div class="grid two">
      <section class="card">
        <h2>Where the money went</h2>
        ${donut}
        <p>Needs are ${pct(sumActual(state, 'needs'), income)}% of pay, wants ${pct(sumActual(state, 'wants'), income)}%, savings ${pct(saved, income)}%. The 50/30/20 guide aims for 50 / 30 / 20 — this household's rent pushes needs higher, and wants lower.</p>
      </section>
      <section class="card">
        <h2>Spending, last six months</h2>
        ${trend}
        <p>Needs plus wants each month. November's ${money(spent)} is the lowest since August — groceries and kids' costs came in under plan.</p>
      </section>
    </div>
    <section class="card">
      <h2>Budget vs actual, by category</h2>
      ${bars}
      ${overList}
      <p><a href="#/expenses">See every transaction</a> or <a href="#/planner">adjust the plan</a>.</p>
    </section>`;
}

// --- expenses --------------------------------------------------------------

function renderExpenses(state) {
  const cats = state.categories;
  const shown = state.transactions
    .filter((t) => expenseFilter === 'all' || t.category === expenseFilter)
    .slice()
    .sort((a, b) => (a.date < b.date ? 1 : -1));
  const shownTotal = shown.reduce((s, t) => s + t.amount, 0);
  const monthTotal = state.transactions.reduce((s, t) => s + t.amount, 0);

  const options = ['all', ...cats.map((c) => c.id)]
    .map(
      (id) =>
        `<option value="${id}" ${id === expenseFilter ? 'selected' : ''}>` +
        `${id === 'all' ? 'All categories' : categoryById(state, id).name}</option>`,
    )
    .join('');

  const rows = shown
    .map((t) => {
      const c = categoryById(state, t.category);
      return `<tr><td>${t.date.slice(5)}</td><td>${c ? c.name : t.category}</td><td>${t.note}</td><td class="num">${money(t.amount)}</td><td><button class="danger" data-del="${t.id}">Delete</button></td></tr>`;
    })
    .join('');

  app.innerHTML = `
    <h1>Expenses</h1>
    <p class="lede">Every dollar out in ${SAMPLE_MONTH}, in the order it left. Filter it, add a row, delete one — every total on the site updates at once.</p>
    ${sampleNote()}
    <section class="card">
      <div class="field-row">
        <div class="field">
          <label for="filter">Show category</label>
          <select id="filter">${options}</select>
        </div>
        <div class="field">
          <label>Showing</label>
          <div><strong>${shown.length}</strong> of ${state.transactions.length} rows · <strong>${money(shownTotal)}</strong></div>
        </div>
        <div class="field">
          <label>Month total, all rows</label>
          <div><strong>${money(monthTotal)}</strong></div>
        </div>
      </div>
      <table>
        <thead><tr><th>Date</th><th>Category</th><th>What it was</th><th class="num">Amount</th><th></th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </section>
    <section class="card">
      <h2>Add an expense</h2>
      <form id="add-form">
        <div class="field-row">
          <div class="field"><label for="f-date">Date</label><input id="f-date" type="date" value="2026-11-30" required></div>
          <div class="field"><label for="f-cat">Category</label><select id="f-cat">${cats.map((c) => `<option value="${c.id}">${c.name}</option>`).join('')}</select></div>
          <div class="field"><label for="f-amount">Amount ($)</label><input id="f-amount" type="number" min="0.01" step="0.01" placeholder="25.00" required></div>
        </div>
        <div class="field"><label for="f-note">What it was</label><input id="f-note" type="text" maxlength="80" placeholder="e.g. Pharmacy" required></div>
        <button type="submit">Add expense</button>
        <p class="hint">Adding a row raises that category's actual on the dashboard too — the site keeps one set of numbers.</p>
      </form>
    </section>`;

  document.getElementById('filter').addEventListener('change', (e) => {
    expenseFilter = e.target.value;
    renderExpenses(state);
  });
  app.querySelectorAll('[data-del]').forEach((b) =>
    b.addEventListener('click', () => {
      const id = Number(b.dataset.del);
      state.transactions = state.transactions.filter((t) => t.id !== id);
      refreshActuals(state);
      renderExpenses(state);
    }),
  );
  document.getElementById('add-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const amount = Number(document.getElementById('f-amount').value);
    const note = document.getElementById('f-note').value.trim();
    const date = document.getElementById('f-date').value;
    const category = document.getElementById('f-cat').value;
    if (!amount || amount <= 0 || !note || !date) return;
    state.transactions.push({ id: state.nextTxId++, date, category, note, amount });
    refreshActuals(state);
    renderExpenses(state);
  });
}

// --- goals -----------------------------------------------------------------

function renderGoals(state) {
  const cards = state.goals
    .map((g, i) => {
      const done = g.saved >= g.target;
      const left = monthsLeft(g);
      const barClass = i === 1 ? 'amber' : i === 2 ? 'terra' : '';
      return `<section class="card">
        <h3>${g.name}</h3>
        <p>${g.note}</p>
        <div class="progress"><div class="${barClass}" style="width:${Math.min(100, pct(g.saved, g.target))}%"></div></div>
        <div class="goal-meta"><span><strong>${money(g.saved)}</strong> of ${money(g.target)}</span><span>${pct(g.saved, g.target)}%</span></div>
        <p>${done ? '<span class="badge under">Reached</span> Goal met — pick a new one.' : `Saving ${money(g.monthly)} a month, about <strong>${left === null ? '—' : left + ' months'}</strong> to go.`}</p>
      </section>`;
    })
    .join('');

  app.innerHTML = `
    <h1>Savings goals</h1>
    <p class="lede">Three things the household is saving for, with the month it expects to get there. The monthly amounts are the same ones in the planner — change one there and the date here moves.</p>
    ${sampleNote()}
    <div class="grid three">${cards}</div>
    <section class="card">
      <h2>Add a goal</h2>
      <form id="goal-form">
        <div class="field-row">
          <div class="field"><label for="g-name">Goal name</label><input id="g-name" type="text" maxlength="40" placeholder="e.g. New sofa" required></div>
          <div class="field"><label for="g-target">Target ($)</label><input id="g-target" type="number" min="1" step="1" placeholder="1500" required></div>
          <div class="field"><label for="g-saved">Saved so far ($)</label><input id="g-saved" type="number" min="0" step="1" value="0" required></div>
        </div>
        <div class="field"><label for="g-monthly">Saving per month ($)</label><input id="g-monthly" type="number" min="1" step="1" placeholder="100" required></div>
        <button type="submit">Add goal</button>
        <p class="hint">The site works out the finish date from your numbers — no date to type.</p>
      </form>
    </section>`;

  document.getElementById('goal-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('g-name').value.trim();
    const target = Number(document.getElementById('g-target').value);
    const saved = Number(document.getElementById('g-saved').value);
    const monthly = Number(document.getElementById('g-monthly').value);
    if (!name || !target || target <= 0 || monthly <= 0 || saved < 0) return;
    state.goals.push({ id: 'g-' + Date.now(), name, target, saved, monthly, note: 'Added by you, just now.' });
    renderGoals(state);
  });
}

// --- guide -----------------------------------------------------------------

function renderGuide(state) {
  const income = state.income;
  const needs = sumPlanned(state, 'needs');
  const wants = sumPlanned(state, 'wants');
  const savings = sumPlanned(state, 'savings');
  const emergency = state.goals[0];

  app.innerHTML = `
    <h1>The guide</h1>
    <p class="lede">How this household's plan works, in plain language — and how to build one of your own.</p>
    ${sampleNote()}
    <section class="card">
      <h2>The 50/30/20 rule, on this household's numbers</h2>
      <p>Split take-home pay three ways: about 50% needs, 30% wants, 20% savings. On ${money(income)} a month that would be ${money(income * 0.5)} / ${money(income * 0.3)} / ${money(income * 0.2)}.</p>
      <table>
        <thead><tr><th>Bucket</th><th class="num">Guide</th><th class="num">This household</th><th>Why</th></tr></thead>
        <tbody>
          <tr><td>Needs</td><td class="num">${money(income * 0.5)}</td><td class="num">${money(needs)} (${pct(needs, income)}%)</td><td>Rent is high where they live; the rest is kept tight.</td></tr>
          <tr><td>Wants</td><td class="num">${money(income * 0.3)}</td><td class="num">${money(wants)} (${pct(wants, income)}%)</td><td>Well under — the slack goes to savings instead.</td></tr>
          <tr><td>Savings</td><td class="num">${money(income * 0.2)}</td><td class="num">${money(savings)} (${pct(savings, income)}%)</td><td>Above the guide, including the extra debt payment.</td></tr>
        </tbody>
      </table>
      <p>The rule is a compass, not a law. A household with expensive rent will run needs over 50% — the fix is to hold wants down, not to give up on saving.</p>
    </section>
    <section class="card">
      <h2>Emergency fund first</h2>
      <p>Three to six months of needs is the usual target. Here needs run ${money(needs)} a month, so three and a half months is about ${money(needs * 3.5)} — the goal is set at ${money(emergency.target)}. It holds ${money(emergency.saved)} so far (${pct(emergency.saved, emergency.target)}%), and at ${money(emergency.monthly)} a month it lands in about ${monthsLeft(emergency)} months.</p>
      <div class="guide-tip">Keep it in a separate savings account. If it sits in the spending account, it gets spent.</div>
    </section>
    <section class="card">
      <h2>Pay yourself first</h2>
      <p>Every transfer on this plan — emergency fund, retirement, holiday, car, extra debt payment — leaves on the 1st, the day the pay lands. What is left is what may be spent. Saving "whatever is left at month end" is how nothing gets saved.</p>
      <h2>Debt: smallest balance, or highest rate?</h2>
      <p>Two honest methods. Pay the smallest balance first and the wins keep you going; pay the highest interest rate first and the maths is cheapest. This household pays ${money(280)} extra a month on top of the minimum — either way, the extra payment is what shortens the loan.</p>
    </section>
    <section class="card">
      <h2>A weekly habit that works</h2>
      <ul class="checklist">
        <li>Sunday evening, ten minutes: open the expenses page and check the week.</li>
        <li>One category over? Move money from a category that is under — never from savings.</li>
        <li>Every payday, confirm the five transfers left before anything was spent.</li>
        <li>Once a month, compare the plan with reality and adjust one number only.</li>
        <li>When a goal is reached, celebrate cheaply — then point its monthly amount at the next goal.</li>
      </ul>
    </section>`;
}

// --- router ----------------------------------------------------------------

export function render(state) {
  const current = route();
  setActiveNav(current);
  if (current === 'planner') renderPlanner(state);
  else if (current === 'expenses') renderExpenses(state);
  else if (current === 'goals') renderGoals(state);
  else if (current === 'guide') renderGuide(state);
  else renderDashboard(state);
  window.scrollTo(0, 0);
}
