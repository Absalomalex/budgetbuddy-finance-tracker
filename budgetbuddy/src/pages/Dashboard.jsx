import React from 'react';
import Topbar from '../components/Topbar';
import StatCard from '../components/StatCard';
import { IconWallet, IconTrendUp, IconTrendDown, IconPiggyBank } from '../components/Icons';
import { initialTransactions, monthlyTrend } from '../data/mockData';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export default function Dashboard() {
  const income = initialTransactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expense = initialTransactions.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const balance = income - expense;
  const savingsRate = income ? Math.round(((income - expense) / income) * 100) : 0;

  return (
    <>
      <Topbar title="Dashboard" subtitle="Your finances at a glance this month" />
      <div className="page-content">
        <div className="stat-grid">
          <StatCard label="Total Balance" value={'Rs ' + balance.toFixed(2)} icon={IconWallet} tone="primary" />
          <StatCard label="Income" value={'Rs ' + income.toFixed(2)} icon={IconTrendUp} tone="success" />
          <StatCard label="Expenses" value={'Rs ' + expense.toFixed(2)} icon={IconTrendDown} tone="danger" />
          <StatCard label="Savings Rate" value={savingsRate + '%'} icon={IconPiggyBank} tone="primary" />
        </div>

        <div className="panel">
          <div className="panel-header"><h3>Income vs expenses (6 months)</h3></div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={monthlyTrend} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="incomeFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10B981" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#10B981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="expenseFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F43F5E" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="#F43F5E" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8E4" vertical={false} />
              <XAxis dataKey="month" stroke="#8C9A93" tickLine={false} axisLine={false} />
              <YAxis stroke="#8C9A93" tickLine={false} axisLine={false} width={50} />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="income" name="Income" stroke="#10B981" strokeWidth={2} fill="url(#incomeFill)" />
              <Area type="monotone" dataKey="expense" name="Expense" stroke="#F43F5E" strokeWidth={2} fill="url(#expenseFill)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="panel">
          <div className="panel-header"><h3>Recent transactions</h3></div>
          <table className="data-table">
            <thead><tr><th>Date</th><th>Description</th><th>Category</th><th>Amount</th></tr></thead>
            <tbody>
              {initialTransactions.slice(0, 6).map((t) => (
                <tr key={t.id}>
                  <td className="muted">{t.date}</td>
                  <td>{t.description}</td>
                  <td><span className="badge badge-neutral">{t.category}</span></td>
                  <td className={t.type === 'income' ? 'amount-positive' : 'amount-negative'}>
                    {t.type === 'income' ? '+' : '-'}Rs {t.amount.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
