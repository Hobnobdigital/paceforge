'use client';

import { cn } from '@/lib/utils';

interface IntervalIndicatorProps {
  currentSet: number;
  totalSets: number;
  currentRound: number;
  totalRounds: number;
  status: string;
}

export function IntervalIndicator({
  currentSet,
  totalSets,
  currentRound,
  totalRounds,
  status,
}: IntervalIndicatorProps) {
  const isIdle = status === 'idle' || status === 'complete';
  if (isIdle) return null;

  return (
    <div className="text-center mb-4">
      <div className="text-xs font-inter text-white/50 tracking-widest uppercase mb-1">
        {totalRounds > 1 && (
          <span>Round {currentRound}/{totalRounds} &bull; </span>
        )}
        <span>Set {currentSet}/{totalSets}</span>
      </div>
    </div>
  );
}
