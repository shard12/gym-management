import React, { useState, useEffect } from 'react';
import { Plus, Bell, Info, AlertTriangle, CheckCircle, CreditCard, Megaphone } from 'lucide-react';
import { PageHeader, Modal } from '../../components/common';
import API from '../../utils/api';
import toast from 'react-hot-toast';

const TYPE_CONFIG = {
  info: { icon: Info, color: 'indigo', label: 'Info' },
  warning: { icon: AlertTriangle, color: 'amber', label: 'Warning' },
  success: { icon: CheckCircle, color: 'emerald', label: 'Success' },
  payment: { icon: CreditCard, color: 'violet', label: 'Payment' },
  membership: { icon: Bell, color: 'blue', label: 'Membership' },
  announcement: { icon: Megaphone, color: 'rose', label: 'Announcement' },
};

const NotificationsPage = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => { fetchNotifications(); }, []);

  const fetchNotifications = async () => {
    setLoading(true);
    try {
      const { data } = await API.get('/notifications');
      setNotifications(data.notifications);
    } catch { toast.error('Failed to load notifications'); }
    finally { setLoading(false); }
  };

  const markAllRead = async () => {
    try {
      await API.put('/notifications/read-all');
      toast.success('All marked as read');
      fetchNotifications();
    } catch {}
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="p-6 lg:p-8">
      <PageHeader title="Notifications" subtitle={`${unreadCount} unread notifications`}>
        {unreadCount > 0 && (
          <button onClick={markAllRead} className="btn-secondary py-2.5 text-sm">Mark All Read</button>
        )}
        <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2 py-2.5 text-sm">
          <Plus size={16} /> Send Notification
        </button>
      </PageHeader>

      <div className="space-y-3">
        {loading ? (
          [...Array(4)].map((_, i) => <div key={i} className="h-20 bg-slate-800/60 rounded-xl animate-pulse" />)
        ) : notifications.length === 0 ? (
          <div className="text-center py-16 text-slate-500">No notifications yet.</div>
        ) : (
          notifications.map((n) => {
            const cfg = TYPE_CONFIG[n.type] || TYPE_CONFIG.info;
            const Icon = cfg.icon;
            return (
              <div key={n._id} className={`bg-slate-900/60 border rounded-xl p-4 flex items-start gap-4 transition-all ${!n.isRead ? 'border-indigo-500/30 bg-indigo-900/10' : 'border-white/5'}`}>
                <div className={`w-10 h-10 rounded-xl bg-${cfg.color}-600/20 border border-${cfg.color}-500/30 flex items-center justify-center flex-shrink-0`}>
                  <Icon size={18} className={`text-${cfg.color}-400`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className={`font-semibold text-sm ${!n.isRead ? 'text-white' : 'text-slate-300'}`}>{n.title}</h4>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {n.isGlobal && <span className="text-xs bg-indigo-600/20 text-indigo-400 px-2 py-0.5 rounded">Global</span>}
                      {!n.isRead && <div className="w-2 h-2 bg-indigo-400 rounded-full" />}
                    </div>
                  </div>
                  <p className="text-slate-400 text-sm mt-0.5">{n.message}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-xs text-slate-600">{new Date(n.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</span>
                    <span className={`text-xs px-2 py-0.5 rounded bg-${cfg.color}-600/20 text-${cfg.color}-400`}>{cfg.label}</span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      <SendNotificationModal isOpen={showModal} onClose={() => setShowModal(false)} onSave={() => { setShowModal(false); fetchNotifications(); }} />
    </div>
  );
};

const SendNotificationModal = ({ isOpen, onClose, onSave }) => {
  const [form, setForm] = useState({ title: '', message: '', type: 'info', isGlobal: true });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.post('/notifications', form);
      toast.success('Notification sent!');
      onSave();
    } catch { toast.error('Failed to send'); }
    finally { setLoading(false); }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Send Notification" size="sm">
      <form onSubmit={handleSubmit} className="p-6 space-y-4">
        <div>
          <label className="block text-sm text-slate-400 mb-1.5">Title</label>
          <input className="input-dark text-sm" placeholder="Important Announcement" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-1.5">Message</label>
          <textarea className="input-dark text-sm h-24 resize-none" placeholder="Your notification message..." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} required />
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-1.5">Type</label>
          <div className="grid grid-cols-3 gap-2">
            {Object.keys(TYPE_CONFIG).map(t => (
              <button key={t} type="button" onClick={() => setForm({ ...form, type: t })}
                className={`py-2 rounded-lg text-xs font-medium capitalize transition-all border ${form.type === t ? 'bg-indigo-600/30 border-indigo-500 text-indigo-300' : 'bg-slate-800 border-white/5 text-slate-400'}`}>
                {t}
              </button>
            ))}
          </div>
        </div>
        <label className="flex items-center gap-3 cursor-pointer">
          <input type="checkbox" checked={form.isGlobal} onChange={e => setForm({ ...form, isGlobal: e.target.checked })} className="w-4 h-4 rounded accent-indigo-600" />
          <span className="text-sm text-slate-300">Send to all members (global)</span>
        </label>
        <div className="flex gap-3 pt-2">
          <button type="button" onClick={onClose} className="btn-secondary flex-1 py-2.5 text-sm">Cancel</button>
          <button type="submit" disabled={loading} className="btn-primary flex-1 py-2.5 text-sm">
            {loading ? 'Sending...' : 'Send'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default NotificationsPage;
