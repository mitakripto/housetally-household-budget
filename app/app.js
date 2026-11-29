// app.js — KasRumah router and controls.
// Hash routes (#/, #/budget, #/ledger, #/bills, #/goals, #/insights), a month
// switcher that re-renders every page, and the working controls: recording an
// expense, filtering the ledger, marking a bill paid and adding a saving.
// State lives in the imported MONTHS objects, so a change made on one page
// is visible on every other page in the same visit.

import { FAMILY, MONTHS, MONTH_ORDER, envelopeName } from "./data.js";
import { monthLabel, rupiah } from "./format.js";
import { billsView, budgetView, goalsView, insightsView, ledgerView, overviewView } from "./views.js";

const state = { monthKey: "2026-11" };

const VIEWS = {
  overview: overviewView,
  budget: budgetView,
  ledger: ledgerView,
  bills: billsView,
  goals: goalsView,
  insights: insightsView,
};

function currentMonth() {
  return MONTHS[state.monthKey];
}

function routeName() {
  const hash = location.hash.replace(/^#\//, "").replace(/\/$/, "");
  return VIEWS[hash] ? hash : "overview";
}

function render() {
  const name = routeName();
  const month = currentMonth();
  document.getElementById("view").innerHTML = VIEWS[name](month, state.monthKey);
  document.querySelectorAll("[data-nav]").forEach((link) => {
    link.classList.toggle("active", link.dataset.nav === name);
  });
  document.title = `KasRumah — ${monthLabel(state.monthKey)} · ${FAMILY.name}`;
  wireControls(name, month);
}

function wireControls(name, month) {
  document.querySelectorAll("[data-pay-bill]").forEach((button) => {
    button.addEventListener("click", () => {
      const bill = month.bills[Number(button.dataset.payBill)];
      bill.paid = true;
      bill.how = bill.how + " · lunas hari ini";
      render();
      const msg = document.getElementById("billMsg");
      if (msg) msg.textContent = `${bill.name} ditandai lunas (${rupiah(bill.amount)}). Sisa kewajiban bulan ini berkurang.`;
    });
  });

  if (name === "budget") {
    document.getElementById("addExpenseForm").addEventListener("submit", (event) => {
      event.preventDefault();
      const form = new FormData(event.target);
      const amount = Number(form.get("amount"));
      const payee = String(form.get("payee") || "Pengeluaran baru");
      const category = String(form.get("category"));
      const date = String(form.get("date"));
      const env = month.envelopes.find((e) => e.id === category);
      if (env && amount > 0) {
        env.spent += amount;
        month.transactions.unshift({ date, payee, category, amount: -amount });
        render();
        const msg = document.getElementById("expenseMsg");
        if (msg) msg.textContent = `Tercatat: ${payee} — ${rupiah(amount)} masuk amplop ${env.name} (sekarang ${rupiah(env.spent)} dari ${rupiah(env.budget)}). Cek juga di Buku Kas.`;
      }
    });
  }

  if (name === "ledger") {
    document.getElementById("ledgerFilter").addEventListener("submit", (event) => {
      event.preventDefault();
      const form = new FormData(event.target);
      const q = String(form.get("q") || "").toLowerCase();
      const category = String(form.get("category") || "");
      const rows = month.transactions.filter((tx) =>
        (!category || tx.category === category) &&
        (!q || tx.payee.toLowerCase().includes(q) || envelopeName(month, tx.category).toLowerCase().includes(q)));
      const body = document.getElementById("ledgerBody");
      body.innerHTML = rows.length
        ? rows.map((tx) => `<tr><td>${tx.date}</td><td>${tx.payee}</td><td>${envelopeName(month, tx.category)}</td><td class="amt ${tx.amount > 0 ? "in" : ""}">${tx.amount > 0 ? "+" : ""}${rupiah(tx.amount)}</td></tr>`).join("")
        : `<tr><td colspan="4">Tidak ada baris yang cocok — coba kata kunci lain.</td></tr>`;
      document.getElementById("ledgerMsg").textContent = `${rows.length} dari ${month.transactions.length} baris ditampilkan.`;
    });
  }

  if (name === "goals") {
    document.getElementById("addSavingForm").addEventListener("submit", (event) => {
      event.preventDefault();
      const form = new FormData(event.target);
      const amount = Number(form.get("amount"));
      const goal = month.goals.find((g) => g.id === String(form.get("goal")));
      if (goal && amount > 0) {
        goal.saved += amount;
        render();
        const msg = document.getElementById("savingMsg");
        if (msg) msg.textContent = `Setoran ${rupiah(amount)} masuk ke ${goal.name} — terkumpul sekarang ${rupiah(goal.saved)} dari ${rupiah(goal.target)}.`;
      }
    });
  }
}

function initMonthPicker() {
  const select = document.getElementById("monthSelect");
  select.innerHTML = MONTH_ORDER.map((key) => `<option value="${key}">${monthLabel(key)}</option>`).join("");
  select.value = state.monthKey;
  select.addEventListener("change", () => {
    state.monthKey = select.value;
    render();
  });
}

// Re-render on navigation and on month change; controls are re-wired after
// every render because each view replaces the page's inner HTML.
window.addEventListener("hashchange", render);
initMonthPicker();
render();
