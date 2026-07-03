import React from 'react';

export default function StatCard({ label, value, icon, tone = 'neutral' }) {
  const Icon = icon;
  return (
    <div className="stat-card">
      <span className={'stat-icon tone-' + tone}><Icon size={20} /></span>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}
