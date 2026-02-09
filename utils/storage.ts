
import { WorkLog, UserSettings } from '../types';

const LOGS_KEY = 'worklog_pro_logs';
const SETTINGS_KEY = 'worklog_pro_settings';

export const saveLogs = (logs: WorkLog[]) => {
  localStorage.setItem(LOGS_KEY, JSON.stringify(logs));
};

export const getLogs = (): WorkLog[] => {
  const data = localStorage.getItem(LOGS_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveSettings = (settings: UserSettings) => {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
};

export const getSettings = (): UserSettings => {
  const data = localStorage.getItem(SETTINGS_KEY);
  return data ? JSON.parse(data) : {
    fullName: 'Alex Rivera',
    professionalRole: 'Senior Product Designer',
    defaultTone: 'Corporate',
    customCategories: ['Development', 'Meetings', 'Design', 'Admin', 'Deep Work']
  };
};
