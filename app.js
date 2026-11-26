/* Maple & Main — Household Budget Planner.
   Plain JavaScript, no libraries, no network requests. All data lives in
   localStorage under 'maple-main-budget-v1'; the seed figures describe the
   fictional Miller household for November 2026. */
'use strict';

const STORE_KEY = 'maple-main-budget-v1';
const MONTH = 'November 2026';
const MONTH_PREFIX = '2026-11';

/* ---------- seed data ---------- */
function seedState() {
  return {
    transactions: [
      { id: 't01', date: '2026-11-01', desc: 'Paycheque — Daniel Miller', category: 'Salary', type: 'income', amount: 5400.00 },
      { id: 't02', date: '2026-11-01', desc: 'Paycheque — Priya Miller', category: 'Salary', type: 'income', amount: 2450.00 },
      { id: 't03', date: '2026-11-02', desc: 'Rent — Maplewood Apartments', category: 'Housing', type: 'expense', amount: 1950.00 },
      { id: 't04', date: '2026-11-03', desc: 'Loblaws weekly shop', category: 'Groceries', type: 'expense', amount: 186.40 },
      { id: 't05', date: '2026-11-04', desc: 'Enbridge gas bill', category: 'Utilities', type: 'expense', amount: 96.20 },
      { id: 't06', date: '2026-11-05', desc: 'TTC monthly passes × 2', category: 'Transport', type: 'expense', amount: 312.00 },
      { id: 't07', date: '2026-11-06', desc: 'Dinner at Terroni', category: 'Dining out', type: 'expense', amount: 74.50 },
      { id: 't08', date: '2026-11-07', desc: 'Shoppers Drug Mart', category: 'Health', type: 'expense', amount: 42.75 },
      { id: 't09', date: '2026-11-09', desc: 'Loblaws weekly shop', category: 'Groceries', type: 'expense', amount: 172.10 },
      { id: 't10', date: '2026-11-10', desc: 'Hydro One electricity', category: 'Utilities', type: 'expense', amount: 128.40 },
      { id: 't11', date: '2026-11-11', desc: 'Netflix + Spotify', category: 'Entertainment', type: 'expense', amount: 38.98 },
      { id: 't12', date: '2026-11-12', desc: 'Gas — Shell', category: 'Transport', type: 'expense', amount: 54.20 },
      { id: 't13', date: '2026-11-13', desc: 'Winter boots — Mark’s', category: 'Clothing', type: 'expense', amount: 129.99 },
      { id: 't14', date: '2026-11-14', desc: 'Freelance illustration — Priya', category: 'Other income', type: 'income', amount: 320.00 },
      { id: 't15', date: '2026-11-14', desc: 'Takeout — Thai Orchid', category: 'Dining out', type: 'expense', amount: 46.30 },
      { id: 't16', date: '2026-11-16', desc: 'Loblaws weekly shop', category: 'Groceries', type: 'expense', amount: 198.55 },
      { id: 't17', date: '2026-11-17', desc: 'Kids’ swimming lessons', category: 'Kids', type: 'expense', amount: 95.00 },
      { id: 't18', date: '2026-11-18', desc: 'Rogers internet', category: 'Utilities', type: 'expense', amount: 89.99 },
      { id: 't19', date: '2026-11-19', desc: 'Movie night — Cineplex', category: 'Entertainment', type: 'expense', amount: 52.00 },
      { id: 't20', date: '2026-11-20', desc: 'Prescription refill', category: 'Health', type: 'expense', amount: 28.60 },
      { id: 't21', date: '2026-11-20', desc: 'Sold old bike on Kijiji', category: 'Other income', type: 'income', amount: 180.00 },
      { id: 't22', date: '2026-11-21', desc: 'Costco bulk run', category: 'Groceries', type: 'expense', amount: 214.30 },
      { id: 't23', date: '2026-11-22', desc: 'Gas — Petro-Canada', category: 'Transport', type: 'expense', amount: 48.75 },
      { id: 't24', date: '2026-11-23', desc: 'Lunch with coworkers', category: 'Dining out', type: 'expense', amount: 31.40 },
      { id: 't25', date: '2026-11-24', desc: 'Kids’ books — Indigo', category: 'Kids', type: 'expense', amount: 36.80 },
      { id: 't26', date: '2026-11-25', desc: 'Loblaws weekly shop', category: 'Groceries', type: 'expense', amount: 163.90 },
    ],
    budgets: [
      { category: 'Housing', limit: 2000, color: '#2f7d5b' },
      { category: 'Groceries', limit: 800, color: '#c96f2e' },
      { category: 'Transport', limit: 500, color: '#3e6fa3' },
      { category: 'Utilities', limit: 350, color: '#8a5fb0' },
      { category: 'Dining out', limit: 300, color: '#b03a5b' },
      { category: 'Entertainment', limit: 200, color: '#a3852f' },
      { category: 'Health', limit: 250, color: '#2f7d5b' },
      { category: 'Clothing', limit: 150, color: '#3e6fa3' },
      { category: 'Kids', limit: 200, color: '#c96f2e' },
    ],
    goals: [
      { id: 'g1', name: 'Emergency fund', target: 10000, saved: 6400, date: '2027-06-30', note: 'Six months of expenses, for peace of mind.' },
      { id: 'g2', name: 'Family trip to Banff', target: 3500, saved: 1850, date: '2027-08-15', note: 'A week in the Rockies next summer.' },
      { id: 'g3', name: 'New car down payment', target: 8000, saved: 3200, date: '2027-12-01', note: 'Replacing the 2014 Civic before winter 2027.' },
      { id: 'g4', name: 'Home office renovation', target: 2500, saved: 950, date: '2027-03-31', note: 'A real desk, a door that closes, fewer video-call apologies.' },
    ],
    bills: [
      { id: 'b1', name: 'Rent — Maplewood Apartments', amount: 1950.00, due: '2026-12-01', freq: 'monthly', category: 'Housing', lastPaid: '2026-11-01' },
      { id: 'b2', name: 'Rogers internet', amount: 89.99, due: '2026-11-28', freq: 'monthly', category: 'Utilities', lastPaid: '2026-10-28' },
      { id: 'b3', name: 'Netflix', amount: 16.99, due: '2026-11-30', freq: 'monthly', category: 'Entertainment', lastPaid: '2026-10-30' },
      { id: 'b4', name: 'Enbridge gas', amount: 96.20, due: '2026-12-04', freq: 'monthly', category: 'Utilities', lastPaid: '2026-11-04' },
      { id: 'b5', name: 'Gym membership — GoodLife', amount: 54.00, due: '2026-12-05', freq: 'monthly', category: 'Health', lastPaid: '2026-11-05' },
      { id: 'b6', name: 'Hydro One electricity', amount: 128.40, due: '2026-12-10', freq: 'monthly', category: 'Utilities', lastPaid: '2026-11-10' },
      { id: 'b7', name: 'Car insurance — TD', amount: 142.00, due: '2026-12-15', freq: 'monthly', category: 'Transport', lastPaid: '2026-11-15' },
      { id: 'b8', name: 'Property tax installment', amount: 486.00, due: '2026-12-01', freq: 'yearly', category: 'Housing', lastPaid: '2025-12-01' },
    ],
    history: [
      { month: 'Jun', income: 7450, expenses: 6120 },
      { month: 'Jul', income: 7620, expenses: 6480 },
      { month: 'Aug', income: 7850, expenses: 5900 },
      { month: 'Sep', income: 7710, expenses: 6230 },
      { month: 'Oct', income: 7900, expenses: 6340 },
    ],
  };
}

