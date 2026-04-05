'use client';

import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface NeonButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'cyan' | 'orange' | 'red' | 'green';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  className?: string;
  pulse?: boolean;
}

export function NeonButton({
  children,
  onClick,
  variant = 'cyan',
  size = 'md',
  disabled = false,
  className,
  pulse = false,
}: NeonButtonProps) {
  const variants = {
    cyan: 'bg-forge-cyan/10 border-forge-cyan/50 text-forge-cyan hover:bg-forge-cyan/20 hover:shadow-[0_0_30px_rgba(0,240,255,0.3)]',
    orange: 'bg-forge-orange/10 border-forge-orange/50 text-forge-orange hover:bg-forge-orange/20 hover:shadow-[0_0_30px_rgba(255,107,44,0.3)]',
    red: 'bg-forge-red/10 border-forge-red/50 text-forge-red hover:bg-forge-red/20 hover:shadow-[0_0_30px_rgba(255,45,85,0.3)]',
    green: 'bg-forge-green/10 border-forge-green/50 text-forge-green hover:bg-forge-green/20 hover:shadow-[0_0_30px_rgba(0,255,136,0.3)]',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-8 py-4 text-base',
  };

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      whileHover={{ scale: 1.02 }}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'relative rounded-xl border font-orbitron font-semibold tracking-wider uppercase transition-all duration-300',
        'disabled:opacity-30 disabled:pointer-events-none',
        variants[variant],
        sizes[size],
        pulse && 'animate-pulse-glow',
        className
      )}
    >
      {children}
    </motion.button>
  );
}
