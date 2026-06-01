import React, { useState, useEffect } from 'react';
import { Plus, ClipboardList, Users, CheckCircle, XCircle } from 'lucide-react';
import { PageHeader, Table, Avatar, StatusBadge, Modal, StatCard } from '../../components/common';
import API from '../../utils/api';
import toast from 'react-hot-toast';

const AttendancePage = () => {
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => { fetchAttendance(); }, [selectedDate]);

  const fetchAttendance = async () => {
    setLoading(true);
    try {
      const { data } = await API.get(`/attendance?date=${selectedDate}`);
      setAttendance(data.attendance);
    } catch { toast.error('Failed to load attendance'); }
    finally { setLoading(false); }
  };

  const present = attendance.filter(a => a.status === 'present').length;
  const absent = attendance.filter(a => a.status === 'absent').length;
  const late = attendance.filter(a => a.status === 'late').length;

  return (
    <div className="p-6 lg:p-8">
      <PageHeader title="Attendance" subtitle="Track daily member check-ins">
        <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2 py-2.5 text-sm">
          <Plus size={16} /> Mark Attendance
        </button>
      </PageHeader>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <StatCard title="Present" value={present} icon={CheckCircle} color="emerald" />
        <StatCard title="Absent" value={absent} icon={XCircle} color="red" />
        <StatCard title="Late" value={late} icon={ClipboardList} color="amber" />
      </div>

      {/* Date filter */}
      <div className="flex items-center gap-3 mb-6">
        <label className="text-slate-400 text-sm font-medium">Date:</label>
        <input type="date" value={selectedDate} onChange={e => setSelectedDate(e.target.value)}
          className="input-dark py-2.5 text-sm w-48" max={new Date().toISOString().split('T')[0]} />
        <span className="text-slate-500 text-sm">{attendance.length} records</span>
      </div>

      {/* Table */}
      <div className="bg-slate-900/60 border border-white/5 rounded-2xl overflow-hidden">
        <Table headers={['Member', 'Check-In', 'Check-Out', 'Status', 'Notes']} loading={loading}>
          {attendance.map((a) => (
            <tr key={a._id} className="border-b border-white/5 table-row-hover">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <Avatar name={a.member?.user?.name} size="sm" />
                  <div>
                    <div className="font-medium text-white text-sm">{a.member?.user?.name}</div>
                    <div className="text-slate-500 text-xs">{a.member?.user?.email}</div>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3 text-slate-300 text-sm font-mono">{a.checkIn || '—'}</td>
              <td className="px-4 py-3 text-slate-300 text-sm font-mono">{a.checkOut || '—'}</td>
              <td className="px-4 py-3"><StatusBadge status={a.status} /></td>
              <td className="px-4 py-3 text-slate-400 text-sm">{a.notes || '—'}</td>
            </tr>
          ))}
          {!loading && attendance.length === 0 && (
            <tr><td colSpan={5} className="py-16 text-center text-slate-500">
              No attendance records for {new Date(selectedDate).toDateString()}
            </td></tr>
          )}
        </Table>
      </div>

      <MarkAttendanceModal isOpen={showModal} onClose={() => setShowModal(false)} onSave={() => { setShowModal(false); fetchAttendance(); }} />
    </div>
  );
};

const MarkAttendanceModal = ({ isOpen, onClose, onSave }) => {
  const [form, setForm] = useState({ memberId: '', status: 'present', checkIn: '', checkOut: '', notes: '' });
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      API.get('/members').then(({ data }) => setMembers(data.members.filter(m => m.membershipStatus === 'active')));
      const now = new Date();
      setForm(f => ({ ...f, checkIn: now.toTimeString().slice(0, 5) }));
    }
  }, [isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.post('/attendance', form);
      toast.success('Attendance marked!');
      onSave();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    } finally { setLoading(false); }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Mark Attendance" size="sm">
      <form onSubmit={handleSubmit} className="p-6 space-y-4">
        <div>
          <label className="block text-sm text-slate-400 mb-1.5">Member</label>
          <select className="input-dark text-sm" value={form.memberId} onChange={e => setForm({ ...form, memberId: e.target.value })} required>
            <option value="">Select member...</option>
            {members.map(m => <option key={m._id} value={m._id}>{m.user?.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-1.5">Status</label>
          <div className="flex gap-2">
            {['present', 'absent', 'late'].map((s) => (
              <button key={s} type="button" onClick={() => setForm({ ...form, status: s })}
                className={`flex-1 py-2.5 rounded-xl text-sm font-medium capitalize transition-all border ${form.status === s ? 'bg-indigo-600/30 border-indigo-500 text-indigo-300' : 'bg-slate-800 border-white/5 text-slate-400'}`}>
                {s}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-slate-400 mb-1.5">Check-In Time</label>
            <input type="time" className="input-dark text-sm" value={form.checkIn} onChange={e => setForm({ ...form, checkIn: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-1.5">Check-Out Time</label>
            <input type="time" className="input-dark text-sm" value={form.checkOut} onChange={e => setForm({ ...form, checkOut: e.target.value })} />
          </div>
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-1.5">Notes (optional)</label>
          <input className="input-dark text-sm" placeholder="Any notes..." value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
        </div>
        <div className="flex gap-3 pt-2">
          <button type="button" onClick={onClose} className="btn-secondary flex-1 py-2.5 text-sm">Cancel</button>
          <button type="submit" disabled={loading} className="btn-primary flex-1 py-2.5 text-sm">
            {loading ? 'Saving...' : 'Mark Attendance'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default AttendancePage;
