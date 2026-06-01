import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Activity, Calendar, CreditCard, Target, Clock, Flame, ChevronRight, Bell } from 'lucide-react';
import { Avatar, StatusBadge, Skeleton } from '../../components/common';
import { RadialBarChart, RadialBar, ResponsiveContainer } from 'recharts';
import API from '../../utils/api';
import { useAuth } from '../../context/AuthContext';

const MemberHome = () => {
  const { user } = useAuth();
  const [member, setMember] = useState(null);
  const [attendance, setAttendance] = useState({ stats: { percentage: 0, present: 0, total: 0 } });
  const [payments, setPayments] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const { data: mData } = await API.get(`/members/user/${user._id}`);
        setMember(mData.member);

        const { data: aData } = await API.get(`/attendance/report/${mData.member._id}`);
        setAttendance(aData);

        const { data: pData } = await API.get(`/payments/member/${mData.member._id}`);
        setPayments(pData.payments);

        const { data: nData } = await API.get('/notifications');
        setNotifications(nData.notifications.slice(0, 3));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, [user._id]);

  const daysLeft = member?.renewalDate
    ? Math.max(0, Math.ceil((new Date(member.renewalDate) - new Date()) / (1000 * 60 * 60 * 24)))
    : 0;

  const gaugeData = [{ name: 'attendance', value: attendance.stats?.percentage || 0, fill: '#6366f1' }];

  if (loading) return (
    <div className="p-6 lg:p-8 space-y-6">
      <Skeleton className="h-32" />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-28" />)}
      </div>
    </div>
  );

  return (
    <div className="p-6 lg:p-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-indigo-900/60 to-violet-900/40 border border-indigo-500/20 rounded-2xl p-6 mb-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Avatar name={user.name} size="lg" />
          <div>
            <p className="text-indigo-400 text-sm font-medium">Welcome back 💪</p>
            <h2 className="font-display text-2xl font-bold text-white">{user.name}</h2>
            <div className="flex items-center gap-2 mt-1">
              <StatusBadge status={member?.membershipStatus || 'pending'} />
              <span className="text-slate-400 text-sm">{member?.membershipPlan?.name || 'No Plan'}</span>
            </div>
          </div>
        </div>
        <div className="hidden sm:block text-right">
          <div className="text-slate-400 text-sm">Goal</div>
          <div className="text-white font-semibold">{member?.goal || 'Not set'}</div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-5 card-hover">
          <div className="w-10 h-10 bg-indigo-600/20 rounded-xl flex items-center justify-center mb-3">
            <Activity size={18} className="text-indigo-400" />
          </div>
          <div className="text-2xl font-display font-bold text-white">{attendance.stats?.percentage || 0}%</div>
          <div className="text-slate-400 text-sm">Attendance Rate</div>
        </div>
        <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-5 card-hover">
          <div className="w-10 h-10 bg-emerald-600/20 rounded-xl flex items-center justify-center mb-3">
            <Calendar size={18} className="text-emerald-400" />
          </div>
          <div className="text-2xl font-display font-bold text-white">{attendance.stats?.present || 0}</div>
          <div className="text-slate-400 text-sm">Sessions This Month</div>
        </div>
        <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-5 card-hover">
          <div className="w-10 h-10 bg-amber-600/20 rounded-xl flex items-center justify-center mb-3">
            <Clock size={18} className="text-amber-400" />
          </div>
          <div className="text-2xl font-display font-bold text-white">{daysLeft}</div>
          <div className="text-slate-400 text-sm">Days Until Renewal</div>
        </div>
        <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-5 card-hover">
          <div className="w-10 h-10 bg-rose-600/20 rounded-xl flex items-center justify-center mb-3">
            <Flame size={18} className="text-rose-400" />
          </div>
          <div className="text-2xl font-display font-bold text-white">{member?.dietPlan?.calories || '—'}</div>
          <div className="text-slate-400 text-sm">Daily Calories</div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        {/* Attendance Gauge */}
        <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-6">
          <h3 className="font-semibold text-white mb-4">Monthly Attendance</h3>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart cx="50%" cy="100%" innerRadius="60%" outerRadius="80%" startAngle={180} endAngle={0} data={[{ value: 100, fill: '#1e293b' }, ...gaugeData]}>
                <RadialBar dataKey="value" cornerRadius={8} />
              </RadialBarChart>
            </ResponsiveContainer>
          </div>
          <div className="text-center -mt-4">
            <div className="text-3xl font-display font-bold text-white">{attendance.stats?.percentage || 0}%</div>
            <div className="text-slate-400 text-sm">{attendance.stats?.present || 0} of {attendance.stats?.total || 0} days</div>
          </div>
        </div>

        {/* Membership Card */}
        <div className="bg-gradient-to-br from-indigo-900/60 to-violet-900/40 border border-indigo-500/20 rounded-2xl p-6">
          <h3 className="font-semibold text-white mb-4">Membership Status</h3>
          <div className="space-y-3">
            {[
              ['Plan', member?.membershipPlan?.name || 'None'],
              ['Status', member?.membershipStatus || '—'],
              ['Join Date', member?.joinDate ? new Date(member.joinDate).toLocaleDateString('en-IN') : '—'],
              ['Renewal', member?.renewalDate ? new Date(member.renewalDate).toLocaleDateString('en-IN') : '—'],
            ].map(([label, val]) => (
              <div key={label} className="flex justify-between items-center">
                <span className="text-slate-400 text-sm">{label}</span>
                <span className="text-white text-sm font-medium">{val}</span>
              </div>
            ))}
          </div>
          {daysLeft <= 7 && daysLeft > 0 && (
            <div className="mt-4 bg-amber-500/20 border border-amber-500/30 rounded-xl p-3">
              <p className="text-amber-400 text-xs font-medium">⚠️ Membership expires in {daysLeft} days. Please renew.</p>
            </div>
          )}
        </div>

        {/* Notifications */}
        <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-white">Notifications</h3>
            <Link to="/member/notifications" className="text-indigo-400 hover:text-indigo-300 text-xs">View all</Link>
          </div>
          <div className="space-y-3">
            {notifications.map((n) => (
              <div key={n._id} className={`p-3 rounded-xl border text-sm ${!n.isRead ? 'bg-indigo-900/20 border-indigo-500/20' : 'bg-slate-800/40 border-white/5'}`}>
                <div className="font-medium text-white mb-0.5">{n.title}</div>
                <div className="text-slate-400 text-xs line-clamp-1">{n.message}</div>
              </div>
            ))}
            {notifications.length === 0 && <div className="text-slate-500 text-sm text-center py-4">No notifications</div>}
          </div>
        </div>
      </div>

      {/* Workout Schedule Preview */}
      {member?.workoutSchedule?.length > 0 && (
        <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-white">This Week's Schedule</h3>
            <Link to="/member/workout" className="text-indigo-400 hover:text-indigo-300 text-xs flex items-center gap-1">View Full <ChevronRight size={14} /></Link>
          </div>
          <div className="grid sm:grid-cols-3 gap-3">
            {member.workoutSchedule.slice(0, 3).map((day) => (
              <div key={day.day} className="bg-slate-800/60 border border-white/5 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-indigo-400" />
                  <span className="font-medium text-white text-sm">{day.day}</span>
                  <span className="text-slate-500 text-xs ml-auto">{day.time}</span>
                </div>
                <ul className="space-y-1">
                  {(day.exercises || []).slice(0, 3).map((ex) => (
                    <li key={ex} className="text-slate-400 text-xs">• {ex}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Payments */}
      {payments.length > 0 && (
        <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-white">Recent Payments</h3>
            <Link to="/member/payments" className="text-indigo-400 hover:text-indigo-300 text-xs">View all</Link>
          </div>
          <div className="space-y-3">
            {payments.slice(0, 3).map((p) => (
              <div key={p._id} className="flex items-center justify-between p-3 bg-slate-800/40 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-emerald-600/20 rounded-lg flex items-center justify-center">
                    <CreditCard size={16} className="text-emerald-400" />
                  </div>
                  <div>
                    <div className="text-white text-sm font-medium">{p.membershipPlan?.name || 'Plan'}</div>
                    <div className="text-slate-500 text-xs">{new Date(p.paymentDate || p.createdAt).toLocaleDateString('en-IN')}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-white font-semibold">₹{(p.amount || 0).toLocaleString()}</div>
                  <StatusBadge status={p.status} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MemberHome;
