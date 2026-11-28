// Nusantara in Numbers — one render function per page. Views return HTML
// strings; main.js drops them into the page and wires the controls.

import { country, headline, populationSeries, gdpSeries, growthSeries, sectors, pyramid, peopleFacts, religions, ethnicGroups, economyFacts, societyFacts, provinces, sources } from "./data.js";
import { lineChart, barChart, pyramidChart, shareBars, donutChart } from "./charts.js";

const fmtInt = (n) => n.toLocaleString("en-US");
const fmtPop = (n) => (n >= 1e6 ? `${(n / 1e6).toFixed(2)}M` : fmtInt(n));

function kpiCards(items) {
  return `<div class="kpi-grid">${items.map((k) =>
    `<article class="kpi"><p class="kpi-label">${k.label}</p><p class="kpi-value">${k.value}</p>` +
    `<p class="kpi-delta">${k.delta}</p><p class="kpi-source">Source: ${k.source}</p></article>`).join("")}</div>`;
}

function factList(items) {
  return `<dl class="fact-list">${items.map((f) =>
    `<div class="fact"><dt>${f.label}</dt><dd>${f.value}</dd><p class="fact-source">${f.source}</p></div>`).join("")}</dl>`;
}

function panel(title, note, body) {
  return `<section class="panel"><h2>${title}</h2>${note ? `<p class="panel-note">${note}</p>` : ""}${body}</section>`;
}

export function overviewView() {
  const hero = `<section class="hero">
    <p class="hero-kicker">The national statistics of Indonesia</p>
    <h1>One archipelago,<br/>283.5 million stories — told in numbers.</h1>
    <p class="hero-lede">Indonesia is the world's fourth most populous country and Southeast Asia's largest economy.
    This site gathers its official statistics — people, economy, provinces and society — in one place,
    every figure with its source and year, so you can check anything we claim.</p>
    <p class="hero-actions"><a class="btn" href="#/provinces">Explore the 38 provinces</a>
    <a class="btn btn-ghost" href="#/economy">See the economy</a></p>
  </section>`;
  const gdp = panel("Gross domestic product, 2015–2024",
    "Current US$ billions. The 2020 dip is the pandemic contraction; the economy passed US$1.4 trillion in 2024. Source: World Bank, World Development Indicators.",
    lineChart(gdpSeries, { format: (v) => `$${Math.round(v)}B`, unit: "GDP in US$ billions" }));
  const pop = panel("Population, 2015–2024",
    "Mid-year population in millions. Indonesia adds roughly three million people a year — a city the size of Rome, annually. Source: World Bank; 2020 anchored to the BPS census count of 270.20 million.",
    lineChart(populationSeries, { format: (v) => `${v.toFixed(0)}M`, color: "#b45309", unit: "Population in millions" }));
  const glance = panel("Indonesia at a glance", "", `<table class="glance">
    <tr><th>Land area</th><td>${fmtInt(country.areaKm2)} km² across ${fmtInt(country.islands)} islands</td><th>Coastline</th><td>${fmtInt(country.coastlineKm)} km — among the world's longest</td></tr>
    <tr><th>Provinces</th><td>${country.provinces} provinces, ${country.regenciesCities} regencies and cities</td><th>Highest point</th><td>${country.highestPoint}</td></tr>
    <tr><th>Independence</th><td>${country.independence}</td><th>Government</th><td>${country.government}</td></tr>
    <tr><th>Head of state</th><td>${country.president}</td><th>Currency</th><td>${country.currency}</td></tr>
    <tr><th>Languages</th><td>${country.languages}</td><th>Time zones</th><td>${country.timeZones}</td></tr>
    <tr><th>Capital</th><td>${country.capital} — ${country.capitalNote}</td><th>Motto</th><td>${country.motto}</td></tr>
  </table>`);
  const insight = `<section class="insight"><h2>What the numbers say</h2>
    <p><strong>A young, urbanising giant.</strong> Half of all Indonesians are under 30, and 58.6% now live in towns and cities.
    The demographic window — many workers, few dependants — stays open into the 2030s.</p>
    <p><strong>Steady five-percent growth.</strong> Outside the pandemic year, GDP has grown between 4.9% and 5.3% every year since 2015,
    powered less by commodities than by 283 million domestic consumers.</p>
    <p><strong>Poverty at a record low.</strong> The poverty rate fell to 8.57% in September 2024, the lowest BPS has recorded —
    while the richest province, Jakarta, holds 15,907 people per km² and Highland Papua just 27. The averages hide a vast spread,
    which is why this site always shows the provinces, not only the nation.</p></section>`;
  return hero + kpiCards(headline) + gdp + pop + glance + insight;
}