/* ---------- state ---------- */
let state;
try {
  const raw = localStorage.getItem(STORE_KEY);
  state = raw ? JSON.parse(raw) : seedState();
  if (!state || !Array.isArray(state.transactions)) state = seedState();
} catch (e) {
  state = seedState();
}
function save() {
  localStorage.setItem(STORE_KEY, JSON.stringify(state));
}
function uid(prefix) {
  return prefix + Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36);
}

/* ---------- helpers ---------- */
const $ = (sel) => document.querySelector(sel);
const money = (n) => '$' + Number(n).toLocaleString('en-CA', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const money0 = (n) => '$' + Math.round(Number(n)).toLocaleString('en-CA');
const pct = (n) => Math.round(n * 100) + '%';
function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function monthTx() {
  return state.transactions.filter((t) => t.date.startsWith(MONTH_PREFIX));
}
function monthIncome() {
  return monthTx().filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
}
function monthExpenses() {
  return monthTx().filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
}
function spentByCategory() {
  const map = {};
  for (const t of monthTx()) {
    if (t.type !== 'expense') continue;
    map[t.category] = (map[t.category] || 0) + t.amount;
  }
  return map;
}
function fmtDate(d) {
  const [y, m, day] = d.split('-').map(Number);
  return new Date(y, m - 1, day).toLocaleDateString('en-CA', { month: 'short', day: 'numeric', year: 'numeric' });
}
function daysUntil(d) {
  const today = new Date(2026, 10, 26); // demo "today": Nov 26, 2026
  const [y, m, day] = d.split('-').map(Number);
  return Math.round((new Date(y, m - 1, day) - today) / 86400000);
}
function colorFor(category) {
  const b = state.budgets.find((x) => x.category === category);
  if (b) return b.color;
  const palette = ['#2f7d5b', '#c96f2e', '#3e6fa3', '#8a5fb0', '#b03a5b', '#a3852f'];
  let h = 0;
  for (const c of category) h = (h * 31 + c.charCodeAt(0)) % palette.length;
  return palette[h];
}
function iconFor(category) {
  const icons = {
    Housing: '🏠', Groceries: '🛒', Transport: '🚗', Utilities: '💡', 'Dining out': '🍽️',
    Entertainment: '🎬', Health: '💊', Clothing: '👕', Kids: '🧒', Salary: '💼', 'Other income': '✨',
  };
  return icons[category] || '•';
}

/* ---------- routing ---------- */
const VIEWS = ['dashboard', 'transactions', 'budgets', 'goals', 'bills', 'reports'];
let currentView = 'dashboard';
function showView(name) {
  if (!VIEWS.includes(name)) name = 'dashboard';
  currentView = name;
  for (const v of VIEWS) {
    const el = document.getElementById('view-' + v);
    if (el) el.hidden = v !== name;
  }
  document.querySelectorAll('.mainnav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.view === name);
  });
  render();
  window.scrollTo(0, 0);
}
function routeFromHash() {
  const hash = location.hash.replace(/^#\/?/, '');
  showView(hash || 'dashboard');
}
window.addEventListener('hashchange', routeFromHash);

/* ---------- charts (plain canvas) ---------- */
function setupCanvas(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.width, h = canvas.height;
  canvas.style.width = w + 'px';
  canvas.style.height = h + 'px';
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return ctx;
}
function drawDonut(canvas, data) {
  const ctx = setupCanvas(canvas);
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);
  const total = data.reduce((s, d) => s + d.value, 0);
  if (total <= 0) {
    ctx.fillStyle = '#6b756e'; ctx.font = '14px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('No spending yet this month', W / 2, H / 2);
    return;
  }
  const cx = W / 2, cy = H / 2, r = Math.min(W, H) / 2 - 8, inner = r * 0.58;
  let angle = -Math.PI / 2;
  for (const d of data) {
    const sweep = (d.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, angle, angle + sweep);
    ctx.closePath();
    ctx.fillStyle = d.color;
    ctx.fill();
    angle += sweep;
  }
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath(); ctx.arc(cx, cy, inner, 0, Math.PI * 2); ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#22302a'; ctx.font = 'bold 20px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText(money0(total), cx, cy - 2);
  ctx.fillStyle = '#6b756e'; ctx.font = '12px sans-serif';
  ctx.fillText('spent in Nov', cx, cy + 16);
}
function drawTrend(canvas, months) {
  const ctx = setupCanvas(canvas);
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);
  const max = Math.max(...months.flatMap((m) => [m.income, m.expenses])) * 1.1;
  const padL = 44, padB = 26, padT = 12, plotW = W - padL - 10, plotH = H - padT - padB;
  ctx.strokeStyle = '#e3dcc9'; ctx.fillStyle = '#6b756e'; ctx.font = '11px sans-serif'; ctx.textAlign = 'right';
  for (let i = 0; i <= 4; i++) {
    const y = padT + (plotH * i) / 4;
    const val = max * (1 - i / 4);
    ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - 10, y); ctx.stroke();
    ctx.fillText('$' + Math.round(val / 1000) + 'k', padL - 6, y + 4);
  }
  const groupW = plotW / months.length;
  const barW = Math.min(22, (groupW - 16) / 2);
  months.forEach((m, i) => {
    const gx = padL + i * groupW + groupW / 2;
    const ih = (m.income / max) * plotH, eh = (m.expenses / max) * plotH;
    ctx.fillStyle = '#2f7d5b';
    ctx.fillRect(gx - barW - 2, padT + plotH - ih, barW, ih);
    ctx.fillStyle = '#c96f2e';
    ctx.fillRect(gx + 2, padT + plotH - eh, barW, eh);
    ctx.fillStyle = '#22302a'; ctx.textAlign = 'center'; ctx.font = '12px sans-serif';
    ctx.fillText(m.month, gx, H - 8);
  });
  ctx.textAlign = 'left'; ctx.font = '12px sans-serif';
  ctx.fillStyle = '#2f7d5b'; ctx.fillRect(padL, 2, 10, 10); ctx.fillStyle = '#22302a';
  ctx.fillText('Income', padL + 14, 11);
  ctx.fillStyle = '#c96f2e'; ctx.fillRect(padL + 78, 2, 10, 10); ctx.fillStyle = '#22302a';
  ctx.fillText('Expenses', padL + 92, 11);
}
function trendMonths() {
  const months = state.history.map((m) => ({ ...m }));
  months.push({ month: 'Nov', income: monthIncome(), expenses: monthExpenses() });
  return months;
}

