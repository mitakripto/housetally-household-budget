// views.js — renders every KasRumah page from data.js.
// One function per page (overview, budget, ledger, bills, goals, insights),
// each returning the HTML for that route. app.js wires the controls after
// render, so every button and form drawn here has a handler behind it.

import { envelopeName, totals } from "./data.js";
import { barWidth, monthLabel, percent, prettyDate, rupiah, rupiahShort } from "./format.js";

function envelopeBar(env) {
  const pct = percent(env.spent, env.budget);
  const state = env.spent > env.budget ? "over" : pct >= 85 ? "warn" : "";
  const label = env.spent > env.budget
    ? `<span class="pill over">Lewat ${rupiahShort(env.spent - env.budget)}</span>`
    : env.spent === 0
      ? `<span class="pill ok">Rencana</span>`
      : `<span class="pill ${pct >= 85 ? "warn" : "ok"}">Sisa ${rupiahShort(env.budget - env.spent)}</span>`;
  return `
  <div class="bar-row">
    <div class="bar-head"><span><strong>${env.name}</strong> ${label}</span>
    <span class="nums">${rupiah(env.spent)} dari ${rupiah(env.budget)} · ${pct}%</span></div>
    <div class="bar-track"><div class="bar-fill ${state}" style="width:${barWidth(env.spent, env.budget)}%"></div></div>
    <div class="bar-note">${env.note}</div>
  </div>`;
}

function billRow(bill, index) {
  return `
  <div class="bill">
    <div><div class="what">${bill.name}</div>
    <div class="meta">Jatuh tempo ${prettyDate(bill.due)} · ${bill.how}</div></div>
    <div style="display:flex;align-items:center;gap:10px">
      <span class="amt">${rupiah(bill.amount)}</span>
      ${bill.paid
        ? `<span class="pill paid">Lunas ✓</span>`
        : `<button class="small" data-pay-bill="${index}">Tandai lunas</button>`}
    </div>
  </div>`;
}

function goalCard(goal) {
  const pct = percent(goal.saved, goal.target);
  return `
  <div class="goal">
    <div class="goal-head"><span class="big">${goal.name}</span><span class="pill ok">${pct}% tercapai</span></div>
    <div class="bar-track" style="height:16px"><div class="bar-fill" style="width:${barWidth(goal.saved, goal.target)}%"></div></div>
    <p style="margin:8px 0 0">${rupiah(goal.saved)} terkumpul dari target ${rupiah(goal.target)} —
    kurang ${rupiah(goal.target - goal.saved)}. Setoran rutin ${rupiah(goal.monthly)}/bulan. ${goal.dueLabel}.</p>
  </div>`;
}

function txRows(month, rows) {
  return rows.map((tx) => `
    <tr><td>${prettyDate(tx.date)}</td><td>${tx.payee}</td>
    <td>${envelopeName(month, tx.category)}</td>
    <td class="amt ${tx.amount > 0 ? "in" : ""}">${tx.amount > 0 ? "+" : ""}${rupiah(tx.amount)}</td></tr>`).join("");
}

export function overviewView(month, key) {
  const t = totals(month);
  const topEnvelopes = [...month.envelopes].sort((a, b) => b.spent - a.spent).slice(0, 5);
  const nextBills = month.bills.filter((b) => !b.paid).slice(0, 3);
  const recent = month.transactions.slice(0, 5);
  return `
  <h1>Ringkasan ${monthLabel(key)}</h1>
  <p class="lede">Uang Keluarga Hartono bulan ini, dalam satu pandangan: pemasukan, pengeluaran per amplop,
  tagihan berikutnya dan tabungan. Pindah bulan lewat pemilih di kanan atas — semua halaman mengikuti.
  Aturan gajian kami: kontrakan dibayar, tabungan ditransfer, baru belanja.</p>
  <div class="statgrid">
    <div class="stat hero"><div class="label">Pemasukan</div><div class="value">${rupiah(t.income)}</div>
      <div class="hint">${month.income.map((i) => i.name.split(" — ")[0]).join(" · ")}</div></div>
    <div class="stat"><div class="label">Sudah terpakai</div><div class="value">${rupiah(t.spent)}</div>
      <div class="hint">${percent(t.spent, t.budget)}% dari anggaran ${rupiah(t.budget)}</div></div>
    <div class="stat"><div class="label">Ditabung bulan ini</div><div class="value">${rupiah(month.plannedSavings)}</div>
      <div class="hint">Ke dana darurat, liburan, laptop &amp; pendidikan</div></div>
    <div class="stat"><div class="label">Sisa di rekening</div><div class="value">${rupiah(t.left)}</div>
      <div class="hint">Tagihan belum lunas: ${rupiah(t.billsDue)}</div></div>
  </div>
  <div class="columns">
    <section class="card"><h2>Amplop terbesar</h2>
      ${topEnvelopes.map(envelopeBar).join("")}
      <p><a href="#/budget">Lihat semua ${month.envelopes.length} amplop &amp; catat pengeluaran →</a></p>
    </section>
    <div>
      <section class="card"><h2>Tagihan berikutnya</h2>
        ${nextBills.map((b, i) => billRow(b, month.bills.indexOf(b))).join("")}
        <p><a href="#/bills">Semua tagihan (${month.bills.length}) →</a></p>
      </section>
      <section class="card"><h2>Tujuan tabungan</h2>
        ${month.goals.slice(0, 2).map(goalCard).join("")}
        <p><a href="#/goals">Semua ${month.goals.length} tujuan &amp; tambah setoran →</a></p>
      </section>
    </div>
  </div>
  <section class="card"><h2>Transaksi terakhir</h2>
    <table class="ledger"><thead><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th style="text-align:right">Jumlah</th></tr></thead>
    <tbody>${txRows(month, recent)}</tbody></table>
    <p><a href="#/ledger">Buku kas lengkap (${month.transactions.length} baris) →</a></p>
  </section>`;
}

