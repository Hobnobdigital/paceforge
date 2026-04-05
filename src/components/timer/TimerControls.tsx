'use client';

import { NeonButton } from '@/components/ui/NeonButton';
import { Pause, Play, SkipForward, RotateCcw } from 'lucide-react';

interface TimerControlsProps {
  isPaused: boolean;
  isActive: boolean;
  onPause: () => void;
  onResume: () => void;
  onSkip: () => void;
  onReset: () => void;
}

export function TimerControls({
  isPaused,
  isActive,
  onPause,
  onResume,
  onSkip,
  onReset,
}: TimerControlsProps) {
  if (!isActive) return null;

  return (
    <div className="flex items-center gap-4 mt-6">
      <NeonButton variant="orange" size="md" onClick={onSkip}>
        <SkipForward className="w-5 h-5" />
      </NeonButton>

      <NeonButton
        variant="cyan"
        size="lg"
        onClick={isPaused ? onResume : onPause}
        pulse={isPaused}
      >
        {isPaused ? (
          <Play className="w-6 h-6" />
        ) : (
          <Pause className="w-6 h-6" />
        )}
      </NeonButton>

      <NeonButton variant="red" size="md" onClick={onReset}>
        <RotateCcw className="w-5 h-5" />
      </NeonButton>
    </div>
  );
}
