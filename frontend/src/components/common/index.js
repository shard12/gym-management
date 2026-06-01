import React from 'react';
import { motion } from 'framer-motion';
import { X, AlertCircle, CheckCircle, Loader } from 'lucide-react';

// Stat Card
export const StatCard = ({ title, value, icon: Icon, color = 'indigo', trend, sub }) => (
  <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
    className="bg-slate-900/60 border border-white/5 rounded-2xl p-6 card-hover">
    <div className="flex items-start justify-between mb-4">
      <div className={`w-12 h-12 rounded-xl bg-${color}-600/20 border border-${color}-500/30 flex items-center justify-center`}>
        <Icon size={22} className={`text-${color}-400`} />
      </div>
      {trend !== undefined && (
        <span className={`text-xs font-semibold px-2 py-1 rounded-lg ${trend >= 0 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
          {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}%
        </span>
      )}
    </div>
    <div className="text-2xl font-display font-bold text-white mb-1">{value}</div>
    <div className="text-slate-400 text-sm">{title}</div>
    {sub && <div className="text-slate-500 text-xs mt-1">{sub}</div>}
  </motion.div>
);

// Status Badge
export const StatusBadge = ({ status }) => {
  const map = {
    active: 'badge-active',
    expired: 'badge-expired',
    pending: 'badge-pending',
    cancelled: 'badge-cancelled',
    present: 'badge-active',
    absent: 'badge-expired',
    late: 'badge-pending',
    paid: 'badge-active',
    failed: 'badge-expired',
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold capitalize ${map[status] || 'badge-pending'}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 opacity-60" />
      {status}
    </span>
  );
};

// Avatar
export const Avatar = ({ name, size = 'md', src }) => {
  const initials = name ? name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() : '?';
  const sizes = { sm: 'w-8 h-8 text-xs', md: 'w-10 h-10 text-sm', lg: 'w-14 h-14 text-lg', xl: 'w-20 h-20 text-2xl' };
  return (
    <div className={`${sizes[size]} rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center font-bold text-white flex-shrink-0`}>
      {src ? <img src={src} alt={name} className="w-full h-full object-cover rounded-xl" /> : initials}
    </div>
  );
};

// Modal
export const Modal = ({ isOpen, onClose, title, children, size = 'md' }) => {
  if (!isOpen) return null;
  const sizes = { sm: 'max-w-sm', md: 'max-w-lg', lg: 'max-w-2xl', xl: 'max-w-4xl' };
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}>
      <motion.div initial={{ scale: 0.95, y: 10 }} animate={{ scale: 1, y: 0 }}
        className={`${sizes[size]} w-full bg-slate-900 border border-white/10 rounded-2xl shadow-2xl overflow-hidden`}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
          <h3 className="font-display font-semibold text-lg text-white">{title}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors p-1 hover:bg-white/10 rounded-lg">
            <X size={20} />
          </button>
        </div>
        <div className="overflow-y-auto max-h-[80vh]">{children}</div>
      </motion.div>
    </motion.div>
  );
};

// Table
export const Table = ({ headers, children, loading }) => (
  <div className="overflow-x-auto">
    <table className="w-full">
      <thead>
        <tr className="border-b border-white/5">
          {headers.map((h) => (
            <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {loading ? (
          <tr><td colSpan={headers.length} className="py-12 text-center">
            <Loader size={24} className="animate-spin text-indigo-400 mx-auto" />
          </td></tr>
        ) : children}
      </tbody>
    </table>
  </div>
);

// Loading Skeleton
export const Skeleton = ({ className = '' }) => (
  <div className={`bg-slate-800/60 rounded-xl animate-pulse ${className}`} />
);

// Search Input
export const SearchInput = ({ value, onChange, placeholder = 'Search...' }) => (
  <div className="relative">
    <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
    <input type="text" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
      className="input-dark pl-10 py-2.5 text-sm" />
  </div>
);

// Empty State
export const EmptyState = ({ icon: Icon, title, desc }) => (
  <div className="py-16 text-center">
    <div className="w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center mx-auto mb-4">
      <Icon size={28} className="text-slate-600" />
    </div>
    <div className="font-semibold text-slate-300 mb-1">{title}</div>
    <div className="text-slate-500 text-sm">{desc}</div>
  </div>
);

// Page Header
export const PageHeader = ({ title, subtitle, children }) => (
  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
    <div>
      <h1 className="font-display text-2xl font-bold text-white">{title}</h1>
      {subtitle && <p className="text-slate-400 text-sm mt-1">{subtitle}</p>}
    </div>
    {children && <div className="flex items-center gap-3">{children}</div>}
  </div>
);