/* ---------- renderers ---------- */
function renderSummary() {
  const income = monthIncome(), expenses = monthExpenses(), left = income - expenses;
  const rate = income > 0 ? (left / income) * 100 : 0;
  const budgetTotal = state.budgets.reduce((s, b) => s + b.limit, 0);
  $('#summaryCards').innerHTML = [
    { label: 'Income — November', value: money(income), sub: 'Two paycheques + $500 side income', cls: 'good' },
    { label: 'Spent so far', value: money(expenses), sub: 'of ' + money(budgetTotal) + ' budgeted', cls: '' },
    { label: 'Left to spend', value: money(left), sub: '5 days left in the month', cls: left >= 0 ? 'good' : 'bad' },
    { label: 'Savings rate', value: Math.round(rate) + '%', sub: 'Income minus spending, November', cls: rate >= 20 ? 'good' : 'warn' },
  ].map((c) => '<div class="stat ' + c.cls + '"><div class="label">' + c.label + '</div><div class="value">' + c.value + '</div><div class="sub">' + c.sub + '</div></div>').join('');

  const spent = spentByCategory();
  const donutData = state.budgets
    .map((b) => ({ label: b.category, value: spent[b.category] || 0, color: b.color }))
    .filter((d) => d.value > 0)
    .sort((a, b) => b.value - a.value);
  drawDonut($('#donutChart'), donutData);
  $('#donutNote').textContent = donutData.length + ' categories';
  $('#donutLegend').innerHTML = donutData.map((d) =>
    '<li><span class="dot" style="background:' + d.color + '"></span>' + esc(d.label) +
    '<span class="amt">' + money(d.value) + '</span></li>').join('');

  const months = trendMonths();
  drawTrend($('#trendChart'), months);
  const nov = months[months.length - 1];
  $('#trendNote').textContent = 'November: ' + money(nov.income) + ' in, ' + money(nov.expenses) +
    ' out — the best savings month of the last six.';
}
function renderBudgetWatch() {
  const spent = spentByCategory();
  const rows = state.budgets
    .map((b) => ({ ...b, spent: spent[b.category] || 0 }))
    .sort((a, b) => (b.spent / b.limit) - (a.spent / a.limit))
    .slice(0, 4);
  $('#budgetWatch').innerHTML = rows.map((b) => budgetBarHtml(b)).join('');
}
function budgetBarHtml(b) {
  const ratio = b.limit > 0 ? b.spent / b.limit : 0;
  const over = ratio > 1;
  const cls = over ? 'bar over' : ratio > 0.85 ? 'bar warn' : 'bar';
  const status = over
    ? '<span class="over-text">' + money(b.spent - b.limit) + ' over</span>'
    : '<span class="under-text">' + money(b.limit - b.spent) + ' left</span>';
  return '<div class="bar-row"><div class="bar-label"><span>' + esc(b.category) + ' — ' + money(b.spent) + ' of ' + money(b.limit) + '</span>' + status + '</div>' +
    '<div class="' + cls + '" role="progressbar" aria-valuenow="' + Math.min(100, Math.round(ratio * 100)) + '" aria-valuemin="0" aria-valuemax="100"><i style="width:' + Math.min(100, ratio * 100) + '%"></i></div></div>';
}
function renderRecent() {
  const recent = [...state.transactions]
    .sort((a, b) => (b.date + b.id).localeCompare(a.date + a.id)).slice(0, 6);
  $('#recentTx').innerHTML = recent.map((t) => txRowHtml(t)).join('');
}
function txRowHtml(t) {
  const sign = t.type === 'income' ? '+' : '−';
  return '<li><span class="tx-cat" style="background:' + colorFor(t.category) + '">' + iconFor(t.category) + '</span>' +
    '<span class="tx-desc"><span>' + esc(t.desc) + '</span><small>' + fmtDate(t.date) + ' · ' + esc(t.category) + '</small></span>' +
    '<span class="amount ' + t.type + '">' + sign + money(t.amount) + '</span></li>';
}
function renderGoalPreview() {
  $('#goalPreview').innerHTML = state.goals.slice(0, 3).map((g) => goalBarHtml(g, false)).join('');
}
function goalBarHtml(g, withActions) {
  const ratio = g.target > 0 ? g.saved / g.target : 0;
  const done = g.saved >= g.target;
  const dateTxt = g.date ? ' · target ' + fmtDate(g.date) : '';
  let html = '<div class="bar-row"><div class="bar-label"><span>' + esc(g.name) + ' — ' + money(g.saved) + ' of ' + money(g.target) + '</span><span>' + pct(Math.min(1, ratio)) + '</span></div>' +
    '<div class="bar' + (done ? '' : '') + '"><i style="width:' + Math.min(100, ratio * 100) + '%"></i></div>' +
    '<p class="goal-meta">' + (done ? '<span class="goal-done">Goal reached — nicely done!</span>' : esc(g.note || '')) + dateTxt + '</p>';
  if (withActions) {
    html += '<div class="goal-actions">' +
      '<input type="number" min="1" step="1" value="50" aria-label="Amount to add to ' + esc(g.name) + '" data-goal-amount="' + g.id + '">' +
      '<button class="btn btn-small btn-primary" type="button" data-goal-add="' + g.id + '">Add to goal</button>' +
      '<button class="btn btn-small" type="button" data-goal-quick="100" data-goal-id="' + g.id + '">+$100</button>' +
      '<button class="btn btn-small" type="button" data-goal-quick="25" data-goal-id="' + g.id + '">+$25</button>' +
      '<button class="btn btn-small btn-danger" type="button" data-goal-delete="' + g.id + '">Delete</button></div>';
  }
  html += '</div>';
  return html;
}
function renderBillsDue() {
  const upcoming = [...state.bills].sort((a, b) => a.due.localeCompare(b.due)).slice(0, 4);
  $('#billsDue').innerHTML = upcoming.map((b) => billRowHtml(b)).join('');
}
function billRowHtml(b) {
  const d = daysUntil(b.due);
  let tag, cls;
  if (d < 0) { tag = Math.abs(d) + 'd overdue'; cls = 'overdue'; }
  else if (d === 0) { tag = 'Due today'; cls = 'soon'; }
  else if (d <= 5) { tag = 'Due in ' + d + 'd'; cls = 'soon'; }
  else { tag = 'Due ' + fmtDate(b.due); cls = ''; }
  return '<li><span class="bill-name"><strong>' + esc(b.name) + '</strong><small>Last paid ' + fmtDate(b.lastPaid) + ' · ' + esc(b.freq) + '</small></span>' +
    '<span class="amount expense">' + money(b.amount) + '</span>' +
    '<span class="due-tag ' + cls + '">' + tag + '</span>' +
    '<button class="btn btn-small" type="button" data-bill-pay="' + b.id + '">Mark paid</button></li>';
}
function advanceDue(b) {
  const [y, m, d] = b.due.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  if (b.freq === 'weekly') date.setDate(date.getDate() + 7);
  else if (b.freq === 'yearly') date.setFullYear(date.getFullYear() + 1);
  else if (b.freq === 'monthly') date.setMonth(date.getMonth() + 1);
  else return null;
  const pad = (n) => String(n).padStart(2, '0');
  return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate());
}

