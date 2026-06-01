import React, { useState, useEffect } from 'react';
import { Calendar, CheckCircle, XCircle, Clock } from 'lucide-react';
import { PageHeader, StatusBadge } from '../../components/common';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import API from '../../utils/api';
import { useAuth } from '../../context/AuthContext';

const MemberAttendance = () => {
  const { user } = useAuth();
  const [memberId, setMemberId] = useState(null);
  const [attendance, setAttendance] = useState([]);
  const [stats, setStats] = useState({ total: 0, present: 0, absent: 0, late: 0, percentage: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get(`/members/user/${user._id}`).then(({ data }) => {
      setMemberId(data.member._id);
      return API.get(`/attendance/report/${data.member._id}`);
    }).then(({ data }) => {
      setAttendance(data.attendance);
      setStats(data.stats);
    }).catch(console.error).finally(() => setLoading(false));
  }, [user._id]);

  // Build chart data from last 14 days
  const chartData = Array.from({ length: 14 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (13 - i));
    const dateStr = d.toISOString().split('T')[0];
    const record = attendance.find(a => new Date(a.date).toISOString().split('T')[0] === dateStr);
    return { day: d.toLocaleDateString('en-IN', { weekday: 'short' }), present: record?.status === 'present' ? 1 : 0 };
  });

  return (
    <div className="p-6 lg:p-8">
      <PageHeader title="My Attendance" subtitle="Track your gym attendance history" />

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Days', value: stats.total, icon: Calendar, color: 'indigo' },
          { label: 'Present', value: stats.present, icon: CheckCircle, color: 'emerald' },
          { label: 'Absent', value: stats.absent, icon: XCircle, color: 'red' },
          { label: 'Late', value: stats.late, icon: Clock, color: 'amber' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-slate-900/60 border border-white/5 rounded-2xl p-5">
            <div className={`w-10 h-10 bg-${color}-600/20 rounded-xl flex items-center justify-center mb-3`}>
              <Icon size={18} className={`text-${color}-400`} />
            </div>
            <div className="text-2xl font-display font-bold text-white">{value}</div>
            <div className="text-slate-400 text-sm">{label}</div>
          </div>
        ))}
      </div>

      {/* Percentage Banner */}
      <div className="bg-gradient-to-r from-indigo-900/50 to-violet-900/30 border border-indigo-500/20 rounded-2xl p-6 mb-8">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-white">Attendance Rate</h3>
          <span className="text-2xl font-display font-bold text-indigo-400">{stats.percentage}%</span>
        </div>
        <div className="w-full bg-slate-800 rounded-full h-3">
          <div className="bg-gradient-to-r from-indigo-500 to-violet-500 h-3 rounded-full transition-all duration-1000" style={{ width: `${stats.percentage}%` }} />
        </div>
        <p className="text-slate-400 text-sm mt-2">
          {stats.percentage >= 80 ? '🔥 Excellent attendance! Keep it up!' : stats.percentage >= 60 ? '👍 Good attendance. Can do better!' : '⚠️ Low attendance. Please visit more regularly.'}
        </p>
      </div>

      {/* Chart */}
      <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-6 mb-8">
        <h3 className="font-semibold text-white mb-5">Last 14 Days</h3>
        <ResponsiveContainer width="100%" height={160}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="day" stroke="#475569" tick={{ fontSize: 11, fill: '#94a3b8' }} />
            <YAxis hide />
            <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12 }} />
            <Bar dataKey="present" fill="#6366f1" radius={[4, 4, 0, 0]} maxBarSize={28} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Records */}
      <div className="bg-slate-900/60 border border-white/5 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-white/5">
          <h3 className="font-semibold text-white">This Month's Records</h3>
        </div>
        <div className="divide-y divide-white/5">
          {loading ? (
            [...Array(5)].map((_, i) => <div key={i} className="px-6 py-4 animate-pulse bg-slate-800/20 h-14" />)
          ) : attendance.length === 0 ? (
            <div className="py-12 text-center text-slate-500">No attendance records this month.</div>
          ) : (
            attendance.map((a) => (
              <div key={a._id} className="px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-8 rounded-full ${a.status === 'present' ? 'bg-emerald-500' : a.status === 'late' ? 'bg-amber-500' : 'bg-red-500'}`} />
                  <div>
                    <div className="text-white text-sm font-medium">
                      {new Date(a.date).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' })}
                    </div>
                    <div className="text-slate-500 text-xs">{a.checkIn ? `In: ${a.checkIn}` : ''} {a.checkOut ? `• Out: ${a.checkOut}` : ''}</div>
                  </div>
                </div>
                <StatusBadge status={a.status} />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default MemberAttendance;
