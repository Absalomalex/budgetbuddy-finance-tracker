import React, { useState } from 'react';
import Topbar from '../components/Topbar';
import Modal from '../components/Modal';
import { IconPlus, IconEdit, IconTrash } from '../components/Icons';
import { initialBudgets, categories } from '../data/mockData';

const emptyForm = { category: categories[0], allocated: '' };

export default function Budgets() {
  const [budgets, setBudgets] = useState(initialBudgets);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const openAdd = () => { setForm(emptyForm); setEditingId(null); setModalOpen(true); };
  const openEdit = (b) => { setForm({ category: b.category, allocated: b.allocated }); setEditingId(b.id); setModalOpen(true); };
  const remove = (id) => setBudgets((prev) => prev.filter((b) => b.id !== id));

  const submit = (e) => {
    e.preventDefault();
    const allocated = parseFloat(form.allocated) || 0;
    if (editingId) {
      setBudgets((prev) => prev.map((b) => (b.id === editingId ? { ...b, category: form.category, allocated } : b)));
    } else {
      setBudgets((prev) => [...prev, { id: Date.now(), category: form.category, allocated, spent: 0 }]);
    }
    setModalOpen(false);
  };

  return (
    <>
      <Topbar title="Budgets" subtitle="Set a monthly limit per category and track progress" />
      <div className="page-content">
        <div className="toolbar">
          <div />
          <button className="btn-primary" onClick={openAdd}><IconPlus size={16} /> Add budget</button>
        </div>

        <div className="budget-grid">
          {budgets.map((b) => {
            const pct = Math.min(100, Math.round((b.spent / b.allocated) * 100));
            const over = b.spent > b.allocated;
            return (
              <div className="budget-card" key={b.id}>
                <div className="budget-card-top">
                  <h3>{b.category}</h3>
                  <div className="row-actions">
                    <button className="icon-btn" onClick={() => openEdit(b)} aria-label="Edit"><IconEdit /></button>
                    <button className="icon-btn icon-btn-danger" onClick={() => remove(b.id)} aria-label="Delete"><IconTrash /></button>
                  </div>
                </div>
                <div className="budget-track">
                  <div className={'budget-fill' + (over ? ' over' : '')} style={{ width: pct + '%' }} />
                </div>
                <div className="budget-meta">
                  <span>Rs {b.spent.toFixed(2)} spent</span>
                  <span className="muted">of Rs {Number(b.allocated).toFixed(2)}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {modalOpen && (
        <Modal title={editingId ? 'Edit budget' : 'Add budget'} onClose={() => setModalOpen(false)}>
          <form onSubmit={submit}>
            <label className="field-label">Category</label>
            <select className="field-input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <label className="field-label">Monthly limit (Rs)</label>
            <input className="field-input" type="number" step="0.01" required value={form.allocated} onChange={(e) => setForm({ ...form, allocated: e.target.value })} />
            <button className="btn-primary btn-block" type="submit">{editingId ? 'Save changes' : 'Add budget'}</button>
          </form>
        </Modal>
      )}
    </>
  );
}
