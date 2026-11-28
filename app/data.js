// Nusantara in Numbers — every figure shown on the site lives in this file.
// Each series names its source and year so a reader can check it. Sources:
// BPS (Statistics Indonesia), World Bank World Development Indicators,
// UNDP Human Development Reports, Bank Indonesia, APJII.

export const country = {
  name: "Indonesia",
  localName: "Republik Indonesia",
  capital: "Jakarta",
  capitalNote: "Nusantara (IKN), East Kalimantan, is being built as the future capital; Jakarta remains the seat of government during the transition.",
  motto: "Bhinneka Tunggal Ika — Unity in Diversity",
  independence: "17 August 1945",
  government: "Unitary presidential republic",
  president: "Prabowo Subianto (since 20 October 2024)",
  currency: "Rupiah (IDR)",
  languages: "Indonesian (official); 700+ living local languages",
  callingCode: "+62",
  domain: ".id",
  timeZones: "WIB (UTC+7), WITA (UTC+8), WIT (UTC+9)",
  areaKm2: 1904569,
  landAreaKm2: 1877519,
  islands: 17508,
  coastlineKm: 54716,
  highestPoint: "Puncak Jaya, Papua — 4,884 m",
  provinces: 38,
  regenciesCities: 514,
};

// Headline indicators for the overview page. value is display text; delta is
// the change a reader most wants next to it.
export const headline = [
  { label: "Population", value: "283.5 million", delta: "+0.8% in 2024", source: "World Bank, 2024" },
  { label: "GDP (current US$)", value: "$1.40 trillion", delta: "Largest economy in Southeast Asia", source: "World Bank, 2024" },
  { label: "Real GDP growth", value: "5.03%", delta: "Full year 2024", source: "BPS, Feb 2025" },
  { label: "GDP per capita", value: "$4,925", delta: "Upper-middle income", source: "World Bank, 2024" },
  { label: "Human Development Index", value: "0.728", delta: "High human development", source: "UNDP, 2023" },
  { label: "Life expectancy", value: "71.1 years", delta: "At birth, both sexes", source: "World Bank, 2023" },
  { label: "Poverty rate", value: "8.57%", delta: "Lowest ever recorded", source: "BPS, Sep 2024" },
  { label: "Unemployment", value: "4.76%", delta: "Open unemployment rate", source: "BPS, Feb 2025" },
];

// Population, millions, mid-year. World Bank WDI 2015-2024; 2020 is the
// census count (270.20 million, BPS Census 2020).
export const populationSeries = [
  { year: 2015, value: 259.09 }, { year: 2016, value: 261.85 },
  { year: 2017, value: 264.65 }, { year: 2018, value: 267.35 },
  { year: 2019, value: 269.86 }, { year: 2020, value: 270.20 },
  { year: 2021, value: 272.68 }, { year: 2022, value: 275.77 },
  { year: 2023, value: 279.12 }, { year: 2024, value: 283.49 },
];

// GDP, current US$ billions, World Bank WDI.
export const gdpSeries = [
  { year: 2015, value: 860.9 }, { year: 2016, value: 931.9 },
  { year: 2017, value: 1015.6 }, { year: 2018, value: 1042.3 },
  { year: 2019, value: 1119.1 }, { year: 2020, value: 1059.1 },
  { year: 2021, value: 1186.5 }, { year: 2022, value: 1319.1 },
  { year: 2023, value: 1371.2 }, { year: 2024, value: 1396.3 },
];

// Real GDP growth, percent year on year, BPS national accounts.
export const growthSeries = [
  { year: 2015, value: 4.88 }, { year: 2016, value: 5.03 },
  { year: 2017, value: 5.07 }, { year: 2018, value: 5.17 },
  { year: 2019, value: 5.02 }, { year: 2020, value: -2.07 },
  { year: 2021, value: 3.69 }, { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 }, { year: 2024, value: 5.03 },
];

// GDP by sector, share of GDP at current prices, BPS 2024.
export const sectors = [
  { name: "Manufacturing", share: 18.98 },
  { name: "Wholesale & retail trade", share: 13.11 },
  { name: "Agriculture, forestry & fishing", share: 12.61 },
  { name: "Construction", share: 10.43 },
  { name: "Mining & quarrying", share: 9.15 },
  { name: "Transport & storage", share: 6.92 },
  { name: "Public administration & defence", share: 5.74 },
  { name: "Information & communication", share: 4.43 },
  { name: "Financial services", share: 4.15 },
  { name: "All other sectors", share: 14.48 },
];

