'use client';

import { useCallback } from 'react';
import { useTimerStore } from '@/stores/timerStore';

export function useVibration() {
  const { audioPrefs } = useTimerStore();

  const vibrate = useCallback((pattern: number | number[]) => {
    if (audioPrefs.vibrationEnabled && navigator.vibrate) {
      navigator.vibrate(pattern);
    }
  }, [audioPrefs.vibrationEnabled]);

  return {
    shortBuzz: () => vibrate(100),
    doubleBuzz: () => vibrate([100, 50, 100]),
    longBuzz: () => vibrate(500),
    triplePulse: () => vibrate([100, 50, 100, 50, 100]),
  };
}
