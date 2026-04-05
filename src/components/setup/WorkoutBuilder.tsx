'use client';

import { useTimerStore } from '@/stores/timerStore';
import { formatTime, calculateTotalTime } from '@/lib/utils';
import { GlassCard } from '@/components/ui/GlassCard';
import { cn } from '@/lib/utils';

interface SliderFieldProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  formatValue?: (v: number) => string;
  onChange: (v: number) => void;
}

function SliderField({ label, value, min, max, step = 1, formatValue, onChange }: SliderFieldProps) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <label className="text-xs font-inter text-white/50 uppercase tracking-wider">{label}</label>
        <span className="font-orbitron text-sm text-forge-cyan font-semibold tabular-nums">
          {formatValue ? formatValue(value) : value}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer
          [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4
          [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-forge-cyan
          [&::-webkit-slider-thumb]:shadow-[0_0_10px_rgba(0,240,255,0.5)]"
      />
    </div>
  );
}

export function WorkoutBuilder() {
  const { workoutConfig, setWorkoutConfig } = useTimerStore();
  const totalTime = calculateTotalTime(workoutConfig);

  return (
    <div className="space-y-4">
      <GlassCard>
        <div className="space-y-5">
          <SliderField
            label="Work Duration"
            value={workoutConfig.workDuration}
            min={5}
            max={300}
            step={5}
            formatValue={(v) => formatTime(v)}
            onChange={(v) => setWorkoutConfig({ workDuration: v })}
          />
          <SliderField
            label="Rest Duration"
            value={workoutConfig.restDuration}
            min={5}
            max={180}
            step={5}
            formatValue={(v) => formatTime(v)}
            onChange={(v) => setWorkoutConfig({ restDuration: v })}
          />
          <SliderField
            label="Sets"
            value={workoutConfig.sets}
            min={1}
            max={50}
            onChange={(v) => setWorkoutConfig({ sets: v })}
          />
          <SliderField
            label="Rounds"
            value={workoutConfig.rounds}
            min={1}
            max={10}
            onChange={(v) => setWorkoutConfig({ rounds: v })}
          />
          {workoutConfig.rounds > 1 && (
            <SliderField
              label="Rest Between Rounds"
              value={workoutConfig.restBetweenRounds}
              min={0}
              max={300}
              step={5}
              formatValue={(v) => formatTime(v)}
              onChange={(v) => setWorkoutConfig({ restBetweenRounds: v })}
            />
          )}
          <SliderField
            label="Warmup"
            value={workoutConfig.warmupDuration}
            min={0}
            max={120}
            step={5}
            formatValue={(v) => v === 0 ? 'OFF' : formatTime(v)}
            onChange={(v) => setWorkoutConfig({ warmupDuration: v })}
          />
          <SliderField
            label="Cooldown"
            value={workoutConfig.cooldownDuration}
            min={0}
            max={120}
            step={5}
            formatValue={(v) => v === 0 ? 'OFF' : formatTime(v)}
            onChange={(v) => setWorkoutConfig({ cooldownDuration: v })}
          />
        </div>
      </GlassCard>

      {/* Summary */}
      <GlassCard glowColor="cyan">
        <div className="text-center">
          <p className="text-xs font-inter text-white/40 uppercase tracking-wider">Total Workout</p>
          <p className="font-orbitron text-2xl text-forge-cyan font-bold mt-1">
            {formatTime(totalTime)}
          </p>
          <p className="text-xs text-white/30 mt-1 font-inter">
            {workoutConfig.sets} sets &times; {workoutConfig.rounds} round{workoutConfig.rounds > 1 ? 's' : ''}
          </p>
        </div>
      </GlassCard>
    </div>
  );
}
