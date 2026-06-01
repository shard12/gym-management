import React, { useState, useEffect } from 'react';
import { Bell, Info, AlertTriangle, CheckCircle, CreditCard, Megaphone } from 'lucide-react';
import { PageHeader } from '../../components/common';
import API from '../../utils/api';
import toast from 'react-hot-toast';

const TYPE_CONFIG = {
  info: { icon: Info, color: 'indigo' }, warning: { icon: AlertTriangle, color: 'amber' },
  success: { icon: CheckCircle, color: 'emerald' }, payment: { icon: CreditCard, color: 'violet' },
  membership: { icon: Bell, color: 'blue' }, announcement: { icon: Megaphone, color: 'rose' },
};

const MemberNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchNotifications(); }, []);

  const fetchNotifications = async () => {
    setLoading(true);
    try {
      const { data } = await API.get('/notifications');
      setNotifications(data.notifications);
    } catch { toast.error('Failed to load notifications'); }
    finally { setLoading(false); }
  };

  const markRead = async (id) => {
    try {
      await API.put(`/notifications/${id}/read`);
      setNotifications(ns => ns.map(n => n._id === id ? { ...n, isRead: true } : n));
    } catch {}
  };

  const unread = notifications.filter(n => !n.isRead).length;

  return (
    <div className="p-6 lg:p-8">
      <PageHeader title="Notifications" subtitle={`${unread} unread messages`}>
        {unread > 0 && (
          <button onClick={async () => { await API.put('/notifications/read-all'); fetchNotifications(); }} className="btn-secondary py-2 text-sm">
            Mark All Read
          </button>
        )}
      </PageHeader>

      <div className="space-y-3">
        {loading ? [...Array(4)].map((_, i) => <div key={i} className="h-20 bg-slate-800/60 rounded-xl animate-pulse" />) :
          notifications.length === 0 ? (
            <div className="text-center py-16">
              <Bell size={40} className="text-slate-700 mx-auto mb-3" />
              <div className="text-slate-400">No notifications yet</div>
            </div>
          ) : notifications.map((n) => {
            const cfg = TYPE_CONFIG[n.type] || TYPE_CONFIG.info;
            const Icon = cfg.icon;
            return (
              <div key={n._id} onClick={() => !n.isRead && markRead(n._id)}
                className={`bg-slate-900/60 border rounded-xl p-4 flex items-start gap-4 cursor-pointer transition-all hover:border-indigo-500/30 ${!n.isRead ? 'border-indigo-500/30 bg-indigo-900/10' : 'border-white/5'}`}>
                <div className={`w-10 h-10 rounded-xl bg-${cfg.color}-600/20 border border-${cfg.color}-500/30 flex items-center justify-center flex-shrink-0`}>
                  <Icon size={18} className={`text-${cfg.color}-400`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className={`font-semibold text-sm ${!n.isRead ? 'text-white' : 'text-slate-300'}`}>{n.title}</h4>
                    {!n.isRead && <div className="w-2 h-2 bg-indigo-400 rounded-full flex-shrink-0 mt-1.5" />}
                  </div>
                  <p className="text-slate-400 text-sm mt-0.5">{n.message}</p>
                  <span className="text-xs text-slate-600 mt-1 block">
                    {new Date(n.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default MemberNotifications;