export function peopleView() {
  const pyr = panel("Population pyramid, 2020",
    "Share of the population in each five-year age band, by sex. The wide base is narrowing: fertility has fallen to replacement level (2.1), so each new cohort is barely larger than the last. Source: BPS Census 2020 age structure.",
    pyramidChart(pyramid));
  const rel = panel("Religion, 2023",
    "Indonesia recognises six religions; affiliation is recorded in civil registration. Source: Ministry of Home Affairs.",
    shareBars(religions, { color: "#2563eb", format: (v) => `${v}%` }));
  const eth = panel("Largest ethnic groups, 2010 census",
    "More than 1,300 ethnic groups were recorded; the two largest, Javanese and Sundanese, together are a majority. Source: BPS Census 2010.",
    shareBars(ethnicGroups, { color: "#9333ea", format: (v) => `${v}%` }));
  const facts = panel("People in figures", "The vital statistics behind the pyramid.", factList(peopleFacts));
  const note = `<section class="insight"><h2>Reading the pyramid</h2>
    <p>The bulge sits at ages 15–34 — today's workers. By 2045, when Indonesia marks a century of independence,
    that bulge will be in its fifties, and the 65+ share will have roughly doubled from today's 7.0%.
    Pension coverage, healthcare for older people and continued job creation for the young cohorts still arriving
    are the three policy questions this shape asks.</p></section>`;
  return `<header class="page-head"><h1>People</h1><p>283.5 million people, a median age of 30.2, and a population still growing by about 0.8% a year.</p></header>` + facts + pyr + rel + eth + note;
}

export function economyView() {
  const growth = panel("Real GDP growth, 2015–2024",
    "Percent change on the year before. 2020 (−2.07%) was Indonesia's first contraction since the Asian financial crisis; the rebound since has held near 5%. Source: BPS national accounts.",
    barChart(growthSeries, { format: (v) => `${v.toFixed(1)}%`, unit: "Real GDP growth, percent" }));
  const donut = panel("GDP by sector, 2024",
    "Shares of GDP at current prices. Manufacturing is the largest single sector; services together are now more than half of output. Source: BPS, 2024.",
    donutChart(sectors));
  const gdp = panel("GDP per person in context",
    "GDP per capita reached US$4,925 in 2024 — roughly five times its level at the turn of the century in nominal terms, and enough to keep Indonesia in the World Bank's upper-middle-income group. The government's Golden Indonesia 2045 programme targets high-income status by the centenary of independence.",
    lineChart(gdpSeries, { format: (v) => `$${Math.round(v)}B`, unit: "GDP in US$ billions" }));
  const facts = panel("Trade, prices and money", "", factList(economyFacts));
  return `<header class="page-head"><h1>Economy</h1><p>A US$1.40 trillion economy growing at about 5% a year, with inflation back under 2% and a trade surplus for the fifth straight year.</p></header>` + growth + donut + gdp + facts;
}

export function provinceRow(p) {
  const density = Math.round(p.population / p.area);
  return `<tr><td class="prov-name">${p.name}</td><td>${p.capital}</td>` +
    `<td class="num">${fmtPop(p.population)}</td><td class="num">${fmtInt(p.area)}</td><td class="num">${fmtInt(density)}</td></tr>`;
}

