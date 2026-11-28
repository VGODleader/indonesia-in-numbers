// Nusantara in Numbers — the router and the province explorer's controls.
// Pages are hash routes (#/people, #/economy, ...) so every section is
// reached by a link and the whole site works from static files, offline.

import { provinces } from "./data.js";
import { overviewView, peopleView, economyView, provincesView, societyView, sourcesView, provinceRow } from "./views.js";

const routes = {
  "/": overviewView,
  "/people": peopleView,
  "/economy": economyView,
  "/provinces": provincesView,
  "/society": societyView,
  "/sources": sourcesView,
};

const islandGroups = {
  java: ["Jakarta", "West Java", "Central Java", "Yogyakarta", "East Java", "Banten"],
  sumatra: ["Aceh", "North Sumatra", "West Sumatra", "Riau", "Jambi", "South Sumatra", "Bengkulu", "Lampung", "Bangka Belitung Islands", "Riau Islands"],
  kalimantan: ["West Kalimantan", "Central Kalimantan", "South Kalimantan", "East Kalimantan", "North Kalimantan"],
  sulawesi: ["North Sulawesi", "Central Sulawesi", "South Sulawesi", "Southeast Sulawesi", "Gorontalo", "West Sulawesi"],
  "bali-nusa": ["Bali", "West Nusa Tenggara", "East Nusa Tenggara"],
  "maluku-papua": ["Maluku", "North Maluku", "West Papua", "Southwest Papua", "Papua", "Central Papua", "Highland Papua", "South Papua"],
};

function currentPath() {
  const hash = window.location.hash.replace(/^#/, "");
  return routes[hash] ? hash : "/";
}

function render() {
  const path = currentPath();
  document.getElementById("app").innerHTML = routes[path]();
  document.querySelectorAll(".nav a").forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === `#${path}`);
  });
  if (path === "/provinces") wireProvinceControls();
  window.scrollTo(0, 0);
}

// Search, sort and island filter for the province table. All three combine:
// the table always shows exactly the provinces that match every control.
function wireProvinceControls() {
  const search = document.getElementById("prov-search");
  const sort = document.getElementById("prov-sort");
  const island = document.getElementById("prov-island");
  const body = document.getElementById("prov-body");
  const count = document.getElementById("prov-count");
  const total = provinces.reduce((s, p) => s + p.population, 0);
  const apply = () => {
    const q = search.value.trim().toLowerCase();
    let rows = provinces.filter((p) =>
      (island.value === "all" || islandGroups[island.value].includes(p.name)) &&
      (q === "" || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q)));
    const by = {
      population: (a, b) => b.population - a.population,
      name: (a, b) => a.name.localeCompare(b.name),
      area: (a, b) => b.area - a.area,
      density: (a, b) => b.population / b.area - a.population / a.area,
    }[sort.value];
    rows = [...rows].sort(by);
    body.innerHTML = rows.length ? rows.map(provinceRow).join("") :
      `<tr><td colspan="5" class="empty">No province matches that search. Try a shorter name, or clear the island filter.</td></tr>`;
    const shown = rows.reduce((s, p) => s + p.population, 0);
    count.textContent = `Showing ${rows.length} of ${provinces.length} provinces — ${shown.toLocaleString("en-US")} people, ${(shown / total * 100).toFixed(1)}% of the census total.`;
  };
  [search, sort, island].forEach((el) => {
    el.addEventListener("input", apply);
    el.addEventListener("change", apply);
  });
}

window.addEventListener("hashchange", render);
render();
