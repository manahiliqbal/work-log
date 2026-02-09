
import React, { useMemo } from 'react';
import { WorkLog, UserSettings } from '../types';
import { format, parseISO, startOfMonth, endOfMonth, isWithinInterval } from 'date-fns';

interface ReportsProps {
  logs: WorkLog[];
  settings: UserSettings;
  onViewReport: (id: string) => void;
}

const Reports: React.FC<ReportsProps> = ({ logs, settings, onViewReport }) => {
  const stats = useMemo(() => {
    const totalTasks = logs.reduce((acc, log) => acc + log.tasks.length, 0);
    const completedTasks = logs.reduce((acc, log) => acc + log.tasks.filter(t => t.status === 'Completed').length, 0);
    const blockedTasks = logs.reduce((acc, log) => acc + log.tasks.filter(t => t.status === 'Blocked').length, 0);
    
    // Calculate total hours (approximate from strings like "1h 30m")
    const totalMinutes = logs.reduce((acc, log) => {
      return acc + log.tasks.reduce((taskAcc, t) => {
        const match = t.timeSpent.match(/(\d+)h\s*(\d*)m|(\d+)m|(\d+)h/);
        if (!match) return taskAcc;
        let mins = 0;
        if (match[1]) mins += parseInt(match[1]) * 60 + (match[2] ? parseInt(match[2]) : 0);
        else if (match[3]) mins += parseInt(match[3]);
        else if (match[4]) mins += parseInt(match[4]) * 60;
        return taskAcc + mins;
      }, 0);
    }, 0);

    // Group tasks by category
    const categoryDist: Record<string, number> = {};
    logs.forEach(log => {
      log.tasks.forEach(t => {
        categoryDist[t.category] = (categoryDist[t.category] || 0) + 1;
      });
    });

    return {
      totalTasks,
      completedTasks,
      blockedTasks,
      totalHours: (totalMinutes / 60).toFixed(1),
      categoryDist: Object.entries(categoryDist).sort((a, b) => b[1] - a[1])
    };
  }, [logs]);

  const completionRate = stats.totalTasks > 0 
    ? Math.round((stats.completedTasks / stats.totalTasks) * 100) 
    : 0;

  return (
    <div className="animate-in fade-in duration-500 space-y-10">
      <div>
        <h2 className="text-3xl font-black tracking-tight">Productivity Insights</h2>
        <p className="mt-2 text-slate-500 dark:text-slate-400">Aggregated performance data from your {logs.length} logged days.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm">
          <div className="text-primary bg-primary/10 w-10 h-10 rounded-lg flex items-center justify-center mb-4">
            <span className="material-symbols-outlined">timer</span>
          </div>
          <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Lifetime Hours</p>
          <h4 className="text-2xl font-black mt-1">{stats.totalHours} <span className="text-sm font-normal text-slate-400 italic">hrs</span></h4>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm">
          <div className="text-emerald-500 bg-emerald-500/10 w-10 h-10 rounded-lg flex items-center justify-center mb-4">
            <span className="material-symbols-outlined">task_alt</span>
          </div>
          <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Completion Rate</p>
          <h4 className="text-2xl font-black mt-1">{completionRate}%</h4>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm">
          <div className="text-amber-500 bg-amber-500/10 w-10 h-10 rounded-lg flex items-center justify-center mb-4">
            <span className="material-symbols-outlined">block</span>
          </div>
          <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Active Blockers</p>
          <h4 className="text-2xl font-black mt-1">{stats.blockedTasks}</h4>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm">
          <div className="text-blue-500 bg-blue-500/10 w-10 h-10 rounded-lg flex items-center justify-center mb-4">
            <span className="material-symbols-outlined">list_alt</span>
          </div>
          <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Total Activities</p>
          <h4 className="text-2xl font-black mt-1">{stats.totalTasks}</h4>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">pie_chart</span>
            Effort Distribution
          </h3>
          <div className="space-y-4">
            {stats.categoryDist.length === 0 ? (
              <p className="text-slate-400 text-sm italic">No data available.</p>
            ) : (
              stats.categoryDist.map(([cat, count]) => {
                const percent = Math.round((count / stats.totalTasks) * 100);
                return (
                  <div key={cat} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold uppercase tracking-tighter">
                      <span className="text-slate-600 dark:text-slate-400">{cat}</span>
                      <span className="text-primary">{percent}%</span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full transition-all duration-1000" style={{ width: `${percent}%` }}></div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
          <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
            <h3 className="font-bold text-lg flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">article</span>
              Report Archive
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 dark:bg-slate-800/50 text-[10px] font-black uppercase text-slate-400 tracking-widest border-b border-slate-100 dark:border-slate-800">
                <tr>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Top Achievement</th>
                  <th className="px-6 py-4 text-center">Status</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {logs.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-6 py-12 text-center text-slate-400 text-sm italic">No reports found.</td>
                  </tr>
                ) : (
                  logs.slice(0, 10).map(log => (
                    <tr key={log.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors group">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm font-bold text-slate-900 dark:text-white">{format(parseISO(log.date), 'MMM dd, yyyy')}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 max-w-[200px]">
                          {log.achievements || log.tasks[0]?.title || 'No details provided'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                         <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${log.generatedReport ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-400'}`}>
                           {log.generatedReport ? 'Generated' : 'Draft'}
                         </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button 
                          onClick={() => onViewReport(log.id)}
                          className="text-xs font-bold text-primary hover:underline opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          View Report
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
