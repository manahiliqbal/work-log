
export type TaskStatus = 'Completed' | 'In Progress' | 'Blocked';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  category: string;
  timeSpent: string; // e.g., "1h 30m"
  timestamp: string;
}

export interface WorkLog {
  id: string;
  date: string;
  tasks: Task[];
  achievements: string;
  challenges: string;
  plans: string;
  notes: string;
  generatedReport?: string;
}

export interface UserSettings {
  fullName: string;
  professionalRole: string;
  defaultTone: 'Neutral' | 'Corporate';
  customCategories: string[];
}

export enum AppView {
  DASHBOARD = 'DASHBOARD',
  HISTORY = 'HISTORY',
  REPORTS = 'REPORTS',
  SETTINGS = 'SETTINGS',
  LOG_EDITOR = 'LOG_EDITOR',
  REPORT_PREVIEW = 'REPORT_PREVIEW'
}
