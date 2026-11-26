// Hearth & Ledger — charts drawn as inline SVG, no library and no network.
// Every chart is a string of SVG the views drop into the page.

// One colour per budget category, in the site's palette.
export const CATEGORY_COLORS = {
  housing: '#1b4332',
  groceries: '#2d6a4f',
  utilities: '#40916c',
  transport: '#74c69d',
  dining: '#c2410c',
  kids: '#b45309',
  health: '#7c3aed',
  entertainment: '#0e7490',
  clothing: '#be185d',
  personal: '#4d7c0f',
  subscriptions: '#64748b',
  misc: '#a16207',
};

// A donut of spending by category, with a centre label.
export function donutChart(rows, size = 220) {
  const total = rows.reduce((s, r) => s + r.actual, 0) || 1;
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const inner = r - 30;
  let angle = -Math.PI / 2;
  const slices = rows
    .filter((row) => row.actual > 0)
    .map((row) => {
      const frac = row.actual / total;
      const start = angle;
      angle += frac * Math.PI * 2;
      const end = angle;
      const large = frac > 0.5 ? 1 : 0;
      const x1 = cx + r * Math.cos(start);
      const y1 = cy + r * Math.sin(start);
      const x2 = cx + r * Math.cos(end);
      const y2 = cy + r * Math.sin(end);
      const ix2 = cx + inner * Math.cos(end);
      const iy2 = cy + inner * Math.sin(end);
      const ix1 = cx + inner * Math.cos(start);
      const iy1 = cy + inner * Math.sin(start);
      return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} L ${ix2.toFixed(1)} ${iy2.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${ix1.toFixed(1)} ${iy1.toFixed(1)} Z" fill="${CATEGORY_COLORS[row.id] || '#888'}"><title>${row.label}: $${row.actual.toLocaleString()}</title></path>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Spending by category donut chart">${slices}<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="15" font-weight="700" fill="#1c1917">Spent so far</text><text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="19" font-weight="800" fill="#1b4332">$${total.toLocaleString()}</text></svg>`;
}

// Grouped bars: income vs spending per month.
export function trendChart(history, width = 640, height = 260) {
  const padL = 52;
  const padB = 28;
  const padT = 12;
  const max = Math.max(...history.flatMap((h) => [h.income, h.spent])) * 1.08;
  const innerW = width - padL - 16;
  const innerH = height - padT - padB;
  const slot = innerW / history.length;
  const barW = Math.min(30, slot / 3.4);
  const y = (v) => padT + innerH - (v / max) * innerH;
  const grid = [0.25, 0.5, 0.75, 1].map((f) => {
    const gy = padT + innerH - f * innerH;
    return `<line x1="${padL}" y1="${gy}" x2="${width - 16}" y2="${gy}" stroke="#e7e0d2" stroke-width="1"/><text x="${padL - 8}" y="${gy + 4}" text-anchor="end" font-size="11" fill="#78716c">$${Math.round((max * f) / 1000)}k</text>`;
  }).join('');
  const bars = history
    .map((h, i) => {
      const x = padL + i * slot + (slot - barW * 2 - 8) / 2;
      return `<rect x="${x}" y="${y(h.income)}" width="${barW}" height="${innerH - (y(h.income) - padT)}" rx="3" fill="#1b4332"><title>${h.month} income $${h.income.toLocaleString()}</title></rect><rect x="${x + barW + 8}" y="${y(h.spent)}" width="${barW}" height="${innerH - (y(h.spent) - padT)}" rx="3" fill="#c2410c"><title>${h.month} spending $${h.spent.toLocaleString()}</title></rect><text x="${padL + i * slot + slot / 2}" y="${height - 8}" text-anchor="middle" font-size="12" fill="#57534e">${h.month}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Monthly income versus spending bar chart">${grid}${bars}</svg>`;
}

// A simple declining-balance line for a debt payoff plan.
export function payoffChart(series, width = 640, height = 220) {
  const padL = 56;
  const padB = 26;
  const padT = 14;
  const max = Math.max(...series, 1);
  const innerW = width - padL - 16;
  const innerH = height - padT - padB;
  const stepX = series.length > 1 ? innerW / (series.length - 1) : innerW;
  const points = series
    .map((v, i) => `${(padL + i * stepX).toFixed(1)},${(padT + innerH - (v / max) * innerH).toFixed(1)}`)
    .join(' ');
  const months = series.length - 1;
  const labels = [0, 0.5, 1].map((f) => {
    const i = Math.round(f * months);
    const x = padL + i * stepX;
    const anchor = f === 1 ? 'end' : f === 0 ? 'start' : 'middle';
    return `<text x="${x}" y="${height - 8}" text-anchor="${anchor}" font-size="11" fill="#78716c">Month ${i}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Debt balance falling to zero over the payoff plan"><line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + innerH}" stroke="#d6cfc0" stroke-width="1"/><line x1="${padL}" y1="${padT + innerH}" x2="${width - 16}" y2="${padT + innerH}" stroke="#d6cfc0" stroke-width="1"/><text x="${padL - 8}" y="${padT + 4}" text-anchor="end" font-size="11" fill="#78716c">$${max.toLocaleString()}</text><text x="${padL - 8}" y="${padT + innerH + 4}" text-anchor="end" font-size="11" fill="#78716c">$0</text><polyline points="${points}" fill="none" stroke="#1b4332" stroke-width="3" stroke-linejoin="round"/>${labels}</svg>`;
}
