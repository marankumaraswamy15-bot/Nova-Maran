import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import type { VolunteerTask } from '../context/AppContext';
import { 
  Award, 
  Map, 
  Truck, 
  Navigation, 
  UserCheck, 
  Zap, 
  ChevronRight,
  ShieldCheck,
  Compass
} from 'lucide-react';

export const VolunteerDashboard: React.FC = () => {
  const { 
    tasks, 
    acceptTask, 
    updateTaskStatus, 
    volunteerPoints, 
    completedTasksCount,
    disasterMode 
  } = useApp();

  const [activeRouteTask, setActiveRouteTask] = useState<VolunteerTask | null>(
    tasks.find(t => t.status === 'transit') || null
  );

  const availableTasks = tasks.filter(t => t.status === 'available');
  const activeTasks = tasks.filter(t => t.status === 'transit');

  const handleAccept = (task: VolunteerTask) => {
    acceptTask(task.id);
    setActiveRouteTask(task);
  };

  const handleComplete = (task: VolunteerTask) => {
    updateTaskStatus(task.id, 'completed');
    if (activeRouteTask?.id === task.id) {
      setActiveRouteTask(null);
    }
  };

  // Badge list with unlock conditions based on points and completed counts
  const badges = [
    { id: 'badge-1', name: 'First Responder', desc: 'Complete 1 rescue mission', req: 1, icon: '🛡️', points: 100 },
    { id: 'badge-2', name: 'Waste Warrior', desc: 'Gain 250 total XP points', req: 250, icon: '♻️', points: 250 },
    { id: 'badge-3', name: 'Midnight Courier', desc: 'Complete 3 delivery dispatches', req: 3, icon: '🌙', points: 300 },
    { id: 'badge-4', name: 'Crisis Lifeline', desc: 'Fulfill a critical SOS request', req: 1, icon: '⚡', points: 500, emergencyOnly: true }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Rewards Center & Badges header */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* XP Progress Card */}
        <div className={`p-6 rounded-3xl border lg:col-span-2 flex flex-col justify-between ${
          disasterMode ? 'bg-red-950/20 border-red-500/15' : 'glass-card'
        }`}>
          <div>
            <div className="flex justify-between items-center mb-4">
              <span className="text-xs font-bold font-mono text-slate-400 uppercase tracking-widest flex items-center gap-1">
                <Zap className="w-4 h-4 text-amber-400" />
                Rescue XP Level
              </span>
              <span className="text-xs font-mono text-indigo-400 font-bold">Level 3</span>
            </div>

            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-4xl font-black font-heading">{volunteerPoints}</span>
              <span className="text-xs font-mono text-slate-500">XP Points</span>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden mt-4">
              <div 
                className={`h-full rounded-full transition-all duration-1000 ${
                  disasterMode ? 'bg-red-500' : 'bg-indigo-500'
                }`}
                style={{ width: `${Math.min((volunteerPoints / 1000) * 100, 100)}%` }}
              />
            </div>
          </div>

          <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono mt-4 pt-3 border-t border-slate-900/40 dark:border-slate-800/40">
            <span>Next Level: 1000 XP</span>
            <span>{completedTasksCount} Rescues Completed</span>
          </div>
        </div>

        {/* Badges Collection */}
        <div className={`p-6 rounded-3xl border lg:col-span-2 ${
          disasterMode ? 'bg-slate-950/80 border-red-500/15' : 'glass-panel'
        }`}>
          <h3 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-1.5">
            <Award className="w-4 h-4 text-amber-400" />
            Achievement Badges
          </h3>

          <div className="grid grid-cols-2 xs:grid-cols-4 gap-3">
            {badges.map((badge) => {
              const isUnlocked = badge.id === 'badge-1' && completedTasksCount >= badge.req ||
                                badge.id === 'badge-2' && volunteerPoints >= badge.req ||
                                badge.id === 'badge-3' && completedTasksCount >= badge.req ||
                                badge.id === 'badge-4' && disasterMode && completedTasksCount >= 5;

              return (
                <div 
                  key={badge.id}
                  className={`p-3 rounded-2xl border text-center flex flex-col items-center justify-center transition-all ${
                    isUnlocked
                      ? disasterMode
                        ? 'bg-red-950/35 border-red-500/30 text-white shadow shadow-red-900/15'
                        : 'bg-indigo-950/20 border-indigo-500/25 text-white'
                      : 'bg-slate-900/20 border-slate-800/60 text-slate-600'
                  }`}
                  title={badge.desc}
                >
                  <span className={`text-2xl mb-1.5 block ${isUnlocked ? 'scale-110 animate-float' : 'opacity-20 filter grayscale'}`}>
                    {badge.icon}
                  </span>
                  <span className="block text-[9px] font-sans font-bold leading-tight line-clamp-1">{badge.name}</span>
                  <span className="block text-[8px] font-mono text-slate-500 mt-0.5 uppercase tracking-wide">
                    {isUnlocked ? 'Unlocked' : 'Locked'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Available Tasks & Active Tasks list */}
        <div className="lg:col-span-3 space-y-6">
          {/* Active Tasks In Progress */}
          {activeTasks.length > 0 && (
            <div className={`p-6 rounded-3xl border ${
              disasterMode ? 'bg-red-950/35 border-red-500/35' : 'bg-indigo-950/10 border-indigo-500/20'
            }`}>
              <h3 className="text-sm font-bold font-mono text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-indigo-400 animate-pulse" />
                Active dispatches in progress
              </h3>
              
              <div className="space-y-4">
                {activeTasks.map(task => (
                  <div key={task.id} className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="text-left space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-200">{task.item}</span>
                        <span className="text-[9px] font-mono text-slate-500 uppercase">({task.type})</span>
                      </div>
                      <p className="text-[10px] text-slate-400 font-sans">
                        Pickup surplus from <strong>{task.fromName}</strong> ({task.fromAddress}) and transfer to <strong>{task.toName}</strong> ({task.toAddress}).
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => setActiveRouteTask(task)}
                        className={`px-3 py-2 rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider border transition cursor-pointer ${
                          activeRouteTask?.id === task.id
                            ? 'bg-slate-900 border-slate-700 text-white'
                            : 'bg-transparent border-slate-800 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <Compass className="w-3.5 h-3.5 inline mr-1" />
                        Map
                      </button>
                      <button
                        onClick={() => handleComplete(task)}
                        className="px-3.5 py-2 rounded-xl text-[10px] font-mono font-bold uppercase tracking-widest bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-950/30 flex items-center gap-1 cursor-pointer"
                      >
                        <UserCheck className="w-3.5 h-3.5" />
                        Complete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Available dispatches */}
          <div className={`p-6 rounded-3xl border ${
            disasterMode ? 'bg-slate-950/80 border-red-500/15' : 'glass-panel'
          }`}>
            <h3 className="text-sm font-bold font-mono text-slate-400 uppercase tracking-wider mb-5">Available dispatches in area</h3>

            {availableTasks.length === 0 ? (
              <div className="h-48 flex flex-col justify-center items-center text-center text-slate-600">
                <ShieldCheck className="w-8 h-8 mb-2 stroke-slate-700" />
                <p className="text-xs font-semibold">No available dispatches found.</p>
                <p className="text-[10px] mt-1 font-mono">Check back later or adjust filters.</p>
              </div>
            ) : (
              <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
                {availableTasks.map(task => (
                  <div 
                    key={task.id}
                    className="p-4 rounded-2xl bg-slate-900/30 border border-slate-800/60 hover:border-slate-800 transition-colors flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                  >
                    <div className="text-left space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-200">{task.item}</span>
                        <span className={`text-[8px] font-mono font-bold uppercase px-1.5 py-0.5 rounded ${
                          task.type === 'disaster-sos'
                            ? 'bg-red-500/20 text-red-400 animate-pulse'
                            : 'bg-slate-900 text-slate-400'
                        }`}>
                          {task.type}
                        </span>
                      </div>
                      <div className="text-[10px] text-slate-400 font-sans space-y-0.5">
                        <span className="block">From: {task.fromName} ({task.fromAddress})</span>
                        <span className="block">To: {task.toName} ({task.toAddress})</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                      <div className="text-right">
                        <span className="block text-[10px] font-mono text-indigo-400 font-bold">+{task.rewardPoints} XP</span>
                        <span className="block text-[9px] font-mono text-slate-500">{task.estimatedTime} away</span>
                      </div>
                      <button
                        onClick={() => handleAccept(task)}
                        className={`px-4 py-2 rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer ${
                          task.type === 'disaster-sos'
                            ? 'bg-red-600 hover:bg-red-500 text-white shadow shadow-red-950/20 animate-pulse'
                            : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow shadow-indigo-950/20'
                        }`}
                      >
                        Accept Task <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Route Optimization map details */}
        <div className="lg:col-span-2">
          <div className={`p-6 rounded-3xl border h-full flex flex-col ${
            disasterMode ? 'bg-slate-950/80 border-red-500/15' : 'glass-panel'
          }`}>
            <h3 className="text-sm font-bold font-mono text-slate-400 uppercase tracking-wider mb-5 flex items-center gap-2">
              <Map className="w-4 h-4 text-indigo-400" />
              Optimized Dispatch Routing
            </h3>

            {activeRouteTask ? (
              <div className="flex-1 flex flex-col justify-between space-y-6">
                {/* Visual Optimized Router Vector Card */}
                <div className="relative w-full h-44 rounded-2xl bg-slate-900/60 border border-slate-800 overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 opacity-15 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.15)_0%,transparent_100%)] bg-[linear-gradient(to_right,#334155_1px,transparent_1px),linear-gradient(to_bottom,#334155_1px,transparent_1px)] bg-[size:1.5rem_1.5rem]" />
                  
                  {/* Route Drawing */}
                  <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full stroke-slate-800">
                    {/* Path line */}
                    <path d="M 20,50 C 40,20 60,80 80,50" fill="none" stroke="#6366f1" strokeWidth="1" strokeDasharray="2 3" />
                    
                    {/* Animated moving vehicle along path */}
                    <circle r="2" fill="#ef4444" className="animate-pulse">
                      <animateMotion dur="6s" repeatCount="indefinite" path="M 20,50 C 40,20 60,80 80,50" />
                    </circle>

                    {/* Source Point */}
                    <g transform="translate(20,50)">
                      <circle r="3" fill="#10b981" />
                      <circle r="5" fill="none" stroke="#10b981" strokeWidth="0.5" className="animate-ping" />
                    </g>

                    {/* Destination Point */}
                    <g transform="translate(80,50)">
                      <circle r="3" fill="#a855f7" />
                      <circle r="5" fill="none" stroke="#a855f7" strokeWidth="0.5" className="animate-ping" />
                    </g>
                  </svg>

                  <div className="absolute top-3 left-3 px-2 py-1 rounded bg-slate-950/70 border border-slate-800 text-[8px] font-mono uppercase text-slate-400">
                    GPS Vector Locks
                  </div>
                </div>

                {/* Routing Addresses */}
                <div className="space-y-4 text-left">
                  <div className="flex gap-3 items-start">
                    <div className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                      A
                    </div>
                    <div>
                      <h4 className="text-[10px] font-bold font-mono text-slate-500 uppercase tracking-wide">Pickup From</h4>
                      <p className="text-xs text-slate-200 font-semibold">{activeRouteTask.fromName}</p>
                      <p className="text-[10px] text-slate-400">{activeRouteTask.fromAddress}</p>
                    </div>
                  </div>

                  <div className="h-6 border-l border-dashed border-slate-700 ml-2.5" />

                  <div className="flex gap-3 items-start">
                    <div className="w-5 h-5 rounded-full bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                      B
                    </div>
                    <div>
                      <h4 className="text-[10px] font-bold font-mono text-slate-500 uppercase tracking-wide">Deliver To</h4>
                      <p className="text-xs text-slate-200 font-semibold">{activeRouteTask.toName}</p>
                      <p className="text-[10px] text-slate-400">{activeRouteTask.toAddress}</p>
                    </div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-900/40 border border-slate-800/80 text-[10px] font-mono text-left text-slate-400 flex items-center gap-2">
                  <Navigation className="w-4 h-4 text-indigo-400 shrink-0 animate-bounce" />
                  <span>AI Route Optimizer selected Freeway 4 to avoid post-storm gridlocks.</span>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col justify-center items-center text-center text-slate-600 h-64 border border-dashed border-slate-800/40 rounded-2xl">
                <Compass className="w-8 h-8 mb-2 stroke-slate-700" />
                <p className="text-xs font-semibold">No active routing vector.</p>
                <p className="text-[10px] mt-1 font-mono">Accept an open dispatch task to lock GPS routing.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
