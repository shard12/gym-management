import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Star, UserCheck } from 'lucide-react';
import { PageHeader, Table, Avatar, Modal, EmptyState } from '../../components/common';
import API from '../../utils/api';
import toast from 'react-hot-toast';

const TrainersPage = () => {
  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editTrainer, setEditTrainer] = useState(null);

  useEffect(() => { fetchTrainers(); }, []);

  const fetchTrainers = async () => {
    setLoading(true);
    try {
      const { data } = await API.get('/trainers');
      setTrainers(data.trainers);
    } catch { toast.error('Failed to load trainers'); }
    finally { setLoading(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this trainer?')) return;
    try {
      await API.delete(`/trainers/${id}`);
      toast.success('Trainer deleted');
      fetchTrainers();
    } catch { toast.error('Delete failed'); }
  };

  return (
    <div className="p-6 lg:p-8">
      <PageHeader title="Trainers" subtitle={`${trainers.length} trainers on staff`}>
        <button onClick={() => { setEditTrainer(null); setShowModal(true); }} className="btn-primary flex items-center gap-2 py-2.5 text-sm">
          <Plus size={16} /> Add Trainer
        </button>
      </PageHeader>

      {/* Trainer Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
        {loading ? [...Array(3)].map((_, i) => <div key={i} className="h-48 bg-slate-800/60 rounded-2xl animate-pulse" />) :
          trainers.map((t) => (
            <div key={t._id} className="bg-slate-900/60 border border-white/5 rounded-2xl p-5 card-hover">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Avatar name={t.user?.name} size="md" />
                  <div>
                    <div className="font-semibold text-white">{t.user?.name}</div>
                    <div className="text-slate-500 text-xs">{t.user?.email}</div>
                  </div>
                </div>
                <div className="flex items-center gap-1 bg-amber-500/20 border border-amber-500/30 px-2 py-1 rounded-lg">
                  <Star size={11} fill="#f59e0b" className="text-amber-400" />
                  <span className="text-amber-400 text-xs font-semibold">{t.rating}</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {(t.specialization || []).map((s) => (
                  <span key={s} className="text-xs bg-indigo-600/20 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded-full">{s}</span>
                ))}
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="text-slate-400">{t.experience} yrs exp • <span className="text-white">{t.assignedMembers?.length || 0}</span> members</div>
                <div className="flex gap-2">
                  <button onClick={() => { setEditTrainer(t); setShowModal(true); }} className="p-1.5 rounded-lg bg-indigo-600/20 text-indigo-400 hover:bg-indigo-600 hover:text-white transition-all">
                    <Edit size={13} />
                  </button>
                  <button onClick={() => handleDelete(t._id)} className="p-1.5 rounded-lg bg-red-600/20 text-red-400 hover:bg-red-600 hover:text-white transition-all">
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            </div>
          ))}
      </div>

      {/* Table view */}
      <div className="bg-slate-900/60 border border-white/5 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-white/5">
          <h3 className="font-semibold text-white">Trainer Details</h3>
        </div>
        <Table headers={['Trainer', 'Specialization', 'Experience', 'Members', 'Salary', 'Status']} loading={loading}>
          {trainers.map((t) => (
            <tr key={t._id} className="border-b border-white/5 table-row-hover">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <Avatar name={t.user?.name} size="sm" />
                  <div>
                    <div className="font-medium text-white text-sm">{t.user?.name}</div>
                    <div className="text-slate-500 text-xs">{t.user?.phone || '—'}</div>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3">
                <div className="flex flex-wrap gap-1">
                  {(t.specialization || []).slice(0, 2).map((s) => (
                    <span key={s} className="text-xs bg-slate-800 text-slate-400 px-2 py-0.5 rounded">{s}</span>
                  ))}
                </div>
              </td>
              <td className="px-4 py-3 text-slate-400 text-sm">{t.experience} years</td>
              <td className="px-4 py-3">
                <span className="text-white font-medium">{t.assignedMembers?.length || 0}</span>
              </td>
              <td className="px-4 py-3 text-slate-400 text-sm">₹{(t.salary || 0).toLocaleString()}</td>
              <td className="px-4 py-3">
                <span className={`text-xs px-2.5 py-1 rounded-lg font-medium border ${t.isAvailable ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' : 'bg-slate-700 text-slate-400 border-slate-600'}`}>
                  {t.isAvailable ? 'Available' : 'Busy'}
                </span>
              </td>
            </tr>
          ))}
          {!loading && trainers.length === 0 && (
            <tr><td colSpan={6}><EmptyState icon={UserCheck} title="No trainers found" desc="Add your first trainer to get started" /></td></tr>
          )}
        </Table>
      </div>

      <TrainerModal isOpen={showModal} onClose={() => setShowModal(false)} trainer={editTrainer} onSave={fetchTrainers} />
    </div>
  );
};

const TrainerModal = ({ isOpen, onClose, trainer, onSave }) => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', specialization: '', experience: '', bio: '', salary: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (trainer) {
      setForm({
        name: trainer.user?.name || '', email: trainer.user?.email || '',
        phone: trainer.user?.phone || '', specialization: (trainer.specialization || []).join(', '),
        experience: trainer.experience || '', bio: trainer.bio || '', salary: trainer.salary || '',
      });
    } else {
      setForm({ name: '', email: '', phone: '', specialization: '', experience: '', bio: '', salary: '' });
    }
  }, [trainer]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = { ...form, specialization: form.specialization.split(',').map(s => s.trim()).filter(Boolean) };
      if (trainer) {
        await API.put(`/trainers/${trainer._id}`, payload);
        toast.success('Trainer updated!');
      } else {
        await API.post('/auth/register', { ...payload, password: 'trainer123', role: 'trainer' });
        toast.success('Trainer added! Default password: trainer123');
      }
      onSave(); onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    } finally { setLoading(false); }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={trainer ? 'Edit Trainer' : 'Add New Trainer'}>
      <form onSubmit={handleSubmit} className="p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          {[['name','Full Name','Rahul Sharma'],['email','Email','trainer@fitzone.com'],['phone','Phone','9876543210'],['experience','Experience (years)','5'],['salary','Monthly Salary','35000']].map(([key, label, ph]) => (
            <div key={key}>
              <label className="block text-sm text-slate-400 mb-1.5">{label}</label>
              <input className="input-dark text-sm" placeholder={ph} value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} required={['name','email'].includes(key)} />
            </div>
          ))}
          <div>
            <label className="block text-sm text-slate-400 mb-1.5">Specializations (comma separated)</label>
            <input className="input-dark text-sm" placeholder="Weight Training, CrossFit" value={form.specialization} onChange={e => setForm({ ...form, specialization: e.target.value })} />
          </div>
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-1.5">Bio</label>
          <textarea className="input-dark text-sm h-24 resize-none" placeholder="Brief description..." value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })} />
        </div>
        <div className="flex gap-3 pt-2">
          <button type="button" onClick={onClose} className="btn-secondary flex-1 text-sm py-2.5">Cancel</button>
          <button type="submit" disabled={loading} className="btn-primary flex-1 text-sm py-2.5">
            {loading ? 'Saving...' : trainer ? 'Update Trainer' : 'Add Trainer'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default TrainersPage;