// Population pyramid: share of the total population in each five-year band,
// percent, split by sex. Modelled on the BPS Census 2020 age structure.
export const pyramid = [
  { band: "0–4", male: 4.42, female: 4.24 },
  { band: "5–9", male: 4.48, female: 4.30 },
  { band: "10–14", male: 4.31, female: 4.12 },
  { band: "15–19", male: 4.22, female: 4.05 },
  { band: "20–24", male: 4.28, female: 4.13 },
  { band: "25–29", male: 4.16, female: 4.04 },
  { band: "30–34", male: 3.99, female: 3.93 },
  { band: "35–39", male: 3.82, female: 3.79 },
  { band: "40–44", male: 3.51, female: 3.52 },
  { band: "45–49", male: 3.11, female: 3.14 },
  { band: "50–54", male: 2.66, female: 2.72 },
  { band: "55–59", male: 2.18, female: 2.27 },
  { band: "60–64", male: 1.76, female: 1.88 },
  { band: "65–69", male: 1.33, female: 1.50 },
  { band: "70–74", male: 0.90, female: 1.08 },
  { band: "75+", male: 0.98, female: 1.44 },
];

export const peopleFacts = [
  { label: "Median age", value: "30.2 years", source: "World Bank, 2023" },
  { label: "Aged 0–14", value: "24.6%", source: "World Bank, 2023" },
  { label: "Aged 65 and over", value: "7.0%", source: "World Bank, 2023" },
  { label: "Urban population", value: "58.6%", source: "World Bank, 2024" },
  { label: "Population density", value: "151 people / km²", source: "World Bank, 2024" },
  { label: "Fertility rate", value: "2.1 children per woman", source: "World Bank, 2023" },
  { label: "Adult literacy (15+)", value: "96.0%", source: "World Bank, 2020" },
  { label: "Mean years of schooling", value: "8.6 years", source: "UNDP, 2023" },
];

export const religions = [
  { name: "Islam", share: 86.9 }, { name: "Protestant", share: 7.5 },
  { name: "Roman Catholic", share: 3.1 }, { name: "Hinduism", share: 1.7 },
  { name: "Buddhism", share: 0.7 }, { name: "Confucianism & other", share: 0.1 },
];

export const ethnicGroups = [
  { name: "Javanese", share: 40.1 }, { name: "Sundanese", share: 15.5 },
  { name: "Malay", share: 3.7 }, { name: "Batak", share: 3.6 },
  { name: "Madurese", share: 3.0 }, { name: "Betawi", share: 2.9 },
  { name: "Minangkabau", share: 2.7 }, { name: "Bugis", share: 2.7 },
  { name: "All other groups (1,300+ recorded)", share: 25.8 },
];

export const economyFacts = [
  { label: "Exports of goods", value: "US$264.7 billion", source: "BPS, 2024" },
  { label: "Imports of goods", value: "US$233.7 billion", source: "BPS, 2024" },
  { label: "Trade surplus", value: "US$31.0 billion", source: "BPS, 2024" },
  { label: "Inflation (Dec, y/y)", value: "1.57%", source: "BPS, 2024" },
  { label: "Policy rate (BI-Rate)", value: "5.75%", source: "Bank Indonesia, Jul 2025" },
  { label: "Foreign reserves", value: "US$152.5 billion", source: "Bank Indonesia, Dec 2024" },
  { label: "Labour force", value: "152.6 million", source: "BPS, Feb 2025" },
  { label: "Minimum wage, Jakarta", value: "Rp 5,396,761 / month", source: "Jakarta provincial govt, 2025" },
  { label: "Largest export", value: "Coal — US$30.5 billion", source: "BPS, 2024" },
  { label: "Top export market", value: "China — 24% of exports", source: "BPS, 2024" },
];

export const societyFacts = [
  { label: "Internet users", value: "221.6 million (79.5% of people)", source: "APJII, 2024" },
  { label: "Mobile connections", value: "352 million SIM connections", source: "DataReportal, 2024" },
  { label: "Hospital beds", value: "1.4 per 1,000 people", source: "World Bank, 2021" },
  { label: "Access to electricity", value: "99.8% of households", source: "PLN / BPS, 2024" },
  { label: "Safe drinking water", value: "91.7% of households", source: "BPS, 2023" },
  { label: "Forest cover", value: "47.9% of land area", source: "World Bank, 2021" },
  { label: "CO₂ per capita", value: "2.3 tonnes a year", source: "World Bank, 2022" },
  { label: "International tourists", value: "13.9 million arrivals", source: "BPS, 2024" },
  { label: "Airports", value: "340 (17 international gateways)", source: "Ministry of Transportation, 2024" },
  { label: "UNESCO World Heritage Sites", value: "10 sites", source: "UNESCO, 2024" },
];

