'use client';

import { useEffect, useRef, useCallback } from 'react';
import { TimerEngine } from '@/lib/timer-engine';
import { BeepSynthesizer } from '@/lib/beep-synth';
import { AudioManager } from '@/lib/audio-manager';
import { useTimerStore } from '@/stores/timerStore';
import type { WorkoutConfig } from '@/types';

export function useTimer() {
  const engineRef = useRef<TimerEngine | null>(null);
  const beepRef = useRef<BeepSynthesizer | null>(null);
  const audioRef = useRef<AudioManager | null>(null);
  const lastCountdownRef = useRef<number>(0);

  const { setTimerState, timerState, audioPrefs } = useTimerStore();

  // Initialize audio on first call
  useEffect(() => {
    beepRef.current = new BeepSynthesizer();
    audioRef.current = new AudioManager();
    engineRef.current = new TimerEngine();

    // Pre-load voice clips
    audioRef.current.preload();

    return () => {
      engineRef.current?.destroy();
      beepRef.current?.destroy();
      audioRef.current?.destroy();
    };
  }, []);

  // Sync audio preferences
  useEffect(() => {
    if (beepRef.current) {
      beepRef.current.volume = audioPrefs.masterMuted ? 0 : audioPrefs.beepVolume;
    }
    if (audioRef.current) {
      audioRef.current.volume = audioPrefs.masterMuted ? 0 : audioPrefs.voiceVolume;
      audioRef.current.enabled = audioPrefs.voiceEnabled && !audioPrefs.masterMuted;
    }
  }, [audioPrefs]);

  // Set up engine listeners
  useEffect(() => {
    const engine = engineRef.current;
    if (!engine) return;

    const unsubs: (() => void)[] = [];

    unsubs.push(engine.on('tick', (e) => {
      setTimerState(e.state);
    }));

    unsubs.push(engine.on('stateChange', (e) => {
      setTimerState(e.state);
      const { status } = e.state;
      const prev = e.previousStatus;

      if (status === 'work' && prev !== 'idle') {
        beepRef.current?.playGoHorn();
        setTimeout(() => {
          audioRef.current?.playRandomFromCategory('start');
        }, 200);
      }
      if (status === 'rest' && prev === 'work') {
        beepRef.current?.playRestSignal();
        audioRef.current?.playRandomFromCategory('rest');
      }
      if (status === 'rest-between-rounds' && prev === 'work') {
        beepRef.current?.playRestSignal();
        audioRef.current?.playRandomFromCategory('rest');
      }
    }));

    unsubs.push(engine.on('warning', (e) => {
      const tr = e.state.timeRemaining;
      beepRef.current?.playWarningPip();
      if (tr <= 10 && tr > 6) {
        audioRef.current?.play('ten_seconds');
      } else if (tr <= 5 && tr > 3) {
        audioRef.current?.play('five_seconds');
        // Check if last set
        if (e.state.currentSet === e.state.totalSets && e.state.currentRound === e.state.totalRounds) {
          setTimeout(() => audioRef.current?.play('last_set'), 1500);
        }
      }
    }));

    unsubs.push(engine.on('complete', () => {
      audioRef.current?.playRandomFromCategory('complete');
      if (audioPrefs.vibrationEnabled && navigator.vibrate) {
        navigator.vibrate(500);
      }
    }));

    // Countdown beeps during last 3 seconds of rest/warmup
    unsubs.push(engine.on('tick', (e) => {
      const { status, timeRemaining } = e.state;
      if (status === 'rest' || status === 'warmup' || status === 'rest-between-rounds') {
        const sec = Math.ceil(timeRemaining);
        if (sec <= 3 && sec >= 1 && sec !== lastCountdownRef.current && timeRemaining < sec + 0.1) {
          lastCountdownRef.current = sec;
          beepRef.current?.playCountdownBeep(sec);
          audioRef.current?.playCountdown(sec);
          if (audioPrefs.vibrationEnabled && navigator.vibrate) {
            navigator.vibrate(100);
          }
        }
      }
      if (timeRemaining > 3) {
        lastCountdownRef.current = 0;
      }
    }));

    return () => unsubs.forEach(fn => fn());
  }, [setTimerState, audioPrefs]);

  const startWorkout = useCallback((config: WorkoutConfig) => {
    engineRef.current?.start(config);
  }, []);

  const pause = useCallback(() => engineRef.current?.pause(), []);
  const resume = useCallback(() => engineRef.current?.resume(), []);
  const reset = useCallback(() => engineRef.current?.reset(), []);
  const skip = useCallback(() => engineRef.current?.skip(), []);

  return {
    timerState,
    startWorkout,
    pause,
    resume,
    reset,
    skip,
  };
}
