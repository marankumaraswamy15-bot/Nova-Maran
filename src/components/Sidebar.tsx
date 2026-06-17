import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  HeartHandshake, 
  Building2, 
  Truck, 
  BarChart3, 
  BrainCircuit, 
  Warehouse, 
  Flame, 
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ collapsed, setCollapsed }) => {
  const { 
    activeTab, 
    setActiveTab, 
    disasterMode,
    theme 
  } = useApp();

  const menuItems = [
    {
      id: 'donor',
      label: 'Donor Portal',
      icon: HeartHandshake,
      badge: 'Give Food',
      colorClass: disasterMode ? 'text-rose-400 group-hover:text-rose-300' : 'text-emerald-400 group-hover:text-emerald-300'
    },
    {
      id: 'ngo',
      label: 'NGO Request Center',
      icon: Building2,
      badge: disasterMode ? 'SOS' : 'Requests',
      colorClass: disasterMode ? 'text-red-500 font-bold' : 'text-indigo-400 group-hover:text-indigo-300'
    },
    {
      id: 'volunteer',
      label: 'Volunteer Rescue',
      icon: Truck,
      badge: disasterMode ? 'DEPLOY' : 'Active',
      colorClass: disasterMode ? 'text-amber-500 animate-pulse' : 'text-sky-400 group-hover:text-sky-300'
    },
    {
      id: 'admin',
      label: 'Command Center',
      icon: BarChart3,
      badge: 'Live',
      colorClass: disasterMode ? 'text-red-500' : 'text-indigo-500'
    },
    {
      id: 'ai',
      label: 'AI Forecasts',
      icon: BrainCircuit,
      badge: 'Hotspots',
      colorClass: 'text-purple-400 group-hover:text-purple-300'
    },
    {
      id: 'inventory',
      label: 'Stock Registry',
      icon: Warehouse,
      badge: 'Stock',
      colorClass: 'text-slate-400 group-hover:text-slate-200'
    }
  ];

  return (
    <aside className={`relative h-full transition-all duration-300 flex flex-col border-r ${
      collapsed ? 'w-20' : 'w-72'
    } ${
      disasterMode
        ? 'bg-slate-950/90 border-red-500/20'
        : theme === 'dark'
          ? 'bg-slate-950/80 border-slate-800'
          : 'bg-slate-50/90 border-slate-200'
    }`}>
      {/* Toggle button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className={`absolute top-6 -right-3.5 z-10 w-7 h-7 rounded-full flex items-center justify-center border shadow-md hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer ${
          theme === 'dark' 
            ? 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white' 
            : 'bg-white border-slate-200 text-slate-500 hover:text-slate-900'
        }`}
      >
        {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
      </button>

      {/* Profile/Platform Header */}
      <div className={`p-6 flex items-center gap-3 border-b ${
        disasterMode ? 'border-red-500/10' : theme === 'dark' ? 'border-slate-900' : 'border-slate-100'
      }`}>
        <div className={`w-8 h-8 rounded-lg shrink-0 flex items-center justify-center font-bold text-sm ${
          disasterMode
            ? 'bg-red-600 text-white animate-pulse'
            : 'bg-indigo-600 text-white'
        }`}>
          {disasterMode ? <Flame className="w-5 h-5" /> : 'R'}
        </div>
        {!collapsed && (
          <div className="text-left overflow-hidden">
            <h4 className={`text-sm font-bold truncate ${
              theme === 'dark' ? 'text-slate-200' : 'text-slate-800'
            }`}>
              {disasterMode ? 'Crisis Hub Active' : 'Relivo Main Platform'}
            </h4>
            <p className="text-[10px] text-slate-500 font-mono tracking-wider">
              {disasterMode ? 'PRIORITY VECTOR: HIGH' : 'SECURE NODE ID: #409X'}
            </p>
          </div>
        )}
      </div>

      {/* Menu Options */}
      <div className="flex-1 py-6 px-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full group flex items-center gap-3.5 px-3.5 py-3 rounded-xl text-left text-sm font-semibold transition-all duration-300 cursor-pointer ${
                isActive
                  ? disasterMode
                    ? 'bg-red-950/45 border border-red-500/50 text-red-200 shadow-md shadow-red-950/20'
                    : 'bg-indigo-600/15 border border-indigo-500/30 text-indigo-400 dark:text-indigo-300 shadow-md dark:shadow-none'
                  : theme === 'dark'
                    ? 'border border-transparent text-slate-400 hover:text-slate-200 hover:bg-white/5'
                    : 'border border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Icon className={`w-5 h-5 shrink-0 transition-transform duration-300 group-hover:scale-110 ${
                isActive 
                  ? disasterMode ? 'text-red-400' : 'text-indigo-500 dark:text-indigo-400' 
                  : item.colorClass
              }`} />
              
              {!collapsed && (
                <div className="flex items-center justify-between w-full">
                  <span className="truncate">{item.label}</span>
                  {item.badge && (
                    <span className={`text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full font-bold transition-all ${
                      isActive
                        ? disasterMode
                          ? 'bg-red-500/20 text-red-300'
                          : 'bg-indigo-500/20 text-indigo-400'
                        : disasterMode && item.id === 'ngo'
                          ? 'bg-red-600 text-white animate-pulse'
                          : disasterMode && item.id === 'volunteer'
                            ? 'bg-amber-600 text-white animate-bounce'
                            : theme === 'dark'
                              ? 'bg-slate-900 text-slate-500 group-hover:bg-slate-800'
                              : 'bg-slate-200 text-slate-600 group-hover:bg-slate-300'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Footer Info */}
      <div className={`p-5 text-center border-t ${
        disasterMode ? 'border-red-500/10' : theme === 'dark' ? 'border-slate-900' : 'border-slate-100'
      }`}>
        {!collapsed ? (
          <div className="text-[10px] text-slate-500 font-medium">
            {disasterMode ? (
              <span className="text-red-500 flex items-center justify-center gap-1.5 animate-pulse font-bold font-mono">
                <Flame className="w-3.5 h-3.5" />
                CRITICAL EMERGENCY PROTOCOL
              </span>
            ) : (
              <span>RELIVO SYSTEM v1.2.0-PROD</span>
            )}
          </div>
        ) : (
          <div className="w-full flex justify-center">
            <span className={`w-2 h-2 rounded-full ${disasterMode ? 'bg-red-500 animate-ping' : 'bg-emerald-500'}`}></span>
          </div>
        )}
      </div>
    </aside>
  );
};
