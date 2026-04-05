'use client';

import { useEffect, useRef } from 'react';
import { useTimerStore } from '@/stores/timerStore';

export function useWakeLock() {
  const wakeLockRef = useRef<WakeLockSentinel | null>(null);
  const { timerState, audioPrefs } = useTimerStore();
  const isActive = timerState.status !== 'idle' && timerState.status !== 'complete' && !timerState.isPaused;

  useEffect(() => {
    if (!audioPrefs.wakeLockEnabled) return;
    if (!('wakeLock' in navigator)) return;

    const requestWakeLock = async () => {
      try {
        if (isActive && !wakeLockRef.current) {
          wakeLockRef.current = await navigator.wakeLock.request('screen');
        } else if (!isActive && wakeLockRef.current) {
          await wakeLockRef.current.release();
          wakeLockRef.current = null;
        }
      } catch {
        // Wake lock request failed
      }
    };

    requestWakeLock();

    return () => {
      wakeLockRef.current?.release();
      wakeLockRef.current = null;
    };
  }, [isActive, audioPrefs.wakeLockEnabled]);
}
