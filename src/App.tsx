import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { LandingPage } from './components/LandingPage';
import { DonorDashboard } from './components/DonorDashboard';
import { NgoDashboard } from './components/NgoDashboard';
import { VolunteerDashboard } from './components/VolunteerDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { AiPredictions } from './components/AiPredictions';
import { InventoryDashboard } from './components/InventoryDashboard';
import { Toasts } from './components/Toasts';

const AppContent: React.FC = () => {
  const { view, activeTab, disasterMode, theme } = useApp();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const renderDashboardContent = () => {
    switch (activeTab) {
      case 'donor':
        return <DonorDashboard />;
      case 'ngo':
        return <NgoDashboard />;
      case 'volunteer':
        return <VolunteerDashboard />;
      case 'admin':
        return <AdminDashboard />;
      case 'ai':
        return <AiPredictions />;
      case 'inventory':
        return <InventoryDashboard />;
      default:
        return <DonorDashboard />;
    }
  };

  const getDashboardTitle = () => {
    switch (activeTab) {
      case 'donor':
        return disasterMode ? 'Emergency Food Dispatch' : 'Surplus Food Rescue';
      case 'ngo':
        return disasterMode ? 'SOS Requests Center' : 'NGO Logistics Center';
      case 'volunteer':
        return disasterMode ? 'Disaster Deployment Desk' : 'Volunteer Action Hub';
      case 'admin':
        return disasterMode ? 'Crisis Command Console' : 'Platform Analytics Control';
      case 'ai':
        return 'AI Demand Prediction Engine';
      case 'inventory':
        return 'Warehouse Stock Registry';
      default:
        return 'Surplus Food Rescue';
    }
  };

  return (
    <div className={`min-h-screen w-full flex flex-col font-sans transition-colors duration-500 overflow-x-hidden ${
      disasterMode 
        ? 'bg-slate-950 text-slate-100' 
        : theme === 'dark' 
          ? 'bg-slate-950 text-slate-100' 
          : 'bg-white text-slate-900'
    }`}>
      {/* Global Navbar */}
      <Navbar />

      {/* Main View Router */}
      {view === 'landing' ? (
        <LandingPage />
      ) : (
        /* Console View Layout */
        <div className="flex-1 flex h-screen pt-22 overflow-hidden">
          {/* Collapsible Sidebar */}
          <Sidebar collapsed={sidebarCollapsed} setCollapsed={setSidebarCollapsed} />

          {/* Console main viewport */}
          <main className={`flex-1 flex flex-col overflow-y-auto transition-colors duration-500 ${
            disasterMode 
              ? 'bg-slate-950 text-slate-100' 
              : theme === 'dark' 
                ? 'bg-slate-950 text-slate-100' 
                : 'bg-slate-50 text-slate-900'
          }`}>
            <div className="w-full max-w-6xl mx-auto px-4 md:px-8 py-8 space-y-6">
              {/* Header Title Info */}
              <div className="text-left border-b border-slate-900/10 dark:border-white/5 pb-5">
                <h2 className="text-2xl font-black font-heading tracking-tight leading-none">
                  {getDashboardTitle()}
                </h2>
                <p className="text-xs text-slate-500 mt-1.5 font-mono uppercase tracking-wider">
                  {disasterMode ? 'STATUS: URGENT ACTIVE RESCUE' : `WORKSPACE: ${activeTab.toUpperCase()} PORTAL`}
                </p>
              </div>

              {/* Dynamic Sub-dashboard */}
              <div className="pb-12">
                {renderDashboardContent()}
              </div>
            </div>
          </main>
        </div>
      )}

      {/* Global Alert Notification Toasts */}
      <Toasts />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
