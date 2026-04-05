export class BeepSynthesizer {
  private audioContext: AudioContext | null = null;
  private gainNode: GainNode | null = null;
  private _volume: number = 0.8;

  get volume() { return this._volume; }
  set volume(v: number) {
    this._volume = Math.max(0, Math.min(1, v));
  }

  private ensureContext() {
    if (!this.audioContext || this.audioContext.state === 'closed') {
      this.audioContext = new AudioContext();
    }
    if (this.audioContext.state === 'suspended') {
      this.audioContext.resume();
    }
    return this.audioContext;
  }

  playBeep(frequency: number, durationMs: number, volume?: number) {
    const ctx = this.ensureContext();
    const now = ctx.currentTime;
    const vol = (volume ?? 1) * this._volume;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(frequency, now);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.01); // 10ms attack
    gain.gain.setValueAtTime(vol, now + (durationMs - 50) / 1000);
    gain.gain.linearRampToValueAtTime(0, now + durationMs / 1000); // release

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + durationMs / 1000 + 0.05);
  }

  playCountdownBeep(count: number) {
    // 3 & 2 = 880Hz, 150ms; 1 = 1100Hz, 200ms
    if (count === 3 || count === 2) {
      this.playBeep(880, 150);
    } else if (count === 1) {
      this.playBeep(1100, 200);
    }
  }

  playGoHorn() {
    const ctx = this.ensureContext();
    const now = ctx.currentTime;
    const vol = this._volume;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(1320, now);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.01);
    gain.gain.setValueAtTime(vol, now + 0.5);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 2);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 2.1);
  }

  playRestSignal() {
    // Descending double-tone: 880Hz then 660Hz
    const ctx = this.ensureContext();
    const now = ctx.currentTime;
    const vol = this._volume;

    // First tone
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(880, now);
    gain1.gain.setValueAtTime(vol, now);
    gain1.gain.linearRampToValueAtTime(0, now + 0.15);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start(now);
    osc1.stop(now + 0.2);

    // Second tone
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(660, now + 0.2);
    gain2.gain.setValueAtTime(0, now);
    gain2.gain.setValueAtTime(vol, now + 0.2);
    gain2.gain.linearRampToValueAtTime(0, now + 0.35);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start(now + 0.2);
    osc2.stop(now + 0.4);
  }

  playWarningPip() {
    this.playBeep(660, 100);
  }

  destroy() {
    if (this.audioContext && this.audioContext.state !== 'closed') {
      this.audioContext.close();
    }
  }
}
