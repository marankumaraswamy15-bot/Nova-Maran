import React from 'react';
import { useApp } from '../context/AppContext';
import { ShieldAlert, Sun, Moon, LayoutDashboard, Home, AlertOctagon } from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    view, setView,
    disasterMode, setDisasterMode,
    theme, setTheme
  } = useApp();

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <header className="fixed top-4 left-0 right-0 z-40 px-4 md:px-8 w-full max-w-7xl mx-auto pointer-events-none">
      <nav className={`w-full pointer-events-auto rounded-2xl px-5 py-3.5 flex items-center justify-between transition-all duration-500 shadow-xl backdrop-blur-md border ${
        disasterMode
          ? 'bg-slate-950/85 border-red-500/40 shadow-red-950/20'
          : theme === 'dark'
            ? 'bg-slate-950/70 border-slate-800/80 shadow-black/20'
            : 'bg-white/70 border-slate-200/80 shadow-slate-100/50'
      }`}>
        {/* Logo */}
        <button
          onClick={() => setView('landing')}
          className="flex items-center gap-2.5 group cursor-pointer"
        >
          <div className={`p-2 rounded-xl transition-all duration-300 ${
            disasterMode
              ? 'bg-red-500/10 border border-red-500 text-red-500 animate-pulse'
              : 'bg-indigo-500/10 border border-indigo-500/20 text-indigo-500 group-hover:scale-105 group-hover:bg-indigo-500/20'
          }`}>
            <ShieldAlert className="w-5.5 h-5.5" />
          </div>
          <div className="text-left">
            <span className={`block font-heading font-black tracking-wider text-xl leading-none transition-colors duration-300 ${
              disasterMode 
                ? 'text-red-500' 
                : theme === 'dark' ? 'text-white' : 'text-slate-900'
            }`}>
              RELIVO
            </span>
            <span className="block text-[9px] uppercase tracking-widest font-sans font-bold text-slate-400">
              {disasterMode ? 'Crisis Center' : 'Food & Rescue'}
            </span>
          </div>
        </button>

        {/* Center Nav Link Options */}
        <div className="hidden sm:flex items-center gap-1.5 p-1 rounded-xl bg-slate-900/10 dark:bg-white/5 border border-slate-200/15 dark:border-slate-800/15">
          <button
            onClick={() => setView('landing')}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all duration-300 ${
              view === 'landing'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/5'
            }`}
          >
            <Home className="w-3.5 h-3.5" />
            Home
          </button>
          <button
            onClick={() => setView('dashboard')}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all duration-300 ${
              view === 'dashboard'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/5'
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            Console
          </button>
        </div>

        {/* Right Nav Action Triggers */}
        <div className="flex items-center gap-3">
          {/* Emergency Disaster Mode Switcher */}
          <button
            onClick={() => setDisasterMode(!disasterMode)}
            className={`flex items-center gap-2 px-3.5 py-1.5 md:px-4 md:py-2.5 rounded-xl border text-[11px] font-extrabold uppercase tracking-widest transition-all duration-300 cursor-pointer ${
              disasterMode
                ? 'bg-red-600 hover:bg-red-500 border-red-500 text-white shadow-lg shadow-red-950/40 animate-pulse'
                : theme === 'dark'
                  ? 'bg-slate-900/50 border-slate-800 text-slate-400 hover:text-red-400 hover:border-red-500/30'
                  : 'bg-slate-100/50 border-slate-200 text-slate-600 hover:text-red-600 hover:border-red-200'
            }`}
          >
            <AlertOctagon className={`w-4 h-4 ${disasterMode ? 'animate-spin' : ''}`} />
            <span className="hidden xs:inline">
              {disasterMode ? 'Emergency Active' : 'Disaster Mode'}
            </span>
            {disasterMode && (
              <span className="inline-flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
              </span>
            )}
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className={`p-2.5 rounded-xl border transition-all duration-300 cursor-pointer ${
              theme === 'dark'
                ? 'bg-slate-900/50 border-slate-800 text-slate-400 hover:text-yellow-400 hover:bg-slate-800/80'
                : 'bg-slate-100/50 border-slate-200 text-slate-500 hover:text-indigo-600 hover:bg-slate-200/50'
            }`}
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Mobile Console Quick Shortcut */}
          <button
            onClick={() => setView(view === 'landing' ? 'dashboard' : 'landing')}
            className={`p-2.5 sm:hidden rounded-xl border transition-all duration-300 cursor-pointer ${
              theme === 'dark'
                ? 'bg-slate-900/50 border-slate-800 text-slate-400 hover:text-white'
                : 'bg-slate-100/50 border-slate-200 text-slate-600 hover:text-slate-900'
            }`}
          >
            {view === 'landing' ? <LayoutDashboard className="w-4 h-4" /> : <Home className="w-4 h-4" />}
          </button>
        </div>
      </nav>
    </header>
  );
};
