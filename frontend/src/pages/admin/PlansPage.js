import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Dumbbell, CheckCircle } from 'lucide-react';
import { PageHeader, Modal } from '../../components/common';
import API from '../../utils/api';
import toast from 'react-hot-toast';

const PLAN_COLORS = { basic: 'from-slate-500 to-slate-700', standard: 'from-indigo-500 to-violet-600', premium: 'from-amber-500 to-orange-600' };

const PlansPage = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editPlan, setEditPlan] = useState(null);

  useEffect(() => { fetchPlans(); }, []);

  const fetchPlans = async () => {
    setLoading(true);
    try {
      const { data } = await API.get('/memberships');
      setPlans(data.plans);
    } catch { toast.error('Failed to load plans'); }
    finally { setLoading(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this plan?')) return;
    try {
      await API.delete(`/memberships/${id}`);
      toast.success('Plan deleted');
      fetchPlans();
    } catch { toast.error('Delete failed'); }
  };

  return (
    <div className="p-6 lg:p-8">
      <PageHeader title="Membership Plans" subtitle="Manage your gym's subscription plans">
        <button onClick={() => { setEditPlan(null); setShowModal(true); }} className="btn-primary flex items-center gap-2 py-2.5 text-sm">
          <Plus size={16} /> Add Plan
        </button>
      </PageHeader>

      {loading ? (
        <div className="grid md:grid-cols-3 gap-6">{[...Array(3)].map((_, i) => <div key={i} className="h-80 bg-slate-800/60 rounded-2xl animate-pulse" />)}</div>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div key={plan._id} className="bg-slate-900 border border-white/5 rounded-2xl overflow-hidden card-hover">
              <div className={`h-2 bg-gradient-to-r ${PLAN_COLORS[plan.type] || 'from-indigo-500 to-violet-600'}`} />
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider mb-2 px-2.5 py-1 rounded-full bg-gradient-to-r ${PLAN_COLORS[plan.type]} bg-opacity-20`}>
                      <Dumbbell size={11} />
                      {plan.type}
                    </div>
                    <h3 className="font-display text-2xl font-bold text-white">{plan.name}</h3>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => { setEditPlan(plan); setShowModal(true); }} className="p-1.5 rounded-lg bg-indigo-600/20 text-indigo-400 hover:bg-indigo-600 hover:text-white transition-all">
                      <Edit size={13} />
                    </button>
                    <button onClick={() => handleDelete(plan._id)} className="p-1.5 rounded-lg bg-red-600/20 text-red-400 hover:bg-red-600 hover:text-white transition-all">
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>

                <div className="mb-5">
                  <span className="text-3xl font-display font-bold text-white">₹{plan.price.toLocaleString()}</span>
                  <span className="text-slate-400 text-sm ml-1">/ {plan.duration} month{plan.duration > 1 ? 's' : ''}</span>
                </div>

                <ul className="space-y-2.5">
                  {(plan.features || []).map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-slate-300">
                      <CheckCircle size={14} className="text-emerald-400 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
          {plans.length === 0 && (
            <div className="col-span-3 text-center py-16 text-slate-500">No plans found. Create your first plan.</div>
          )}
        </div>
      )}

      <PlanModal isOpen={showModal} onClose={() => setShowModal(false)} plan={editPlan} onSave={fetchPlans} />
    </div>
  );
};

const PlanModal = ({ isOpen, onClose, plan, onSave }) => {
  const [form, setForm] = useState({ name: '', type: 'basic', price: '', duration: '', features: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (plan) {
      setForm({ name: plan.name, type: plan.type, price: plan.price, duration: plan.duration, features: (plan.features || []).join('\n') });
    } else {
      setForm({ name: '', type: 'basic', price: '', duration: '', features: '' });
    }
  }, [plan]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = { ...form, price: Number(form.price), duration: Number(form.duration), features: form.features.split('\n').map(f => f.trim()).filter(Boolean) };
      if (plan) {
        await API.put(`/memberships/${plan._id}`, payload);
        toast.success('Plan updated!');
      } else {
        await API.post('/memberships', payload);
        toast.success('Plan created!');
      }
      onSave(); onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    } finally { setLoading(false); }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={plan ? 'Edit Plan' : 'Create Plan'} size="sm">
      <form onSubmit={handleSubmit} className="p-6 space-y-4">
        <div>
          <label className="block text-sm text-slate-400 mb-1.5">Plan Name</label>
          <input className="input-dark text-sm" placeholder="Premium" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-1.5">Type</label>
          <div className="flex gap-2">
            {['basic', 'standard', 'premium'].map(t => (
              <button key={t} type="button" onClick={() => setForm({ ...form, type: t })}
                className={`flex-1 py-2 rounded-xl text-sm font-medium capitalize transition-all border ${form.type === t ? 'bg-indigo-600/30 border-indigo-500 text-indigo-300' : 'bg-slate-800 border-white/5 text-slate-400'}`}>
                {t}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-slate-400 mb-1.5">Price (₹)</label>
            <input type="number" className="input-dark text-sm" placeholder="1999" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} required />
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-1.5">Duration (months)</label>
            <input type="number" className="input-dark text-sm" placeholder="3" value={form.duration} onChange={e => setForm({ ...form, duration: e.target.value })} required />
          </div>
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-1.5">Features (one per line)</label>
          <textarea className="input-dark text-sm h-32 resize-none" placeholder={"Gym Access\nLocker Room\nTrainer Consultation"} value={form.features} onChange={e => setForm({ ...form, features: e.target.value })} />
        </div>
        <div className="flex gap-3 pt-2">
          <button type="button" onClick={onClose} className="btn-secondary flex-1 py-2.5 text-sm">Cancel</button>
          <button type="submit" disabled={loading} className="btn-primary flex-1 py-2.5 text-sm">
            {loading ? 'Saving...' : plan ? 'Update Plan' : 'Create Plan'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default PlansPage;
