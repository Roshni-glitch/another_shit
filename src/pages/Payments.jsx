import React, { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { Plus, CreditCard, Receipt, TrendingUp, Download } from 'lucide-react';
import './Payments.css';

const Payments = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [invoices] = useState([
    { id: 'INV-001', client: 'Acme Corp', amount: 45000, date: 'Oct 15, 2026', status: 'Paid' },
    { id: 'INV-002', client: 'TechFlow', amount: 25000, date: 'Oct 18, 2026', status: 'Pending' },
    { id: 'INV-003', client: 'Gaming Channel Lead', amount: 15000, date: 'Oct 20, 2026', status: 'Overdue' }
  ]);

  return (
    <div className="payments-container animate-fade-in">
      <div className="page-header flex-between mb-8">
        <div>
          <h1>Payments & Invoices</h1>
          <p>Track your revenue, generate invoices, and manage client billing.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} icon={Plus}>Create Invoice</Button>
      </div>

      <div className="payments-stats mb-8">
        <div className="glass-panel p-6">
          <p className="text-secondary mb-2 flex-center gap-2 m-0 justify-start"><CreditCard size={18}/> Total Earned</p>
          <h2 className="text-3xl font-bold">₹ 45,000</h2>
        </div>
        <div className="glass-panel p-6">
          <p className="text-secondary mb-2 flex-center gap-2 m-0 justify-start"><Receipt size={18}/> Unpaid Invoices</p>
          <h2 className="text-3xl font-bold">₹ 40,000</h2>
        </div>
        <div className="glass-panel p-6">
          <p className="text-secondary mb-2 flex-center gap-2 m-0 justify-start"><TrendingUp size={18}/> Monthly Target</p>
          <h2 className="text-3xl font-bold text-success">65%</h2>
        </div>
      </div>

      <div className="glass-panel overflow-hidden">
        <table className="pixel-table">
          <thead>
            <tr>
              <th>Invoice ID</th>
              <th>Client</th>
              <th>Date</th>
              <th>Amount (INR)</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map(inv => (
              <tr key={inv.id}>
                <td className="font-medium text-white">{inv.id}</td>
                <td>{inv.client}</td>
                <td className="text-secondary">{inv.date}</td>
                <td className="font-bold">₹ {inv.amount.toLocaleString('en-IN')}</td>
                <td>
                  <span className={`status-badge ${inv.status === 'Paid' ? 'active' : inv.status === 'Pending' ? 'invited' : 'danger'}`}>
                    {inv.status}
                  </span>
                </td>
                <td>
                  <button className="icon-btn" title="Download PDF"><Download size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create New Invoice"
        footer={
          <>
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button onClick={() => setIsModalOpen(false)}>Generate Invoice</Button>
          </>
        }
      >
        <div className="flex-col gap-4">
          <div className="input-wrapper">
            <label className="input-label">Select Client</label>
            <select className="input-field">
              <option>Acme Corp</option>
              <option>TechFlow</option>
            </select>
          </div>
          <Input label="Description / Service" placeholder="e.g. Video Editing for Q3" />
          <Input label="Amount (₹)" type="number" placeholder="25000" />
          <Input label="Due Date" type="date" />
        </div>
      </Modal>
    </div>
  );
};

export default Payments;
