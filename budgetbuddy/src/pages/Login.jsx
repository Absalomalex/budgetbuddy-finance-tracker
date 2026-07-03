import React from 'react';
import { useNavigate } from 'react-router-dom';
import { IconPiggyBank } from '../components/Icons';

export default function Login() {
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };
  return (
    <div className="login-screen">
      <form className="login-card" onSubmit={handleSubmit}>
        <div className="login-brand">
          <IconPiggyBank size={26} />
          <span className="brand-name">BudgetBuddy</span>
        </div>
        <p className="login-subtitle">Track every rupee, hit every goal</p>
        <label className="field-label">Email</label>
        <input className="field-input" type="email" placeholder="you@example.com" defaultValue="demo@budgetbuddy.app" required />
        <label className="field-label">Password</label>
        <input className="field-input" type="password" placeholder="********" defaultValue="demo1234" required />
        <button className="btn-primary btn-block" type="submit">Sign in</button>
        <p className="login-note">Demo mode -- any credentials will sign you in.</p>
      </form>
    </div>
  );
}
