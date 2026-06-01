import React, { useState, useEffect } from 'react';
import { Plus, CreditCard, TrendingUp, CheckCircle } from 'lucide-react';
import { PageHeader, Table, Avatar, StatusBadge, Modal, StatCard } from '../../components/common';
import API from '../../utils/api';
import toast from 'react-hot-toast';

const PaymentsPage = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [revenue, setRevenue] = useState({ monthlyRevenue: 0 });
  const [showModal, setShowModal] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [lastPayment, setLastPayment] = useState(null);

  useEffect(() => { fetchPayments(); fetchRevenue(); }, []);

  const fetchPayments = async () => {
    setLoading(true);
    try {
      const { data } = await API.get('/payments');
      setPayments(data.payments);
    } catch { toast.error('Failed to load payments'); }
    finally { setLoading(false); }
  };

  const fetchRevenue = async () => {
    try {
      const { data } = await API.get('/payments/revenue');
      setRevenue(data);
    } catch {}
  };

  const handlePaymentCreated = (payment) => {
    setLastPayment(payment);
    setShowModal(false);
    setShowSuccess(true);
    fetchPayments();
    fetchRevenue();
  };

  const totalAmount = payments.reduce((sum, p) => sum + (p.amount || 0), 0);

  return (
    <div className="p-6 lg:p-8">
      <PageHeader title="Payments" subtitle="Track all membership payments and revenue">
        <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2 py-2.5 text-sm">
          <Plus size={16} /> Record Payment
        </button>
      </PageHeader>

      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        <StatCard title="Monthly Revenue" value={`₹${revenue.monthlyRevenue?.toLocaleString() || 0}`} icon={TrendingUp} color="indigo" trend={15} />
        <StatCard title="Total Collected" value={`₹${totalAmount.toLocaleString()}`} icon={CreditCard} color="emerald" />
        <StatCard title="Total Transactions" value={payments.length} icon={CheckCircle} color="amber" />
      </div>

      {/* Payments Table */}
      <div className="bg-slate-900/60 border border-white/5 rounded-2xl overflow-hidden">
        <Table headers={['Invoice', 'Member', 'Plan', 'Amount', 'Method', 'Date', 'Status']} loading={loading}>
          {payments.map((p) => (
            <tr key={p._id} className="border-b border-white/5 table-row-hover">
              <td className="px-4 py-3">
                <span className="text-indigo-400 font-mono text-xs">{p.invoiceId}</span>
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-2">
                  <Avatar name={p.member?.user?.name} size="sm" />
                  <span className="text-sm text-white">{p.member?.user?.name}</span>
                </div>
              </td>
              <td className="px-4 py-3 text-slate-400 text-sm">{p.membershipPlan?.name || '—'}</td>
              <td className="px-4 py-3">
                <span className="font-semibold text-white">₹{(p.amount || 0).toLocaleString()}</span>
              </td>
              <td className="px-4 py-3">
                <span className="text-xs bg-slate-800 text-slate-400 px-2 py-1 rounded-lg capitalize">{p.paymentMethod}</span>
              </td>
              <td className="px-4 py-3 text-slate-400 text-sm">
                {new Date(p.paymentDate || p.createdAt).toLocaleDateString('en-IN')}
              </td>
              <td className="px-4 py-3"><StatusBadge status={p.status} /></td>
            </tr>
          ))}
          {!loading && payments.length === 0 && (
            <tr><td colSpan={7} className="py-16 text-center text-slate-500">No payments recorded yet.</td></tr>
          )}
        </Table>
      </div>

      <PaymentModal isOpen={showModal} onClose={() => setShowModal(false)} onSuccess={handlePaymentCreated} />
      <PaymentSuccessModal isOpen={showSuccess} onClose={() => setShowSuccess(false)} payment={lastPayment} />
    </div>
  );
};