export function budgetView(month, key) {
  const t = totals(month);
  const options = month.envelopes.map((e) => `<option value="${e.id}">${e.name}</option>`).join("");
  return `
  <h1>Amplop Anggaran — ${monthLabel(key)}</h1>
  <p class="lede">Setiap rupiah punya amplop sebelum dibelanjakan. Total anggaran ${rupiah(t.budget)},
  terpakai ${rupiah(t.spent)} (${percent(t.spent, t.budget)}%). Amplop yang lewat anggaran ditandai merah —
  bulan ini: Makan di luar. Catat pengeluaran baru di bawah, amplop dan ringkasan langsung berubah.</p>
  <section class="card">
    ${month.envelopes.map(envelopeBar).join("")}
  </section>
  <section class="card"><h2>Catat pengeluaran baru</h2>
    <form class="tool" id="addExpenseForm">
      <div><label>Keterangan<input name="payee" required placeholder="cth. Pasar — sayur &amp; ayam"></label></div>
      <div><label>Amplop<select name="category">${options}</select></label></div>
      <div><label>Jumlah (Rp)<input name="amount" type="number" min="1000" step="500" required placeholder="85000"></label></div>
      <div><label>Tanggal<input name="date" type="date" value="2026-11-29" required></label></div>
      <button type="submit">Catat</button>
    </form>
    <div class="form-msg" id="expenseMsg"></div>
  </section>`;
}

export function ledgerView(month, key) {
  const cats = [...new Set(month.transactions.map((tx) => tx.category))];
  const options = cats.map((c) => `<option value="${c}">${envelopeName(month, c)}</option>`).join("");
  const spent = month.transactions.filter((tx) => tx.amount < 0).reduce((s, tx) => s + tx.amount, 0);
  const income = month.transactions.filter((tx) => tx.amount > 0).reduce((s, tx) => s + tx.amount, 0);
  return `
  <h1>Buku Kas — ${monthLabel(key)}</h1>
  <p class="lede">Semua uang masuk dan keluar yang tercatat, terbaru di atas. Cari keterangan atau saring per
  kategori — total di kaki tabel ikut menyaring, jadi cocok untuk menjawab "bulan ini habis ke mana saja?"</p>
  <section class="card">
    <form class="tool" id="ledgerFilter" style="grid-template-columns:1fr 1fr auto">
      <div><label>Cari keterangan<input name="q" placeholder="cth. SPP, PLN, pasar…"></label></div>
      <div><label>Kategori<select name="category"><option value="">Semua kategori</option>${options}</select></label></div>
      <button type="submit">Saring</button>
    </form>
    <div class="form-msg" id="ledgerMsg"></div>
    <table class="ledger"><thead><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th style="text-align:right">Jumlah</th></tr></thead>
    <tbody id="ledgerBody">${txRows(month, month.transactions)}</tbody>
    <tfoot><tr><td colspan="3">Total masuk ${rupiah(income)} · total keluar ${rupiah(Math.abs(spent))} (semua baris)</td>
    <td class="amt">${rupiah(income + spent)}</td></tr></tfoot></table>
  </section>`;
}

export function billsView(month, key) {
  const t = totals(month);
  const paidCount = month.bills.filter((b) => b.paid).length;
  return `
  <h1>Tagihan — siklus Desember dari ${monthLabel(key)}</h1>
  <p class="lede">${month.bills.length} tagihan rutin keluarga kami, urut jatuh tempo. ${paidCount} sudah lunas,
  sisa kewajiban ${rupiah(t.billsDue)}. Klik "Tandai lunas" saat tagihan terbayar — ringkasan ikut berubah.
  Yang autodebet tetap kami cek manual tiap tanggal 28.</p>
  <section class="card">
    ${month.bills.map((b, i) => billRow(b, i)).join("")}
    <div class="form-msg" id="billMsg"></div>
  </section>
  <section class="card"><h2>Cara kami tidak pernah telat</h2>
    <p>1) Gaji Rizky masuk tanggal 1 — kontrakan dibayar di hari yang sama. 2) Semua autodebet (BPJS, IndiHome)
    dikumpulkan sebelum tanggal 10. 3) Token PLN dibeli tiap tanggal 3 untuk ±30 hari (650 rb ≈ 410 kWh di tarif kami).
    4) SPP dibayar sebelum tanggal 10; SPP Bima Desember bahkan sudah lunas 28 November karena ada sisa amplop sekolah.</p>
  </section>`;
}

