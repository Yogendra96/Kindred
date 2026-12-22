import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { kindredMmkvStorage } from '../storage/mmkvStorage';

export interface UserPreferences {
  theme: 'light' | 'dark' | 'system' | 'highContrast';
  notifications: boolean;
  locationSharing: boolean;
  pushEnabled: boolean;
  emailEnabled: boolean;
  weeklyReports: boolean;
  weeklyReport?: boolean;
  consentAccepted: boolean;
  privateProfile?: boolean;
  analytics?: boolean;
  locationTracking?: boolean;
  ecoChargingScreen?: boolean;
  units?: 'metric' | 'imperial';
  language?: 'en' | 'hi' | 'es';
}

export interface DailyCarbonLog {
  date: string;
  total: number;
  transportation: number;
  food: number;
  energy: number;
  waste: number;
  actionsCount: number;
}

const getTodayKey = (): string => new Date().toISOString().slice(0, 10);

const createEmptyDailyLog = (date = getTodayKey()): DailyCarbonLog => ({
  date,
  total: 0,
  transportation: 0,
  food: 0,
  energy: 0,
  waste: 0,
  actionsCount: 0,
});

interface AppState {
  preferences: UserPreferences;
  dailyCarbonLog: DailyCarbonLog;
  updatePreferences: (prefs: Partial<UserPreferences>) => void;
  logCarbonActivity: (type: string, amount: number) => void;
  undoCarbonActivity: (type: string, amount: number) => void;
  resetPreferences: () => void;
}

const defaultPreferences: UserPreferences = {
  theme: 'dark',
  notifications: true,
  locationSharing: true,
  pushEnabled: true,
  emailEnabled: true,
  weeklyReports: true,
  consentAccepted: false,
};

export const useAppStore = create<AppState>()(
  persist(
    set => ({
      preferences: defaultPreferences,
      dailyCarbonLog: createEmptyDailyLog(),
      updatePreferences: prefs =>
        set(state => ({
          preferences: { ...state.preferences, ...prefs },
        })),
      logCarbonActivity: (type, amount) =>
        set(state => {
          const today = getTodayKey();
          const current =
            state.dailyCarbonLog?.date === today
              ? state.dailyCarbonLog
              : createEmptyDailyLog(today);
          const key =
            type === 'transportation' || type === 'food' || type === 'energy' || type === 'waste'
              ? type
              : null;
          return {
            dailyCarbonLog: {
              ...current,
              date: today,
              total: Number((current.total + amount).toFixed(2)),
              ...(key ? { [key]: Number((current[key] + amount).toFixed(2)) } : {}),
              actionsCount: current.actionsCount + 1,
            },
          };
        }),
      undoCarbonActivity: (type, amount) =>
        set(state => {
          const today = getTodayKey();
          if (state.dailyCarbonLog?.date !== today) {
            return state;
          }
          const current = state.dailyCarbonLog;
          const key =
            type === 'transportation' || type === 'food' || type === 'energy' || type === 'waste'
              ? type
              : null;
          return {
            dailyCarbonLog: {
              ...current,
              total: Number(Math.max(0, current.total - amount).toFixed(2)),
              ...(key ? { [key]: Number(Math.max(0, current[key] - amount).toFixed(2)) } : {}),
              actionsCount: Math.max(0, current.actionsCount - 1),
            },
          };
        }),
      resetPreferences: () => set({ preferences: defaultPreferences }),
    }),
    {
      name: 'kindred-app-storage',
      storage: createJSONStorage(() => kindredMmkvStorage),
    },
  ),
);
