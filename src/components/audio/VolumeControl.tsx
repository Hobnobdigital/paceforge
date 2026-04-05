'use client';

import { useTimerStore } from '@/stores/timerStore';
import { GlassCard } from '@/components/ui/GlassCard';
import { Volume2, Mic, Vibrate, Monitor } from 'lucide-react';
import { cn } from '@/lib/utils';

export function VolumeControl() {
  const { audioPrefs, setAudioPrefs } = useTimerStore();

  return (
    <GlassCard>
      <div className="space-y-4">
        <h3 className="font-orbitron text-xs text-white/50 tracking-widest uppercase">Audio Settings</h3>

        {/* Beep Volume */}
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-white/60 font-inter">
            <Volume2 className="w-3.5 h-3.5" />
            <span>Beep Volume</span>
            <span className="ml-auto font-orbitron text-forge-cyan">{Math.round(audioPrefs.beepVolume * 100)}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={audioPrefs.beepVolume * 100}
            onChange={(e) => setAudioPrefs({ beepVolume: Number(e.target.value) / 100 })}
            className="w-full h-1 bg-white/10 rounded-full appearance-none
              [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3
              [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-forge-cyan"
          />
        </div>

        {/* Voice Volume */}
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-white/60 font-inter">
            <Mic className="w-3.5 h-3.5" />
            <span>Voice Volume</span>
            <span className="ml-auto font-orbitron text-forge-cyan">{Math.round(audioPrefs.voiceVolume * 100)}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={audioPrefs.voiceVolume * 100}
            onChange={(e) => setAudioPrefs({ voiceVolume: Number(e.target.value) / 100 })}
            className="w-full h-1 bg-white/10 rounded-full appearance-none
              [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3
              [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-forge-cyan"
          />
        </div>

        {/* Toggles */}
        <div className="flex items-center justify-between text-xs font-inter">
          <div className="flex items-center gap-2 text-white/60">
            <Mic className="w-3.5 h-3.5" />
            <span>Voice Coach</span>
          </div>
          <button
            onClick={() => setAudioPrefs({ voiceEnabled: !audioPrefs.voiceEnabled })}
            className={cn(
              'w-10 h-5 rounded-full transition-colors relative',
              audioPrefs.voiceEnabled ? 'bg-forge-cyan/30' : 'bg-white/10'
            )}
          >
            <div className={cn(
              'absolute top-0.5 w-4 h-4 rounded-full transition-all',
              audioPrefs.voiceEnabled ? 'left-5 bg-forge-cyan' : 'left-0.5 bg-white/40'
            )} />
          </button>
        </div>

        <div className="flex items-center justify-between text-xs font-inter">
          <div className="flex items-center gap-2 text-white/60">
            <Vibrate className="w-3.5 h-3.5" />
            <span>Vibration</span>
          </div>
          <button
            onClick={() => setAudioPrefs({ vibrationEnabled: !audioPrefs.vibrationEnabled })}
            className={cn(
              'w-10 h-5 rounded-full transition-colors relative',
              audioPrefs.vibrationEnabled ? 'bg-forge-cyan/30' : 'bg-white/10'
            )}
          >
            <div className={cn(
              'absolute top-0.5 w-4 h-4 rounded-full transition-all',
              audioPrefs.vibrationEnabled ? 'left-5 bg-forge-cyan' : 'left-0.5 bg-white/40'
            )} />
          </button>
        </div>

        <div className="flex items-center justify-between text-xs font-inter">
          <div className="flex items-center gap-2 text-white/60">
            <Monitor className="w-3.5 h-3.5" />
            <span>Screen Wake Lock</span>
          </div>
          <button
            onClick={() => setAudioPrefs({ wakeLockEnabled: !audioPrefs.wakeLockEnabled })}
            className={cn(
              'w-10 h-5 rounded-full transition-colors relative',
              audioPrefs.wakeLockEnabled ? 'bg-forge-cyan/30' : 'bg-white/10'
            )}
          >
            <div className={cn(
              'absolute top-0.5 w-4 h-4 rounded-full transition-all',
              audioPrefs.wakeLockEnabled ? 'left-5 bg-forge-cyan' : 'left-0.5 bg-white/40'
            )} />
          </button>
        </div>
      </div>
    </GlassCard>
  );
}