/* ---------- transactions view ---------- */
let editingId = null;
function renderTxForm() {
  const cats = [...new Set([...state.budgets.map((b) => b.category), ...state.transactions.map((t) => t.category)])].sort();
  const extra = ['Salary', 'Other income'];
  const all = [...new Set([...cats, ...extra])];
  $('#txCategory').innerHTML = all.map((c) => '<option>' + esc(c) + '</option>').join('');
  $('#filterCategory').innerHTML = '<option value="all">All categories</option>' +
    all.map((c) => '<option>' + esc(c) + '</option>').join('');
}
function renderTxTable() {
  const type = $('#filterType').value;
  const cat = $('#filterCategory').value;
  const q = $('#filterSearch').value.trim().toLowerCase();
  const rows = [...state.transactions]
    .sort((a, b) => (b.date + b.id).localeCompare(a.date + a.id))
    .filter((t) => (type === 'all' || t.type === type) && (cat === 'all' || t.category === cat) &&
      (!q || t.desc.toLowerCase().includes(q) || t.category.toLowerCase().includes(q)));
  const inc = rows.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const exp = rows.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  $('#txTotals').textContent = rows.length + ' transactions · income ' + money(inc) + ' · expenses ' + money(exp) + ' · net ' + money(inc - exp);
  $('#txEmpty').hidden = rows.length > 0;
  $('#txTableBody').innerHTML = rows.map((t) =>
    '<tr><td>' + fmtDate(t.date) + '</td><td>' + esc(t.desc) + '</td><td>' + esc(t.category) + '</td><td>' + t.type + '</td>' +
    '<td class="num amount ' + t.type + '">' + (t.type === 'income' ? '+' : '−') + money(t.amount) + '</td>' +
    '<td class="row-actions"><button class="btn btn-small" type="button" data-tx-edit="' + t.id + '">Edit</button>' +
    '<button class="btn btn-small btn-danger" type="button" data-tx-delete="' + t.id + '">Delete</button></td></tr>').join('');
}

