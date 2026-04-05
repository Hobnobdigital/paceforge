'use client';

import { cn } from '@/lib/utils';

interface PulseRingProps {
  color?: 'cyan' | 'orange' | 'red' | 'green';
  size?: number;
  className?: string;
}

export function PulseRing({ color = 'cyan', size = 300, className }: PulseRingProps) {
  const colors = {
    cyan: 'border-forge-cyan/30',
    orange: 'border-forge-orange/30',
    red: 'border-forge-red/30',
    green: 'border-forge-green/30',
  };

  return (
    <div
      className={cn(
        'absolute rounded-full border-2 animate-ring-pulse',
        colors[color],
        className
      )}
      style={{ width: size, height: size }}
    />
  );
}
