'use client';

import { cn } from '@/lib/utils';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: 'cyan' | 'orange' | 'red' | 'green';
}

export function GlassCard({ children, className, glowColor }: GlassCardProps) {
  const glowMap = {
    cyan: 'border-forge-cyan/20 shadow-[0_0_30px_rgba(0,240,255,0.1)]',
    orange: 'border-forge-orange/20 shadow-[0_0_30px_rgba(255,107,44,0.1)]',
    red: 'border-forge-red/20 shadow-[0_0_30px_rgba(255,45,85,0.1)]',
    green: 'border-forge-green/20 shadow-[0_0_30px_rgba(0,255,136,0.1)]',
  };

  return (
    <div
      className={cn(
        'rounded-2xl border border-white/10 bg-forge-surface/80 backdrop-blur-xl p-4',
        glowColor && glowMap[glowColor],
        className
      )}
    >
      {children}
    </div>
  );
}
