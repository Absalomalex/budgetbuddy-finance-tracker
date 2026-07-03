# BudgetBuddy — Personal Finance & Budget Tracker

A React + Vite dashboard for tracking personal income and expenses: log transactions, set monthly budgets per category, and visualize spending trends over time.

## Features
- Dashboard with balance/income/expense/savings-rate stat cards and a 6-month income vs. expense trend chart (Recharts)
- Transaction log with add / edit / delete (CRUD), search, and income vs. expense tagging
- Per-category monthly budgets with progress bars that flag overspending
- Componentized layout (sidebar + topbar shell) with a custom inline SVG icon set
- Fully responsive layout

## Tech stack
React 18 - React Router v6 - Recharts - Vite

## Getting started
```
npm install
npm run dev
```
Then open http://localhost:5173 and sign in with any email/password (demo mode, no backend).

## Notes
This is a personal project built to practice frontend architecture, state management, and dashboard/data-visualization patterns. All data is mocked client-side; there is no backend or persistence layer.
