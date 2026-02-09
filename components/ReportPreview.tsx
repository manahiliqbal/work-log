
import React, { useState, useEffect } from 'react';
import { WorkLog, UserSettings } from '../types';
import { format, parseISO } from 'date-fns';
import { generateProfessionalReport } from '../services/geminiService';

interface ReportPreviewProps {
  log: WorkLog;
  settings: UserSettings;
  onEdit: () => void;
  onLogs: () => void;
}

const ReportPreview: React.FC<ReportPreviewProps> = ({ log, settings, onEdit, onLogs }) => {
  const [reportContent, setReportContent] = useState<string>(log.generatedReport || '');
  const [isGenerating, setIsGenerating] = useState(false);
  const [tone, setTone] = useState<'Neutral' | 'Corporate'>(settings.defaultTone);

  const generateReport = async () => {
    setIsGenerating(true);
    const content = await generateProfessionalReport(log, { ...settings, defaultTone: tone });
    setReportContent(content);
    setIsGenerating(false);
  };

  useEffect(() => {
    if (!reportContent) {
      generateReport();
    }
  }, [log]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(reportContent);
    alert('Report copied to clipboard!');
  };

  const downloadTxt = () => {
    const element = document.createElement("a");
    const file = new Blob([reportContent], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = `WorkLog_${log.date}.txt`;
    document.body.appendChild(element);
    element.click();
  };

  return (
    <div className="max-w-4xl mx-auto pb-20 animate-in fade-in duration-700">
      <div className="mb-8">
        <nav className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-4">
          <button onClick={onLogs} className="hover:text-primary">History</button>
          <span className="material-symbols-outlined text-xs">chevron_right</span>
          <span className="text-slate-900 dark:text-slate-200 font-medium">Daily Report Preview</span>
        </nav>
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight mb-2">Review Summary</h1>
            <p className="text-slate-500 dark:text-slate-400">Review your automated daily log before sharing it with your team.</p>
          </div>
          <div className="flex items-center gap-2 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400 px-3 py-1.5 rounded-full text-sm font-medium border border-emerald-100 dark:border-emerald-900/50">
            <span className="material-symbols-outlined text-sm">check_circle</span>
            Ready to share
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl shadow-purple-100/50 dark:shadow-none border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50/50 dark:bg-slate-800/30">
          <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Report Tone</span>
          <div className="flex bg-slate-200 dark:bg-slate-800 p-1 rounded-xl w-full sm:w-auto">
            <button 
              onClick={() => { setTone('Neutral'); generateReport(); }}
              className={`flex-1 sm:px-6 py-2 rounded-lg text-sm font-medium transition-all ${tone === 'Neutral' ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Neutral Mode
            </button>
            <button 
              onClick={() => { setTone('Corporate'); generateReport(); }}
              className={`flex-1 sm:px-6 py-2 rounded-lg text-sm font-medium transition-all ${tone === 'Corporate' ? 'bg-primary text-white shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Corporate Mode
            </button>
          </div>
        </div>

        <div className="p-8 md:p-12 min-h-[400px] relative">
          {isGenerating ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/60 dark:bg-slate-900/60 backdrop-blur-sm z-10">
              <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
              <p className="text-sm font-bold text-primary animate-pulse">Polishing your report with Gemini AI...</p>
            </div>
          ) : null}

          <div className="max-w-2xl mx-auto">
             <div className="pb-6 border-b border-slate-100 dark:border-slate-800 mb-8">
                <p className="text-sm text-primary font-bold uppercase tracking-widest mb-1">Daily Log</p>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{format(parseISO(log.date), 'EEEE, MMMM do, yyyy')}</h2>
                <p className="text-slate-500 text-sm mt-1">Author: {settings.fullName}</p>
              </div>
              <div className="prose dark:prose-invert max-w-none whitespace-pre-wrap text-slate-600 dark:text-slate-400">
                {reportContent || "No content generated yet."}
              </div>
          </div>
        </div>

        <div className="p-6 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <button 
              onClick={copyToClipboard}
              className="flex items-center gap-2 px-6 py-2.5 bg-primary hover:bg-primary-dark text-white font-semibold rounded-lg shadow-md shadow-primary/20 transition-all active:scale-95"
            >
              <span className="material-symbols-outlined text-xl">content_copy</span>
              Copy Report
            </button>
            <button 
              onClick={downloadTxt}
              className="flex items-center gap-2 px-6 py-2.5 border border-primary text-primary hover:bg-primary/10 font-semibold rounded-lg transition-all active:scale-95"
            >
              <span className="material-symbols-outlined text-xl">download</span>
              Download .txt
            </button>
            <button 
              onClick={onEdit}
              className="flex items-center gap-2 px-6 py-2.5 border border-slate-200 text-slate-500 hover:bg-slate-50 font-semibold rounded-lg transition-all active:scale-95"
            >
              <span className="material-symbols-outlined text-xl">edit</span>
              Edit Log
            </button>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            <span className="material-symbols-outlined text-sm">info</span>
            <span className="text-xs">Export follows Markdown formatting</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportPreview;