const PaymentModal = ({ isOpen, onClose, onSuccess }) => {
  const [form, setForm] = useState({ memberId: '', membershipPlanId: '', amount: '', paymentMethod: 'card' });
  const [members, setMembers] = useState([]);
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      API.get('/members').then(({ data }) => setMembers(data.members));
      API.get('/memberships').then(({ data }) => setPlans(data.plans));
    }
  }, [isOpen]);

  useEffect(() => {
    if (form.membershipPlanId) {
      const plan = plans.find(p => p._id === form.membershipPlanId);
      if (plan) setForm(f => ({ ...f, amount: plan.price }));
    }
  }, [form.membershipPlanId, plans]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await API.post('/payments', form);
      toast.success('Payment recorded!');
      onSuccess(data.payment);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Payment failed');
    } finally { setLoading(false); }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Record New Payment">
      <form onSubmit={handleSubmit} className="p-6 space-y-4">
        <div>
          <label className="block text-sm text-slate-400 mb-1.5">Select Member</label>
          <select className="input-dark text-sm" value={form.memberId} onChange={e => setForm({ ...form, memberId: e.target.value })} required>
            <option value="">Choose member...</option>
            {members.map(m => <option key={m._id} value={m._id}>{m.user?.name} — {m.user?.email}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-1.5">Membership Plan</label>
          <select className="input-dark text-sm" value={form.membershipPlanId} onChange={e => setForm({ ...form, membershipPlanId: e.target.value })} required>
            <option value="">Choose plan...</option>
            {plans.map(p => <option key={p._id} value={p._id}>{p.name} — ₹{p.price} / {p.duration} month(s)</option>)}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-slate-400 mb-1.5">Amount (₹)</label>
            <input className="input-dark text-sm" type="number" placeholder="1999" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} required />
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-1.5">Payment Method</label>
            <select className="input-dark text-sm" value={form.paymentMethod} onChange={e => setForm({ ...form, paymentMethod: e.target.value })}>
              {['cash', 'card', 'upi', 'online'].map(m => <option key={m} value={m} className="capitalize">{m.toUpperCase()}</option>)}
            </select>
          </div>
        </div>
        <div className="flex gap-3 pt-2">
          <button type="button" onClick={onClose} className="btn-secondary flex-1 py-2.5 text-sm">Cancel</button>
          <button type="submit" disabled={loading} className="btn-primary flex-1 py-2.5 text-sm">
            {loading ? 'Processing...' : 'Record Payment'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

const PaymentSuccessModal = ({ isOpen, onClose, payment }) => (
  <Modal isOpen={isOpen} onClose={onClose} title="Payment Successful" size="sm">
    <div className="p-6 text-center">
      <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
        <CheckCircle size={32} className="text-emerald-400" />
      </div>
      <h3 className="font-display text-xl font-bold text-white mb-2">Payment Confirmed!</h3>
      <p className="text-slate-400 text-sm mb-6">The membership payment has been successfully recorded.</p>
      {payment && (
        <div className="bg-slate-800/60 border border-white/5 rounded-xl p-4 text-left space-y-2 mb-6">
          <div className="flex justify-between text-sm"><span className="text-slate-400">Invoice</span><span className="text-indigo-400 font-mono">{payment.invoiceId}</span></div>
          <div className="flex justify-between text-sm"><span className="text-slate-400">Amount</span><span className="text-white font-semibold">₹{(payment.amount || 0).toLocaleString()}</span></div>
          <div className="flex justify-between text-sm"><span className="text-slate-400">Plan</span><span className="text-white">{payment.membershipPlan?.name}</span></div>
          <div className="flex justify-between text-sm"><span className="text-slate-400">Valid Till</span><span className="text-white">{payment.validTo ? new Date(payment.validTo).toLocaleDateString('en-IN') : '—'}</span></div>
        </div>
      )}
      <button onClick={onClose} className="btn-primary w-full py-2.5">Done</button>
    </div>
  </Modal>
);

export default PaymentsPage;
