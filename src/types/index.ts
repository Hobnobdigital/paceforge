export interface WorkoutConfig {
  id: string;
  name: string;
  warmupDuration: number;
  workDuration: number;
  restDuration: number;
  sets: number;
  rounds: number;
  cooldownDuration: number;
  restBetweenRounds: number;
}

export interface TimerState {
  status: 'idle' | 'warmup' | 'countdown' | 'work' | 'rest' | 'rest-between-rounds' | 'cooldown' | 'complete';
  currentSet: number;
  currentRound: number;
  totalSets: number;
  totalRounds: number;
  timeRemaining: number;
  totalTimeElapsed: number;
  totalWorkoutTime: number;
  isPaused: boolean;
}

export interface AudioClip {
  id: string;
  category: 'countdown' | 'start' | 'rest' | 'complete' | 'warning';
  path: string;
  text: string;
}

export interface WorkoutPreset {
  id: string;
  name: string;
  description: string;
  icon: string;
  config: Omit<WorkoutConfig, 'id' | 'name'>;
}

export interface WorkoutRecord {
  id: string;
  date: string;
  config: WorkoutConfig;
  completedSets: number;
  totalDuration: number;
  completed: boolean;
}

export type TimerPhase = TimerState['status'];
