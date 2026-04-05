import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { WorkoutConfig, TimerState, WorkoutRecord } from '@/types';
import { WORKOUT_PRESETS } from '@/config/presets';
import { v4 as uuidv4 } from 'uuid';

interface AudioPreferences {
  voiceEnabled: boolean;
  beepVolume: number;
  voiceVolume: number;
  masterMuted: boolean;
  vibrationEnabled: boolean;
  wakeLockEnabled: boolean;
}

interface TimerStore {
  // Timer state
  timerState: TimerState;
  setTimerState: (state: Partial<TimerState>) => void;

  // Workout config
  workoutConfig: WorkoutConfig;
  setWorkoutConfig: (config: Partial<WorkoutConfig>) => void;
  applyPreset: (presetId: string) => void;

  // Audio preferences
  audioPrefs: AudioPreferences;
  setAudioPrefs: (prefs: Partial<AudioPreferences>) => void;

  // Workout history
  workoutHistory: WorkoutRecord[];
  addWorkoutRecord: (record: Omit<WorkoutRecord, 'id' | 'date'>) => void;
  clearHistory: () => void;

  // View state
  currentView: 'setup' | 'timer' | 'history';
  setCurrentView: (view: 'setup' | 'timer' | 'history') => void;
}

const DEFAULT_CONFIG: WorkoutConfig = {
  id: 'custom',
  name: 'Custom',
  warmupDuration: 10,
  workDuration: 40,
  restDuration: 20,
  sets: 8,
  rounds: 1,
  cooldownDuration: 10,
  restBetweenRounds: 60,
};

export const useTimerStore = create<TimerStore>()(
  persist(
    (set, get) => ({
      timerState: {
        status: 'idle',
        currentSet: 0,
        currentRound: 0,
        totalSets: 0,
        totalRounds: 0,
        timeRemaining: 0,
        totalTimeElapsed: 0,
        totalWorkoutTime: 0,
        isPaused: false,
      },
      setTimerState: (state) => set((s) => ({ timerState: { ...s.timerState, ...state } })),

      workoutConfig: DEFAULT_CONFIG,
      setWorkoutConfig: (config) =>
        set((s) => ({ workoutConfig: { ...s.workoutConfig, ...config } })),
      applyPreset: (presetId) => {
        const preset = WORKOUT_PRESETS.find((p) => p.id === presetId);
        if (preset) {
          set({
            workoutConfig: {
              ...preset.config,
              id: preset.id,
              name: preset.name,
            },
          });
        }
      },

      audioPrefs: {
        voiceEnabled: true,
        beepVolume: 0.8,
        voiceVolume: 1.0,
        masterMuted: false,
        vibrationEnabled: true,
        wakeLockEnabled: true,
      },
      setAudioPrefs: (prefs) =>
        set((s) => ({ audioPrefs: { ...s.audioPrefs, ...prefs } })),

      workoutHistory: [],
      addWorkoutRecord: (record) =>
        set((s) => ({
          workoutHistory: [
            { ...record, id: uuidv4(), date: new Date().toISOString() },
            ...s.workoutHistory,
          ].slice(0, 100), // Keep last 100
        })),
      clearHistory: () => set({ workoutHistory: [] }),

      currentView: 'setup',
      setCurrentView: (view) => set({ currentView: view }),
    }),
    {
      name: 'paceforge-storage',
      partialize: (state) => ({
        workoutConfig: state.workoutConfig,
        audioPrefs: state.audioPrefs,
        workoutHistory: state.workoutHistory,
      }),
    }
  )
);
