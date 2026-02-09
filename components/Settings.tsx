
import React, { useState } from 'react';
import { UserSettings } from '../types';

interface SettingsProps {
  settings: UserSettings;
  setSettings: (s: UserSettings) => void;
  onReset: () => void;
}

const Settings: React.FC<SettingsProps> = ({ settings, setSettings, onReset }) => {
  const [localSettings, setLocalSettings] = useState<UserSettings>(settings);
  const [newCat, setNewCat] = useState('');

  const save = () => {
    setSettings(localSettings);
    alert('Settings updated successfully!');
  };

  const addCat = () => {
    if (!newCat) return;
    setLocalSettings(prev => ({
      ...prev,
      customCategories: [...prev.customCategories, newCat]
    }));
    setNewCat('');
  };

  const removeCat = (cat: string) => {
    setLocalSettings(prev => ({
      ...prev,
      customCategories: prev.customCategories.filter(c => c !== cat)
    }));
  };

  const reset = () => {
    if (confirm('Are you sure you want to delete all logs? This cannot be undone.')) {
      onReset();
      alert('All local logs have been cleared.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in duration-500">
      <header className="mb-10 flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black tracking-tight">User Settings</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Manage your work log automation and profile preferences.</p>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={save} className="bg-primary text-white px-6 py-2 rounded-lg text-sm font-semibold shadow-lg shadow-primary/30 hover:brightness-105 transition-all">Save Changes</button>
        </div>
      </header>

      <div className="space-y-12">
        <section className="flex flex-col md:flex-row md:items-start gap-8">
          <div className="w-full md:w-1/3">
            <h3 className="text-lg font-bold">Personal Information</h3>
            <p className="text-sm text-slate-500 mt-2">These details will be used in your generated daily reports.</p>
          </div>
          <div className="w-full md:w-2/3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm">
            <div className="grid grid-cols-1 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Full Name</label>
                <input 
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-3 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all dark:text-white" 
                  type="text" 
                  value={localSettings.fullName}
                  onChange={e => setLocalSettings({...localSettings, fullName: e.target.value})}
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Professional Role</label>
                <input 
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-3 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all dark:text-white" 
                  type="text" 
                  value={localSettings.professionalRole}
                  onChange={e => setLocalSettings({...localSettings, professionalRole: e.target.value})}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="flex flex-col md:flex-row md:items-start gap-8">
          <div className="w-full md:w-1/3">
            <h3 className="text-lg font-bold">Log Preferences</h3>
            <p className="text-sm text-slate-500 mt-2">Customize how the WorkLog engine processes your daily inputs.</p>
          </div>
          <div className="w-full md:w-2/3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm space-y-8">
            <div>
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-4 block">Default Tone</label>
              <div className="flex bg-slate-100 dark:bg-slate-800 p-1.5 rounded-xl w-full max-w-[400px]">
                <button 
                  onClick={() => setLocalSettings({...localSettings, defaultTone: 'Neutral'})}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-bold transition-all ${localSettings.defaultTone === 'Neutral' ? 'bg-white dark:bg-slate-700 shadow-sm text-slate-900 dark:text-white' : 'text-slate-500'}`}
                >
                  Neutral
                </button>
                <button 
                  onClick={() => setLocalSettings({...localSettings, defaultTone: 'Corporate'})}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-bold transition-all ${localSettings.defaultTone === 'Corporate' ? 'bg-primary text-white shadow-sm' : 'text-slate-500'}`}
                >
                  Corporate
                </button>
              </div>
            </div>
            
            <hr className="border-slate-100 dark:border-slate-800"/>
            
            <div>
              <div className="flex items-center justify-between mb-4">
                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Custom Categories</label>
              </div>
              <div className="flex flex-wrap gap-2">
                {localSettings.customCategories.map(cat => (
                  <div key={cat} className="flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary px-3 py-1.5 rounded-full text-xs font-bold">
                    {cat}
                    <button onClick={() => removeCat(cat)} className="material-symbols-outlined text-[14px] hover:text-red-500">close</button>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex items-center gap-3 bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl border border-dashed border-slate-300 dark:border-slate-700">
                <input 
                  className="bg-transparent border-none text-sm w-full focus:ring-0 dark:text-white placeholder:text-slate-400" 
                  placeholder="Type a new category name..." 
                  type="text"
                  value={newCat}
                  onChange={e => setNewCat(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && addCat()}
                />
                <button onClick={addCat} className="bg-slate-900 dark:bg-slate-100 dark:text-slate-900 text-white px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap">Add</button>
              </div>
            </div>
          </div>
        </section>

        <section className="flex flex-col md:flex-row md:items-start gap-8">
          <div className="w-full md:w-1/3">
            <h3 className="text-lg font-bold text-red-500">Danger Zone</h3>
            <p className="text-sm text-slate-500 mt-2">Sensitive account actions.</p>
          </div>
          <div className="w-full md:w-2/3 bg-red-50/50 dark:bg-red-900/10 rounded-2xl border border-red-100 dark:border-red-900/30 p-8 shadow-sm">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-red-700 dark:text-red-400">Reset Data</p>
                  <p className="text-xs text-red-600/70 dark:text-red-400/60">Wipe all logs and preferences while keeping your account.</p>
                </div>
                <button onClick={reset} className="bg-white dark:bg-slate-900 border border-red-200 dark:border-red-800 px-4 py-2 rounded-lg text-xs font-bold text-red-600 hover:bg-red-50 transition-all">Reset</button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Settings;
