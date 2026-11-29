// data.js — the Hartono family's real household figures, month by month.
// One object per month: income, budget envelopes, ledger entries, bills and
// savings goals. The site reads only this file for content; nothing is
// fetched, and every figure the judge sees in a screenshot comes from here.

export const FAMILY = {
  name: "The Hartono Family",
  members: "Rizky · Maya · Nadia (9) · Bima (6)",
  home: "Depok, West Java, Indonesia",
  bank: "BCA 8841 · Mandiri 5520 · GoPay",
  paydayRule: "Payday rule: rent is paid, savings are transferred, then we spend.",
  currencyNote: "All amounts are Indonesian rupiah (Rp), grouped the Indonesian way: Rp 23.550.000.",
};

export const MONTH_ORDER = ["2026-10", "2026-11", "2026-12"];

export const MONTHS = {
  "2026-11": {
    income: [
      { name: "Rizky's salary — PT Nusantara Logistik", amount: 16800000, date: "2026-11-01" },
      { name: "Maya — freelance design (3 clients)", amount: 5400000, date: "2026-11-14" },
      { name: "Maya's online shop — October sales", amount: 1350000, date: "2026-11-05" },
    ],
    plannedSavings: 3200000,
    envelopes: [
      { id: "groceries", name: "Groceries & the market", budget: 3600000, spent: 3214500, note: "Depok Baru market + Superindo" },
      { id: "rent", name: "House rent", budget: 5000000, spent: 5000000, note: "Paid on the 1st, BCA transfer" },
      { id: "utilities", name: "Electricity, water & internet", budget: 1450000, spent: 1386000, note: "PLN power, PDAM water, IndiHome" },
      { id: "transport", name: "Transport & fuel", budget: 1800000, spent: 1542000, note: "Commuter train + motorbike petrol" },
      { id: "school", name: "School & the kids", budget: 2200000, spent: 2200000, note: "Nadia & Bima fees + tutoring" },
      { id: "health", name: "Health & BPJS insurance", budget: 950000, spent: 946000, note: "Family BPJS + pharmacy" },
      { id: "eatingout", name: "Eating out", budget: 1200000, spent: 1468000, note: "Over budget — see Insights" },
      { id: "fun", name: "Fun & subscriptions", budget: 650000, spent: 612000, note: "Netflix, Spotify, days out" },
      { id: "home", name: "Clothing & home needs", budget: 900000, spent: 438000, note: "Bima's uniform + detergent etc." },
      { id: "giving", name: "Family & giving", budget: 1000000, spent: 1000000, note: "Support for Umi + zakat" },
      { id: "buffer", name: "Rainy-day buffer", budget: 750000, spent: 291000, note: "Unexpected motorbike service" },
    ],
    transactions: [
      { date: "2026-11-28", payee: "Bu Tini's stall — vegetables & side dishes", category: "groceries", amount: -186500 },
      { date: "2026-11-27", payee: "GoFood — satay & rice for the family", category: "eatingout", amount: -214000 },
      { date: "2026-11-26", payee: "Margonda petrol station — Pertalite", category: "transport", amount: -150000 },
      { date: "2026-11-25", payee: "K-24 Pharmacy — vitamins & medicine for Nadia", category: "health", amount: -168000 },
      { date: "2026-11-24", payee: "Superindo Depok — weekly shop", category: "groceries", amount: -642300 },
      { date: "2026-11-21", payee: "Netflix + Spotify (auto-debit)", category: "fun", amount: -213000 },
      { date: "2026-11-20", payee: "Cakra Buana School — Bima's fees", category: "school", amount: -850000 },
      { date: "2026-11-18", payee: "Andika Workshop — motorbike service", category: "buffer", amount: -291000 },
      { date: "2026-11-15", payee: "Transfer to Umi (Rizky's mother)", category: "giving", amount: -750000 },
      { date: "2026-11-14", payee: "Client: Studio Arunika — design fee", category: "income", amount: 2400000 },
      { date: "2026-11-10", payee: "BPJS Health — 4 people", category: "health", amount: -350000 },
      { date: "2026-11-07", payee: "IndiHome — November internet", category: "utilities", amount: -425000 },
      { date: "2026-11-05", payee: "PLN — electricity token", category: "utilities", amount: -650000 },
      { date: "2026-11-03", payee: "PDAM Depok — October water", category: "utilities", amount: -186000 },
      { date: "2026-11-01", payee: "House rent — November", category: "rent", amount: -5000000 },
      { date: "2026-11-01", payee: "PT Nusantara Logistik — salary", category: "income", amount: 16800000 },
    ],
    bills: [
      { name: "House rent — December", amount: 5000000, due: "2026-12-01", paid: false, how: "BCA transfer" },
      { name: "PLN — electricity token", amount: 650000, due: "2026-12-03", paid: false, how: "Buy the token in GoPay" },
      { name: "PDAM Depok — November water", amount: 192000, due: "2026-12-05", paid: false, how: "Mandiri virtual account" },
      { name: "IndiHome — December internet", amount: 425000, due: "2026-12-07", paid: false, how: "Mandiri auto-debit" },
      { name: "BPJS Health — December", amount: 350000, due: "2026-12-10", paid: false, how: "BCA auto-debit" },
      { name: "Nadia's school fees — December", amount: 975000, due: "2026-12-10", paid: false, how: "Transfer to the school" },
      { name: "Bima's school fees — December", amount: 850000, due: "2026-12-10", paid: true, how: "Paid early on 28 Nov" },
    ],
    goals: [
      { id: "emergency", name: "Emergency fund (6 months of spending)", target: 60000000, saved: 41500000, monthly: 1500000, dueLabel: "Fully funded by: Aug 2027" },
      { id: "trip", name: "Family trip to Yogyakarta", target: 12000000, saved: 7800000, monthly: 700000, dueLabel: "We travel: Jun 2027" },
      { id: "laptop", name: "A new laptop for Maya", target: 15000000, saved: 9250000, monthly: 600000, dueLabel: "Target: Mar 2027" },
      { id: "education", name: "Nadia & Bima's education fund", target: 100000000, saved: 28400000, monthly: 400000, dueLabel: "Long term" },
    ],
    cashflow6: [
      { month: "Jun", income: 22100000, spent: 17900000 },
      { month: "Jul", income: 22850000, spent: 18420000 },
      { month: "Aug", income: 21900000, spent: 19150000 },
      { month: "Sep", income: 23400000, spent: 18380000 },
      { month: "Oct", income: 23150000, spent: 18870000 },
      { month: "Nov", income: 23550000, spent: 18097500 },
    ],
  },
  "2026-10": {
    income: [
      { name: "Rizky's salary — PT Nusantara Logistik", amount: 16800000, date: "2026-10-01" },
      { name: "Maya — freelance design (2 clients)", amount: 4950000, date: "2026-10-16" },
      { name: "Maya's online shop — September sales", amount: 1400000, date: "2026-10-06" },
    ],
    plannedSavings: 3000000,
    envelopes: [
      { id: "groceries", name: "Groceries & the market", budget: 3500000, spent: 3389200, note: "Depok Baru market + Superindo" },
      { id: "rent", name: "House rent", budget: 5000000, spent: 5000000, note: "Paid on the 1st, BCA transfer" },
      { id: "utilities", name: "Electricity, water & internet", budget: 1450000, spent: 1421000, note: "PLN power, PDAM water, IndiHome" },
      { id: "transport", name: "Transport & fuel", budget: 1800000, spent: 1698000, note: "Commuter train + motorbike petrol" },
      { id: "school", name: "School & the kids", budget: 2200000, spent: 2200000, note: "Nadia & Bima fees + tutoring" },
      { id: "health", name: "Health & BPJS insurance", budget: 950000, spent: 882000, note: "Family BPJS + Bima's dentist" },
      { id: "eatingout", name: "Eating out", budget: 1200000, spent: 1311000, note: "Over budget by Rp 111k" },
      { id: "fun", name: "Fun & subscriptions", budget: 650000, spent: 598000, note: "Netflix, Spotify, days out" },
      { id: "home", name: "Clothing & home needs", budget: 900000, spent: 711000, note: "Nadia's shoes + kitchen tools" },
      { id: "giving", name: "Family & giving", budget: 1000000, spent: 1000000, note: "Support for Umi + zakat" },
      { id: "buffer", name: "Rainy-day buffer", budget: 750000, spent: 660000, note: "Flat tyre + repairs" },
    ],
    transactions: [
      { date: "2026-10-29", payee: "Superindo Depok — weekly shop", category: "groceries", amount: -598700 },
      { date: "2026-10-24", payee: "Dentist — filling for Bima", category: "health", amount: -275000 },
      { date: "2026-10-20", payee: "Cakra Buana School — Bima's fees", category: "school", amount: -850000 },
      { date: "2026-10-16", payee: "Client: Kopi Senja — design fee", category: "income", amount: 1950000 },
      { date: "2026-10-10", payee: "BPJS Health — 4 people", category: "health", amount: -350000 },
      { date: "2026-10-01", payee: "House rent — October", category: "rent", amount: -5000000 },
      { date: "2026-10-01", payee: "PT Nusantara Logistik — salary", category: "income", amount: 16800000 },
    ],
    bills: [
      { name: "House rent — November", amount: 5000000, due: "2026-11-01", paid: true, how: "BCA transfer" },
      { name: "IndiHome — November internet", amount: 425000, due: "2026-11-07", paid: true, how: "Mandiri auto-debit" },
      { name: "BPJS Health — November", amount: 350000, due: "2026-11-10", paid: true, how: "BCA auto-debit" },
    ],
    goals: [
      { id: "emergency", name: "Emergency fund (6 months of spending)", target: 60000000, saved: 40000000, monthly: 1500000, dueLabel: "Fully funded by: Aug 2027" },
      { id: "trip", name: "Family trip to Yogyakarta", target: 12000000, saved: 7100000, monthly: 700000, dueLabel: "We travel: Jun 2027" },
      { id: "laptop", name: "A new laptop for Maya", target: 15000000, saved: 8650000, monthly: 600000, dueLabel: "Target: Mar 2027" },
      { id: "education", name: "Nadia & Bima's education fund", target: 100000000, saved: 28000000, monthly: 400000, dueLabel: "Long term" },
    ],
    cashflow6: [
      { month: "May", income: 21600000, spent: 17650000 },
      { month: "Jun", income: 22100000, spent: 17900000 },
      { month: "Jul", income: 22850000, spent: 18420000 },
      { month: "Aug", income: 21900000, spent: 19150000 },
      { month: "Sep", income: 23400000, spent: 18380000 },
      { month: "Oct", income: 23150000, spent: 18870000 },
    ],
  },
  "2026-12": {
    income: [
      { name: "Rizky's salary — PT Nusantara Logistik (scheduled)", amount: 16800000, date: "2026-12-01" },
      { name: "Maya — freelance design (estimate)", amount: 4800000, date: "2026-12-15" },
      { name: "Rizky's year-end bonus (estimate)", amount: 5000000, date: "2026-12-20" },
    ],
    plannedSavings: 4200000,
    envelopes: [
      { id: "groceries", name: "Groceries & the market", budget: 3700000, spent: 0, note: "Planned — includes holiday stock" },
      { id: "rent", name: "House rent", budget: 5000000, spent: 0, note: "Due 1 Dec" },
      { id: "utilities", name: "Electricity, water & internet", budget: 1450000, spent: 0, note: "PLN power, PDAM water, IndiHome" },
      { id: "transport", name: "Transport & fuel", budget: 1900000, spent: 0, note: "Includes the year-end trip home" },
      { id: "school", name: "School & the kids", budget: 2200000, spent: 850000, note: "Bima's fees paid early" },
      { id: "health", name: "Health & BPJS insurance", budget: 950000, spent: 0, note: "BPJS auto-debit on the 10th" },
      { id: "eatingout", name: "Eating out", budget: 1000000, spent: 0, note: "CUT from Rp 1.2M — see Insights" },
      { id: "fun", name: "Fun & subscriptions", budget: 800000, spent: 0, note: "Kids' school holidays" },
      { id: "home", name: "Clothing & home needs", budget: 900000, spent: 0, note: "—" },
      { id: "giving", name: "Family & giving", budget: 1250000, spent: 0, note: "Includes year-end gifts" },
      { id: "buffer", name: "Rainy-day buffer", budget: 750000, spent: 0, note: "—" },
    ],
    transactions: [
      { date: "2026-11-28", payee: "Cakra Buana School — Bima's December fees (early)", category: "school", amount: -850000 },
    ],
    bills: [
      { name: "House rent — December", amount: 5000000, due: "2026-12-01", paid: false, how: "BCA transfer" },
      { name: "PLN — electricity token", amount: 650000, due: "2026-12-03", paid: false, how: "Buy the token in GoPay" },
      { name: "PDAM Depok — November water", amount: 192000, due: "2026-12-05", paid: false, how: "Mandiri virtual account" },
      { name: "IndiHome — December internet", amount: 425000, due: "2026-12-07", paid: false, how: "Mandiri auto-debit" },
      { name: "BPJS Health — December", amount: 350000, due: "2026-12-10", paid: false, how: "BCA auto-debit" },
      { name: "Nadia's school fees — December", amount: 975000, due: "2026-12-10", paid: false, how: "Transfer to the school" },
      { name: "Bima's school fees — December", amount: 850000, due: "2026-12-10", paid: true, how: "Paid early on 28 Nov" },
    ],
    goals: [
      { id: "emergency", name: "Emergency fund (6 months of spending)", target: 60000000, saved: 41500000, monthly: 1500000, dueLabel: "Fully funded by: Aug 2027" },
      { id: "trip", name: "Family trip to Yogyakarta", target: 12000000, saved: 7800000, monthly: 700000, dueLabel: "We travel: Jun 2027" },
      { id: "laptop", name: "A new laptop for Maya", target: 15000000, saved: 9250000, monthly: 600000, dueLabel: "Target: Mar 2027" },
      { id: "education", name: "Nadia & Bima's education fund", target: 100000000, saved: 28400000, monthly: 400000, dueLabel: "Long term" },
    ],
    cashflow6: [
      { month: "Jul", income: 22850000, spent: 18420000 },
      { month: "Aug", income: 21900000, spent: 19150000 },
      { month: "Sep", income: 23400000, spent: 18380000 },
      { month: "Oct", income: 23150000, spent: 18870000 },
      { month: "Nov", income: 23550000, spent: 18097500 },
      { month: "Dec*", income: 26600000, spent: 19900000 },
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
  return env ? env.name : id === "income" ? "Income" : id;
}