export function provincesView() {
  const total = provinces.reduce((s, p) => s + p.population, 0);
  const controls = `<div class="controls">
    <label>Search <input id="prov-search" type="search" placeholder="Province or capital…" autocomplete="off"/></label>
    <label>Sort by <select id="prov-sort">
      <option value="population">Population (largest first)</option>
      <option value="name">Name (A–Z)</option>
      <option value="area">Land area (largest first)</option>
      <option value="density">Density (highest first)</option>
    </select></label>
    <label>Island group <select id="prov-island">
      <option value="all">All Indonesia</option><option value="java">Java</option>
      <option value="sumatra">Sumatra</option><option value="kalimantan">Kalimantan</option>
      <option value="sulawesi">Sulawesi</option><option value="bali-nusa">Bali &amp; Nusa Tenggara</option>
      <option value="maluku-papua">Maluku &amp; Papua</option>
    </select></label>
  </div>`;
  const table = `<div class="table-wrap"><table class="prov-table">
    <thead><tr><th>Province</th><th>Capital</th><th class="num">Population (2020)</th><th class="num">Area (km²)</th><th class="num">People / km²</th></tr></thead>
    <tbody id="prov-body">${[...provinces].sort((a, b) => b.population - a.population).map(provinceRow).join("")}</tbody>
  </table></div><p class="panel-note" id="prov-count">Showing all ${provinces.length} provinces — census total ${fmtInt(total)} people.</p>`;
  const body = panel("The 38 provinces, Census 2020",
    "Population is the BPS Census 2020 count; area is land area in km²; density is computed from the two. Java's six provinces hold 56% of the nation on 7% of its land. The four Papuan provinces created in 2022 are shown with their census counts inside the former Papua province.",
    controls + table);
  const top = panel("Largest and smallest",
    "West Java alone (48.27 million) outnumbers the ten smallest provinces combined. Jakarta is the densest at 15,907 people per km²; Highland Papua the sparsest at 27.",
    shareBars([...provinces].sort((a, b) => b.population - a.population).slice(0, 8).map((p) => ({ name: p.name, share: Math.round(p.population / total * 1000) / 10 })), { color: "#b45309", format: (v) => `${v}% of nation` }));
  return `<header class="page-head"><h1>Provinces</h1><p>Thirty-eight provinces across five main island groups — search, sort and filter the full table.</p></header>` + body + top;
}

export function societyView() {
  const facts = panel("Society, health and environment", "", factList(societyFacts));
  const note = `<section class="insight"><h2>A connected nation</h2>
    <p>Four in five Indonesians are online — 221.6 million people — and there are more mobile connections (352 million)
    than people, because many hold two SIMs. Electricity reaches 99.8% of households. The gaps that remain are geographic:
    the same statistics read very differently in Jakarta and in the highlands of Papua, which is why the province table,
    not the national average, is the honest picture.</p></section>`;
  return `<header class="page-head"><h1>Society &amp; environment</h1><p>How Indonesians live: connected, electrified, and spread across the largest archipelago on earth.</p></header>` + facts + note;
}

export function sourcesView() {
  const list = sources.map((s) =>
    `<article class="source"><h3>${s.name}</h3><p>${s.detail}</p><p class="fact-source">${s.url}</p></article>`).join("");
  const method = `<section class="insight"><h2>How to read this site</h2>
    <p>Every figure names its source and the year it describes. Where two official sources differ — the World Bank's
    mid-year population estimate (283.5 million for 2024) and BPS's own projection differ by about two million — we show
    the figure with the clearer method and say whose it is. Province populations are census counts, not estimates,
    so they describe 2020 exactly; national totals describe the year printed beside them. Figures are rounded for
    display; the shares in each chart are computed before rounding, so a column may sum to 99.9% or 100.1%.</p></section>`;
  return `<header class="page-head"><h1>Sources &amp; methods</h1><p>Nothing on this site is unsourced. These are the publications behind every page.</p></header>` +
    `<section class="panel">${list}</section>` + method;
}
