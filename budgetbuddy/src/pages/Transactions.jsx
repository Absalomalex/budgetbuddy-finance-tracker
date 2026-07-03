import React, { useState } from 'react';
import Topbar from '../components/Topbar';
import Modal from '../components/Modal';
import { IconSearch, IconPlus, IconEdit, IconTrash } from '../components/Icons';
import { initialTransactions, categories } from '../data/mockData';

const emptyForm = { date: '', description: '', category: categories[0], type: 'expense', amount: '' };

export default function Transactions() {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [query, setQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const filtered = transactions.filter(
    (t) => t.description.toLowerCase().includes(query.toLowerCase()) || t.category.toLowerCase().includes(query.toLowerCase())
  );

  const openAdd = () => { setForm(emptyForm); setEditingId(null); setModalOpen(true); };
  const openEdit = (t) => { setForm(t); setEditingId(t.id); setModalOpen(true); };
  const remove = (id) => setTransactions((prev) => prev.filter((t) => t.id !== id));

  const submit = (e) => {
    e.preventDefault();
    const payload = { ...form, amount: parseFloat(form.amount) || 0 };
    if (editingId) {
      setTransactions((prev) => prev.map((t) => (t.id === editingId ? { ...payload, id: editingId } : t)));
    } else {
      setTransactions((prev) => [{ ...payload, id: Date.now() }, ...prev]);
    }
    setModalOpen(false);
  };

  return (
    <>
      <Topbar title="Transactions" subtitle={transactions.length + ' transactions recorded'} />
      <div className="page-content">
        <div className="toolbar">
          <div className="search-input">
            <IconSearch size={16} />
            <input placeholder="Search by description or category" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          <button className="btn-primary" onClick={openAdd}><IconPlus size={16} /> Add transaction</button>
        </div>

        <div className="panel">
          <table className="data-table">
            <thead><tr><th>Date</th><th>Description</th><th>Category</th><th>Amount</th><th></th></tr></thead>
            <tbody>
              {filtered.map((t) => (
                <tr key={t.id}>
                  <td className="muted">{t.date}</td>
                  <td>{t.description}</td>
                  <td><span className="badge badge-neutral">{t.category}</span></td>
                  <td className={t.type === 'income' ? 'amount-positive' : 'amount-negative'}>
                    {t.type === 'income' ? '+' : '-'}Rs {Number(t.amount).toFixed(2)}
                  </td>
                  <td className="row-actions">
                    <button className="icon-btn" onClick={() => openEdit(t)} aria-label="Edit"><IconEdit /></button>
                    <button className="icon-btn icon-btn-danger" onClick={() => remove(t.id)} aria-label="Delete"><IconTrash /></button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan="5" className="empty-row">No transactions match your search.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <Modal title={editingId ? 'Edit transaction' : 'Add transaction'} onClose={() => setModalOpen(false)}>
          <form onSubmit={submit}>
            <label className="field-label">Date</label>
            <input className="field-input" type="date" required value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
            <label className="field-label">Description</label>
            <input className="field-input" required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            <div className="field-row">
              <div>
                <label className="field-label">Category</label>
                <select className="field-input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                  {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="field-label">Type</label>
                <select className="field-input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                </select>
              </div>
            </div>
            <label className="field-label">Amount (Rs)</label>
            <input className="field-input" type="number" step="0.01" required value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} />
            <button className="btn-primary btn-block" type="submit">{editingId ? 'Save changes' : 'Add transaction'}</button>
          </form>
        </Modal>
      )}
    </>
  );
}
