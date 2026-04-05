'use client';

import { useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, ChevronLeft, History } from 'lucide-react';
import { useTimerStore } from '@/stores/timerStore';
import { useTimer } from '@/hooks/useTimer';
import { useWakeLock } from '@/hooks/useWakeLock';
import { ParticleBackground } from '@/components/ui/ParticleBackground';
import { NeonButton } from '@/components/ui/NeonButton';
import { TimerRing } from '@/components/timer/TimerRing';
import { TimerDisplay } from '@/components/timer/TimerDisplay';
import { TimerControls } from '@/components/timer/TimerControls';
import { IntervalIndicator } from '@/components/timer/IntervalIndicator';
import { ProgressBar } from '@/components/timer/ProgressBar';
import { PresetSelector } from '@/components/setup/PresetSelector';
import { WorkoutBuilder } from '@/components/setup/WorkoutBuilder';
import { VoiceToggle } from '@/components/audio/VoiceToggle';
import { VolumeControl } from '@/components/audio/VolumeControl';
import { WorkoutHistory } from '@/components/stats/WorkoutHistory';
import { InstallPrompt } from '@/components/pwa/InstallPrompt';
import { formatTime } from '@/lib/utils';

export default function Home() {
  const {
    currentView,
    setCurrentView,
    workoutConfig,
    timerState,
    addWorkoutRecord,
  } = useTimerStore();

  const { startWorkout, pause, resume, reset, skip } = useTimer();
  useWakeLock();

  const isActive =
    timerState.status !== 'idle' && timerState.status !== 'complete';

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (currentView !== 'timer') return;
      switch (e.key) {
        case ' ':
          e.preventDefault();
          timerState.isPaused ? resume() : pause();
          break;
        case 's':
        case 'S':
          skip();
          break;
        case 'r':
        case 'R':
          handleReset();
          break;
        case 'm':
        case 'M':
          useTimerStore.getState().setAudioPrefs({
            masterMuted: !useTimerStore.getState().audioPrefs.masterMuted,
          });
          break;
        case 'Escape':
          handleReset();
          setCurrentView('setup');
          break;
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  });

  const handleStart = useCallback(() => {
    startWorkout(workoutConfig);
    setCurrentView('timer');
  }, [startWorkout, workoutConfig, setCurrentView]);

  const handleReset = useCallback(() => {
    // Save record before resetting
    if (timerState.totalTimeElapsed > 0) {
      addWorkoutRecord({
        config: workoutConfig,
        completedSets: timerState.currentSet,
        totalDuration: Math.floor(timerState.totalTimeElapsed),
        completed: timerState.status === 'complete',
      });
    }
    reset();
    setCurrentView('setup');
  }, [
    timerState,
    workoutConfig,
    addWorkoutRecord,
    reset,
    setCurrentView,
  ]);

  // Calculate progress for ring
  const getPhaseDuration = () => {
    switch (timerState.status) {
      case 'warmup':
        return workoutConfig.warmupDuration;
      case 'work':
        return workoutConfig.workDuration;
      case 'rest':
        return workoutConfig.restDuration;
      case 'rest-between-rounds':
        return workoutConfig.restBetweenRounds;
      case 'cooldown':
        return workoutConfig.cooldownDuration;
      default:
        return 1;
    }
  };

  const ringProgress = isActive
    ? timerState.timeRemaining / getPhaseDuration()
    : timerState.status === 'complete'
      ? 1
      : 0;

  const overallProgress =
    timerState.totalWorkoutTime > 0
      ? timerState.totalTimeElapsed / timerState.totalWorkoutTime
      : 0;

  // What's next?
  const getNextPhase = () => {
    const { status, currentSet, totalSets, currentRound, totalRounds } =
      timerState;
    if (status === 'warmup')
      return `WORK \u2022 ${formatTime(workoutConfig.workDuration)}`;
    if (status === 'work') {
      if (currentSet < totalSets)
        return `REST \u2022 ${formatTime(workoutConfig.restDuration)}`;
      if (currentRound < totalRounds)
        return `ROUND REST \u2022 ${formatTime(workoutConfig.restBetweenRounds)}`;
      if (workoutConfig.cooldownDuration > 0)
        return `COOLDOWN \u2022 ${formatTime(workoutConfig.cooldownDuration)}`;
      return 'FINISH';
    }
    if (status === 'rest' || status === 'rest-between-rounds')
      return `WORK \u2022 ${formatTime(workoutConfig.workDuration)}`;
    if (status === 'cooldown') return 'FINISH';
    return '';
  };

  return (
    <div className="relative min-h-dvh flex flex-col overflow-hidden">
      <ParticleBackground />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          {currentView !== 'setup' && (
            <button
              onClick={() => {
                if (isActive) handleReset();
                setCurrentView('setup');
              }}
              className="text-white/50 hover:text-white p-1"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}
          <h1 className="font-orbitron text-sm font-bold tracking-[0.2em] text-forge-cyan">
            PACEFORGE
          </h1>
        </div>
        <div className="flex items-center gap-1">
          <VoiceToggle />
          <button
            onClick={() =>
              setCurrentView(currentView === 'history' ? 'setup' : 'history')
            }
            className="p-2 text-white/50 hover:text-white"
          >
            <History className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 pb-6">
        <AnimatePresence mode="wait">
          {/* SETUP VIEW */}
          {currentView === 'setup' && (
            <motion.div
              key="setup"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full max-w-md space-y-6"
            >
              <div>
                <h2 className="font-orbitron text-xs text-white/40 tracking-widest uppercase mb-3">
                  Select Preset
                </h2>
                <PresetSelector />
              </div>

              <div>
                <h2 className="font-orbitron text-xs text-white/40 tracking-widest uppercase mb-3">
                  Customize
                </h2>
                <WorkoutBuilder />
              </div>

              <VolumeControl />

              <div className="pt-2">
                <NeonButton
                  variant="cyan"
                  size="lg"
                  pulse
                  onClick={handleStart}
                  className="w-full text-center"
                >
                  START WORKOUT
                </NeonButton>
              </div>
            </motion.div>
          )}

          {/* TIMER VIEW */}
          {currentView === 'timer' && (
            <motion.div
              key="timer"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col items-center w-full"
            >
              <IntervalIndicator
                currentSet={timerState.currentSet}
                totalSets={timerState.totalSets}
                currentRound={timerState.currentRound}
                totalRounds={timerState.totalRounds}
                status={timerState.status}
              />

              {/* Timer Ring + Display */}
              <div className="relative flex items-center justify-center">
                <TimerRing
                  progress={ringProgress}
                  status={timerState.status}
                  size={280}
                />
                <TimerDisplay
                  timeRemaining={timerState.timeRemaining}
                  status={timerState.status}
                />
              </div>

              {/* Overall progress */}
              <ProgressBar
                progress={overallProgress}
                status={timerState.status}
              />

              {/* Controls */}
              <TimerControls
                isPaused={timerState.isPaused}
                isActive={isActive}
                onPause={pause}
                onResume={resume}
                onSkip={skip}
                onReset={handleReset}
              />

              {/* Next phase preview */}
              {isActive && (
                <p className="text-xs text-white/30 font-inter mt-4">
                  Next: {getNextPhase()}
                </p>
              )}

              {/* Complete state */}
              {timerState.status === 'complete' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center mt-8 space-y-4"
                >
                  <h2 className="font-orbitron text-2xl text-forge-green font-bold">
                    WORKOUT COMPLETE
                  </h2>
                  <p className="text-sm text-white/50 font-inter">
                    Total time: {formatTime(timerState.totalTimeElapsed)}
                  </p>
                  <NeonButton
                    variant="green"
                    size="lg"
                    onClick={handleReset}
                  >
                    DONE
                  </NeonButton>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* HISTORY VIEW */}
          {currentView === 'history' && (
            <motion.div
              key="history"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="w-full max-w-md"
            >
              <h2 className="font-orbitron text-xs text-white/40 tracking-widest uppercase mb-4">
                Workout History
              </h2>
              <WorkoutHistory />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <InstallPrompt />
    </div>
  );
}
