import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Dumbbell, Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      toast.success(`Welcome back, ${user.name.split(' ')[0]}!`);
      navigate(`/${user.role}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const quickLogin = (role) => {
    const creds = {
      admin: { email: 'admin@fitzone.com', password: 'admin123' },
      trainer: { email: 'rahul@fitzone.com', password: 'trainer123' },
      member: { email: 'aditya.kumar@gmail.com', password: 'member123' },
    };
    setForm(creds[role]);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex">
      {/* Left panel */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-indigo-900/60 to-slate-900 border-r border-white/5 items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(rgba(99,102,241,0.08) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-violet-600/15 rounded-full blur-3xl" />
        <div className="relative text-center">
          <div className="w-24 h-24 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-8 pulse-glow">
            <Dumbbell size={44} className="text-white" />
          </div>
          <h1 className="font-display text-4xl font-bold text-white mb-4">FitZone</h1>
          <p className="text-slate-400 text-lg max-w-sm">Premium gym management system for modern fitness centers.</p>
          <div className="mt-10 grid grid-cols-2 gap-4">
            {[['2000+', 'Members'], ['15+', 'Trainers'], ['₹50L+', 'Revenue'], ['98%', 'Satisfaction']].map(([val, lab]) => (
              <div key={lab} className="bg-slate-800/50 border border-white/5 rounded-xl p-4 text-center">
                <div className="font-display text-xl font-bold text-white">{val}</div>
                <div className="text-slate-400 text-xs mt-0.5">{lab}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
          <div className="flex items-center gap-2 mb-10 lg:hidden">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Dumbbell size={16} className="text-white" />
            </div>
            <span className="font-display font-bold text-xl">FitZone</span>
          </div>

          <h2 className="font-display text-3xl font-bold mb-2">Welcome back</h2>
          <p className="text-slate-400 mb-8">Sign in to your FitZone account</p>

          {/* Quick Login Demo */}
          <div className="bg-slate-900/60 border border-white/5 rounded-xl p-4 mb-6">
            <p className="text-slate-500 text-xs uppercase tracking-wider mb-3 font-medium">Quick Demo Login</p>
            <div className="flex gap-2">
              {['admin', 'trainer', 'member'].map((role) => (
                <button key={role} onClick={() => quickLogin(role)} className="flex-1 py-2 bg-slate-800 hover:bg-indigo-600/30 hover:border-indigo-500 border border-white/5 rounded-lg text-xs font-medium capitalize transition-all text-slate-300 hover:text-indigo-300">
                  {role}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
              <div className="relative">
                <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" required className="input-dark pl-11" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                <input type={showPass ? 'text' : 'password'} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="••••••••" required className="input-dark pl-11 pr-11" />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2 mt-2">
              {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : (<><span>Sign In</span><ArrowRight size={18} /></>)}
            </button>
          </form>

          <p className="text-center text-slate-400 mt-6 text-sm">
            Don't have an account?{' '}
            <Link to="/register" className="text-indigo-400 hover:text-indigo-300 font-medium">Create one</Link>
          </p>
          <p className="text-center mt-4">
            <Link to="/" className="text-slate-500 hover:text-slate-400 text-sm">← Back to Home</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginPage;
