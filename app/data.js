// HomeLedger sample data — one household, November 2026, all figures in USD.
// The numbers are a labelled sample, and they tie out: every category total
// below is the exact sum of the transactions listed for it, and the month
// totals on the dashboard are computed from these same rows.

export const SAMPLE_MONTH = 'November 2026';
export const HOUSEHOLD_NOTE =
  'Sample household: two adults and one child, one take-home pay, November 2026.';

// Monthly take-home pay after tax.
export const MONTHLY_INCOME = 5850;

// Budget categories. planned = what the household set aside at the start of
// the month; actual = what really went out. group is needs / wants / savings.
export const CATEGORIES = [
  { id: 'housing', name: 'Rent & housing', group: 'needs', planned: 1650, actual: 1650, note: 'Monthly rent, Maple Court flat.' },
  { id: 'utilities', name: 'Utilities', group: 'needs', planned: 215, actual: 198, note: 'Electric, water and broadband.' },
  { id: 'groceries', name: 'Groceries', group: 'needs', planned: 640, actual: 612, note: 'Weekly shop at GreenMart.' },
  { id: 'transport', name: 'Transport', group: 'needs', planned: 355, actual: 371, note: 'Fuel, bus pass, parking.' },
  { id: 'insurance', name: 'Insurance', group: 'needs', planned: 185, actual: 185, note: 'Home insurance, paid yearly in monthly slices.' },
  { id: 'phone', name: 'Mobile phones', group: 'needs', planned: 85, actual: 85, note: 'Two lines, one plan.' },
  { id: 'kids', name: 'Kids & school', group: 'needs', planned: 290, actual: 246, note: 'Lunches, lessons and school supplies.' },
  { id: 'dining', name: 'Eating out', group: 'wants', planned: 220, actual: 268, note: 'Takeaways and one family dinner out.' },
  { id: 'streaming', name: 'Streaming & apps', group: 'wants', planned: 48, actual: 48, note: 'One bundle for films and music.' },
  { id: 'gym', name: 'Gym & sport', group: 'wants', planned: 55, actual: 55, note: 'One membership, shared.' },
  { id: 'hobbies', name: 'Hobbies & books', group: 'wants', planned: 95, actual: 80, note: 'Books and craft supplies.' },
  { id: 'travel', name: 'Travel fund', group: 'wants', planned: 180, actual: 180, note: 'Set aside for the summer trip.' },
  { id: 'clothing', name: 'Clothing', group: 'wants', planned: 105, actual: 132, note: 'A winter jacket and basics.' },
  { id: 'emergency', name: 'Emergency fund', group: 'savings', planned: 420, actual: 420, note: 'Moved to savings on payday.' },
  { id: 'retirement', name: 'Retirement', group: 'savings', planned: 480, actual: 480, note: 'Automatic transfer, first of the month.' },
  { id: 'holiday', name: 'Holiday fund', group: 'savings', planned: 160, actual: 160, note: 'A little each month, no surprises in July.' },
  { id: 'car', name: 'New car fund', group: 'savings', planned: 250, actual: 250, note: 'Saving for a deposit, not a loan.' },
  { id: 'debt', name: 'Extra debt payment', group: 'savings', planned: 280, actual: 280, note: 'On top of the minimum, to clear it sooner.' },
];

// Needs + wants actually spent, by month (savings transfers excluded).
export const MONTH_HISTORY = [
  { month: 'Jun', spent: 4020 },
  { month: 'Jul', spent: 4310 },
  { month: 'Aug', spent: 3980 },
  { month: 'Sep', spent: 4180 },
  { month: 'Oct', spent: 4240 },
  { month: 'Nov', spent: 4110 },
];

