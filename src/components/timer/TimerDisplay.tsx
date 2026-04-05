'use client';

import { formatTime } from '@/lib/utils';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface TimerDisplayProps {
  timeRemaining: number;
  status: string;
}

export function TimerDisplay({ timeRemaining, status }: TimerDisplayProps) {
  const isActive = status !== 'idle' && status !== 'complete';
  const isWarning = isActive && timeRemaining <= 5;

  const statusLabel: Record<string, string> = {
    idle: 'READY',
    warmup: 'WARM UP',
    work: 'WORK',
    rest: 'REST',
    'rest-between-rounds': 'ROUND REST',
    cooldown: 'COOL DOWN',
    complete: 'DONE',
  };

  const statusColor: Record<string, string> = {
    idle: 'text-forge-cyan',
    warmup: 'text-forge-cyan',
    work: 'text-forge-cyan',
    rest: 'text-forge-orange',
    'rest-between-rounds': 'text-forge-orange',
    cooldown: 'text-forge-green',
    complete: 'text-forge-green',
  };

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center">
      <AnimatePresence mode="wait">
        <motion.span
          key={status}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          className={cn(
            'text-xs font-orbitron font-bold tracking-[0.3em] uppercase mb-1',
            statusColor[status] || 'text-forge-cyan'
          )}
        >
          {statusLabel[status] || status}
        </motion.span>
      </AnimatePresence>

      <span
        className={cn(
          'font-orbitron text-5xl font-bold tracking-wide tabular-nums',
          isWarning ? 'text-forge-red' : 'text-white',
          isWarning && 'animate-pulse'
        )}
        style={isActive ? {
          textShadow: isWarning
            ? '0 0 20px rgba(255,45,85,0.6)'
            : '0 0 20px rgba(0,240,255,0.3)',
        } : undefined}
      >
        {formatTime(timeRemaining, isActive)}
      </span>
    </div>
  );
}