/* ---------- budgets view ---------- */
function renderBudgets() {
  const spent = spentByCategory();
  const totalLimit = state.budgets.reduce((s, b) => s + b.limit, 0);
  const totalSpent = state.budgets.reduce((s, b) => s + (spent[b.category] || 0), 0);
  $('#budgetTotalPill').textContent = money(totalSpent) + ' spent of ' + money(totalLimit) + ' budgeted';
  $('#budgetList').innerHTML = state.budgets.map((b) => {
    const s = spent[b.category] || 0;
    return '<article class="budget-card">' + budgetBarHtml({ ...b, spent: s }) +
      '<div class="budget-edit"><label>Monthly limit $ <input type="number" min="1" step="1" value="' + b.limit + '" data-budget-limit="' + esc(b.category) + '" aria-label="Limit for ' + esc(b.category) + '"></label>' +
      '<button class="btn btn-small" type="button" data-budget-save="' + esc(b.category) + '">Update limit</button>' +
      '<button class="btn btn-small btn-danger" type="button" data-budget-delete="' + esc(b.category) + '">Remove</button></div></article>';
  }).join('');
}

/* ---------- goals view ---------- */
function renderGoals() {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  $('#goalsTotalPill').textContent = money(totalSaved) + ' saved toward ' + money(totalTarget);
  $('#goalList').innerHTML = state.goals.map((g) =>
    '<article class="goal-card">' + goalBarHtml(g, true) + '</article>').join('');
}

