import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Download, Users, Filter } from 'lucide-react';
import { PageHeader, SearchInput, Table, Avatar, StatusBadge, Modal, EmptyState } from '../../components/common';
import API from '../../utils/api';
import toast from 'react-hot-toast';

const MembersPage = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editMember, setEditMember] = useState(null);
  const [plans, setPlans] = useState([]);

  useEffect(() => {
    fetchMembers();
    API.get('/memberships').then(({ data }) => setPlans(data.plans));
  }, []);

  const fetchMembers = async () => {
    setLoading(true);
    try {
      const { data } = await API.get('/members');
      setMembers(data.members);
    } catch {
      toast.error('Failed to load members');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this member permanently?')) return;
    try {
      await API.delete(`/members/${id}`);
      toast.success('Member deleted');
      fetchMembers();
    } catch {
      toast.error('Delete failed');
    }
  };

  const exportCSV = () => {
    const csv = ['Name,Email,Phone,Status,Plan,Join Date']
      .concat(filtered.map(m => `${m.user?.name},${m.user?.email},${m.user?.phone || ''},${m.membershipStatus},${m.membershipPlan?.name || ''},${new Date(m.joinDate).toLocaleDateString()}`))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'members.csv'; a.click();
    toast.success('CSV exported!');
  };

  const filtered = members.filter(m => {
    const s = search.toLowerCase();
    const matchSearch = !search || m.user?.name?.toLowerCase().includes(s) || m.user?.email?.toLowerCase().includes(s);
    const matchStatus = !statusFilter || m.membershipStatus === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="p-6 lg:p-8">
      <PageHeader title="Members" subtitle={`${members.length} total members registered`}>
        <button onClick={exportCSV} className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white px-4 py-2.5 rounded-xl text-sm font-medium transition-colors">
          <Download size={16} /> Export CSV
        </button>
        <button onClick={() => { setEditMember(null); setShowModal(true); }} className="btn-primary flex items-center gap-2 py-2.5 text-sm">
          <Plus size={16} /> Add Member
        </button>
      </PageHeader>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="flex-1"><SearchInput value={search} onChange={setSearch} placeholder="Search by name, email..." /></div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}
          className="input-dark py-2.5 text-sm w-full sm:w-44">
          <option value="">All Statuses</option>
          <option value="active">Active</option>
          <option value="expired">Expired</option>
          <option value="pending">Pending</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-slate-900/60 border border-white/5 rounded-2xl overflow-hidden">
        <Table headers={['Member', 'Plan', 'Status', 'Renewal Date', 'Goal', 'Actions']} loading={loading}>
          {filtered.map((m) => (
            <tr key={m._id} className="border-b border-white/5 table-row-hover">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <Avatar name={m.user?.name} size="sm" />
                  <div>
                    <div className="font-medium text-white text-sm">{m.user?.name}</div>
                    <div className="text-slate-500 text-xs">{m.user?.email}</div>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3">
                <span className="text-sm text-slate-300">{m.membershipPlan?.name || <span className="text-slate-600">None</span>}</span>
              </td>
              <td className="px-4 py-3"><StatusBadge status={m.membershipStatus} /></td>
              <td className="px-4 py-3 text-slate-400 text-sm">
                {m.renewalDate ? new Date(m.renewalDate).toLocaleDateString('en-IN') : '—'}
              </td>
              <td className="px-4 py-3">
                <span className="text-xs bg-slate-800 px-2 py-1 rounded-lg text-slate-400">{m.goal || '—'}</span>
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-2">
                  <button onClick={() => { setEditMember(m); setShowModal(true); }}
                    className="p-2 rounded-lg bg-indigo-600/20 text-indigo-400 hover:bg-indigo-600 hover:text-white transition-all">
                    <Edit size={14} />
                  </button>
                  <button onClick={() => handleDelete(m._id)}
                    className="p-2 rounded-lg bg-red-600/20 text-red-400 hover:bg-red-600 hover:text-white transition-all">
                    <Trash2 size={14} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {!loading && filtered.length === 0 && (
            <tr><td colSpan={6}><EmptyState icon={Users} title="No members found" desc="Try adjusting your search filters" /></td></tr>
          )}
        </Table>

        {/* Footer */}
        {filtered.length > 0 && (
          <div className="px-6 py-4 border-t border-white/5 text-slate-400 text-sm">
            Showing {filtered.length} of {members.length} members
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      <MemberModal isOpen={showModal} onClose={() => setShowModal(false)} member={editMember} plans={plans} onSave={fetchMembers} />
    </div>
  );
};

const MemberModal = ({ isOpen, onClose, member, plans, onSave }) => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', membershipStatus: 'active', membershipPlan: '', age: '', gender: 'male', goal: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (member) {
      setForm({
        name: member.user?.name || '',
        email: member.user?.email || '',
        phone: member.user?.phone || '',
        membershipStatus: member.membershipStatus || 'active',
        membershipPlan: member.membershipPlan?._id || '',
        age: member.age || '',
        gender: member.gender || 'male',
        goal: member.goal || '',
      });
    } else {
      setForm({ name: '', email: '', phone: '', membershipStatus: 'active', membershipPlan: '', age: '', gender: 'male', goal: '' });
    }
  }, [member]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (member) {
        await API.put(`/members/${member._id}`, form);
        toast.success('Member updated!');
      } else {
        await API.post('/auth/register', { ...form, password: 'member123', role: 'member' });
        toast.success('Member added! Default password: member123');
      }
      onSave();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Operation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={member ? 'Edit Member' : 'Add New Member'}>
      <form onSubmit={handleSubmit} className="p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-slate-400 mb-1.5">Full Name</label>
            <input className="input-dark text-sm" placeholder="Aditya Kumar" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-1.5">Email</label>
            <input className="input-dark text-sm" type="email" placeholder="email@example.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-1.5">Phone</label>
            <input className="input-dark text-sm" placeholder="9876543210" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-1.5">Age</label>
            <input className="input-dark text-sm" type="number" placeholder="25" value={form.age} onChange={e => setForm({ ...form, age: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-1.5">Gender</label>
            <select className="input-dark text-sm" value={form.gender} onChange={e => setForm({ ...form, gender: e.target.value })}>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-1.5">Goal</label>
            <select className="input-dark text-sm" value={form.goal} onChange={e => setForm({ ...form, goal: e.target.value })}>
              <option value="">Select Goal</option>
              {['Weight Loss', 'Muscle Gain', 'Fitness', 'Strength', 'Endurance'].map(g => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
          {member && (
            <>
              <div>
                <label className="block text-sm text-slate-400 mb-1.5">Membership Plan</label>
                <select className="input-dark text-sm" value={form.membershipPlan} onChange={e => setForm({ ...form, membershipPlan: e.target.value })}>
                  <option value="">No Plan</option>
                  {plans.map(p => <option key={p._id} value={p._id}>{p.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1.5">Status</label>
                <select className="input-dark text-sm" value={form.membershipStatus} onChange={e => setForm({ ...form, membershipStatus: e.target.value })}>
                  {['active', 'expired', 'pending', 'cancelled'].map(s => <option key={s} value={s} className="capitalize">{s}</option>)}
                </select>
              </div>
            </>
          )}
        </div>
        <div className="flex gap-3 pt-2">
          <button type="button" onClick={onClose} className="btn-secondary flex-1 text-sm py-2.5">Cancel</button>
          <button type="submit" disabled={loading} className="btn-primary flex-1 text-sm py-2.5">
            {loading ? 'Saving...' : member ? 'Update Member' : 'Add Member'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default MembersPage;
