import React, { useState, useEffect } from 'react';
import { Users, Star, Activity, UserCheck } from 'lucide-react';
import { Avatar, StatusBadge, PageHeader, StatCard } from '../../components/common';
import API from '../../utils/api';
import { useAuth } from '../../context/AuthContext';

export const TrainerHome = () => {
  const { user } = useAuth();
  const [trainer, setTrainer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get(`/trainers/user/${user._id}`)
      .then(({ data }) => setTrainer(data.trainer))
      .catch(console.error).finally(() => setLoading(false));
  }, [user._id]);

  const activeMembers = (trainer?.assignedMembers || []).filter(m => m.membershipStatus === 'active').length;

  return (
    <div className="p-6 lg:p-8">
      {/* Welcome */}
      <div className="bg-gradient-to-r from-indigo-900/60 to-violet-900/40 border border-indigo-500/20 rounded-2xl p-6 mb-8 flex items-center gap-4">
        <Avatar name={user.name} size="lg" />
        <div>
          <p className="text-indigo-400 text-sm font-medium">Welcome back, Trainer 🏋️</p>
          <h2 className="font-display text-2xl font-bold text-white">{user.name}</h2>
          <div className="flex flex-wrap gap-1.5 mt-2">
            {(trainer?.specialization || []).map(s => (
              <span key={s} className="text-xs bg-indigo-600/20 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded-full">{s}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard title="Assigned Members" value={trainer?.assignedMembers?.length || 0} icon={Users} color="indigo" />
        <StatCard title="Active Members" value={activeMembers} icon={Activity} color="emerald" />
        <StatCard title="Experience" value={`${trainer?.experience || 0} yrs`} icon={UserCheck} color="violet" />
        <StatCard title="Rating" value={`${trainer?.rating || 0}/5`} icon={Star} color="amber" />
      </div>

      {/* Trainer Profile Card */}
      {trainer && (
        <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-6 mb-6">
          <h3 className="font-semibold text-white mb-4">My Profile</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <div className="text-slate-400 text-sm mb-1">Bio</div>
              <p className="text-slate-300 text-sm">{trainer.bio || 'No bio added yet.'}</p>
            </div>
            <div>
              <div className="text-slate-400 text-sm mb-2">Certifications</div>
              <div className="flex flex-wrap gap-2">
                {(trainer.certifications || []).map(c => (
                  <span key={c} className="text-xs bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full">{c}</span>
                ))}
                {!trainer.certifications?.length && <span className="text-slate-600 text-sm">None listed</span>}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Members preview */}
      <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-6">
        <h3 className="font-semibold text-white mb-4">Recent Members</h3>
        <div className="space-y-3">
          {loading ? [...Array(3)].map((_, i) => <div key={i} className="h-14 bg-slate-800/60 rounded-xl animate-pulse" />) :
            (trainer?.assignedMembers || []).slice(0, 5).map((m) => (
              <div key={m._id} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors">
                <div className="flex items-center gap-3">
                  <Avatar name={m.user?.name} size="sm" />
                  <div>
                    <div className="text-white text-sm font-medium">{m.user?.name}</div>
                    <div className="text-slate-500 text-xs">{m.goal || 'No goal set'}</div>
                  </div>
                </div>
                <StatusBadge status={m.membershipStatus} />
              </div>
            ))}
          {!loading && !trainer?.assignedMembers?.length && <div className="text-center py-8 text-slate-500">No members assigned yet.</div>}
        </div>
      </div>
    </div>
  );
};

export default TrainerHome;
