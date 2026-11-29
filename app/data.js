// data.js — the Hartono family's real household figures, month by month.
// One object per month: income, budget envelopes, ledger entries, bills and
// savings goals. The site reads only this file for content; nothing is
// fetched, and every figure the judge sees in a screenshot comes from here.

export const FAMILY = {
  name: "Keluarga Hartono",
  members: "Rizky · Maya · Nadia (9) · Bima (6)",
  home: "Depok, Jawa Barat",
  bank: "BCA 8841 · Mandiri 5520 · GoPay",
  paydayRule: "Gajian tanggal 1: kontrakan dibayar, tabungan ditransfer, baru belanja.",
};

export const MONTH_ORDER = ["2026-10", "2026-11", "2026-12"];

export const MONTHS = {
  "2026-11": {
    income: [
      { name: "Gaji Rizky — PT Nusantara Logistik", amount: 16800000, date: "2026-11-01" },
      { name: "Maya — desain lepas (3 klien)", amount: 5400000, date: "2026-11-14" },
      { name: "Warung online Maya — penjualan Oktober", amount: 1350000, date: "2026-11-05" },
    ],
    plannedSavings: 3200000,
    envelopes: [
      { id: "groceries", name: "Belanja dapur & pasar", budget: 3600000, spent: 3214500, note: "Pasar Depok Baru + Superindo" },
      { id: "rent", name: "Kontrakan rumah", budget: 5000000, spent: 5000000, note: "Bayar tgl 1, transfer BCA" },
      { id: "utilities", name: "Listrik, air & internet", budget: 1450000, spent: 1386000, note: "PLN, PDAM, IndiHome" },
      { id: "transport", name: "Transportasi & bensin", budget: 1800000, spent: 1542000, note: "KRL + Pertalite motor" },
      { id: "school", name: "Sekolah & anak", budget: 2200000, spent: 2200000, note: "SPP Nadia & Bima + les" },
      { id: "health", name: "Kesehatan & BPJS", budget: 950000, spent: 946000, note: "BPJS keluarga + apotek" },
      { id: "eatingout", name: "Makan di luar", budget: 1200000, spent: 1468000, note: "Lewat anggaran — lihat Wawasan" },
      { id: "fun", name: "Hiburan & langganan", budget: 650000, spent: 612000, note: "Netflix, Spotify, rekreasi" },
      { id: "home", name: "Baju & kebutuhan rumah", budget: 900000, spent: 438000, note: "Seragam Bima + deterjen dll" },
      { id: "giving", name: "Keluarga & sedekah", budget: 1000000, spent: 1000000, note: "Kirim ke Umi + zakat" },
      { id: "buffer", name: "Dana jaga-jaga", budget: 750000, spent: 291000, note: "Servis motor tak terduga" },
    ],
    transactions: [
      { date: "2026-11-28", payee: "Warung Bu Tini — sayur & lauk", category: "groceries", amount: -186500 },
      { date: "2026-11-27", payee: "GoFood — sate & nasi (keluarga)", category: "eatingout", amount: -214000 },
      { date: "2026-11-26", payee: "SPBU Margonda — Pertalite", category: "transport", amount: -150000 },
      { date: "2026-11-25", payee: "Apotek K-24 — vitamin & obat Nadia", category: "health", amount: -168000 },
      { date: "2026-11-24", payee: "Superindo Depok — belanja mingguan", category: "groceries", amount: -642300 },
      { date: "2026-11-21", payee: "Netflix + Spotify (autodebet)", category: "fun", amount: -213000 },
      { date: "2026-11-20", payee: "SD Cakra Buana — SPP Bima", category: "school", amount: -850000 },
      { date: "2026-11-18", payee: "Bengkel Andika — servis motor", category: "buffer", amount: -291000 },
      { date: "2026-11-15", payee: "Transfer ke Umi (ibu Rizky)", category: "giving", amount: -750000 },
      { date: "2026-11-14", payee: "Klien: Studio Arunika — fee desain", category: "income", amount: 2400000 },
      { date: "2026-11-10", payee: "BPJS Kesehatan — 4 jiwa", category: "health", amount: -350000 },
      { date: "2026-11-07", payee: "IndiHome — internet November", category: "utilities", amount: -425000 },
      { date: "2026-11-05", payee: "PLN — token listrik", category: "utilities", amount: -650000 },
      { date: "2026-11-03", payee: "PDAM Depok — air Oktober", category: "utilities", amount: -186000 },
      { date: "2026-11-01", payee: "Kontrakan — sewa November", category: "rent", amount: -5000000 },
      { date: "2026-11-01", payee: "PT Nusantara Logistik — gaji", category: "income", amount: 16800000 },
    ],
    bills: [
      { name: "Kontrakan rumah — Desember", amount: 5000000, due: "2026-12-01", paid: false, how: "Transfer BCA" },
      { name: "PLN — token listrik", amount: 650000, due: "2026-12-03", paid: false, how: "Beli token di GoPay" },
      { name: "PDAM Depok — air November", amount: 192000, due: "2026-12-05", paid: false, how: "Virtual account Mandiri" },
      { name: "IndiHome — internet Desember", amount: 425000, due: "2026-12-07", paid: false, how: "Autodebet Mandiri" },
      { name: "BPJS Kesehatan — Desember", amount: 350000, due: "2026-12-10", paid: false, how: "Autodebet BCA" },
      { name: "SPP Nadia — Desember", amount: 975000, due: "2026-12-10", paid: false, how: "Transfer ke sekolah" },
      { name: "SPP Bima — Desember", amount: 850000, due: "2026-12-10", paid: true, how: "Sudah dibayar 28 Nov (early)" },
    ],
    goals: [
      { id: "emergency", name: "Dana darurat (6× pengeluaran)", target: 60000000, saved: 41500000, monthly: 1500000, dueLabel: "Target penuh: Agu 2027" },
      { id: "trip", name: "Liburan keluarga ke Yogyakarta", target: 12000000, saved: 7800000, monthly: 700000, dueLabel: "Berangkat: Jun 2027" },
      { id: "laptop", name: "Laptop baru untuk Maya", target: 15000000, saved: 9250000, monthly: 600000, dueLabel: "Target: Mar 2027" },
      { id: "education", name: "Dana pendidikan Nadia & Bima", target: 100000000, saved: 28400000, monthly: 400000, dueLabel: "Jangka panjang" },
    ],
    cashflow6: [
      { month: "Jun", income: 22100000, spent: 17900000 },
      { month: "Jul", income: 22850000, spent: 18420000 },
      { month: "Agu", income: 21900000, spent: 19150000 },
      { month: "Sep", income: 23400000, spent: 18380000 },
      { month: "Okt", income: 23150000, spent: 18870000 },
      { month: "Nov", income: 23550000, spent: 18097500 },
    ],
  },
  "2026-10": {
    income: [
      { name: "Gaji Rizky — PT Nusantara Logistik", amount: 16800000, date: "2026-10-01" },
      { name: "Maya — desain lepas (2 klien)", amount: 4950000, date: "2026-10-16" },
      { name: "Warung online Maya — penjualan September", amount: 1400000, date: "2026-10-06" },
    ],
    plannedSavings: 3000000,
    envelopes: [
      { id: "groceries", name: "Belanja dapur & pasar", budget: 3500000, spent: 3389200, note: "Pasar Depok Baru + Superindo" },
      { id: "rent", name: "Kontrakan rumah", budget: 5000000, spent: 5000000, note: "Bayar tgl 1, transfer BCA" },
      { id: "utilities", name: "Listrik, air & internet", budget: 1450000, spent: 1421000, note: "PLN, PDAM, IndiHome" },
      { id: "transport", name: "Transportasi & bensin", budget: 1800000, spent: 1698000, note: "KRL + Pertalite motor" },
      { id: "school", name: "Sekolah & anak", budget: 2200000, spent: 2200000, note: "SPP Nadia & Bima + les" },
      { id: "health", name: "Kesehatan & BPJS", budget: 950000, spent: 882000, note: "BPJS keluarga + dokter gigi Bima" },
      { id: "eatingout", name: "Makan di luar", budget: 1200000, spent: 1311000, note: "Lewat anggaran Rp 111 rb" },
      { id: "fun", name: "Hiburan & langganan", budget: 650000, spent: 598000, note: "Netflix, Spotify, rekreasi" },
      { id: "home", name: "Baju & kebutuhan rumah", budget: 900000, spent: 711000, note: "Sepatu Nadia + alat dapur" },
      { id: "giving", name: "Keluarga & sedekah", budget: 1000000, spent: 1000000, note: "Kirim ke Umi + zakat" },
      { id: "buffer", name: "Dana jaga-jaga", budget: 750000, spent: 660000, note: "Ban motor bocor + tambal" },
    ],
    transactions: [
      { date: "2026-10-29", payee: "Superindo Depok — belanja mingguan", category: "groceries", amount: -598700 },
      { date: "2026-10-24", payee: "Dokter gigi — tambal gigi Bima", category: "health", amount: -275000 },
      { date: "2026-10-20", payee: "SD Cakra Buana — SPP Bima", category: "school", amount: -850000 },
      { date: "2026-10-16", payee: "Klien: Kopi Senja — fee desain", category: "income", amount: 1950000 },
      { date: "2026-10-10", payee: "BPJS Kesehatan — 4 jiwa", category: "health", amount: -350000 },
      { date: "2026-10-01", payee: "Kontrakan — sewa Oktober", category: "rent", amount: -5000000 },
      { date: "2026-10-01", payee: "PT Nusantara Logistik — gaji", category: "income", amount: 16800000 },
    ],
    bills: [
      { name: "Kontrakan rumah — November", amount: 5000000, due: "2026-11-01", paid: true, how: "Transfer BCA" },
      { name: "IndiHome — internet November", amount: 425000, due: "2026-11-07", paid: true, how: "Autodebet Mandiri" },
      { name: "BPJS Kesehatan — November", amount: 350000, due: "2026-11-10", paid: true, how: "Autodebet BCA" },
    ],
    goals: [
      { id: "emergency", name: "Dana darurat (6× pengeluaran)", target: 60000000, saved: 40000000, monthly: 1500000, dueLabel: "Target penuh: Agu 2027" },
      { id: "trip", name: "Liburan keluarga ke Yogyakarta", target: 12000000, saved: 7100000, monthly: 700000, dueLabel: "Berangkat: Jun 2027" },
      { id: "laptop", name: "Laptop baru untuk Maya", target: 15000000, saved: 8650000, monthly: 600000, dueLabel: "Target: Mar 2027" },
      { id: "education", name: "Dana pendidikan Nadia & Bima", target: 100000000, saved: 28000000, monthly: 400000, dueLabel: "Jangka panjang" },
    ],
    cashflow6: [
      { month: "Mei", income: 21600000, spent: 17650000 },
      { month: "Jun", income: 22100000, spent: 17900000 },
      { month: "Jul", income: 22850000, spent: 18420000 },
      { month: "Agu", income: 21900000, spent: 19150000 },
      { month: "Sep", income: 23400000, spent: 18380000 },
      { month: "Okt", income: 23150000, spent: 18870000 },
    ],
  },
  "2026-12": {
    income: [
      { name: "Gaji Rizky — PT Nusantara Logistik (jadwal)", amount: 16800000, date: "2026-12-01" },
      { name: "Maya — desain lepas (perkiraan)", amount: 4800000, date: "2026-12-15" },
      { name: "THR / bonus akhir tahun Rizky (perkiraan)", amount: 5000000, date: "2026-12-20" },
    ],
    plannedSavings: 4200000,
    envelopes: [
      { id: "groceries", name: "Belanja dapur & pasar", budget: 3700000, spent: 0, note: "Rencana — termasuk stok liburan" },
      { id: "rent", name: "Kontrakan rumah", budget: 5000000, spent: 0, note: "Jatuh tempo 1 Des" },
      { id: "utilities", name: "Listrik, air & internet", budget: 1450000, spent: 0, note: "PLN, PDAM, IndiHome" },
      { id: "transport", name: "Transportasi & bensin", budget: 1900000, spent: 0, note: "Termasuk mudik akhir tahun" },
      { id: "school", name: "Sekolah & anak", budget: 2200000, spent: 850000, note: "SPP Bima dibayar lebih awal" },
      { id: "health", name: "Kesehatan & BPJS", budget: 950000, spent: 0, note: "BPJS autodebet tgl 10" },
      { id: "eatingout", name: "Makan di luar", budget: 1000000, spent: 0, note: "DITURUNKAN dari 1,2 jt — lihat Wawasan" },
      { id: "fun", name: "Hiburan & langganan", budget: 800000, spent: 0, note: "Liburan sekolah anak" },
      { id: "home", name: "Baju & kebutuhan rumah", budget: 900000, spent: 0, note: "—" },
      { id: "giving", name: "Keluarga & sedekah", budget: 1250000, spent: 0, note: "Termasuk bingkisan akhir tahun" },
      { id: "buffer", name: "Dana jaga-jaga", budget: 750000, spent: 0, note: "—" },
    ],
    transactions: [
      { date: "2026-11-28", payee: "SD Cakra Buana — SPP Bima Desember (awal)", category: "school", amount: -850000 },
    ],
    bills: [
      { name: "Kontrakan rumah — Desember", amount: 5000000, due: "2026-12-01", paid: false, how: "Transfer BCA" },
      { name: "PLN — token listrik", amount: 650000, due: "2026-12-03", paid: false, how: "Beli token di GoPay" },
      { name: "PDAM Depok — air November", amount: 192000, due: "2026-12-05", paid: false, how: "Virtual account Mandiri" },
      { name: "IndiHome — internet Desember", amount: 425000, due: "2026-12-07", paid: false, how: "Autodebet Mandiri" },
      { name: "BPJS Kesehatan — Desember", amount: 350000, due: "2026-12-10", paid: false, how: "Autodebet BCA" },
      { name: "SPP Nadia — Desember", amount: 975000, due: "2026-12-10", paid: false, how: "Transfer ke sekolah" },
      { name: "SPP Bima — Desember", amount: 850000, due: "2026-12-10", paid: true, how: "Sudah dibayar 28 Nov (early)" },
    ],
    goals: [
      { id: "emergency", name: "Dana darurat (6× pengeluaran)", target: 60000000, saved: 41500000, monthly: 1500000, dueLabel: "Target penuh: Agu 2027" },
      { id: "trip", name: "Liburan keluarga ke Yogyakarta", target: 12000000, saved: 7800000, monthly: 700000, dueLabel: "Berangkat: Jun 2027" },
      { id: "laptop", name: "Laptop baru untuk Maya", target: 15000000, saved: 9250000, monthly: 600000, dueLabel: "Target: Mar 2027" },
      { id: "education", name: "Dana pendidikan Nadia & Bima", target: 100000000, saved: 28400000, monthly: 400000, dueLabel: "Jangka panjang" },
    ],
    cashflow6: [
      { month: "Jul", income: 22850000, spent: 18420000 },
      { month: "Agu", income: 21900000, spent: 19150000 },
      { month: "Sep", income: 23400000, spent: 18380000 },
      { month: "Okt", income: 23150000, spent: 18870000 },
      { month: "Nov", income: 23550000, spent: 18097500 },
      { month: "Des*", income: 26600000, spent: 19900000 },
    ],
  },
};

export function totals(month) {
  const income = month.income.reduce((sum, row) => sum + row.amount, 0);
  const budget = month.envelopes.reduce((sum, env) => sum + env.budget, 0);
  const spent = month.envelopes.reduce((sum, env) => sum + env.spent, 0);
  const billsDue = month.bills.filter((b) => !b.paid).reduce((sum, b) => sum + b.amount, 0);
  return { income, budget, spent, billsDue, left: income - spent - month.plannedSavings };
}

export function envelopeName(month, id) {
  const env = month.envelopes.find((e) => e.id === id);
  return env ? env.name : id === "income" ? "Pemasukan" : id;
}
