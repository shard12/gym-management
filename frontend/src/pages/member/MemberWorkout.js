import React, { useState, useEffect } from 'react';
import { Dumbbell, Apple, Flame, ChevronDown, ChevronUp } from 'lucide-react';
import { PageHeader } from '../../components/common';
import API from '../../utils/api';
import { useAuth } from '../../context/AuthContext';

const DAY_COLORS = { Monday: 'indigo', Tuesday: 'violet', Wednesday: 'blue', Thursday: 'cyan', Friday: 'emerald', Saturday: 'amber', Sunday: 'rose' };

const MemberWorkout = () => {
  const { user } = useAuth();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [expandedDay, setExpandedDay] = useState(null);
  const [activeTab, setActiveTab] = useState('workout');

  useEffect(() => {
    API.get(`/members/user/${user._id}`)
      .then(({ data }) => { setMember(data.member); if (data.member?.workoutSchedule?.[0]) setExpandedDay(data.member.workoutSchedule[0].day); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [user._id]);

  const schedule = member?.workoutSchedule || [];
  const diet = member?.dietPlan || {};

  return (
    <div className="p-6 lg:p-8">
      <PageHeader title="Workout & Diet" subtitle="Your personalized fitness and nutrition plan" />

      {/* Tabs */}
      <div className="flex gap-2 mb-8 bg-slate-900/60 border border-white/5 rounded-xl p-1 w-fit">
        {['workout', 'diet'].map((tab) => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={`px-6 py-2.5 rounded-lg text-sm font-semibold capitalize transition-all ${activeTab === tab ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}>
            {tab === 'workout' ? '🏋️ Workout Plan' : '🥗 Diet Plan'}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-3">{[...Array(3)].map((_, i) => <div key={i} className="h-20 bg-slate-800/60 rounded-2xl animate-pulse" />)}</div>
      ) : activeTab === 'workout' ? (
        <div>
          {schedule.length === 0 ? (
            <div className="text-center py-16">
              <Dumbbell size={40} className="text-slate-700 mx-auto mb-3" />
              <div className="text-slate-400 font-medium">No workout plan assigned yet</div>
              <div className="text-slate-600 text-sm mt-1">Contact your trainer or admin to set up your plan.</div>
            </div>
          ) : (
            <div className="space-y-3">
              {schedule.map((day) => {
                const color = DAY_COLORS[day.day] || 'indigo';
                const isOpen = expandedDay === day.day;
                return (
                  <div key={day.day} className={`bg-slate-900/60 border rounded-2xl overflow-hidden transition-all ${isOpen ? 'border-indigo-500/40' : 'border-white/5'}`}>
                    <button onClick={() => setExpandedDay(isOpen ? null : day.day)} className="w-full px-6 py-4 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-xl bg-${color}-600/20 border border-${color}-500/30 flex items-center justify-center`}>
                          <Dumbbell size={18} className={`text-${color}-400`} />
                        </div>
                        <div className="text-left">
                          <div className="font-semibold text-white">{day.day}</div>
                          <div className="text-slate-500 text-xs">{day.time} • {(day.exercises || []).length} exercises</div>
                        </div>
                      </div>
                      {isOpen ? <ChevronUp size={18} className="text-slate-400" /> : <ChevronDown size={18} className="text-slate-400" />}
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 border-t border-white/5">
                        <div className="grid sm:grid-cols-2 gap-2 mt-4">
                          {(day.exercises || []).map((ex, idx) => (
                            <div key={ex} className="flex items-center gap-3 bg-slate-800/60 rounded-xl p-3">
                              <div className={`w-6 h-6 rounded-lg bg-${color}-600/30 flex items-center justify-center text-xs font-bold text-${color}-400`}>{idx + 1}</div>
                              <span className="text-slate-300 text-sm">{ex}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <div>
          {!diet.breakfast && !diet.lunch ? (
            <div className="text-center py-16">
              <Apple size={40} className="text-slate-700 mx-auto mb-3" />
              <div className="text-slate-400 font-medium">No diet plan assigned yet</div>
              <div className="text-slate-600 text-sm mt-1">Your trainer will set up your nutrition plan soon.</div>
            </div>
          ) : (
            <div>
              {/* Calorie Banner */}
              {diet.calories && (
                <div className="bg-gradient-to-r from-emerald-900/40 to-teal-900/30 border border-emerald-500/20 rounded-2xl p-5 mb-6 flex items-center gap-4">
                  <div className="w-12 h-12 bg-emerald-600/20 rounded-xl flex items-center justify-center">
                    <Flame size={22} className="text-emerald-400" />
                  </div>
                  <div>
                    <div className="text-2xl font-display font-bold text-white">{diet.calories} <span className="text-lg text-emerald-400">kcal</span></div>
                    <div className="text-slate-400 text-sm">Daily calorie target</div>
                  </div>
                </div>
              )}

              <div className="grid md:grid-cols-2 gap-5">
                {[
                  { label: 'Breakfast', icon: '🌅', value: diet.breakfast, time: '7:00 - 8:00 AM' },
                  { label: 'Lunch', icon: '☀️', value: diet.lunch, time: '12:00 - 1:00 PM' },
                  { label: 'Dinner', icon: '🌙', value: diet.dinner, time: '7:00 - 8:00 PM' },
                  { label: 'Snacks', icon: '🍎', value: diet.snacks, time: 'Between meals' },
                ].filter(m => m.value).map(({ label, icon, value, time }) => (
                  <div key={label} className="bg-slate-900/60 border border-white/5 rounded-2xl p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="text-2xl">{icon}</div>
                      <div>
                        <div className="font-semibold text-white">{label}</div>
                        <div className="text-slate-500 text-xs">{time}</div>
                      </div>
                    </div>
                    <p className="text-slate-300 text-sm leading-relaxed">{value}</p>
                  </div>
                ))}
              </div>
              {diet.notes && (
                <div className="mt-5 bg-amber-500/10 border border-amber-500/20 rounded-2xl p-5">
                  <div className="font-medium text-amber-400 mb-1">📝 Nutritionist Notes</div>
                  <p className="text-slate-300 text-sm">{diet.notes}</p>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default MemberWorkout;
