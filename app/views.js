// views.js — renders every HouseTally page from data.js.
// One function per page (overview, budget, ledger, bills, goals, insights),
// each returning the HTML for that route. app.js wires the controls after
// render, so every button and form drawn here has a handler behind it.

import { envelopeName, totals } from "./data.js";
import { barWidth, monthLabel, percent, prettyDate, rupiah, rupiahShort } from "./format.js";

function envelopeBar(env) {
  const pct = percent(env.spent, env.budget);
  const state = env.spent > env.budget ? "over" : pct >= 85 ? "warn" : "";
  const label = env.spent > env.budget
    ? `<span class="pill over">Over by ${rupiahShort(env.spent - env.budget)}</span>`
    : env.spent === 0
      ? `<span class="pill ok">Planned</span>`
      : `<span class="pill ${pct >= 85 ? "warn" : "ok"}">${rupiahShort(env.budget - env.spent)} left</span>`;
  return `
  <div class="bar-row">
    <div class="bar-head"><span><strong>${env.name}</strong> ${label}</span>
    <span class="nums">${rupiah(env.spent)} of ${rupiah(env.budget)} · ${pct}%</span></div>
    <div class="bar-track"><div class="bar-fill ${state}" style="width:${barWidth(env.spent, env.budget)}%"></div></div>
    <div class="bar-note">${env.note}</div>
  </div>`;
}

function billRow(bill, index) {
  return `
  <div class="bill">
    <div><div class="what">${bill.name}</div>
    <div class="meta">Due ${prettyDate(bill.due)} · ${bill.how}</div></div>
    <div style="display:flex;align-items:center;gap:10px">
      <span class="amt">${rupiah(bill.amount)}</span>
      ${bill.paid
        ? `<span class="pill paid">Paid ✓</span>`
        : `<button class="small" data-pay-bill="${index}">Mark paid</button>`}
    </div>
  </div>`;
}

function goalCard(goal) {
  const pct = percent(goal.saved, goal.target);
  return `
  <div class="goal">
    <div class="goal-head"><span class="big">${goal.name}</span><span class="pill ok">${pct}% there</span></div>
    <div class="bar-track" style="height:16px"><div class="bar-fill" style="width:${barWidth(goal.saved, goal.target)}%"></div></div>
    <p style="margin:8px 0 0">${rupiah(goal.saved)} saved of a ${rupiah(goal.target)} target —
    ${rupiah(goal.target - goal.saved)} to go. Regular deposit ${rupiah(goal.monthly)}/month. ${goal.dueLabel}.</p>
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
  <h1>${monthLabel(key)} at a glance</h1>
  <p class="lede">The Hartono family's money this month in one view: income, spending by envelope,
  the next bills and savings. Switch the month at the top right — every page follows.
  Our payday rule: rent is paid, savings are transferred, then we spend.
  All amounts are Indonesian rupiah (Rp).</p>
  <div class="statgrid">
    <div class="stat hero"><div class="label">Income</div><div class="value">${rupiah(t.income)}</div>
      <div class="hint">${month.income.map((i) => i.name.split(" — ")[0]).join(" · ")}</div></div>
    <div class="stat"><div class="label">Spent so far</div><div class="value">${rupiah(t.spent)}</div>
      <div class="hint">${percent(t.spent, t.budget)}% of the ${rupiah(t.budget)} budget</div></div>
    <div class="stat"><div class="label">Saved this month</div><div class="value">${rupiah(month.plannedSavings)}</div>
      <div class="hint">To the emergency fund, the trip, the laptop &amp; education</div></div>
    <div class="stat"><div class="label">Left in the accounts</div><div class="value">${rupiah(t.left)}</div>
      <div class="hint">Bills still unpaid: ${rupiah(t.billsDue)}</div></div>
  </div>
  <div class="columns">
    <section class="card"><h2>Biggest envelopes</h2>
      ${topEnvelopes.map(envelopeBar).join("")}
      <p><a href="#/budget">See all ${month.envelopes.length} envelopes &amp; record spending →</a></p>
    </section>
    <div>
      <section class="card"><h2>Next bills</h2>
        ${nextBills.map((b) => billRow(b, month.bills.indexOf(b))).join("")}
        <p><a href="#/bills">All ${month.bills.length} bills →</a></p>
      </section>
      <section class="card"><h2>Savings goals</h2>
        ${month.goals.slice(0, 2).map(goalCard).join("")}
        <p><a href="#/goals">All ${month.goals.length} goals &amp; add a deposit →</a></p>
      </section>
    </div>
  </div>
  <section class="card"><h2>Latest transactions</h2>
    <table class="ledger"><thead><tr><th>Date</th><th>Description</th><th>Category</th><th style="text-align:right">Amount</th></tr></thead>
    <tbody>${txRows(month, recent)}</tbody></table>
    <p><a href="#/ledger">The full ledger (${month.transactions.length} rows) →</a></p>
  </section>`;
}