/* ---------- bills view ---------- */
function renderBills() {
  const dueSoon = state.bills.filter((b) => daysUntil(b.due) <= 7);
  const dueTotal = dueSoon.reduce((s, b) => s + b.amount, 0);
  $('#billsTotalPill').textContent = money(dueTotal) + ' due in the next 7 days';
  $('#billsNote').textContent = state.bills.length + ' recurring bills';
  $('#billList').innerHTML = [...state.bills].sort((a, b) => a.due.localeCompare(b.due))
    .map((b) => billRowHtml(b)).join('');
}

/* ---------- reports view ---------- */
function renderReports() {
  const income = monthIncome(), expenses = monthExpenses(), left = income - expenses;
  const rate = income > 0 ? Math.round((left / income) * 100) : 0;
  const spent = spentByCategory();
  const top = Object.entries(spent).sort((a, b) => b[1] - a[1]);
  $('#reportCards').innerHTML = [
    { label: 'Total income', value: money(income), sub: 'November 2026', cls: 'good' },
    { label: 'Total spending', value: money(expenses), sub: top.length ? 'Biggest: ' + top[0][0] + ' (' + money(top[0][1]) + ')' : '', cls: '' },
    { label: 'Net saved', value: money(left), sub: 'Kept ' + rate + '% of income', cls: left >= 0 ? 'good' : 'bad' },
    { label: 'Transactions', value: String(monthTx().length), sub: monthTx().filter((t) => t.type === 'expense').length + ' expenses · ' + monthTx().filter((t) => t.type === 'income').length + ' income', cls: '' },
  ].map((c) => '<div class="stat ' + c.cls + '"><div class="label">' + c.label + '</div><div class="value">' + c.value + '</div><div class="sub">' + c.sub + '</div></div>').join('');

  const maxTop = top.length ? top[0][1] : 1;
  $('#topCategories').innerHTML = top.slice(0, 6).map(([cat, val]) =>
    '<div class="topcat"><div class="bar-label"><span>' + esc(cat) + '</span><b>' + money(val) + ' · ' + pct(val / expenses) + '</b></div>' +
    '<div class="bar"><i style="width:' + (val / maxTop * 100) + '%;background:' + colorFor(cat) + '"></i></div></div>').join('') ||
    '<p class="fineprint">No spending recorded yet.</p>';

  drawTrend($('#reportTrendChart'), trendMonths());

  const biggest = [...monthTx()].filter((t) => t.type === 'expense').sort((a, b) => b.amount - a.amount)[0];
  const over = state.budgets.filter((b) => (spent[b.category] || 0) > b.limit);
  const insights = [];
  if (top.length) insights.push('<strong>' + esc(top[0][0]) + '</strong> is the biggest slice of November at ' + money(top[0][1]) + ' (' + pct(top[0][1] / expenses) + ' of all spending).');
  if (biggest) insights.push('The single largest purchase was <strong>' + esc(biggest.desc) + '</strong> at ' + money(biggest.amount) + ' on ' + fmtDate(biggest.date) + '.');
  insights.push(over.length
    ? '<strong>' + over.length + ' categor' + (over.length === 1 ? 'y is' : 'ies are') + ' over budget:</strong> ' + over.map((b) => esc(b.category)).join(', ') + '. A small trim here goes a long way.'
    : 'Every category is inside its monthly budget — nothing is over the line this month.');
  insights.push('Groceries ran to ' + money(spent['Groceries'] || 0) + ' across ' + monthTx().filter((t) => t.category === 'Groceries').length + ' shops, about ' + money((spent['Groceries'] || 0) / 4) + ' a week.');
  insights.push('At this pace the Millers keep about <strong>' + rate + '%</strong> of what they earn — enough to cover the emergency-fund goal by June 2027 if it holds.');
  $('#insightsList').innerHTML = insights.map((i) => '<li>' + i + '</li>').join('');
}

