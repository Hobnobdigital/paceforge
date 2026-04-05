'use client';

import { cn } from '@/lib/utils';

interface TimerRingProps {
  progress: number; // 0 to 1
  status: string;
  size?: number;
  strokeWidth?: number;
}

export function TimerRing({ progress, status, size = 280, strokeWidth = 6 }: TimerRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - progress);
  const center = size / 2;

  const colorMap: Record<string, string> = {
    work: '#00F0FF',
    warmup: '#00F0FF',
    rest: '#FF6B2C',
    'rest-between-rounds': '#FF6B2C',
    cooldown: '#00FF88',
    complete: '#00FF88',
    idle: '#00F0FF',
    countdown: '#00F0FF',
  };

  const color = colorMap[status] || '#00F0FF';
  const isWarning = status === 'work' && progress < 0.15;
  const activeColor = isWarning ? '#FF2D55' : color;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      {/* Glow background */}
      <div
        className="absolute inset-0 rounded-full opacity-20 blur-xl"
        style={{ backgroundColor: activeColor }}
      />

      <svg
        width={size}
        height={size}
        className="transform -rotate-90"
      >
        {/* Background track */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth={strokeWidth}
        />
        {/* Progress arc */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={activeColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{
            transition: 'stroke-dashoffset 0.1s linear, stroke 0.3s ease',
            filter: `drop-shadow(0 0 10px ${activeColor}80) drop-shadow(0 0 30px ${activeColor}40)`,
          }}
        />
      </svg>
    </div>
  );
}
