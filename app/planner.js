// HomeLedger planner: the month's plan, editable. Income and every category
// are inputs; the totals, the group shares and the 50/30/20 comparison all
// recompute on every keystroke. Nothing here is saved anywhere — it is a
// planning tool, and Reset brings the sample back.

import { money, pct, sumPlanned, createState, GROUP_LABELS, GROUP_BLURBS } from './data.js';

const app = document.getElementById('app');

function groupRows(state, group) {
  return state.categories
    .filter((c) => c.group === group)
    .map(
      (c) => `<div class="plan-row" data-cat="${c.id}">
        <div><div class="cat-name">${c.name}</div><div class="cat-note">${c.note}</div></div>
        <input type="number" min="0" step="1" value="${c.planned}" data-planned="${c.id}" aria-label="Planned ${c.name} in dollars">
        <input type="number" min="0" step="1" value="${c.actual}" data-actual="${c.id}" aria-label="Actual ${c.name} in dollars">
        <div class="share" data-share="${c.id}"></div>
      </div>`,
    )
    .join('');
}

function groupSection(state, group) {
  return `<section class="card">
    <h2>${GROUP_LABELS[group]}</h2>
    <p>${GROUP_BLURBS[group]}</p>
    <div class="plan-row" style="border-bottom:2px solid var(--ink); font-weight:700;">
      <div>Category</div><div style="text-align:right;">Planned</div><div style="text-align:right;">Actual</div><div class="share">Share</div>
    </div>
    ${groupRows(state, group)}
  </section>`;
}

function totalsHTML(state) {
  const income = state.income;
  const needs = sumPlanned(state, 'needs');
  const wants = sumPlanned(state, 'wants');
  const savings = sumPlanned(state, 'savings');
  const total = needs + wants + savings;
  const unassigned = income - total;
  const verdict =
    unassigned < 0
      ? `<div class="verdict over">The plan spends ${money(-unassigned)} more than the household earns. Cut a want, or move a savings goal down — the numbers have to balance.</div>`
      : unassigned === 0
        ? `<div class="verdict ok">Every dollar has a job. Nothing is left unassigned — the plan balances exactly.</div>`
        : `<div class="verdict ok">The plan balances with ${money(unassigned)} unassigned. That is the buffer: it covers the categories that run over, and whatever is left goes to the emergency fund.</div>`;
  return `
    <div class="rule-line"><span>Needs — guide ${money(income * 0.5)} (50%)</span><span><strong>${money(needs)}</strong> · ${pct(needs, income)}%</span></div>
    <div class="rule-line"><span>Wants — guide ${money(income * 0.3)} (30%)</span><span><strong>${money(wants)}</strong> · ${pct(wants, income)}%</span></div>
    <div class="rule-line"><span>Savings &amp; debt — guide ${money(income * 0.2)} (20%)</span><span><strong>${money(savings)}</strong> · ${pct(savings, income)}%</span></div>
    <div class="rule-line total"><span>Planned of ${money(income)} income</span><span>${money(total)}</span></div>
    <div class="rule-line"><span>Unassigned</span><span><strong>${money(unassigned)}</strong></span></div>
    ${verdict}`;
}

export function renderPlanner(state) {
  app.innerHTML = `
    <h1>Budget planner</h1>
    <p class="lede">Set the month before it starts. Change any number and the totals, the shares and the verdict below update at once. The sample is November's plan — make it yours.</p>
    <section class="card">
      <div class="field">
        <label for="income">Monthly take-home pay ($)</label>
        <input id="income" type="number" min="0" step="1" value="${state.income}" style="max-width:220px">
      </div>
      <button id="apply-502020">Apply 50/30/20 to the plan</button>
      <button id="reset-plan" class="secondary">Reset to the sample</button>
      <p class="hint">Apply 50/30/20 splits the pay 50 / 30 / 20 across the three groups, keeping each category's share of its group. It is a starting point, not a rule.</p>
    </section>
    ${groupSection(state, 'needs')}
    ${groupSection(state, 'wants')}
    ${groupSection(state, 'savings')}
    <section class="card">
      <h2>The month in one line</h2>
      <div id="plan-totals">${totalsHTML(state)}</div>
    </section>`;

  const refresh = () => {
    document.getElementById('plan-totals').innerHTML = totalsHTML(state);
    state.categories.forEach((c) => {
      const share = document.querySelector(`[data-share="${c.id}"]`);
      if (share) share.textContent = pct(c.planned, state.income) + '% of pay';
    });
  };

  document.getElementById('income').addEventListener('input', (e) => {
    state.income = Math.max(0, Number(e.target.value) || 0);
    refresh();
  });
  app.querySelectorAll('[data-planned]').forEach((input) =>
    input.addEventListener('input', () => {
      const c = state.categories.find((x) => x.id === input.dataset.planned);
      if (c) c.planned = Math.max(0, Number(input.value) || 0);
      refresh();
    }),
  );
  app.querySelectorAll('[data-actual]').forEach((input) =>
    input.addEventListener('input', () => {
      const c = state.categories.find((x) => x.id === input.dataset.actual);
      if (c) c.actual = Math.max(0, Number(input.value) || 0);
      refresh();
    }),
  );
  document.getElementById('apply-502020').addEventListener('click', () => {
    const income = state.income;
    const targets = { needs: income * 0.5, wants: income * 0.3, savings: income * 0.2 };
    for (const group of ['needs', 'wants', 'savings']) {
      const cats = state.categories.filter((c) => c.group === group);
      const groupPlanned = cats.reduce((s, c) => s + c.planned, 0) || 1;
      for (const c of cats) {
        c.planned = Math.round(((c.planned / groupPlanned) * targets[group]) / 5) * 5;
      }
    }
    renderPlanner(state);
  });
  document.getElementById('reset-plan').addEventListener('click', () => {
    // Reset in place, so the state object main.js holds stays the same one.
    const fresh = createState();
    state.income = fresh.income;
    state.categories = fresh.categories;
    state.transactions = fresh.transactions;
    state.goals = fresh.goals;
    state.nextTxId = fresh.nextTxId;
    renderPlanner(state);
  });
  refresh();
}
