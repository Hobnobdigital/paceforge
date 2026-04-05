'use client';

import { cn } from '@/lib/utils';

interface ProgressBarProps {
  progress: number;
  status: string;
}

export function ProgressBar({ progress, status }: ProgressBarProps) {
  const colorMap: Record<string, string> = {
    work: 'bg-forge-cyan',
    warmup: 'bg-forge-cyan',
    rest: 'bg-forge-orange',
    'rest-between-rounds': 'bg-forge-orange',
    cooldown: 'bg-forge-green',
    complete: 'bg-forge-green',
    idle: 'bg-forge-cyan',
  };

  const barColor = colorMap[status] || 'bg-forge-cyan';
  const pct = Math.min(100, Math.max(0, progress * 100));

  return (
    <div className="w-full max-w-xs mx-auto mt-4">
      <div className="flex justify-between text-[10px] font-inter text-white/40 mb-1">
        <span>PROGRESS</span>
        <span>{Math.round(pct)}%</span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <div
          className={cn('h-full rounded-full transition-all duration-300', barColor)}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
