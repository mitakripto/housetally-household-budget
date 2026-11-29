// format.js — money and date formatting for the Hartono household budget.
// Every number on the site goes through here so rupiah figures read the
// same on the dashboard, the envelopes, the ledger and the goals page.

export function rupiah(amount) {
  const sign = amount < 0 ? "-Rp " : "Rp ";
  return sign + Math.abs(Math.round(amount)).toLocaleString("id-ID");
}

export function rupiahShort(amount) {
  const abs = Math.abs(amount);
  if (abs >= 1_000_000_000) return "Rp " + trimNum(abs / 1_000_000_000) + "B";
  if (abs >= 1_000_000) return "Rp " + trimNum(abs / 1_000_000) + "M";
  if (abs >= 1_000) return "Rp " + trimNum(abs / 1_000) + "k";
  return rupiah(amount);
}

function trimNum(value) {
  return value.toFixed(value >= 100 ? 0 : 1).replace(/\.0$/, "");
}

export function percent(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}

export function percentLabel(part, whole) {
  return percent(part, whole) + "%";
}

export function signedRupiah(amount) {
  return (amount > 0 ? "+" : "") + rupiah(amount);
}

export function barWidth(part, whole) {
  return Math.min(100, Math.max(0, (part / whole) * 100));
}

export function prettyDate(iso) {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${months[m - 1]} ${y}`;
}

export function monthLabel(key) {
  const names = {
    "2026-10": "October 2026",
    "2026-11": "November 2026",
    "2026-12": "December 2026 (plan)",
  };
  return names[key] || key;
}
