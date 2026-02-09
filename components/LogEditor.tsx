
import React, { useState } from 'react';
import { WorkLog, UserSettings, Task, TaskStatus } from '../types';
import { format, parseISO } from 'date-fns';

interface LogEditorProps {
  log: WorkLog;
  settings: UserSettings;
  onSave: (log: WorkLog) => void;
  onGenerate: () => void;
}

const LogEditor: React.FC<LogEditorProps> = ({ log, settings, onSave, onGenerate }) => {
  const [localLog, setLocalLog] = useState<WorkLog>({...log});

  const handleTaskChange = (taskId: string, field: keyof Task, value: string) => {
    setLocalLog(prev => ({
      ...prev,
      tasks: prev.tasks.map(t => t.id === taskId ? { ...t, [field]: value } : t)
    }));
  };

  const addTask = () => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title: '',
      description: '',
      status: 'In Progress',
      category: settings.customCategories[0],
      timeSpent: '',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setLocalLog(prev => ({ ...prev, tasks: [...prev.tasks, newTask] }));
  };

  const removeTask = (id: string) => {
    setLocalLog(prev => ({ ...prev, tasks: prev.tasks.filter(t => t.id !== id) }));
  };

  const save = () => {
    onSave(localLog);
    alert('Progress saved as draft!');
  };

  const generate = () => {
    onSave(localLog);
    onGenerate();
  };

  return (
    <div className="max-w-4xl mx-auto pb-20 animate-in fade-in slide-in-from-bottom-6 duration-500">
      <div className="mb-10 flex items-center justify-between">
        <div>
          <p className="text-primary font-bold uppercase tracking-widest text-xs mb-1">Editing Log</p>
          <h2 className="text-3xl font-black">{format(parseISO(localLog.date), 'EEEE, MMMM do')}</h2>
        </div>
        <div className="flex gap-3">
          <button onClick={save} className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-6 py-3 rounded-xl font-bold text-sm shadow-sm hover:bg-slate-50 transition-all">Save Draft</button>
          <button onClick={generate} className="bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-xl font-bold text-sm shadow-lg shadow-primary/20 transition-all">Generate Report</button>
        </div>
      </div>

      <div className="space-y-8">
        {/* Tasks Section */}
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 flex justify-between items-center">
            <h3 className="font-bold flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">checklist</span>
              Tasks Worked On Today
            </h3>
            <button onClick={addTask} className="text-xs font-bold text-primary flex items-center gap-1 hover:underline">
              <span className="material-symbols-outlined text-sm">add</span>
              Add Task
            </button>
          </div>
          <div className="p-6 space-y-4">
            {localLog.tasks.length === 0 && (
              <p className="text-slate-400 text-sm italic text-center py-4">No tasks added yet. Start by clicking 'Add Task'.</p>
            )}
            {localLog.tasks.map((task) => (
              <div key={task.id} className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800 group relative">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  <div className="md:col-span-5 space-y-2">
                    <input 
                      placeholder="Task Title" 
                      className="w-full bg-transparent border-none font-bold p-0 focus:ring-0 text-slate-800 dark:text-white"
                      value={task.title}
                      onChange={e => handleTaskChange(task.id, 'title', e.target.value)}
                    />
                    <textarea 
                      placeholder="Description (optional)"
                      rows={1}
                      className="w-full bg-transparent border-none text-xs p-0 focus:ring-0 text-slate-500 resize-none"
                      value={task.description}
                      onChange={e => handleTaskChange(task.id, 'description', e.target.value)}
                    />
                  </div>
                  <div className="md:col-span-3">
                    <select 
                      className="w-full bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg text-xs"
                      value={task.status}
                      onChange={e => handleTaskChange(task.id, 'status', e.target.value as TaskStatus)}
                    >
                      <option>Completed</option>
                      <option>In Progress</option>
                      <option>Blocked</option>
                    </select>
                  </div>
                  <div className="md:col-span-3">
                    <input 
                      placeholder="Time (e.g. 1h)" 
                      className="w-full bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg text-xs"
                      value={task.timeSpent}
                      onChange={e => handleTaskChange(task.id, 'timeSpent', e.target.value)}
                    />
                  </div>
                  <div className="md:col-span-1 flex justify-end">
                    <button onClick={() => removeTask(task.id)} className="text-slate-300 hover:text-red-500 transition-colors">
                      <span className="material-symbols-outlined">delete</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Multi-line Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2">
              <span className="material-symbols-outlined text-emerald-500 text-sm">emoji_events</span>
              Key Achievements
            </label>
            <textarea 
              rows={4}
              placeholder="e.g. Completed API integration for user dashboard"
              className="w-full rounded-2xl border-slate-200 dark:border-slate-700 dark:bg-slate-900 focus:ring-primary focus:border-primary p-4 text-sm"
              value={localLog.achievements}
              onChange={e => setLocalLog({...localLog, achievements: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2">
              <span className="material-symbols-outlined text-amber-500 text-sm">warning</span>
              Challenges / Blockers
            </label>
            <textarea 
              rows={4}
              placeholder="e.g. Waiting on design confirmation from product team"
              className="w-full rounded-2xl border-slate-200 dark:border-slate-700 dark:bg-slate-900 focus:ring-primary focus:border-primary p-4 text-sm"
              value={localLog.challenges}
              onChange={e => setLocalLog({...localLog, challenges: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2">
              <span className="material-symbols-outlined text-blue-500 text-sm">upcoming</span>
              Plans for Next Day
            </label>
            <textarea 
              rows={4}
              placeholder="e.g. Start testing payment workflow"
              className="w-full rounded-2xl border-slate-200 dark:border-slate-700 dark:bg-slate-900 focus:ring-primary focus:border-primary p-4 text-sm"
              value={localLog.plans}
              onChange={e => setLocalLog({...localLog, plans: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2">
              <span className="material-symbols-outlined text-slate-400 text-sm">notes</span>
              Optional Notes
            </label>
            <textarea 
              rows={4}
              placeholder="Any other details..."
              className="w-full rounded-2xl border-slate-200 dark:border-slate-700 dark:bg-slate-900 focus:ring-primary focus:border-primary p-4 text-sm"
              value={localLog.notes}
              onChange={e => setLocalLog({...localLog, notes: e.target.value})}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogEditor;