/* ---------- master render ---------- */
function render() {
  renderSummary();
  renderBudgetWatch();
  renderRecent();
  renderGoalPreview();
  renderBillsDue();
  renderTxForm();
  renderTxTable();
  renderBudgets();
  renderGoals();
  renderBills();
  renderReports();
}

/* ---------- events ---------- */
function bindEvents() {
  $('#txForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const desc = $('#txDesc').value.trim();
    const amount = Number($('#txAmount').value);
    const type = $('#txType').value;
    const category = $('#txCategory').value;
    const date = $('#txDate').value;
    if (!desc || !(amount > 0) || !date) {
      $('#txFormMsg').textContent = 'Please fill in a description, an amount over $0, and a date.';
      return;
    }
    if (editingId) {
      const t = state.transactions.find((x) => x.id === editingId);
      if (t) Object.assign(t, { desc, amount, type, category, date });
      $('#txFormMsg').textContent = 'Transaction updated.';
      editingId = null;
      $('#txCancelEdit').hidden = true;
      e.target.querySelector('button[type="submit"]').textContent = 'Add transaction';
    } else {
      state.transactions.push({ id: uid('t'), desc, amount, type, category, date });
      $('#txFormMsg').textContent = 'Added “' + desc + '” (' + (type === 'income' ? '+' : '−') + money(amount) + ').';
    }
    save(); render();
    e.target.reset();
    $('#txDate').value = '2026-11-26';
  });
  $('#txCancelEdit').addEventListener('click', () => {
    editingId = null;
    $('#txCancelEdit').hidden = true;
    $('#txForm').reset();
    $('#txForm').querySelector('button[type="submit"]').textContent = 'Add transaction';
    $('#txDate').value = '2026-11-26';
    $('#txFormMsg').textContent = '';
  });
  $('#filterType').addEventListener('change', renderTxTable);
  $('#filterCategory').addEventListener('change', renderTxTable);
  $('#filterSearch').addEventListener('input', renderTxTable);

  $('#budgetForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#budgetName').value.trim();
    const limit = Number($('#budgetLimit').value);
    const color = $('#budgetColor').value;
    if (!name || !(limit > 0)) { $('#budgetFormMsg').textContent = 'Give the category a name and a limit over $0.'; return; }
    if (state.budgets.some((b) => b.category.toLowerCase() === name.toLowerCase())) {
      $('#budgetFormMsg').textContent = 'There is already a budget for “' + name + '”. Update its limit instead.';
      return;
    }
    state.budgets.push({ category: name, limit, color });
    save(); render();
    e.target.reset();
    $('#budgetFormMsg').textContent = 'Budget added for ' + name + ' at ' + money(limit) + ' a month.';
  });

  $('#goalForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#goalName').value.trim();
    const target = Number($('#goalTarget').value);
    const saved = Number($('#goalSaved').value) || 0;
    const date = $('#goalDate').value;
    if (!name || !(target > 0)) { $('#goalFormMsg').textContent = 'Give the goal a name and a target over $0.'; return; }
    state.goals.push({ id: uid('g'), name, target, saved, date, note: 'A goal the Millers set for themselves.' });
    save(); render();
    e.target.reset();
    $('#goalSaved').value = '0';
    $('#goalFormMsg').textContent = 'Goal created: ' + name + ' — ' + money(target) + ' by ' + (date ? fmtDate(date) : 'no date set') + '.';
  });

  $('#billForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#billName').value.trim();
    const amount = Number($('#billAmount').value);
    const due = $('#billDue').value;
    const freq = $('#billFreq').value;
    if (!name || !(amount > 0) || !due) { $('#billFormMsg').textContent = 'Fill in the bill name, an amount over $0, and a due date.'; return; }
    state.bills.push({ id: uid('b'), name, amount, due, freq, category: 'Utilities', lastPaid: '—' });
    save(); render();
    e.target.reset();
    $('#billFormMsg').textContent = 'Bill added: ' + name + ' — ' + money(amount) + ' due ' + fmtDate(due) + '.';
  });

  $('#quickAddBtn').addEventListener('click', () => {
    location.hash = '#/transactions';
    setTimeout(() => $('#txDesc').focus(), 50);
  });
  $('#resetDemoBtn').addEventListener('click', () => {
    if (window.confirm('Reset all data back to the original Miller household demo figures?')) {
      state = seedState();
      save(); render();
    }
  });
  $('#exportCsvBtn').addEventListener('click', () => {
    const lines = ['Date,Description,Category,Type,Amount'];
    for (const t of [...state.transactions].sort((a, b) => a.date.localeCompare(b.date))) {
      lines.push([t.date, '"' + t.desc.replace(/"/g, '""') + '"', t.category, t.type, t.amount.toFixed(2)].join(','));
    }
    const blob = new Blob([lines.join('\n')], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'miller-household-transactions-nov-2026.csv';
    a.click();
    URL.revokeObjectURL(a.href);
  });

  // Delegated clicks for dynamic buttons.
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-tx-edit], button[data-tx-delete], button[data-goal-add], button[data-goal-quick], button[data-goal-delete], button[data-bill-pay], button[data-budget-save], button[data-budget-delete]');
    if (!btn) return;
    if (btn.dataset.txEdit) {
      const t = state.transactions.find((x) => x.id === btn.dataset.txEdit);
      if (!t) return;
      editingId = t.id;
      $('#txDesc').value = t.desc;
      $('#txAmount').value = t.amount;
      $('#txType').value = t.type;
      $('#txCategory').value = t.category;
      $('#txDate').value = t.date;
      $('#txCancelEdit').hidden = false;
      $('#txForm').querySelector('button[type="submit"]').textContent = 'Save changes';
      $('#txFormMsg').textContent = 'Editing “' + t.desc + '”.';
      $('#txDesc').focus();
    } else if (btn.dataset.txDelete) {
      const t = state.transactions.find((x) => x.id === btn.dataset.txDelete);
      if (t && window.confirm('Delete “' + t.desc + '” (' + money(t.amount) + ')?')) {
        state.transactions = state.transactions.filter((x) => x.id !== t.id);
        save(); render();
      }
    } else if (btn.dataset.goalAdd || btn.dataset.goalQuick) {
      const g = state.goals.find((x) => x.id === (btn.dataset.goalAdd || btn.dataset.goalId));
      if (!g) return;
      const amount = btn.dataset.goalQuick ? Number(btn.dataset.goalQuick)
        : Number(document.querySelector('[data-goal-amount="' + g.id + '"]').value);
      if (!(amount > 0)) return;
      g.saved = Math.round((g.saved + amount) * 100) / 100;
      save(); render();
    } else if (btn.dataset.goalDelete) {
      const g = state.goals.find((x) => x.id === btn.dataset.goalDelete);
      if (g && window.confirm('Delete the goal “' + g.name + '”?')) {
        state.goals = state.goals.filter((x) => x.id !== g.id);
        save(); render();
      }
    } else if (btn.dataset.billPay) {
      const b = state.bills.find((x) => x.id === btn.dataset.billPay);
      if (!b) return;
      const oldDue = b.due;
      const next = advanceDue(b);
      b.lastPaid = oldDue;
      if (next) b.due = next;
      state.transactions.push({ id: uid('t'), date: oldDue, desc: b.name + ' (paid)', category: b.category, type: 'expense', amount: b.amount });
      save(); render();
    } else if (btn.dataset.budgetSave) {
      const cat = btn.dataset.budgetSave;
      const input = document.querySelector('[data-budget-limit="' + CSS.escape(cat) + '"]');
      const limit = Number(input && input.value);
      const b = state.budgets.find((x) => x.category === cat);
      if (b && limit > 0) { b.limit = limit; save(); render(); }
    } else if (btn.dataset.budgetDelete) {
      const cat = btn.dataset.budgetDelete;
      if (window.confirm('Remove the ' + cat + ' budget? Its transactions stay.')) {
        state.budgets = state.budgets.filter((x) => x.category !== cat);
        save(); render();
      }
    }
  });
}

/* ---------- boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  $('#monthPill').textContent = MONTH;
  $('#txDate').value = '2026-11-26';
  bindEvents();
  // ?shot=<view> renders one view for screenshots; hash wins otherwise.
  const shot = new URLSearchParams(location.search).get('shot');
  if (shot && VIEWS.includes(shot)) {
    location.hash = '#/' + shot;
    showView(shot);
  } else {
    routeFromHash();
  }
  render();
});