// Every transaction of the month. Each category's rows sum exactly to its
// `actual` above (rent 1650, utilities 198, groceries 612, transport 371,
// insurance 185, phones 85, kids 246, dining 268, streaming 48, gym 55,
// hobbies 80, travel 180, clothing 132, savings 1590).
export const TRANSACTIONS = [
  { date: '2026-11-01', category: 'housing', note: 'Rent — Maple Court flat', amount: 1650 },
  { date: '2026-11-01', category: 'emergency', note: 'Transfer to emergency fund', amount: 420 },
  { date: '2026-11-01', category: 'retirement', note: 'Transfer to retirement', amount: 480 },
  { date: '2026-11-01', category: 'holiday', note: 'Transfer to holiday fund', amount: 160 },
  { date: '2026-11-01', category: 'car', note: 'Transfer to new car fund', amount: 250 },
  { date: '2026-11-01', category: 'debt', note: 'Extra payment on the card', amount: 280 },
  { date: '2026-11-01', category: 'travel', note: 'Transfer to travel fund', amount: 180 },
  { date: '2026-11-02', category: 'groceries', note: 'GreenMart weekly shop', amount: 86.4 },
  { date: '2026-11-03', category: 'transport', note: 'Fuel', amount: 52 },
  { date: '2026-11-04', category: 'dining', note: 'Pizza night', amount: 38 },
  { date: '2026-11-05', category: 'utilities', note: 'Electric bill', amount: 112 },
  { date: '2026-11-06', category: 'kids', note: 'School lunches', amount: 64 },
  { date: '2026-11-07', category: 'gym', note: 'Gym membership', amount: 55 },
  { date: '2026-11-08', category: 'insurance', note: 'Home insurance', amount: 185 },
  { date: '2026-11-09', category: 'groceries', note: 'GreenMart weekly shop', amount: 74.2 },
  { date: '2026-11-10', category: 'transport', note: 'Fuel', amount: 48 },
  { date: '2026-11-11', category: 'dining', note: 'Takeaway', amount: 46 },
  { date: '2026-11-11', category: 'phone', note: 'Mobile plans, two lines', amount: 85 },
  { date: '2026-11-12', category: 'utilities', note: 'Water bill', amount: 38 },
  { date: '2026-11-12', category: 'hobbies', note: 'Books', amount: 34 },
  { date: '2026-11-13', category: 'kids', note: 'Swimming lessons', amount: 88 },
  { date: '2026-11-14', category: 'transport', note: 'Monthly bus pass', amount: 95 },
  { date: '2026-11-15', category: 'streaming', note: 'Streaming bundle', amount: 48 },
  { date: '2026-11-16', category: 'groceries', note: 'GreenMart weekly shop', amount: 91.75 },
  { date: '2026-11-17', category: 'transport', note: 'Fuel', amount: 54 },
  { date: '2026-11-17', category: 'clothing', note: 'Winter jacket', amount: 96 },
  { date: '2026-11-18', category: 'dining', note: 'Family restaurant', amount: 92 },
  { date: '2026-11-19', category: 'kids', note: 'School supplies', amount: 42 },
  { date: '2026-11-20', category: 'utilities', note: 'Broadband', amount: 48 },
  { date: '2026-11-21', category: 'transport', note: 'Parking', amount: 22 },
  { date: '2026-11-22', category: 'hobbies', note: 'Craft supplies', amount: 46 },
  { date: '2026-11-23', category: 'groceries', note: 'GreenMart weekly shop', amount: 68.9 },
  { date: '2026-11-24', category: 'dining', note: 'Lunch out', amount: 41 },
  { date: '2026-11-25', category: 'kids', note: 'Birthday present', amount: 52 },
  { date: '2026-11-26', category: 'transport', note: 'Fuel', amount: 49 },
  { date: '2026-11-26', category: 'clothing', note: 'Socks and basics', amount: 36 },
  { date: '2026-11-27', category: 'groceries', note: 'GreenMart weekly shop', amount: 142.35 },
  { date: '2026-11-27', category: 'dining', note: 'Takeaway', amount: 51 },
  { date: '2026-11-28', category: 'transport', note: 'Car wash', amount: 15 },
  { date: '2026-11-29', category: 'transport', note: 'Fuel', amount: 36 },
  { date: '2026-11-30', category: 'groceries', note: 'GreenMart weekly shop', amount: 148.4 },
];

// Savings goals. monthsLeft is derived, never typed: (target - saved) / monthly.
export const GOALS = [
  { id: 'g-emergency', name: 'Emergency fund', target: 12000, saved: 7850, monthly: 420, note: 'About three and a half months of needs. Once it hits $12,000 the $420 a month moves to the car.' },
  { id: 'g-holiday', name: 'Summer holiday', target: 2400, saved: 1120, monthly: 160, note: 'A week by the sea in July, flights included.' },
  { id: 'g-car', name: 'New car deposit', target: 6000, saved: 1850, monthly: 250, note: 'A deposit, so the next car is bought with a small loan or none.' },
];

export const GROUP_LABELS = { needs: 'Needs', wants: 'Wants', savings: 'Savings & debt' };
export const GROUP_BLURBS = {
  needs: 'The bills that keep the house running. The 50/30/20 guide says about half of take-home pay.',
  wants: 'The fun part — but capped, so it never eats the savings. The guide says about 30%.',
  savings: 'Paid first, on payday, before spending starts. The guide says about 20%.',
};

// --- small helpers the views share -----------------------------------------

export function money(n) {
  const v = Math.round(n * 100) / 100;
  return '$' + v.toLocaleString('en-US', { minimumFractionDigits: v % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 });
}

export function pct(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 1000) / 10;
}

// A fresh, editable copy of the sample month. Views mutate this, never the
// constants above, so Reset always brings the sample back.
export function createState() {
  return {
    income: MONTHLY_INCOME,
    categories: CATEGORIES.map((c) => ({ ...c })),
    transactions: TRANSACTIONS.map((t, i) => ({ id: i + 1, ...t })),
    goals: GOALS.map((g) => ({ ...g })),
    nextTxId: TRANSACTIONS.length + 1,
  };
}

export function categoryById(state, id) {
  return state.categories.find((c) => c.id === id);
}

export function sumActual(state, group) {
  return state.categories
    .filter((c) => !group || c.group === group)
    .reduce((s, c) => s + c.actual, 0);
}

export function sumPlanned(state, group) {
  return state.categories
    .filter((c) => !group || c.group === group)
    .reduce((s, c) => s + c.planned, 0);
}

// Recompute a category's actual from its transactions, so adding or deleting
// a row keeps every total honest.
export function refreshActuals(state) {
  for (const c of state.categories) {
    c.actual = state.transactions
      .filter((t) => t.category === c.id)
      .reduce((s, t) => s + t.amount, 0);
  }
}

export function monthsLeft(goal) {
  const rest = goal.target - goal.saved;
  if (rest <= 0) return 0;
  if (goal.monthly <= 0) return null;
  return Math.ceil(rest / goal.monthly);
}
