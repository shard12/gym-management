import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Dumbbell, Zap, Shield, Star, ChevronRight, Users, Trophy, Clock, MapPin, Phone, Mail, Instagram, Twitter, Youtube, CheckCircle, Menu, X, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

const LandingPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleDashboard = () => {
    if (user) navigate(`/${user.role}`);
    else navigate('/login');
  };

  const plans = [
    { name: 'Basic', price: '₹999', duration: '/month', color: 'from-slate-600 to-slate-700', features: ['Gym Floor Access', 'Locker Room', 'Basic Equipment', '1 Free Session'], popular: false },
    { name: 'Standard', price: '₹1,999', duration: '/3 months', color: 'from-indigo-600 to-violet-600', features: ['All Basic Features', 'Group Classes', 'Nutrition Guide', 'Trainer Consultation', 'Progress Tracking'], popular: true },
    { name: 'Premium', price: '₹3,999', duration: '/6 months', color: 'from-amber-500 to-orange-600', features: ['All Standard Features', 'Personal Trainer', 'Custom Diet Plan', 'Spa Access', 'Guest Passes (2/mo)', 'Priority Booking'], popular: false },
  ];

  const trainers = [
    { name: 'Rahul Sharma', role: 'Weight Training & CrossFit', exp: '5 Years', rating: 4.8, members: 24, img: 'RS' },
    { name: 'Priya Singh', role: 'Yoga & Pilates', exp: '4 Years', rating: 4.9, members: 18, img: 'PS' },
    { name: 'Arjun Mehta', role: 'Boxing & MMA', exp: '6 Years', rating: 4.7, members: 21, img: 'AM' },
  ];

  const testimonials = [
    { name: 'Aditya Kumar', text: 'FitZone transformed my life completely! Lost 15kg in 4 months with the Premium plan. The trainers are absolutely world-class.', rating: 5, plan: 'Premium Member' },
    { name: 'Sneha Patel', text: 'The Standard plan is perfect value. Group classes are energetic and the nutrition guide really helped me understand clean eating.', rating: 5, plan: 'Standard Member' },
    { name: 'Vikram Nair', text: 'State-of-the-art equipment and friendly staff. Best gym experience I have ever had. Highly recommend FitZone to everyone!', rating: 5, plan: 'Premium Member' },
  ];

  const stats = [
    { value: '2000+', label: 'Active Members', icon: Users },
    { value: '15+', label: 'Expert Trainers', icon: Trophy },
    { value: '5+', label: 'Years Experience', icon: Clock },
    { value: '98%', label: 'Satisfaction Rate', icon: Star },
  ];

  return (
    <div className="bg-slate-950 text-white min-h-screen overflow-x-hidden">
      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-slate-950/95 backdrop-blur-xl border-b border-white/5 shadow-xl' : ''}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center">
              <Dumbbell size={18} className="text-white" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight">FitZone</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            {['Features', 'Trainers', 'Pricing', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-slate-400 hover:text-white text-sm font-medium transition-colors">{item}</a>
            ))}
          </div>
          <div className="hidden md:flex items-center gap-3">
            <Link to="/login" className="text-slate-400 hover:text-white text-sm font-medium transition-colors px-4 py-2">Login</Link>
            <Link to="/register" className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-all duration-200 active:scale-95">Join Now</Link>
          </div>
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-slate-400">
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-slate-900 border-t border-white/5 px-6 py-4 flex flex-col gap-4">
            {['Features', 'Trainers', 'Pricing', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)} className="text-slate-400 hover:text-white font-medium">{item}</a>
            ))}
            <Link to="/login" className="text-slate-400 font-medium">Login</Link>
            <Link to="/register" className="btn-primary text-center">Join Now</Link>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 -left-32 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-violet-600/15 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-900/10 rounded-full blur-3xl" />
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(rgba(99,102,241,0.06) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.15 } } }}>
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-indigo-600/20 border border-indigo-500/30 rounded-full px-4 py-1.5 text-indigo-400 text-sm font-medium mb-6">
              <Zap size={14} />
              <span>Premium Fitness Experience</span>
            </motion.div>
            <motion.h1 variants={fadeUp} className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6">
              <span>Forge Your</span>
              <br />
              <span className="gradient-text">Best Self</span>
              <br />
              <span>Every Day</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-slate-400 text-lg leading-relaxed mb-8 max-w-lg">
              Join FitZone — where cutting-edge equipment meets expert coaching. Transform your body and mind with personalized plans designed for real results.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <button onClick={handleDashboard} className="group flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 active:scale-95">
                {user ? 'Go to Dashboard' : 'Join Now — Free'}
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <a href="#features" className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200">
                Explore Plans
              </a>
            </motion.div>
            <motion.div variants={fadeUp} className="flex items-center gap-6 mt-10">
              <div className="flex -space-x-2">
                {['AK', 'SP', 'VN', 'KR'].map((init) => (
                  <div key={init} className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 border-2 border-slate-950 flex items-center justify-center text-xs font-bold">{init}</div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 mb-0.5">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="#f59e0b" className="text-amber-400" />)}
                </div>
                <p className="text-slate-400 text-sm"><span className="text-white font-semibold">2,000+</span> happy members</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Hero visual */}
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.3 }} className="hidden lg:block relative">
            <div className="relative w-full aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/30 to-violet-600/20 rounded-3xl border border-indigo-500/20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-32 h-32 bg-indigo-600/30 rounded-full flex items-center justify-center mx-auto mb-6 pulse-glow">
                    <Dumbbell size={60} className="text-indigo-400" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {stats.map(({ value, label, icon: Icon }) => (
                      <div key={label} className="bg-slate-800/60 border border-white/10 rounded-2xl p-4 text-center">
                        <Icon size={20} className="text-indigo-400 mx-auto mb-2" />
                        <div className="font-display text-2xl font-bold text-white">{value}</div>
                        <div className="text-slate-400 text-xs mt-0.5">{label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{ visible: { transition: { staggerChildren: 0.1 } } }} className="text-center mb-16">
            <motion.p variants={fadeUp} className="text-indigo-400 font-semibold uppercase tracking-wider text-sm mb-3">Why FitZone?</motion.p>
            <motion.h2 variants={fadeUp} className="font-display text-4xl md:text-5xl font-bold mb-4">Everything You Need</motion.h2>
            <motion.p variants={fadeUp} className="text-slate-400 text-lg max-w-xl mx-auto">World-class facilities combined with expert coaching and personalized plans.</motion.p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Dumbbell, title: 'Modern Equipment', desc: 'Latest machines and free weights for every type of workout imaginable.', color: 'indigo' },
              { icon: Users, title: 'Expert Trainers', desc: 'Certified professionals dedicated to your fitness goals and progress.', color: 'violet' },
              { icon: Trophy, title: 'Track Progress', desc: 'Detailed analytics dashboard to monitor your gains and achievements.', color: 'amber' },
              { icon: Shield, title: 'Safe Environment', desc: 'Hygienic, spacious, and safe facilities with 24/7 CCTV surveillance.', color: 'emerald' },
              { icon: Zap, title: 'Diet Planning', desc: 'Customized nutrition plans crafted by certified dietitians for you.', color: 'blue' },
              { icon: Clock, title: 'Flexible Timing', desc: 'Open from 5 AM to 11 PM, 6 days a week — workout on your schedule.', color: 'rose' },
            ].map(({ icon: Icon, title, desc, color }) => (
              <motion.div key={title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-slate-900/60 border border-white/5 rounded-2xl p-6 card-hover group">
                <div className={`w-12 h-12 rounded-xl bg-${color}-600/20 border border-${color}-500/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon size={22} className={`text-${color}-400`} />
                </div>
                <h3 className="font-semibold text-white text-lg mb-2">{title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trainers Section */}
      <section id="trainers" className="py-24 px-6 bg-slate-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-indigo-400 font-semibold uppercase tracking-wider text-sm mb-3">Meet the Team</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">Expert Trainers</h2>
            <p className="text-slate-400 text-lg">Certified professionals passionate about your transformation.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {trainers.map((t, i) => (
              <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }} className="bg-slate-900 border border-white/5 rounded-2xl overflow-hidden card-hover group">
                <div className="h-48 bg-gradient-to-br from-indigo-600/40 to-violet-600/30 flex items-center justify-center relative">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-3xl font-display font-bold border-4 border-slate-900">{t.img}</div>
                  <div className="absolute top-4 right-4 bg-amber-500/20 border border-amber-500/30 rounded-lg px-2 py-1 flex items-center gap-1">
                    <Star size={12} fill="#f59e0b" className="text-amber-400" />
                    <span className="text-amber-400 text-sm font-semibold">{t.rating}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-bold text-white mb-1">{t.name}</h3>
                  <p className="text-indigo-400 text-sm mb-4">{t.role}</p>
                  <div className="flex justify-between text-sm text-slate-400">
                    <div><span className="text-white font-semibold">{t.exp}</span> Experience</div>
                    <div><span className="text-white font-semibold">{t.members}</span> Members</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-indigo-400 font-semibold uppercase tracking-wider text-sm mb-3">Membership Plans</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">Simple Pricing</h2>
            <p className="text-slate-400 text-lg">Choose the plan that fits your fitness goals and budget.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan, i) => (
              <motion.div key={plan.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }} className={`relative bg-slate-900 border rounded-2xl p-8 flex flex-col ${plan.popular ? 'border-indigo-500 shadow-2xl shadow-indigo-500/20 scale-105' : 'border-white/5'}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">Most Popular</div>
                )}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${plan.color} flex items-center justify-center mb-4`}>
                  <Dumbbell size={22} className="text-white" />
                </div>
                <h3 className="font-display text-2xl font-bold mb-1">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-3xl font-display font-bold text-white">{plan.price}</span>
                  <span className="text-slate-400 text-sm">{plan.duration}</span>
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-slate-300">
                      <CheckCircle size={16} className="text-emerald-400 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to="/register" className={`w-full py-3 rounded-xl font-semibold text-center transition-all duration-200 active:scale-95 block ${plan.popular ? 'bg-indigo-600 hover:bg-indigo-500 text-white' : 'bg-white/5 hover:bg-white/10 border border-white/10 text-white'}`}>
                  Get Started
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-slate-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-indigo-400 font-semibold uppercase tracking-wider text-sm mb-3">Success Stories</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">Members Love Us</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }} className="bg-slate-900 border border-white/5 rounded-2xl p-6 card-hover">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(t.rating)].map((_, j) => <Star key={j} size={14} fill="#f59e0b" className="text-amber-400" />)}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-5">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-sm font-bold">
                    {t.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="font-semibold text-white text-sm">{t.name}</div>
                    <div className="text-slate-500 text-xs">{t.plan}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-indigo-900/40 to-violet-900/20 border border-indigo-500/20 rounded-3xl p-12 text-center">
            <h2 className="font-display text-4xl font-bold mb-4">Ready to Start?</h2>
            <p className="text-slate-400 text-lg mb-8">Join over 2,000 members who transformed their lives at FitZone.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register" className="btn-primary inline-flex items-center justify-center gap-2">Join Now <ArrowRight size={18} /></Link>
              <Link to="/login" className="btn-secondary inline-flex items-center justify-center">Sign In</Link>
            </div>
            <div className="flex flex-wrap justify-center gap-8 mt-10 pt-10 border-t border-white/5">
              <div className="flex items-center gap-2 text-slate-400 text-sm"><MapPin size={16} className="text-indigo-400" /> 123 Fitness Street, Mumbai, India</div>
              <div className="flex items-center gap-2 text-slate-400 text-sm"><Phone size={16} className="text-indigo-400" /> +91 98765 43210</div>
              <div className="flex items-center gap-2 text-slate-400 text-sm"><Mail size={16} className="text-indigo-400" /> hello@fitzone.com</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 px-6 py-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Dumbbell size={14} className="text-white" />
            </div>
            <span className="font-display font-bold text-lg">FitZone</span>
          </div>
          <p className="text-slate-500 text-sm">© 2024 FitZone. Built for college demo purposes.</p>
          <div className="flex items-center gap-4">
            {[Instagram, Twitter, Youtube].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 bg-slate-800 hover:bg-indigo-600 rounded-lg flex items-center justify-center transition-colors">
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
