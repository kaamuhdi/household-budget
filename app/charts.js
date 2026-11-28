// Tiny SVG charts, drawn by hand — no library, no network. Both helpers take
// plain numbers and return an SVG string the views drop into the page.

const PALETTE = {
  needs: '#276738',
  wants: '#e8a317',
  savings: '#c96f3b',
  over: '#b3402a',
  track: '#ece5d3',
};

// A donut of parts [{label, value, color}]. The centre shows the total.
export function donutSVG(parts, totalLabel) {
  const total = parts.reduce((s, p) => s + p.value, 0);
  const r = 70;
  const cx = 90;
  const cy = 90;
  const circ = 2 * Math.PI * r;
  let offset = 0;
  const rings = parts
    .filter((p) => p.value > 0)
    .map((p) => {
      const frac = p.value / total;
      const len = frac * circ;
      const el =
        `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${p.color}" ` +
        `stroke-width="26" stroke-dasharray="${len.toFixed(2)} ${(circ - len).toFixed(2)}" ` +
        `stroke-dashoffset="${(-offset).toFixed(2)}" />`;
      offset += len;
      return el;
    })
    .join('');
  const legend = parts
    .map(
      (p) =>
        `<li><span class="swatch" style="background:${p.color}"></span>${p.label} — ` +
        `<strong>${moneyShort(p.value)}</strong> (${pctOf(p.value, total)}%)</li>`,
    )
    .join('');
  return (
    `<div class="donut-wrap"><svg viewBox="0 0 180 180" role="img" ` +
    `aria-label="Spending split donut chart">${rings}` +
    `<text x="90" y="84" text-anchor="middle" class="donut-total">${moneyShort(total)}</text>` +
    `<text x="90" y="104" text-anchor="middle" class="donut-label">${totalLabel}</text>` +
    `</svg><ul class="legend">${legend}</ul></div>`
  );
}

function moneyShort(n) {
  return '$' + Math.round(n).toLocaleString('en-US');
}

function pctOf(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}

// Horizontal bars: rows [{label, value, max, over}] — `value` fills the bar,
// `max` is the full width, `over` paints it red.
export function barsSVG(rows) {
  const max = Math.max(...rows.map((r) => r.max), 1);
  const items = rows
    .map((r) => {
      const w = Math.max(0, Math.min(100, (r.value / max) * 100));
      const cls = r.over ? 'bar-fill over' : 'bar-fill';
      return (
        `<div class="bar-row"><div class="bar-head"><span>${r.label}</span>` +
        `<span><strong>${moneyShort(r.value)}</strong> of ${moneyShort(r.max)}</span></div>` +
        `<div class="bar-track"><div class="${cls}" style="width:${w.toFixed(1)}%"></div></div></div>`
      );
    })
    .join('');
  return `<div class="bars">${items}</div>`;
}

// Vertical month bars: [{label, value}] with the tallest at 100%.
export function monthBarsSVG(points) {
  const max = Math.max(...points.map((p) => p.value), 1);
  const cols = points
    .map((p) => {
      const h = Math.max(4, Math.round((p.value / max) * 120));
      return (
        `<div class="col"><div class="col-value">${moneyShort(p.value)}</div>` +
        `<div class="col-bar" style="height:${h}px"></div>` +
        `<div class="col-label">${p.label}</div></div>`
      );
    })
    .join('');
  return `<div class="month-bars">${cols}</div>`;
}
