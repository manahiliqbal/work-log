
import React, { useState } from 'react';
import { WorkLog } from '../types';
import { format, parseISO } from 'date-fns';

interface HistoryProps {
  logs: WorkLog[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onPreview: (id: string) => void;
}

const History: React.FC<HistoryProps> = ({ logs, onEdit, onDelete, onPreview }) => {
  const [search, setSearch] = useState('');

  const filteredLogs = logs.filter(l => 
    l.date.includes(search) || 
    l.tasks.some(t => t.title.toLowerCase().includes(search.toLowerCase())) ||
    l.achievements.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="animate-in fade-in duration-500">
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black tracking-tight">Work Log History</h2>
          <p className="mt-2 text-slate-500 dark:text-slate-400">Review and manage your daily professional accomplishments.</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">search</span>
            <input 
              className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary focus:border-primary transition-all w-full md:w-64" 
              placeholder="Search logs..." 
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <button className="flex items-center gap-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
            <span className="material-symbols-outlined text-sm">filter_list</span>
            Filter
          </button>
        </div>
      </div>

      <div className="space-y-6">
        {filteredLogs.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 border border-dashed border-slate-300 p-12 text-center rounded-xl">
            <span className="material-symbols-outlined text-5xl text-slate-200 mb-4">folder_open</span>
            <p className="text-slate-400 font-medium">No logs found matching your criteria.</p>
          </div>
        ) : (
          filteredLogs.map(log => (
            <div key={log.id} className="group relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-6 transition-all hover:shadow-lg hover:border-primary/50">
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                <div className="flex md:flex-col md:items-center min-w-[100px] text-center gap-2 md:gap-0">
                  <span className="text-xs font-bold uppercase text-slate-400">{format(parseISO(log.date), 'EEE')}</span>
                  <span className="text-2xl font-black text-slate-900 dark:text-white">{format(parseISO(log.date), 'dd')}</span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{format(parseISO(log.date), 'MMM yyyy')}</span>
                </div>
                
                <div className="flex-1 space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">
                        Daily Log — {format(parseISO(log.date), 'MMMM do')}
                      </h3>
                      <div className="mt-1 flex flex-wrap gap-2">
                        <span className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                          {log.tasks.length} Tasks
                        </span>
                        {log.tasks.slice(0, 2).map(t => (
                          <span key={t.id} className="bg-slate-50 dark:bg-slate-800 text-slate-500 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                            {t.category}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <button 
                        onClick={() => onPreview(log.id)}
                        className="text-primary font-bold text-sm hover:underline"
                      >
                        View Report
                      </button>
                    </div>
                  </div>
                  
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl line-clamp-2">
                    {log.achievements || log.tasks[0]?.title || 'No detailed info provided for this day.'}
                  </p>
                  
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-1 text-xs font-bold text-slate-500">
                      <span className="material-symbols-outlined text-sm">schedule</span>
                      Total: {log.tasks.length} activities
                    </div>
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => onEdit(log.id)} className="p-2 text-slate-400 hover:text-primary transition-colors" title="Edit">
                        <span className="material-symbols-outlined text-lg">edit</span>
                      </button>
                      <button onClick={() => onDelete(log.id)} className="p-2 text-slate-400 hover:text-red-500 transition-colors" title="Delete">
                        <span className="material-symbols-outlined text-lg">delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default History;
