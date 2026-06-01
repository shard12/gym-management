import React, { useState, useEffect } from 'react';
import { CreditCard, Download } from 'lucide-react';
import { PageHeader, StatusBadge } from '../../components/common';
import API from '../../utils/api';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

export const MemberPayments = () => {
  const { user } = useAuth();
  const [payments, setPayments] = useState([]);
  const [memberId, setMemberId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get(`/members/user/${user._id}`).then(({ data }) => {
      setMemberId(data.member._id);
      return API.get(`/payments/member/${data.member._id}`);
    }).then(({ data }) => setPayments(data.payments))
      .catch(console.error).finally(() => setLoading(false));
  }, [user._id]);

  const totalPaid = payments.filter(p => p.status === 'paid').reduce((s, p) => s + p.amount, 0);

  return (
    <div className="p-6 lg:p-8">
      <PageHeader title="Payment History" subtitle="Your membership fee transactions" />

      <div className="bg-gradient-to-br from-indigo-900/50 to-violet-900/30 border border-indigo-500/20 rounded-2xl p-6 mb-8">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-indigo-600/30 rounded-xl flex items-center justify-center">
            <CreditCard size={22} className="text-indigo-400" />
          </div>
          <div>
            <div className="text-slate-400 text-sm">Total Amount Paid</div>
            <div className="text-3xl font-display font-bold text-white">₹{totalPaid.toLocaleString()}</div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {loading ? [...Array(3)].map((_, i) => <div key={i} className="h-28 bg-slate-800/60 rounded-2xl animate-pulse" />) :
          payments.length === 0 ? (
            <div className="text-center py-16 text-slate-500">No payment records found.</div>
          ) : (
            payments.map((p) => (
              <div key={p._id} className="bg-slate-900/60 border border-white/5 rounded-2xl p-5">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-emerald-600/20 rounded-xl flex items-center justify-center">
                      <CreditCard size={18} className="text-emerald-400" />
                    </div>
                    <div>
                      <div className="font-semibold text-white">{p.membershipPlan?.name || 'Membership'} Plan</div>
                      <div className="text-indigo-400 font-mono text-xs mt-0.5">{p.invoiceId}</div>
                    </div>
                  </div>
                  <StatusBadge status={p.status} />
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                  {[
                    ['Amount', `₹${(p.amount || 0).toLocaleString()}`],
                    ['Method', (p.paymentMethod || '').toUpperCase()],
                    ['Date', new Date(p.paymentDate || p.createdAt).toLocaleDateString('en-IN')],
                    ['Valid Till', p.validTo ? new Date(p.validTo).toLocaleDateString('en-IN') : '—'],
                  ].map(([label, val]) => (
                    <div key={label}>
                      <div className="text-slate-500 text-xs mb-0.5">{label}</div>
                      <div className="text-white font-medium">{val}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
      </div>
    </div>
  );
};

export default MemberPayments;
