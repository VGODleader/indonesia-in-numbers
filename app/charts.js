// Nusantara in Numbers — hand-drawn SVG charts. No library: each function
// takes plain data and returns an SVG string the views drop into the page.
// Every chart carries axis labels, a value format and a text summary so the
// figures stay readable without colour alone.

const NS = "http://www.w3.org/2000/svg";

function esc(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;");
}

function niceMax(value) {
  const pow = Math.pow(10, Math.floor(Math.log10(value)));
  const unit = value / pow;
  const step = unit <= 1 ? 1 : unit <= 2 ? 2 : unit <= 2.5 ? 2.5 : unit <= 5 ? 5 : 10;
  return step * pow;
}

// A line chart with a soft area fill, year ticks and end-point labels.
export function lineChart(points, { width = 720, height = 300, format = (v) => v, color = "#0b6e4f", unit = "" } = {}) {
  const pad = { top: 18, right: 16, bottom: 30, left: 52 };
  const values = points.map((p) => p.value);
  const rawMax = Math.max(...values);
  const rawMin = Math.min(...values, 0);
  const max = niceMax(rawMax * 1.08);
  const min = rawMin < 0 ? -niceMax(-rawMin * 1.2) : 0;
  const x = (i) => pad.left + (i / (points.length - 1)) * (width - pad.left - pad.right);
  const y = (v) => pad.top + (1 - (v - min) / (max - min)) * (height - pad.top - pad.bottom);
  const ticks = 4;
  let grid = "";
  for (let t = 0; t <= ticks; t++) {
    const v = min + ((max - min) * t) / ticks;
    grid += `<line x1="${pad.left}" y1="${y(v)}" x2="${width - pad.right}" y2="${y(v)}" class="grid"/>` +
      `<text x="${pad.left - 8}" y="${y(v) + 4}" class="axis" text-anchor="end">${esc(format(v))}</text>`;
  }
  const path = points.map((p, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(" ");
  const area = `${path} L${x(points.length - 1).toFixed(1)},${y(min)} L${x(0).toFixed(1)},${y(min)} Z`;
  const yearTicks = points.filter((_, i) => i % 3 === 0 || i === points.length - 1)
    .map((p) => `<text x="${x(points.indexOf(p))}" y="${height - 8}" class="axis" text-anchor="middle">${p.year}</text>`).join("");
  const first = points[0], last = points[points.length - 1];
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Line chart, ${esc(unit)} from ${first.year} to ${last.year}" class="chart">` +
    grid + yearTicks +
    `<path d="${area}" fill="${color}" opacity="0.12"/>` +
    `<path d="${path}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<circle cx="${x(0)}" cy="${y(first.value)}" r="3.5" fill="${color}"/>` +
    `<circle cx="${x(points.length - 1)}" cy="${y(last.value)}" r="3.5" fill="${color}"/>` +
    `<text x="${x(points.length - 1)}" y="${y(last.value) - 10}" class="chart-end" text-anchor="end">${esc(format(last.value))}${esc(unit)}</text>` +
    `</svg>`;
}

// Vertical bars, one per year, negative values drawn below the zero line.
export function barChart(points, { width = 720, height = 300, format = (v) => v, color = "#0b6e4f", negative = "#c0392b", unit = "" } = {}) {
  const pad = { top: 18, right: 12, bottom: 30, left: 44 };
  const values = points.map((p) => p.value);
  const max = niceMax(Math.max(...values) * 1.1);
  const min = Math.min(...values) < 0 ? -niceMax(-Math.min(...values) * 1.2) : 0;
  const y = (v) => pad.top + (1 - (v - min) / (max - min)) * (height - pad.top - pad.bottom);
  const slot = (width - pad.left - pad.right) / points.length;
  const bw = Math.min(44, slot * 0.68);
  let grid = "";
  for (let t = 0; t <= 4; t++) {
    const v = min + ((max - min) * t) / 4;
    grid += `<line x1="${pad.left}" y1="${y(v)}" x2="${width - pad.right}" y2="${y(v)}" class="grid"/>` +
      `<text x="${pad.left - 8}" y="${y(v) + 4}" class="axis" text-anchor="end">${esc(format(v))}</text>`;
  }
  const bars = points.map((p, i) => {
    const cx = pad.left + slot * i + slot / 2;
    const top = y(Math.max(p.value, 0)), bottom = y(Math.min(p.value, 0));
    const fill = p.value < 0 ? negative : color;
    const labelY = p.value < 0 ? bottom + 14 : top - 6;
    return `<rect x="${(cx - bw / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${bw}" height="${Math.max(1, bottom - top).toFixed(1)}" rx="3" fill="${fill}"/>` +
      `<text x="${cx}" y="${labelY}" class="bar-value" text-anchor="middle">${esc(format(p.value))}</text>` +
      `<text x="${cx}" y="${height - 8}" class="axis" text-anchor="middle">${p.year}</text>`;
  }).join("");
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart, ${esc(unit)}" class="chart">${grid}${bars}</svg>`;
}

// A population pyramid: males left, females right, one row per age band.
export function pyramidChart(rows, { width = 720, rowH = 26 } = {}) {
  const height = rows.length * rowH + 34;
  const mid = width / 2;
  const max = Math.max(...rows.flatMap((r) => [r.male, r.female])) * 1.06;
  const scale = (v) => (v / max) * (mid - 78);
  const body = rows.map((r, i) => {
    const yTop = 8 + i * rowH;
    const mw = scale(r.male), fw = scale(r.female);
    return `<rect x="${(mid - 34 - mw).toFixed(1)}" y="${yTop}" width="${mw.toFixed(1)}" height="${rowH - 6}" rx="3" class="pyr-male"/>` +
      `<rect x="${(mid + 34).toFixed(1)}" y="${yTop}" width="${fw.toFixed(1)}" height="${rowH - 6}" rx="3" class="pyr-female"/>` +
      `<text x="${mid}" y="${yTop + rowH - 10}" class="pyr-band" text-anchor="middle">${esc(r.band)}</text>` +
      `<text x="${(mid - 40 - mw).toFixed(1)}" y="${yTop + rowH - 10}" class="pyr-value" text-anchor="end">${r.male.toFixed(1)}%</text>` +
      `<text x="${(mid + 40 + fw).toFixed(1)}" y="${yTop + rowH - 10}" class="pyr-value">${r.female.toFixed(1)}%</text>`;
  }).join("");
  const foot = `<text x="${mid - 40}" y="${height - 6}" class="pyr-value" text-anchor="end">Male</text>` +
    `<text x="${mid + 40}" y="${height - 6}" class="pyr-value">Female</text>`;
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Population pyramid by age band and sex" class="chart">${body}${foot}</svg>`;
}

// Horizontal share bars for composition data (sectors, religions, groups).
export function shareBars(items, { color = "#0b6e4f", format = (v) => `${v}%` } = {}) {
  const max = Math.max(...items.map((i) => i.share));
  const rows = items.map((item) =>
    `<div class="share-row"><span class="share-name">${esc(item.name)}</span>` +
    `<span class="share-track"><span class="share-fill" style="width:${(item.share / max * 100).toFixed(1)}%;background:${color}"></span></span>` +
    `<span class="share-value">${esc(format(item.share))}</span></div>`).join("");
  return `<div class="share-bars">${rows}</div>`;
}

// A donut of sector shares with a legend; the five largest slices are drawn,
// the rest grouped as "Other".
export function donutChart(items, { size = 260 } = {}) {
  const palette = ["#0b6e4f", "#d97706", "#2563eb", "#9333ea", "#dc2626", "#0891b2", "#65a30d", "#db2777"];
  const sorted = [...items].sort((a, b) => b.share - a.share);
  const top = sorted.slice(0, 6);
  const rest = sorted.slice(6).reduce((s, i) => s + i.share, 0);
  if (rest > 0) top.push({ name: "All other sectors", share: Math.round(rest * 100) / 100 });
  const r = size / 2 - 6, cx = size / 2, cy = size / 2, inner = r * 0.58;
  let angle = -Math.PI / 2;
  const slices = top.map((item, i) => {
    const sweep = (item.share / 100) * Math.PI * 2;
    const a0 = angle, a1 = angle + sweep;
    angle = a1;
    const large = sweep > Math.PI ? 1 : 0;
    const p = (rad, a) => `${(cx + rad * Math.cos(a)).toFixed(1)},${(cy + rad * Math.sin(a)).toFixed(1)}`;
    return `<path d="M${p(r, a0)} A${r},${r} 0 ${large} 1 ${p(r, a1)} L${p(inner, a1)} A${inner},${inner} 0 ${large} 0 ${p(inner, a0)} Z" fill="${palette[i % palette.length]}"><title>${esc(item.name)}: ${item.share}%</title></path>`;
  }).join("");
  const legend = top.map((item, i) =>
    `<li><span class="dot" style="background:${palette[i % palette.length]}"></span>${esc(item.name)} — <strong>${item.share}%</strong></li>`).join("");
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Donut chart of GDP by sector" class="donut">${slices}</svg><ul class="donut-legend">${legend}</ul></div>`;
}

export { NS };