export function goalsView(month, key) {
  const options = month.goals.map((g) => `<option value="${g.id}">${g.name}</option>`).join("");
  const totalSaved = month.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = month.goals.reduce((s, g) => s + g.target, 0);
  return `
  <h1>Tujuan Tabungan</h1>
  <p class="lede">Empat tujuan, satu kebiasaan: transfer di hari gajian, sebelum belanja. Terkumpul
  ${rupiah(totalSaved)} dari total target ${rupiah(totalTarget)}. Tambah setoran lewat formulir — bilah kemajuan bergerak.</p>
  <section class="card">
    ${month.goals.map(goalCard).join("")}
  </section>
  <section class="card"><h2>Tambah setoran</h2>
    <form class="tool" id="addSavingForm" style="grid-template-columns:1fr 1fr auto">
      <div><label>Tujuan<select name="goal">${options}</select></label></div>
      <div><label>Jumlah (Rp)<input name="amount" type="number" min="10000" step="5000" required placeholder="250000"></label></div>
      <button type="submit">Setor</button>
    </form>
    <div class="form-msg" id="savingMsg"></div>
  </section>`;
}

export function insightsView(month, key) {
  const t = totals(month);
  const needsIds = ["rent", "utilities", "groceries", "transport", "school", "health"];
  const needs = month.envelopes.filter((e) => needsIds.includes(e.id)).reduce((s, e) => s + e.spent, 0);
  const wants = month.envelopes.filter((e) => ["eatingout", "fun", "home"].includes(e.id)).reduce((s, e) => s + e.spent, 0);
  const savedPct = percent(month.plannedSavings, t.income);
  const maxIn = Math.max(...month.cashflow6.map((c) => c.income));
  const cols = month.cashflow6.map((c) => `
    <div class="col"><div class="pair">
      <div class="bar-in" style="height:${Math.round((c.income / maxIn) * 128)}px" title="Masuk ${rupiah(c.income)}"></div>
      <div class="bar-out" style="height:${Math.round((c.spent / maxIn) * 128)}px" title="Keluar ${rupiah(c.spent)}"></div>
    </div><span class="month">${c.month}</span></div>`).join("");
  return `
  <h1>Wawasan — ${monthLabel(key)}</h1>
  <p class="lede">Angka bulan ini dibaca dengan kaidah 50/30/20: kebutuhan ≤50% pemasukan, keinginan ≤30%,
  tabungan ≥20%. Keluarga kami: kebutuhan ${percent(needs, t.income)}%, keinginan ${percent(wants, t.income)}%,
  tabungan ${savedPct}% — dan enam bulan arus kas menunjukkan polanya bukan kebetulan.</p>
  <div class="columns">
    <section class="card"><h2>Arus kas 6 bulan (masuk vs keluar)</h2>
      <div class="chart">${cols}</div>
      <div class="legend"><span><i style="background:var(--green)"></i>Pemasukan</span><span><i style="background:#d8a03c"></i>Pengeluaran</span></div>
      <p>Selisih enam bulan selalu positif: rata-rata tersisa ${rupiah(2950000)}/bulan setelah semua amplop —
      itulah sumber setoran tujuan tabungan, bukan sisa yang "semoga ada".</p>
    </section>
    <section class="card"><h2>Yang kami ubah bulan depan</h2>
      <div class="tip"><strong>Makan di luar lewat Rp 268 rb</strong> (Rp 1.468 rb dari 1.200 rb) — dua kali GoFood
      di pekan terakhir. Desember amplopnya diturunkan ke Rp 1.000 rb dan aturan baru: GoFood hanya Jumat malam.</div>
      <div class="tip good"><strong>Belanja dapur di bawah anggaran 6 bulan beruntun</strong> — daftar belanja
      mingguan + pasar tradisional untuk sayur menahan amplop ini di ±89%.</div>
      <div class="tip"><strong>Tabungan 14% — belum 20%.</strong> Bonus akhir tahun Rizky (perkiraan Rp 5 jt)
      langsung dibagi: Rp 4,2 jt ke tujuan, bukan ke belanja — sudah tertulis di rencana Desember.</div>
      <div class="tip good"><strong>Dana darurat 69% menuju 6× pengeluaran.</strong> Dengan setoran Rp 1,5 jt/bulan,
      penuh Agustus 2027 — sebelum target awal kami.</div>
    </section>
  </div>`;
}
