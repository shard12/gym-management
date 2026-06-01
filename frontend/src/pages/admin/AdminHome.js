import React, { useState, useEffect } from 'react';
import { Users, UserCheck, CreditCard, TrendingUp, Calendar, Activity } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { StatCard, Avatar, StatusBadge, Skeleton, PageHeader } from '../../components/common';
import API from '../../utils/api';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-800 border border-white/10 rounded-xl px-4 py-3 shadow-2xl">
        <p className="text-slate-400 text-xs mb-1">{label}</p>
        {payload.map((p) => (
          <p key={p.name} className="text-white font-semibold text-sm">
            {p.name === 'revenue' ? `₹${p.value.toLocaleString()}` : p.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const AdminHome = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/dashboard/admin').then(({ data }) => {
      setData(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="p-6 lg:p-8">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-32" />)}
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        <Skeleton className="h-72" />
        <Skeleton className="h-72" />
      </div>
    </div>
  );

  return (
    <div className="p-6 lg:p-8">
      <PageHeader title="Dashboard Overview" subtitle={`Good morning! Here's what's happening at FitZone.`} />

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard title="Total Members" value={data?.stats.totalMembers || 0} icon={Users} color="indigo" trend={12} />
        <StatCard title="Active Members" value={data?.stats.activeMembers || 0} icon={Activity} color="emerald" trend={8} />
        <StatCard title="Monthly Revenue" value={`₹${(data?.stats.monthlyRevenue || 0).toLocaleString()}`} icon={CreditCard} color="amber" trend={15} />
        <StatCard title="Trainers" value={data?.stats.totalTrainers || 0} icon={UserCheck} color="violet" />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-6">
          <h3 className="font-semibold text-white mb-1">Revenue Overview</h3>
          <p className="text-slate-400 text-sm mb-6">Last 6 months earnings</p>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={data?.revenueChart || []}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" stroke="#475569" tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <YAxis stroke="#475569" tick={{ fontSize: 12, fill: '#94a3b8' }} tickFormatter={(v) => `₹${(v/1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2} fill="url(#revGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-6">
          <h3 className="font-semibold text-white mb-1">Member Growth</h3>
          <p className="text-slate-400 text-sm mb-6">Total members per month</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={data?.memberGrowth || []}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" stroke="#475569" tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <YAxis stroke="#475569" tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="members" fill="#6366f1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Members */}
      <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="font-semibold text-white">Recent Registrations</h3>
            <p className="text-slate-400 text-sm">Newest members to join FitZone</p>
          </div>
          <span className="text-xs text-indigo-400 bg-indigo-600/20 px-3 py-1 rounded-lg">Last 5</span>
        </div>
        <div className="space-y-4">
          {data?.recentMembers?.map((member) => (
            <div key={member._id} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors">
              <div className="flex items-center gap-3">
                <Avatar name={member.user?.name} size="sm" />
                <div>
                  <div className="font-medium text-white text-sm">{member.user?.name}</div>
                  <div className="text-slate-500 text-xs">{member.user?.email}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-400 hidden sm:block">{member.membershipPlan?.name || 'No Plan'}</span>
                <StatusBadge status={member.membershipStatus} />
              </div>
            </div>
          ))}
          {!data?.recentMembers?.length && (
            <div className="text-center py-8 text-slate-500">No members yet. Run the seeder to add demo data.</div>
          )}
        </div>
      </div>

      {/* Quick stats row */}
      <div className="grid grid-cols-3 gap-4 mt-6">
        <div className="bg-slate-900/60 border border-white/5 rounded-xl p-4 text-center">
          <Calendar size={20} className="text-indigo-400 mx-auto mb-2" />
          <div className="font-display font-bold text-white text-lg">{data?.stats.todayAttendance || 0}</div>
          <div className="text-slate-400 text-xs">Today's Check-ins</div>
        </div>
        <div className="bg-slate-900/60 border border-white/5 rounded-xl p-4 text-center">
          <TrendingUp size={20} className="text-emerald-400 mx-auto mb-2" />
          <div className="font-display font-bold text-white text-lg">{data?.stats.activeMembers || 0}</div>
          <div className="text-slate-400 text-xs">Active Memberships</div>
        </div>
        <div className="bg-slate-900/60 border border-white/5 rounded-xl p-4 text-center">
          <Users size={20} className="text-amber-400 mx-auto mb-2" />
          <div className="font-display font-bold text-white text-lg">{data?.stats.totalTrainers || 0}</div>
          <div className="text-slate-400 text-xs">Active Trainers</div>
        </div>
      </div>
    </div>
  );
};

export default AdminHome;
