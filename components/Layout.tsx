import React from 'react';
import { LayoutDashboard, Users, Trophy, Calendar, Flag, Swords, Activity, BookOpen, PieChart, Wind, Settings } from 'lucide-react';
import { Tab } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, onTabChange }) => {
  const navItems: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: 'compare', label: 'Head to Head', icon: <Swords size={20} /> },
    { id: 'strategy', label: 'Strategy Sim', icon: <Activity size={20} /> },
    { id: 'tech', label: 'Tech Glossary', icon: <BookOpen size={20} /> },
    { id: 'budget', label: 'Cost Cap', icon: <PieChart size={20} /> },
    { id: 'drivers', label: 'Drivers', icon: <Users size={20} /> },
    { id: 'constructors', label: 'Teams', icon: <Trophy size={20} /> },
    { id: 'schedule', label: 'Schedule', icon: <Calendar size={20} /> },
    { id: 'calculator', label: 'Aero Calc', icon: <Wind size={20} /> },
    { id: 'setup', label: 'Race Setup', icon: <Settings size={20} /> },
  ];

  return (
    <div className="min-h-screen text-white flex flex-col md:flex-row font-sans">
      {/* Sidebar / Mobile Header */}
      <aside className="w-full md:w-64 bg-f1-dark/80 backdrop-blur-md border-b md:border-b-0 md:border-r border-f1-gray/50 flex flex-col sticky top-0 z-50 h-auto md:h-screen shadow-2xl">
        <div className="p-6 flex items-center justify-between md:justify-center border-b border-f1-gray/30 bg-black/20">
          <div className="flex items-center space-x-3 group cursor-pointer">
            <div className="bg-f1-red p-2 rounded transform -skew-x-12 shadow-[0_0_15px_rgba(255,24,1,0.4)] transition-transform group-hover:skew-x-0">
              <Flag className="text-white transform skew-x-12 group-hover:skew-x-0 transition-transform" size={24} fill="white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tighter italic uppercase leading-none">
                F1 <span className="text-f1-red">Pulse</span>
              </h1>
              <span className="text-[10px] text-gray-500 tracking-widest uppercase">Live Telemetry</span>
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-x-auto md:overflow-y-auto p-4 flex md:flex-col space-x-2 md:space-x-0 md:space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-300 whitespace-nowrap border-l-4 ${activeTab === item.id
                ? 'bg-gradient-to-r from-f1-red/20 to-transparent border-f1-red text-white shadow-[0_0_20px_rgba(255,24,1,0.15)]'
                : 'border-transparent text-gray-400 hover:bg-white/5 hover:text-white hover:border-gray-600'
                }`}
            >
              <span className={`${activeTab === item.id ? 'text-f1-red' : 'text-gray-500 group-hover:text-white'}`}>
                {item.icon}
              </span>
              <span className="font-medium tracking-wide">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-f1-gray/30 hidden md:block bg-black/20">
          <div className="bg-f1-gray/10 rounded-lg p-4 border border-f1-gray/30">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <p className="text-xs text-gray-400 uppercase tracking-wider">API Status: Online</p>
            </div>
            <p className="text-[10px] text-gray-600">
              Data provided by Ergast via Jolpica. <br />
              Updates post-race.
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto space-y-8">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;