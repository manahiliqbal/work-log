
import React, { useState } from 'react';
import { WorkLog, UserSettings, Task, TaskStatus } from '../types';
import { format } from 'date-fns';

interface DashboardProps {
  logs: WorkLog[];
  settings: UserSettings;
  onCreateLog: () => void;
  onEditLog: (id: string) => void;
  onViewLog: (id: string) => void;
  onUpdateLog: (log: WorkLog) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ logs, settings, onCreateLog, onEditLog, onViewLog, onUpdateLog }) => {
  const [taskTitle, setTaskTitle] = useState('');
  const [taskCat, setTaskCat] = useState(settings.customCategories[0]);
  const [taskTime, setTaskTime] = useState('');

  const todayStr = format(new Date(), 'yyyy-MM-dd');
  const todayLog = logs.find(l => l.date === todayStr);

  const totalTimeMinutes = todayLog?.tasks.reduce((acc, t) => {
    const match = t.timeSpent.match(/(\d+)h\s*(\d*)m|(\d+)m|(\d+)h/);
    if (!match) return acc;
    let mins = 0;
    if (match[1]) mins += parseInt(match[1]) * 60 + (match[2] ? parseInt(match[2]) : 0);
    else if (match[3]) mins += parseInt(match[3]);
    else if (match[4]) mins += parseInt(match[4]) * 60;
    return acc + mins;
  }, 0) || 0;

  const progressPercent = Math.min(Math.round((totalTimeMinutes / 480) * 100), 100);

  const handleQuickAdd = () => {
    if (!taskTitle) return;
    const newTask: Task = {
      id: crypto.randomUUID(),
      title: taskTitle,
      description: '',
      status: 'Completed',
      category: taskCat,
      timeSpent: taskTime || '30m',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    if (todayLog) {
      const updatedLog = {
        ...todayLog,
        tasks: [...todayLog.tasks, newTask]
      };
      onUpdateLog(updatedLog);
    } else {
      const newLog: WorkLog = {
        id: crypto.randomUUID(),
        date: todayStr,
        tasks: [newTask],
        achievements: '',
        challenges: '',
        plans: '',
        notes: ''
      };
      onUpdateLog(newLog);
    }

    setTaskTitle('');
    setTaskTime('');
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div>
          <p className="text-slate-500 dark:text-slate-400 font-medium mb-1 uppercase tracking-wider text-xs">
            {format(new Date(), 'EEEE, MMMM do')}
          </p>
          <h2 className="text-3xl font-black tracking-tight">Good morning, {settings.fullName.split(' ')[0]}.</h2>
        </div>
        
        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 flex items-center gap-4">
          <div className="flex flex-col">
            <span className="text-xs text-slate-500 dark:text-slate-400 uppercase font-bold">Daily Progress</span>
            <span className="text-lg font-bold">{(totalTimeMinutes / 60).toFixed(1)} <span className="text-slate-400 font-normal">/ 8.0 hrs</span></span>
          </div>
          <div className="relative h-12 w-12">
            <svg className="h-12 w-12 -rotate-90">
              <circle className="text-slate-100 dark:text-slate-700" cx="24" cy="24" fill="transparent" r="20" stroke="currentColor" strokeWidth="4"></circle>
              <circle className="text-primary" cx="24" cy="24" fill="transparent" r="20" stroke="currentColor" strokeDasharray="125.6" strokeDashoffset={125.6 - (125.6 * progressPercent / 100)} strokeWidth="4" strokeLinecap="round"></circle>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-[10px] font-bold">{progressPercent}%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
            <div className="p-6 border-b border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">add_task</span>
                <h3 className="font-bold text-lg">Quick Add</h3>
              </div>
            </div>
            <div className="p-6 space-y-5">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Task Description</label>
                <input 
                  className="w-full rounded-lg border-slate-200 dark:border-slate-700 dark:bg-slate-900 focus:ring-primary focus:border-primary px-4 py-3 placeholder:text-slate-400" 
                  placeholder="What are you working on?" 
                  type="text"
                  value={taskTitle}
                  onChange={e => setTaskTitle(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Category</label>
                  <select 
                    className="w-full rounded-lg border-slate-200 dark:border-slate-700 dark:bg-slate-900 focus:ring-primary focus:border-primary px-4 py-3 text-slate-700 dark:text-slate-300"
                    value={taskCat}
                    onChange={e => setTaskCat(e.target.value)}
                  >
                    {settings.customCategories.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Time Spent</label>
                  <div className="relative">
                    <input 
                      className="w-full rounded-lg border-slate-200 dark:border-slate-700 dark:bg-slate-900 focus:ring-primary focus:border-primary px-4 py-3 placeholder:text-slate-400" 
                      placeholder="e.g. 1h 30m" 
                      type="text"
                      value={taskTime}
                      onChange={e => setTaskTime(e.target.value)}
                    />
                    <span className="absolute right-3 top-3.5 material-symbols-outlined text-slate-400 text-sm">schedule</span>
                  </div>
                </div>
              </div>
              <div className="pt-2">
                <button 
                  onClick={handleQuickAdd}
                  className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3.5 rounded-lg transition-all shadow-md shadow-primary/20 flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined text-xl">add</span>
                  Add Entry
                </button>
              </div>
            </div>
          </div>
          
          <div className="bg-primary/10 dark:bg-primary/20 border border-primary/20 rounded-xl p-5 flex items-start gap-4">
            <div className="bg-primary/20 p-2 rounded-lg text-primary">
              <span className="material-symbols-outlined">lightbulb</span>
            </div>
            <div>
              <h4 className="font-bold text-primary text-sm mb-1">Productivity Tip</h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Refine your entries as you go. Concise summaries make better end-of-day reports for your team.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
            <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-slate-400">event_note</span>
                <h3 className="font-bold text-lg text-slate-700 dark:text-slate-200">Today Timeline</h3>
              </div>
              <button onClick={() => onCreateLog()} className="text-xs font-bold text-primary hover:underline uppercase tracking-widest">Edit Full Log</button>
            </div>
            <div className="p-6">
              {(!todayLog || todayLog.tasks.length === 0) ? (
                <div className="py-12 flex flex-col items-center justify-center text-center opacity-60">
                  <span className="material-symbols-outlined text-4xl mb-2 text-slate-300">pending_actions</span>
                  <p className="text-sm font-medium">No tasks logged for today yet.</p>
                  <button onClick={onCreateLog} className="mt-4 text-primary font-bold text-xs uppercase underline tracking-tighter">Start Logging</button>
                </div>
              ) : (
                <div className="relative border-l-2 border-slate-100 dark:border-slate-700 ml-3 space-y-10 py-2">
                  {todayLog.tasks.map((task, idx) => (
                    <div key={task.id} className="relative pl-8 animate-in fade-in slide-in-from-left-2 duration-300" style={{ animationDelay: `${idx * 100}ms` }}>
                      <div className="absolute -left-[11px] top-1 h-5 w-5 rounded-full bg-primary border-4 border-white dark:border-slate-800 ring-1 ring-primary/20"></div>
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-3 mb-1">
                            <span className="text-xs font-bold text-slate-400">{task.timestamp}</span>
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-primary/10 text-primary dark:bg-primary/20 uppercase">{task.category}</span>
                          </div>
                          <h4 className="font-semibold text-slate-800 dark:text-slate-200">{task.title}</h4>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <span className="text-sm font-bold bg-slate-50 dark:bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700">
                            {task.timeSpent}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  <div className="mt-8 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl p-8 flex flex-col items-center justify-center text-center">
                    <span className="material-symbols-outlined text-4xl text-slate-300 dark:text-slate-600 mb-2">more_horiz</span>
                    <p className="text-slate-400 text-sm font-medium">Keep going! Add more tasks to complete your daily log.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-6 pointer-events-none z-[60]">
        <div className="max-w-7xl mx-auto flex justify-center">
          <button 
            onClick={() => {
              if (todayLog) {
                onViewLog(todayLog.id);
              } else {
                onCreateLog();
              }
            }}
            className="pointer-events-auto bg-primary text-white px-8 py-4 rounded-full shadow-2xl shadow-primary/30 flex items-center gap-3 transition-transform hover:scale-[1.02] active:scale-95 group"
          >
            <span className="material-symbols-outlined group-hover:rotate-12 transition-transform">analytics</span>
            <span className="font-bold tracking-tight">Generate Daily Report</span>
            <div className="h-6 w-[1px] bg-white/30 mx-1"></div>
            <span className="text-xs font-bold uppercase tracking-widest opacity-80">{format(new Date(), 'MMM dd')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
