import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { InteractiveMap } from './InteractiveMap';
import { 
  ArrowRight, 
  ChevronDown, 
  HeartHandshake, 
  Sparkles, 
  ShieldAlert, 
  Globe2,
  Users2
} from 'lucide-react';

// Sub-component for smooth animated count-up
const AnimatedCounter: React.FC<{ target: number; suffix?: string; prefix?: string; duration?: number }> = ({ 
  target, 
  suffix = '', 
  prefix = '', 
  duration = 2000 
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Easing out quadratic
      const easeProgress = progress * (2 - progress);
      setCount(Math.floor(easeProgress * target));
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [target, duration]);

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(0) + 'K';
    }
    return num.toString();
  };

  return (
    <span>{prefix}{formatNumber(count)}{suffix}</span>
  );
};

export const LandingPage: React.FC = () => {
  const { setView, disasterMode, theme } = useApp();

  const handleExploreClick = () => {
    const mapSection = document.getElementById('heatmap-section');
    if (mapSection) {
      mapSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={`w-full min-h-screen transition-colors duration-500 overflow-x-hidden ${
      disasterMode 
        ? 'bg-slate-950 text-slate-100' 
        : theme === 'dark' 
          ? 'bg-slate-950 text-slate-100' 
          : 'bg-slate-50 text-slate-900'
    }`}>
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col justify-center items-center px-4 md:px-8 pt-24 pb-16">
        {/* Background Gradients */}
        <div className={`absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none opacity-20 transition-all duration-1000 ${
          disasterMode 
            ? 'bg-red-600' 
            : 'bg-indigo-600'
        }`} />
        <div className={`absolute bottom-1/4 left-1/4 w-[300px] h-[300px] rounded-full blur-[100px] pointer-events-none opacity-15 transition-all duration-1000 ${
          disasterMode 
            ? 'bg-orange-500' 
            : 'bg-pink-500'
        }`} />

        {/* Floating cards for visual impact */}
        <div className="absolute top-1/3 left-10 hidden xl:block w-64 p-5 rounded-2xl glass-card animate-float pointer-events-none">
          <div className="flex items-center gap-3 mb-3">
            <span className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">🥗</span>
            <span className="text-xs font-mono text-slate-400">ACTIVE RESCUE</span>
          </div>
          <p className="text-sm font-semibold text-slate-200">50kg Fresh Salad from Bistro 88 successfully matched.</p>
        </div>

        <div className="absolute bottom-1/3 right-10 hidden xl:block w-72 p-5 rounded-2xl glass-card animate-float-delayed pointer-events-none">
          <div className="flex items-center gap-3 mb-3">
            <span className="p-2 rounded-lg bg-amber-500/10 text-amber-400">🚚</span>
            <span className="text-xs font-mono text-slate-400">COURIER DISPATCHED</span>
          </div>
          <p className="text-sm font-semibold text-slate-200">Volunteer Alex Rivera accepted soup kitchen dispatch.</p>
        </div>

        {/* Content Box */}
        <div className="relative z-10 text-center max-w-4xl mx-auto mt-12">
          {/* Badge */}
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-semibold tracking-wide mb-8 animate-fade-in backdrop-blur-md ${
            disasterMode
              ? 'bg-red-950/45 border-red-500/30 text-red-400'
              : theme === 'dark'
                ? 'bg-slate-900/65 border-slate-800 text-slate-300'
                : 'bg-white/80 border-slate-200 text-slate-600'
          }`}>
            <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
            <span>AI-Driven Zero-Waste Logistical Framework</span>
          </div>

          {/* Heading */}
          <h1 className={`font-heading font-black tracking-tight text-5xl sm:text-6xl md:text-7xl leading-[1.05] mb-8 font-sans transition-colors duration-500`}>
            {disasterMode ? (
              <>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-500 to-rose-600">
                  CRISIS PROTOCOL
                </span>
                <br />
                Real-Time Rescue Deployment
              </>
            ) : (
              <>
                Bridge Food Surplus
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
                  Minimize Environmental Harm
                </span>
              </>
            )}
          </h1>

          {/* Description */}
          <p className={`text-base sm:text-lg md:text-xl font-medium max-w-2xl mx-auto leading-relaxed mb-10 ${
            theme === 'dark' ? 'text-slate-400' : 'text-slate-600'
          }`}>
            {disasterMode
              ? 'Emergency platform active. Coordinating instant volunteer deployments, municipal kitchen inventories, and shelter SOS tracking under flash alert protocols.'
              : 'RELIVO links restaurants, grocery networks, and logistics experts with local NGOs. Automatically predicting demand spikes to prevent waste and save lives.'}
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => setView('dashboard')}
              className={`px-8 py-4 rounded-2xl text-sm font-extrabold tracking-wide flex items-center gap-2 group hover:scale-105 active:scale-95 transition-all duration-300 shadow-xl cursor-pointer ${
                disasterMode
                  ? 'bg-red-600 hover:bg-red-500 text-white shadow-red-950/20'
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-950/20'
              }`}
            >
              Get Started
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <button
              onClick={handleExploreClick}
              className={`px-8 py-4 rounded-2xl text-sm font-extrabold tracking-wide border hover:scale-105 active:scale-95 transition-all duration-300 backdrop-blur-md cursor-pointer ${
                theme === 'dark'
                  ? 'bg-slate-900/40 border-slate-800 text-slate-300 hover:text-white hover:bg-slate-900/80'
                  : 'bg-white/40 border-slate-200 text-slate-700 hover:text-slate-950 hover:bg-white/80'
              }`}
            >
              Explore Platform
            </button>
          </div>
        </div>

        {/* Animated statistics counters */}
        <div className="relative z-10 w-full max-w-6xl mx-auto mt-24">
          <div className={`grid grid-cols-2 lg:grid-cols-4 gap-6 p-8 rounded-3xl border backdrop-blur-xl ${
            disasterMode
              ? 'bg-slate-950/70 border-red-500/15'
              : theme === 'dark'
                ? 'bg-slate-950/60 border-slate-900/80'
                : 'bg-white/65 border-slate-200/80 shadow-lg'
          }`}>
            <div className="text-center p-4">
              <span className="block text-2xl sm:text-4xl font-extrabold font-heading text-indigo-400">
                <AnimatedCounter target={1200000} suffix="+" />
              </span>
              <span className="block text-xs sm:text-sm font-semibold text-slate-400 mt-2 uppercase tracking-widest">
                🍱 Meals Saved
              </span>
            </div>
            <div className="text-center p-4">
              <span className="block text-2xl sm:text-4xl font-extrabold font-heading text-indigo-400">
                <AnimatedCounter target={500} suffix="+" />
              </span>
              <span className="block text-xs sm:text-sm font-semibold text-slate-400 mt-2 uppercase tracking-widest">
                🌍 NGOs Linked
              </span>
            </div>
            <div className="text-center p-4">
              <span className="block text-2xl sm:text-4xl font-extrabold font-heading text-indigo-400">
                <AnimatedCounter target={50000} suffix="+" />
              </span>
              <span className="block text-xs sm:text-sm font-semibold text-slate-400 mt-2 uppercase tracking-widest">
                🚚 Deliveries Made
              </span>
            </div>
            <div className="text-center p-4">
              <span className="block text-2xl sm:text-4xl font-extrabold font-heading text-indigo-400">
                <AnimatedCounter target={2000000} suffix="+" />
              </span>
              <span className="block text-xs sm:text-sm font-semibold text-slate-400 mt-2 uppercase tracking-widest">
                ❤️ Lives Impacted
              </span>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <button
          onClick={handleExploreClick}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-slate-500 hover:text-slate-300 transition-colors animate-bounce cursor-pointer"
        >
          <span className="text-[10px] font-mono uppercase tracking-widest">Scroll to map</span>
          <ChevronDown className="w-4 h-4" />
        </button>
      </section>

      {/* Interactive Map Section */}
      <section id="heatmap-section" className="px-4 md:px-8 py-24 w-full max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider mb-4 border ${
            disasterMode ? 'bg-red-950/20 border-red-500/20 text-red-400' : 'bg-indigo-950/20 border-indigo-500/20 text-indigo-400'
          }`}>
            <Globe2 className="w-3.5 h-3.5" />
            <span>AI Supply-Demand Heatmap</span>
          </div>
          <h2 className={`text-3xl md:text-5xl font-heading font-black tracking-tight leading-none mb-4 font-sans`}>
            {disasterMode ? 'Active Crisis Grid' : 'Global Resource Flow Node'}
          </h2>
          <p className={`text-sm md:text-base max-w-2xl mx-auto leading-relaxed ${
            theme === 'dark' ? 'text-slate-400' : 'text-slate-600'
          }`}>
            Track and explore donation hotspots, NGO demand vectors, and emergency crisis grids. Filter by categories, zoom, drag, and tap nodes for item info.
          </p>
        </div>

        <InteractiveMap />
      </section>

      {/* Feature Walkthrough Grid */}
      <section className="px-4 md:px-8 py-24 w-full max-w-7xl mx-auto border-t border-slate-900/10 dark:border-white/5">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-black tracking-tight mb-4 font-sans">
            Modular Command Center Architecture
          </h2>
          <p className={`text-sm md:text-base max-w-2xl mx-auto ${
            theme === 'dark' ? 'text-slate-400' : 'text-slate-600'
          }`}>
            A comprehensive suite tailored to coordinate food rescue operations and emergency response, built with Stripe/Linear-grade design.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="p-6 rounded-2xl glass-card flex flex-col justify-between h-72">
            <div>
              <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400 w-fit mb-5">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-lg mb-2">Flexible Donor Portal</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">
                Drag-and-drop food image categorization, volume metrics, and smart suggestions for packaging and thermal storage.
              </p>
            </div>
            <button 
              onClick={() => setView('dashboard')}
              className="text-xs font-bold font-mono tracking-widest uppercase flex items-center gap-1.5 text-indigo-400 hover:text-indigo-300 transition-colors w-fit mt-4"
            >
              Enter Portal <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Card 2 */}
          <div className="p-6 rounded-2xl glass-card flex flex-col justify-between h-72">
            <div>
              <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400 w-fit mb-5">
                <Users2 className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-lg mb-2">NGO & Volunteer Co-ordination</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">
                A Kanban-style request center matches volunteers to pick-ups, with achievement metrics, gamified badges, and real-time routes.
              </p>
            </div>
            <button 
              onClick={() => setView('dashboard')}
              className="text-xs font-bold font-mono tracking-widest uppercase flex items-center gap-1.5 text-indigo-400 hover:text-indigo-300 transition-colors w-fit mt-4"
            >
              Launch Console <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Card 3 */}
          <div className="p-6 rounded-2xl glass-card flex flex-col justify-between h-72">
            <div>
              <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400 w-fit mb-5">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-lg mb-2">Emergency Disaster Protocol</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">
                Shift the interface dynamically into Emergency mode to activate flood tracking, prioritize SOS requests, and mobilize rescue networks.
              </p>
            </div>
            <button 
              onClick={() => setView('dashboard')}
              className="text-xs font-bold font-mono tracking-widest uppercase flex items-center gap-1.5 text-indigo-400 hover:text-indigo-300 transition-colors w-fit mt-4"
            >
              Simulate SOS <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-12 border-t text-center text-xs font-mono font-medium tracking-wide text-slate-500 ${
        disasterMode ? 'border-red-500/10 bg-slate-950' : 'border-slate-900/10 dark:border-white/5 bg-slate-950/40'
      }`}>
        <p>© 2026 RELIVO Inc. Designed for Global Rescue and Ecological Protection.</p>
      </footer>
    </div>
  );
};
