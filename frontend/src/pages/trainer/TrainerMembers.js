import React, { useState, useEffect } from 'react';
import { Users } from 'lucide-react';
import { PageHeader, Avatar, StatusBadge, SearchInput, EmptyState } from '../../components/common';
import API from '../../utils/api';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const TrainerMembers = () => {
  const { user } = useAuth();
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    API.get(`/trainers/user/${user._id}`)
      .then(({ data }) => setMembers(data.trainer?.assignedMembers || []))
      .catch(() => toast.error('Failed to load'))
      .finally(() => setLoading(false));
  }, [user._id]);

  const filtered = members.filter(m => {
    const s = search.toLowerCase();
    return !search || m.user?.name?.toLowerCase().includes(s) || m.user?.email?.toLowerCase().includes(s);
  });

  return (
    <div className="p-6 lg:p-8">
      <PageHeader title="My Members" subtitle={`${members.length} members assigned to you`} />

      <div className="mb-6"><SearchInput value={search} onChange={setSearch} placeholder="Search members..." /></div>

      {loading ? (
        <div className="grid md:grid-cols-2 gap-4">
          {[...Array(4)].map((_, i) => <div key={i} className="h-40 bg-slate-800/60 rounded-2xl animate-pulse" />)}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState icon={Users} title="No members found" desc={search ? 'Try different search terms' : 'No members assigned yet'} />
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {filtered.map((m) => (
            <div key={m._id} className="bg-slate-900/60 border border-white/5 rounded-2xl p-5 card-hover">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Avatar name={m.user?.name} size="md" />
                  <div>
                    <div className="font-semibold text-white">{m.user?.name}</div>
                    <div className="text-slate-500 text-xs">{m.user?.email}</div>
                    <div className="text-slate-500 text-xs">{m.user?.phone || '—'}</div>
                  </div>
                </div>
                <StatusBadge status={m.membershipStatus} />
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                {[
                  ['Goal', m.goal || '—'],
                  ['Age', m.age ? `${m.age} yrs` : '—'],
                  ['Weight', m.weight ? `${m.weight}kg` : '—'],
                ].map(([label, val]) => (
                  <div key={label} className="bg-slate-800/60 rounded-xl p-2">
                    <div className="text-xs text-slate-500">{label}</div>
                    <div className="text-white text-sm font-medium mt-0.5">{val}</div>
                  </div>
                ))}
              </div>
              {m.workoutSchedule?.length > 0 && (
                <div className="mt-3 pt-3 border-t border-white/5">
                  <div className="text-xs text-slate-500 mb-1.5">Workout Days</div>
                  <div className="flex flex-wrap gap-1.5">
                    {m.workoutSchedule.map(d => (
                      <span key={d.day} className="text-xs bg-indigo-600/20 text-indigo-400 px-2 py-0.5 rounded-full">{d.day.slice(0, 3)}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TrainerMembers;
