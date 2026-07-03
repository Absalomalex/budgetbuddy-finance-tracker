import React from 'react';
import { IconBell } from './Icons';

export default function Topbar({ title, subtitle }) {
  return (
    <header className="topbar">
      <div>
        <h1>{title}</h1>
        {subtitle && <p className="topbar-subtitle">{subtitle}</p>}
      </div>
      <div className="topbar-actions">
        <button className="icon-btn" aria-label="Notifications"><IconBell size={18} /></button>
        <div className="avatar">BB</div>
      </div>
    </header>
  );
}
