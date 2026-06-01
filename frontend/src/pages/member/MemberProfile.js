// Member Profile Page
import React, { useState, useEffect } from 'react';
import { User, Mail, Phone, Target, Scale, Ruler, Calendar } from 'lucide-react';
import { Avatar, StatusBadge, PageHeader } from '../../components/common';
import API from '../../utils/api';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

export const MemberProfile = () => {
  const { user } = useAuth();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get(`/members/user/${user._id}`)
      .then(({ data }) => setMember(data.member))
      .catch(() => toast.error('Failed to load profile'))
      .finally(() => setLoading(false));
  }, [user._id]);

  if (loading) return <div className="p-8 flex items-center justify-center"><div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div className="p-6 lg:p-8">
      <PageHeader title="My Profile" subtitle="Your personal information and membership details" />
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="bg-gradient-to-br from-indigo-900/40 to-slate-900 border border-indigo-500/20 rounded-2xl p-6 text-center">
          <div className="flex justify-center mb-4">
            <Avatar name={user.name} size="xl" />
          </div>
          <h2 className="font-display text-xl font-bold text-white mb-1">{user.name}</h2>
          <p className="text-slate-400 text-sm mb-3">{user.email}</p>
          <StatusBadge status={member?.membershipStatus || 'pending'} />
          <div className="mt-6 space-y-3 text-left">
            {[
              [User, 'Role', 'Member'],
              [Phone, 'Phone', user.phone || 'Not set'],
              [Calendar, 'Member Since', member?.joinDate ? new Date(member.joinDate).toLocaleDateString('en-IN') : '—'],
              [Target, 'Goal', member?.goal || 'Not set'],
            ].map(([Icon, label, val]) => (
              <div key={label} className="flex items-center gap-3 bg-slate-800/40 rounded-xl p-3">
                <Icon size={16} className="text-indigo-400 flex-shrink-0" />
                <div>
                  <div className="text-slate-500 text-xs">{label}</div>
                  <div className="text-white text-sm font-medium">{val}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="lg:col-span-2 space-y-5">
          <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-6">
            <h3 className="font-semibold text-white mb-4">Physical Stats</h3>
            <div className="grid grid-cols-3 gap-4">
              {[
                [Scale, 'Weight', member?.weight ? `${member.weight} kg` : '—'],
                [Ruler, 'Height', member?.height ? `${member.height} cm` : '—'],
                [Target, 'BMI', member?.bmi || '—'],
              ].map(([Icon, label, val]) => (
                <div key={label} className="bg-slate-800/60 rounded-xl p-4 text-center">
                  <Icon size={20} className="text-indigo-400 mx-auto mb-2" />
                  <div className="font-display font-bold text-white text-lg">{val}</div>
                  <div className="text-slate-500 text-xs mt-0.5">{label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-6">
            <h3 className="font-semibold text-white mb-4">Membership Details</h3>
            <div className="space-y-3">
              {[
                ['Plan', member?.membershipPlan?.name || 'No Plan'],
                ['Duration', member?.membershipPlan?.duration ? `${member.membershipPlan.duration} month(s)` : '—'],
                ['Price', member?.membershipPlan?.price ? `₹${member.membershipPlan.price.toLocaleString()}` : '—'],
                ['Renewal Date', member?.renewalDate ? new Date(member.renewalDate).toLocaleDateString('en-IN') : '—'],
                ['Trainer', member?.trainer?.user?.name || 'Not assigned'],
              ].map(([label, val]) => (
                <div key={label} className="flex justify-between items-center border-b border-white/5 pb-3 last:border-0 last:pb-0">
                  <span className="text-slate-400 text-sm">{label}</span>
                  <span className="text-white text-sm font-medium">{val}</span>
                </div>
              ))}
            </div>
          </div>

          {member?.trainer && (
            <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-6">
              <h3 className="font-semibold text-white mb-4">My Trainer</h3>
              <div className="flex items-center gap-4">
                <Avatar name={member.trainer.user?.name} size="lg" />
                <div>
                  <div className="font-semibold text-white">{member.trainer.user?.name}</div>
                  <div className="text-slate-400 text-sm">{(member.trainer.specialization || []).join(' • ')}</div>
                  <div className="text-slate-500 text-xs mt-1">{member.trainer.experience} years experience</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MemberProfile;
