export type TimerEventType = 'tick' | 'stateChange' | 'warning' | 'complete' | 'countdownTick';
export type TimerCallback = (event: TimerEvent) => void;

interface TimerEvent {
  type: TimerEventType;
  state: import('@/types').TimerState;
  previousStatus?: import('@/types').TimerPhase;
}

export class TimerEngine {
  private config: import('@/types').WorkoutConfig | null = null;
  private state: import('@/types').TimerState;
  private listeners: Map<TimerEventType, Set<TimerCallback>> = new Map();
  private rafId: number | null = null;
  private lastTimestamp: number = 0;
  private accumulatedTime: number = 0;
  private phaseStartTime: number = 0;
  private phaseDuration: number = 0;
  private warned10s = false;
  private warned5s = false;

  constructor() {
    this.state = this.getDefaultState();
  }

  private getDefaultState(): import('@/types').TimerState {
    return {
      status: 'idle',
      currentSet: 0,
      currentRound: 0,
      totalSets: 0,
      totalRounds: 0,
      timeRemaining: 0,
      totalTimeElapsed: 0,
      totalWorkoutTime: 0,
      isPaused: false,
    };
  }

  on(event: TimerEventType, callback: TimerCallback) {
    if (!this.listeners.has(event)) this.listeners.set(event, new Set());
    this.listeners.get(event)!.add(callback);
    return () => this.listeners.get(event)?.delete(callback);
  }

  private emit(type: TimerEventType, previousStatus?: import('@/types').TimerPhase) {
    const event: TimerEvent = { type, state: { ...this.state }, previousStatus };
    this.listeners.get(type)?.forEach(cb => cb(event));
  }

  getState() { return { ...this.state }; }

  // Calculate total workout time from config
  private calculateTotalTime(): number {
    if (!this.config) return 0;
    const { warmupDuration, workDuration, restDuration, sets, rounds, cooldownDuration, restBetweenRounds } = this.config;
    const roundTime = sets * (workDuration + restDuration);
    const total = warmupDuration + (roundTime * rounds) + (restBetweenRounds * Math.max(0, rounds - 1)) + cooldownDuration;
    return total;
  }

  start(config: import('@/types').WorkoutConfig) {
    this.config = config;
    this.state = {
      ...this.getDefaultState(),
      totalSets: config.sets,
      totalRounds: config.rounds,
      currentRound: 1,
      currentSet: 1,
      totalWorkoutTime: this.calculateTotalTime(),
    };

    // Start with warmup if configured, otherwise go to work
    if (config.warmupDuration > 0) {
      this.transitionTo('warmup', config.warmupDuration);
    } else {
      this.transitionTo('work', config.workDuration);
    }

    this.lastTimestamp = performance.now();
    this.accumulatedTime = 0;
    this.loop(this.lastTimestamp);
  }

  pause() {
    if (this.state.status === 'idle' || this.state.status === 'complete') return;
    this.state.isPaused = true;
    if (this.rafId) cancelAnimationFrame(this.rafId);
    this.rafId = null;
    this.emit('stateChange');
  }

  resume() {
    if (!this.state.isPaused) return;
    this.state.isPaused = false;
    this.lastTimestamp = performance.now();
    this.emit('stateChange');
    this.loop(this.lastTimestamp);
  }

  reset() {
    if (this.rafId) cancelAnimationFrame(this.rafId);
    this.rafId = null;
    this.config = null;
    this.state = this.getDefaultState();
    this.emit('stateChange');
  }

  skip() {
    if (this.state.status === 'idle' || this.state.status === 'complete') return;
    this.advancePhase();
  }

  private transitionTo(status: import('@/types').TimerPhase, duration: number) {
    const prev = this.state.status;
    this.state.status = status;
    this.state.timeRemaining = duration;
    this.phaseDuration = duration;
    this.phaseStartTime = performance.now();
    this.warned10s = false;
    this.warned5s = false;
    this.emit('stateChange', prev);
  }

  private advancePhase() {
    if (!this.config) return;
    const { status, currentSet, currentRound } = this.state;
    const { workDuration, restDuration, sets, rounds, cooldownDuration, restBetweenRounds } = this.config;

    switch (status) {
      case 'warmup':
        this.transitionTo('work', workDuration);
        break;
      case 'work':
        if (currentSet < sets) {
          this.transitionTo('rest', restDuration);
        } else if (currentRound < rounds) {
          if (restBetweenRounds > 0) {
            this.transitionTo('rest-between-rounds', restBetweenRounds);
          } else {
            this.state.currentRound++;
            this.state.currentSet = 1;
            this.transitionTo('work', workDuration);
          }
        } else if (cooldownDuration > 0) {
          this.transitionTo('cooldown', cooldownDuration);
        } else {
          this.complete();
        }
        break;
      case 'rest':
        this.state.currentSet++;
        this.transitionTo('work', workDuration);
        break;
      case 'rest-between-rounds':
        this.state.currentRound++;
        this.state.currentSet = 1;
        this.transitionTo('work', workDuration);
        break;
      case 'cooldown':
        this.complete();
        break;
      default:
        break;
    }
  }

  private complete() {
    if (this.rafId) cancelAnimationFrame(this.rafId);
    this.rafId = null;
    this.state.status = 'complete';
    this.state.timeRemaining = 0;
    this.emit('stateChange');
    this.emit('complete');
  }

  private loop = (timestamp: number) => {
    if (this.state.isPaused || this.state.status === 'idle' || this.state.status === 'complete') return;

    const delta = (timestamp - this.lastTimestamp) / 1000;
    this.lastTimestamp = timestamp;

    this.state.totalTimeElapsed += delta;
    this.state.timeRemaining = Math.max(0, this.state.timeRemaining - delta);

    // Emit warnings
    if (!this.warned10s && this.state.timeRemaining <= 10 && this.state.timeRemaining > 9.5 && this.phaseDuration > 15) {
      this.warned10s = true;
      this.emit('warning');
    }
    if (!this.warned5s && this.state.timeRemaining <= 5 && this.state.timeRemaining > 4.5 && this.phaseDuration > 10) {
      this.warned5s = true;
      this.emit('warning');
    }

    // Countdown ticks at 3, 2, 1
    const tr = this.state.timeRemaining;
    if (tr <= 3 && tr > 0) {
      const sec = Math.ceil(tr);
      const frac = tr - Math.floor(tr);
      if (frac > 0.9 || frac < 0.1) {
        this.emit('countdownTick');
      }
    }

    this.emit('tick');

    if (this.state.timeRemaining <= 0) {
      this.advancePhase();
    }

    this.rafId = requestAnimationFrame(this.loop);
  };

  destroy() {
    if (this.rafId) cancelAnimationFrame(this.rafId);
    this.listeners.clear();
  }
}