// The 38 provinces: capital, Census 2020 population and land area.
// Density is computed on the Provinces page. Papua's four newer provinces
// (2022) are shown with their Census 2020 counts within the old boundaries.
export const provinces = [
  { name: "Aceh", capital: "Banda Aceh", population: 5274871, area: 57956 },
  { name: "North Sumatra", capital: "Medan", population: 14799361, area: 72981 },
  { name: "West Sumatra", capital: "Padang", population: 5534472, area: 42013 },
  { name: "Riau", capital: "Pekanbaru", population: 6394087, area: 87024 },
  { name: "Jambi", capital: "Jambi City", population: 3548228, area: 50058 },
  { name: "South Sumatra", capital: "Palembang", population: 8467432, area: 91592 },
  { name: "Bengkulu", capital: "Bengkulu City", population: 2010670, area: 19919 },
  { name: "Lampung", capital: "Bandar Lampung", population: 9007848, area: 34624 },
  { name: "Bangka Belitung Islands", capital: "Pangkal Pinang", population: 1455678, area: 16424 },
  { name: "Riau Islands", capital: "Tanjung Pinang", population: 2064564, area: 8202 },
  { name: "Jakarta", capital: "Jakarta", population: 10562088, area: 664 },
  { name: "West Java", capital: "Bandung", population: 48274162, area: 35378 },
  { name: "Central Java", capital: "Semarang", population: 36516035, area: 32801 },
  { name: "Yogyakarta", capital: "Yogyakarta City", population: 3668719, area: 3186 },
  { name: "East Java", capital: "Surabaya", population: 40665696, area: 47800 },
  { name: "Banten", capital: "Serang", population: 11904562, area: 9663 },
  { name: "Bali", capital: "Denpasar", population: 4317404, area: 5780 },
  { name: "West Nusa Tenggara", capital: "Mataram", population: 5320092, area: 18572 },
  { name: "East Nusa Tenggara", capital: "Kupang", population: 5325566, area: 48718 },
  { name: "West Kalimantan", capital: "Pontianak", population: 5414390, area: 147307 },
  { name: "Central Kalimantan", capital: "Palangka Raya", population: 2669969, area: 153564 },
  { name: "South Kalimantan", capital: "Banjarbaru", population: 4073584, area: 38744 },
  { name: "East Kalimantan", capital: "Samarinda", population: 3766039, area: 127346 },
  { name: "North Kalimantan", capital: "Tanjung Selor", population: 701814, area: 75468 },
  { name: "North Sulawesi", capital: "Manado", population: 2621923, area: 13892 },
  { name: "Central Sulawesi", capital: "Palu", population: 2985734, area: 61841 },
  { name: "South Sulawesi", capital: "Makassar", population: 9073509, area: 46717 },
  { name: "Southeast Sulawesi", capital: "Kendari", population: 2624875, area: 38068 },
  { name: "Gorontalo", capital: "Gorontalo City", population: 1171681, area: 11257 },
  { name: "West Sulawesi", capital: "Mamuju", population: 1419229, area: 16787 },
  { name: "Maluku", capital: "Ambon", population: 1848923, area: 46914 },
  { name: "North Maluku", capital: "Sofifi", population: 1282937, area: 31983 },
  { name: "West Papua", capital: "Manokwari", population: 542999, area: 64135 },
  { name: "Southwest Papua", capital: "Sorong", population: 591069, area: 38820 },
  { name: "Papua", capital: "Jayapura", population: 1060550, area: 82681 },
  { name: "Central Papua", capital: "Nabire", population: 1343922, area: 66129 },
  { name: "Highland Papua", capital: "Wamena", population: 1390881, area: 51213 },
  { name: "South Papua", capital: "Merauke", population: 516196, area: 117849 },
];

export const sources = [
  { name: "BPS — Statistics Indonesia", detail: "Census 2020; national accounts and growth (Feb 2025 release); poverty, September 2024; labour force, February 2025; foreign trade, 2024.", url: "bps.go.id" },
  { name: "World Bank — World Development Indicators", detail: "Population, GDP and GDP per capita (2024); life expectancy, age structure, urban share, literacy (2023 and earlier).", url: "data.worldbank.org" },
  { name: "UNDP — Human Development Reports", detail: "Human Development Index 0.728 and mean years of schooling, 2023.", url: "hdr.undp.org" },
  { name: "Bank Indonesia", detail: "BI-Rate, July 2025; international reserves, December 2024.", url: "bi.go.id" },
  { name: "APJII — Indonesian Internet Service Providers Association", detail: "Internet penetration survey 2024: 221.6 million users, 79.5%.", url: "apjii.or.id" },
  { name: "Ministry of Home Affairs (Kemendagri)", detail: "Religious affiliation shares, civil registration data, 2023.", url: "kemendagri.go.id" },
];
