// Mock database — replace with real API calls to Food Angel backend

const octopusCards = {
  "12345678(9)":  { name: "陳小明", nameEn: "Chan Siu Ming", flat: "12A", site: "hunghom",   phone: "91234567", dailyQuota: 2, status: "active" },
  "87654321(3)":  { name: "李美珍", nameEn: "Li Mei Zhen",   flat: "5B",  site: "hunghom",   phone: "92345678", dailyQuota: 2, status: "active" },
  "11223344(7)":  { name: "張偉強", nameEn: "Zhang Wei Qiang",flat: "3C", site: "concordia", phone: "93456789", dailyQuota: 3, status: "active" },
  "99887766(2)":  { name: "黃桂芳", nameEn: "Wong Kwai Fong", flat: "8D", site: "concordia", phone: "94567890", dailyQuota: 2, status: "suspended" },
  "55443322(1)":  { name: "吳志豪", nameEn: "Ng Chi Ho",      flat: "1A", site: "hunghom",   phone: "95678901", dailyQuota: 2, status: "active" }
};

const machines = {
  "HHM001": { site: "hunghom",   name: "Hung Hom Good Mansion Block A", status: "online",  temperature: -18, stock: 45, lastPing: _ago(5),   issues: [] },
  "HHM002": { site: "hunghom",   name: "Hung Hom Good Mansion Block B", status: "warning", temperature: -12, stock: 12, lastPing: _ago(3),   issues: ["Temperature high"] },
  "CSK001": { site: "concordia", name: "Concordia Tsat Sing Kong L/G",  status: "online",  temperature: -19, stock: 38, lastPing: _ago(2),   issues: [] },
  "CSK002": { site: "concordia", name: "Concordia Tsat Sing Kong 1/F",  status: "offline", temperature: null,stock: 0,  lastPing: _ago(120), issues: ["No heartbeat"] },
  "IVM003": { site: "ivm",       name: "IVM Pilot Site – Kwun Tong",   status: "online",  temperature: -17, stock: 60, lastPing: _ago(1),   issues: [] },
  "TLS003": { site: "ivm",       name: "IVM Tsuen Wan South",          status: "online",  temperature: -20, stock: 25, lastPing: _ago(8),   issues: [] },
  "RBS001": { site: "ivm",       name: "IVM Raimondi Block",           status: "warning", temperature: -10, stock: 8,  lastPing: _ago(15),  issues: ["Low stock", "Temperature drift"] }
};

function _ago(minutes) {
  return new Date(Date.now() - minutes * 60000).toISOString();
}

function lookupCard(cardNumber) {
  const clean = cardNumber.replace(/\s/g, "").toUpperCase();
  for (const [key, val] of Object.entries(octopusCards)) {
    if (key.replace(/\s/g, "").toUpperCase() === clean) {
      return { found: true, cardNumber: key, ...val };
    }
  }
  return { found: false };
}

function lookupMachine(kioskId) {
  const m = machines[kioskId.toUpperCase()];
  if (!m) return { found: false };
  return { found: true, kioskId: kioskId.toUpperCase(), ...m };
}

function getAllMachines() {
  return Object.entries(machines).map(([id, m]) => ({ kioskId: id, ...m }));
}

module.exports = { lookupCard, lookupMachine, getAllMachines };
