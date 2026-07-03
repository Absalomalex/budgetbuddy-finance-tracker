import React from 'react';
import { NavLink } from 'react-router-dom';
import { IconGrid, IconList, IconTag, IconLogout } from './Icons';

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: IconGrid },
  { to: '/transactions', label: 'Transactions', icon: IconList },
  { to: '/budgets', label: 'Budgets', icon: IconTag },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="brand-mark">B</span>
        <span className="brand-name">BudgetBuddy</span>
      </div>
      <nav className="sidebar-nav">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
      <NavLink to="/" className="nav-link logout-link">
        <IconLogout size={18} />
        <span>Sign out</span>
      </NavLink>
    </aside>
  );
}
