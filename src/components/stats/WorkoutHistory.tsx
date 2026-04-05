'use client';

import { useTimerStore } from '@/stores/timerStore';
import { GlassCard } from '@/components/ui/GlassCard';
import { NeonButton } from '@/components/ui/NeonButton';
import { formatTime } from '@/lib/utils';
import { Trash2, Trophy, Clock, Zap } from 'lucide-react';

export function WorkoutHistory() {
  const { workoutHistory, clearHistory } = useTimerStore();

  // Stats
  const totalWorkouts = workoutHistory.length;
  const completedWorkouts = workoutHistory.filter(w => w.completed).length;
  const totalTime = workoutHistory.reduce((acc, w) => acc + w.totalDuration, 0);

  // Streak
  let streak = 0;
  const today = new Date();
  for (let i = 0; i < workoutHistory.length; i++) {
    const wDate = new Date(workoutHistory[i].date);
    const diffDays = Math.floor((today.getTime() - wDate.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays <= streak + 1) {
      streak++;
    } else {
      break;
    }
  }

  if (totalWorkouts === 0) {
    return (
      <div className="text-center py-12">
        <Zap className="w-12 h-12 mx-auto text-white/10 mb-3" />
        <p className="text-white/30 text-sm font-inter">No workouts yet. Start your first one!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Stats Overview */}
      <div className="grid grid-cols-3 gap-3">
        <GlassCard className="text-center">
          <Trophy className="w-5 h-5 mx-auto text-forge-cyan mb-1" />
          <p className="font-orbitron text-lg text-white font-bold">{completedWorkouts}</p>
          <p className="text-[10px] text-white/40 font-inter">Completed</p>
        </GlassCard>
        <GlassCard className="text-center">
          <Clock className="w-5 h-5 mx-auto text-forge-orange mb-1" />
          <p className="font-orbitron text-lg text-white font-bold">{formatTime(totalTime)}</p>
          <p className="text-[10px] text-white/40 font-inter">Total Time</p>
        </GlassCard>
        <GlassCard className="text-center">
          <Zap className="w-5 h-5 mx-auto text-forge-green mb-1" />
          <p className="font-orbitron text-lg text-white font-bold">{streak}</p>
          <p className="text-[10px] text-white/40 font-inter">Day Streak</p>
        </GlassCard>
      </div>

      {/* History List */}
      <div className="space-y-2">
        {workoutHistory.slice(0, 20).map((record) => (
          <GlassCard key={record.id} className="flex items-center justify-between py-3">
            <div>
              <p className="font-orbitron text-xs text-white/80">
                {record.config.name || 'Custom'}
              </p>
              <p className="text-[10px] text-white/30 font-inter mt-0.5">
                {new Date(record.date).toLocaleDateString()} &bull; {record.completedSets} sets &bull; {formatTime(record.totalDuration)}
              </p>
            </div>
            <span className={`text-[10px] font-orbitron ${record.completed ? 'text-forge-green' : 'text-forge-orange'}`}>
              {record.completed ? 'COMPLETE' : 'PARTIAL'}
            </span>
          </GlassCard>
        ))}
      </div>

      {totalWorkouts > 0 && (
        <div className="text-center pt-2">
          <NeonButton variant="red" size="sm" onClick={clearHistory}>
            <Trash2 className="w-3 h-3 mr-1 inline" />
            Clear History
          </NeonButton>
        </div>
      )}
    </div>
  );
}
