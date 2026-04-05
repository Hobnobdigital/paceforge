'use client';

import { useTimerStore } from '@/stores/timerStore';
import { Volume2, VolumeX, Mic, MicOff } from 'lucide-react';
import { cn } from '@/lib/utils';

export function VoiceToggle() {
  const { audioPrefs, setAudioPrefs } = useTimerStore();

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={() => setAudioPrefs({ masterMuted: !audioPrefs.masterMuted })}
        className={cn(
          'p-2 rounded-lg transition-colors',
          audioPrefs.masterMuted ? 'text-forge-red bg-forge-red/10' : 'text-white/60 hover:text-white'
        )}
      >
        {audioPrefs.masterMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
      </button>
      <button
        onClick={() => setAudioPrefs({ voiceEnabled: !audioPrefs.voiceEnabled })}
        className={cn(
          'p-2 rounded-lg transition-colors',
          !audioPrefs.voiceEnabled ? 'text-white/30' : 'text-forge-cyan'
        )}
      >
        {audioPrefs.voiceEnabled ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
      </button>
    </div>
  );
}
