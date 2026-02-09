
import React, { useState, useEffect, useMemo } from 'react';
import { AppView, WorkLog, UserSettings, Task } from './types';
import { getLogs, saveLogs, getSettings, saveSettings } from './utils/storage';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import History from './components/History';
import LogEditor from './components/LogEditor';
import ReportPreview from './components/ReportPreview';
import Settings from './components/Settings';
import Reports from './components/Reports';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.DASHBOARD);
  const [logs, setLogs] = useState<WorkLog[]>([]);
  const [settings, setSettings] = useState<UserSettings>(getSettings());
  const [activeLogId, setActiveLogId] = useState<string | null>(null);

  useEffect(() => {
    const storedLogs = getLogs();
    setLogs(storedLogs);
  }, []);

  useEffect(() => {
    saveLogs(logs);
  }, [logs]);

  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  const activeLog = useMemo(() => 
    logs.find(l => l.id === activeLogId) || null,
  [logs, activeLogId]);

  const handleUpdateLog = (updatedLog: WorkLog) => {
    setLogs(prev => {
      const exists = prev.find(l => l.id === updatedLog.id);
      if (exists) {
        return prev.map(l => l.id === updatedLog.id ? updatedLog : l);
      }
      return [updatedLog, ...prev];
    });
  };

  const handleDeleteLog = (id: string) => {
    setLogs(prev => prev.filter(l => l.id !== id));
  };

  const createNewLog = () => {
    const today = new Date().toISOString().split('T')[0];
    const existing = logs.find(l => l.date === today);
    if (existing) {
      setActiveLogId(existing.id);
      setView(AppView.LOG_EDITOR);
    } else {
      const newLog: WorkLog = {
        id: crypto.randomUUID(),
        date: today,
        tasks: [],
        achievements: '',
        challenges: '',
        plans: '',
        notes: ''
      };
      setLogs(prev => [newLog, ...prev]);
      setActiveLogId(newLog.id);
      setView(AppView.LOG_EDITOR);
    }
  };

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark">
      <Header currentView={view} setView={setView} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-32">
        {view === AppView.DASHBOARD && (
          <Dashboard 
            logs={logs} 
            settings={settings} 
            onCreateLog={createNewLog}
            onViewLog={(id) => { setActiveLogId(id); setView(AppView.REPORT_PREVIEW); }}
            onEditLog={(id) => { setActiveLogId(id); setView(AppView.LOG_EDITOR); }}
            onUpdateLog={handleUpdateLog}
          />
        )}

        {view === AppView.HISTORY && (
          <History 
            logs={logs} 
            onEdit={(id) => { setActiveLogId(id); setView(AppView.LOG_EDITOR); }}
            onDelete={handleDeleteLog}
            onPreview={(id) => { setActiveLogId(id); setView(AppView.REPORT_PREVIEW); }}
          />
        )}

        {view === AppView.REPORTS && (
          <Reports 
            logs={logs} 
            settings={settings} 
            onViewReport={(id) => { setActiveLogId(id); setView(AppView.REPORT_PREVIEW); }}
          />
        )}

        {view === AppView.LOG_EDITOR && activeLog && (
          <LogEditor 
            log={activeLog} 
            settings={settings} 
            onSave={handleUpdateLog}
            onGenerate={() => setView(AppView.REPORT_PREVIEW)}
          />
        )}

        {view === AppView.REPORT_PREVIEW && activeLog && (
          <ReportPreview 
            log={activeLog} 
            settings={settings} 
            onEdit={() => setView(AppView.LOG_EDITOR)}
            onLogs={() => setView(AppView.HISTORY)}
          />
        )}

        {view === AppView.SETTINGS && (
          <Settings 
            settings={settings} 
            setSettings={setSettings} 
            onReset={() => { setLogs([]); }}
          />
        )}
      </main>
    </div>
  );
};

export default App;