export function budgetView(month, key) {
  const t = totals(month);
  const options = month.envelopes.map((e) => `<option value="${e.id}">${e.name}</option>`).join("");
  return `
  <h1>Budget Envelopes — ${monthLabel(key)}</h1>
  <p class="lede">Every rupiah gets an envelope before it gets spent. Total budget ${rupiah(t.budget)},
  spent ${rupiah(t.spent)} (${percent(t.spent, t.budget)}%). An envelope over its budget is marked red —
  this month that is Eating out. Record new spending below and the envelope and the overview change at once.</p>
  <section class="card">
    ${month.envelopes.map(envelopeBar).join("")}
  </section>
  <section class="card"><h2>Record new spending</h2>
    <form class="tool" id="addExpenseForm">
      <div><label>Description<input name="payee" required placeholder="e.g. Market — vegetables &amp; chicken"></label></div>
      <div><label>Envelope<select name="category">${options}</select></label></div>
      <div><label>Amount (Rp)<input name="amount" type="number" min="1000" step="500" required placeholder="85000"></label></div>
      <div><label>Date<input name="date" type="date" value="2026-11-29" required></label></div>
      <button type="submit">Record it</button>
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
  <h1>Ledger — ${monthLabel(key)}</h1>
  <p class="lede">Every rupiah in and out that we recorded, newest first. Search a description or filter
  by category — the count follows the filter, which is how we answer "where did it all go this month?"</p>
  <section class="card">
    <form class="tool" id="ledgerFilter" style="grid-template-columns:1fr 1fr auto">
      <div><label>Search descriptions<input name="q" placeholder="e.g. school, PLN, market…"></label></div>
      <div><label>Category<select name="category"><option value="">All categories</option>${options}</select></label></div>
      <button type="submit">Filter</button>
    </form>
    <div class="form-msg" id="ledgerMsg"></div>
    <table class="ledger"><thead><tr><th>Date</th><th>Description</th><th>Category</th><th style="text-align:right">Amount</th></tr></thead>
    <tbody id="ledgerBody">${txRows(month, month.transactions)}</tbody>
    <tfoot><tr><td colspan="3">Total in ${rupiah(income)} · total out ${rupiah(Math.abs(spent))} (all rows)</td>
    <td class="amt">${rupiah(income + spent)}</td></tr></tfoot></table>
  </section>`;
}

export function billsView(month, key) {
  const t = totals(month);
  const paidCount = month.bills.filter((b) => b.paid).length;
  return `
  <h1>Bills — the December cycle from ${monthLabel(key)}</h1>
  <p class="lede">Our ${month.bills.length} regular household bills, in due-date order. ${paidCount} already paid,
  ${rupiah(t.billsDue)} still owed. Click "Mark paid" when a bill is settled — the overview updates too.
  Even the auto-debit bills get a manual check on the 28th.</p>
  <section class="card">
    ${month.bills.map((b, i) => billRow(b, i)).join("")}
    <div class="form-msg" id="billMsg"></div>
  </section>
  <section class="card"><h2>How we never pay late</h2>
    <p>1) Rizky's salary lands on the 1st — the rent goes out the same day. 2) Every auto-debit (BPJS, IndiHome)
    is gathered before the 10th. 3) The PLN electricity token is bought on the 3rd for about 30 days (Rp 650k ≈ 410 kWh on our tariff).
    4) School fees are paid before the 10th; Bima's December fees were even settled on 28 November out of the school envelope's remainder.</p>
  </section>`;
}

export function goalsView(month, key) {
  const options = month.goals.map((g) => `<option value="${g.id}">${g.name}</option>`).join("");
  const totalSaved = month.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = month.goals.reduce((s, g) => s + g.target, 0);
  return `
  <h1>Savings Goals</h1>
  <p class="lede">Four goals, one habit: transfer on payday, before any spending. Saved so far
  ${rupiah(totalSaved)} of ${rupiah(totalTarget)} in total targets. Add a deposit with the form — the progress bars move.</p>
  <section class="card">
    ${month.goals.map(goalCard).join("")}
  </section>
  <section class="card"><h2>Add a deposit</h2>
    <form class="tool" id="addSavingForm" style="grid-template-columns:1fr 1fr auto">
      <div><label>Goal<select name="goal">${options}</select></label></div>
      <div><label>Amount (Rp)<input name="amount" type="number" min="10000" step="5000" required placeholder="250000"></label></div>
      <button type="submit">Deposit</button>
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
      <div class="bar-in" style="height:${Math.round((c.income / maxIn) * 128)}px" title="In ${rupiah(c.income)}"></div>
      <div class="bar-out" style="height:${Math.round((c.spent / maxIn) * 128)}px" title="Out ${rupiah(c.spent)}"></div>
    </div><span class="month">${c.month}</span></div>`).join("");
  return `
  <h1>Insights — ${monthLabel(key)}</h1>
  <p class="lede">This month's numbers read against the 50/30/20 rule: needs at most 50% of income, wants at
  most 30%, savings at least 20%. Ours: needs ${percent(needs, t.income)}%, wants ${percent(wants, t.income)}%,
  savings ${savedPct}% — and six months of cashflow show the pattern is no accident.</p>
  <div class="columns">
    <section class="card"><h2>Six months of cashflow (in vs out)</h2>
      <div class="chart">${cols}</div>
      <div class="legend"><span><i style="background:var(--green)"></i>Income</span><span><i style="background:#d8a03c"></i>Spending</span></div>
      <p>The gap was positive in all six months: on average ${rupiah(2950000)} a month is left after every
      envelope — that, not whatever happens to remain, is what funds the savings goals.</p>
    </section>
    <section class="card"><h2>What we change next month</h2>
      <div class="tip"><strong>Eating out ran Rp 268k over</strong> (Rp 1.468M against a Rp 1.2M envelope) — two GoFood
      orders in the last week. December's envelope is cut to Rp 1.0M and the new rule is: GoFood on Friday nights only.</div>
      <div class="tip good"><strong>Groceries under budget six months running</strong> — a weekly shopping list plus
      the traditional market for vegetables keeps this envelope near 89%.</div>
      <div class="tip"><strong>Savings at 14% — not yet 20%.</strong> Rizky's year-end bonus (about Rp 5M expected)
      is already divided on paper: Rp 4.2M straight to the goals, none to spending — it is written into the December plan.</div>
      <div class="tip good"><strong>The emergency fund is 69% of the way to six months of spending.</strong> At
      Rp 1.5M a month it completes in August 2027 — ahead of our first target.</div>
    </section>
  </div>`;
}
