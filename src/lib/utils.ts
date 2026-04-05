import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTime(seconds: number, showMs = false): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  const ms = Math.floor((seconds % 1) * 10);
  const base = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  return showMs ? `${base}.${ms}` : base;
}

export function calculateTotalTime(config: {
  warmupDuration: number;
  workDuration: number;
  restDuration: number;
  sets: number;
  rounds: number;
  cooldownDuration: number;
  restBetweenRounds: number;
}): number {
  const roundTime = config.sets * (config.workDuration + config.restDuration);
  const totalRoundTime = roundTime * config.rounds;
  const restBetween = config.restBetweenRounds * Math.max(0, config.rounds - 1);
  return config.warmupDuration + totalRoundTime + restBetween + config.cooldownDuration;
}
