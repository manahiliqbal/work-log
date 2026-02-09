
import React from 'react';
import { AppView } from '../types';

interface HeaderProps {
  currentView: AppView;
  setView: (view: AppView) => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, setView }) => {
  const navItems = [
    { label: 'Dashboard', view: AppView.DASHBOARD },
    { label: 'History', view: AppView.HISTORY },
    { label: 'Reports', view: AppView.REPORTS },
    { label: 'Settings', view: AppView.SETTINGS },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setView(AppView.DASHBOARD)}>
          <div className="bg-primary p-1.5 rounded-lg text-white">
            <span className="material-symbols-outlined text-2xl block">history_edu</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight">WorkLog <span className="text-primary">Pro</span></h1>
        </div>
        
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.view}
              onClick={() => setView(item.view)}
              className={`text-sm transition-colors ${
                currentView === item.view 
                  ? 'text-primary font-bold border-b-2 border-primary' 
                  : 'text-slate-500 dark:text-slate-400 hover:text-primary'
              } pb-1`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <div 
            className="h-10 w-10 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden ring-2 ring-white dark:ring-slate-800 cursor-pointer"
            onClick={() => setView(AppView.SETTINGS)}
          >
            <img 
              alt="Profile" 
              className="w-full h-full object-cover" 
              src="https://picsum.photos/seed/alex/100/100" 
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
