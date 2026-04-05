'use client';

import { WORKOUT_PRESETS } from '@/config/presets';
import { GlassCard } from '@/components/ui/GlassCard';
import { useTimerStore } from '@/stores/timerStore';
import { cn } from '@/lib/utils';

export function PresetSelector() {
  const { workoutConfig, applyPreset } = useTimerStore();

  return (
    <div className="w-full overflow-x-auto pb-2 scrollbar-none">
      <div className="flex gap-3 px-1 min-w-max">
        {WORKOUT_PRESETS.map((preset) => {
          const isSelected = workoutConfig.id === preset.id;
          return (
            <button
              key={preset.id}
              onClick={() => applyPreset(preset.id)}
              className={cn(
                'flex-shrink-0 w-36 rounded-xl border p-3 text-left transition-all duration-200',
                'bg-forge-surface/60 backdrop-blur-sm',
                isSelected
                  ? 'border-forge-cyan/60 shadow-[0_0_20px_rgba(0,240,255,0.15)]'
                  : 'border-white/5 hover:border-white/20'
              )}
            >
              <span className="text-2xl">{preset.icon}</span>
              <p className={cn(
                'font-orbitron text-sm font-semibold mt-1',
                isSelected ? 'text-forge-cyan' : 'text-white/80'
              )}>
                {preset.name}
              </p>
              <p className="text-[10px] text-white/40 mt-0.5 line-clamp-2 font-inter">
                {preset.description}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
