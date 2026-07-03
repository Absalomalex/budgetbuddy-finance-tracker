export const initialTransactions = [
  { id: 1, date: '2026-06-18', description: 'Grocery shopping', category: 'Groceries', type: 'expense', amount: 64.5 },
  { id: 2, date: '2026-06-17', description: 'Monthly salary', category: 'Income', type: 'income', amount: 2400.0 },
  { id: 3, date: '2026-06-16', description: 'Electricity bill', category: 'Utilities', type: 'expense', amount: 38.2 },
  { id: 4, date: '2026-06-15', description: 'Movie night', category: 'Entertainment', type: 'expense', amount: 22.0 },
  { id: 5, date: '2026-06-14', description: 'Bus pass top-up', category: 'Transport', type: 'expense', amount: 15.0 },
  { id: 6, date: '2026-06-13', description: 'Freelance project', category: 'Income', type: 'income', amount: 180.0 },
  { id: 7, date: '2026-06-12', description: 'Restaurant dinner', category: 'Food & Dining', type: 'expense', amount: 31.75 },
  { id: 8, date: '2026-06-10', description: 'Gym membership', category: 'Health', type: 'expense', amount: 28.0 },
];

export const initialBudgets = [
  { id: 1, category: 'Groceries', allocated: 250, spent: 64.5 },
  { id: 2, category: 'Food & Dining', allocated: 120, spent: 31.75 },
  { id: 3, category: 'Transport', allocated: 60, spent: 15.0 },
  { id: 4, category: 'Entertainment', allocated: 80, spent: 22.0 },
  { id: 5, category: 'Utilities', allocated: 100, spent: 38.2 },
];

export const monthlyTrend = [
  { month: 'Jan', income: 2100, expense: 1450 },
  { month: 'Feb', income: 2150, expense: 1600 },
  { month: 'Mar', income: 2300, expense: 1500 },
  { month: 'Apr', income: 2400, expense: 1750 },
  { month: 'May', income: 2450, expense: 1620 },
  { month: 'Jun', income: 2580, expense: 1390 },
];

export const categories = ['Groceries', 'Food & Dining', 'Transport', 'Entertainment', 'Utilities', 'Health', 'Income', 'Other'];
