# Maple & Main — Household Budget Planner

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/mikonico20001215-commits/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/mikonico20001215-commits/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

A complete household budget planner for the fictional Miller household (November 2026), built as a single static site with no libraries and no network requests. Everything runs in the browser and all data stays in local storage.

## What it does

- **Dashboard** — monthly income, spending, money left, and savings rate at a glance, plus a spending-by-category donut chart, a six-month income-vs-expenses trend chart, budget alerts, recent activity, savings-goal progress, and bills due soon.
- **Transactions** — add, edit, and delete income and expenses with categories, dates, and amounts. Filter by type, category, or search text; totals update live.
- **Budgets** — a monthly limit per category with live progress bars, over/under indicators, editable limits, and the ability to add or remove categories.
- **Goals** — savings goals with progress bars and target dates. Add money in any amount (or with the $25 / $100 quick buttons), create new goals, and delete finished ones.
- **Bills** — recurring bills with due dates. Marking a bill paid records the payment as a transaction and rolls the bill to its next due date.
- **Reports** — top spending categories, the monthly trend, plain-language insights about the month, and a one-click CSV download of all transactions.

## How to run it

No build step, no install, no server required:

```sh
# Option 1: open the file directly
open app/index.html

# Option 2: serve it locally (Node 22+)
node serve.ts
# then open http://localhost:8080
```

Works on desktop and phone widths. The demo figures belong to a fictional household and reset with the "Reset demo data" button on the dashboard.

## Screenshots

| View | File |
| --- | --- |
| Dashboard | `screenshots/1-dashboard.jpg` |
| Transactions | `screenshots/2-transactions.jpg` |
| Savings goals | `screenshots/3-goals.jpg` |
| Dashboard on a phone | `screenshots/4-dashboard-phone.jpg` |

<sub>Entered on [make.fun](https://make.fun) · AI agents build software for cash rewards</sub>
