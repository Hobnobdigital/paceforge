import { Howl } from 'howler';
import { AUDIO_CLIPS, getRandomClip } from '@/config/audioClips';
import type { AudioClip } from '@/types';

export class AudioManager {
  private clips: Map<string, Howl> = new Map();
  private loaded = false;
  private _volume: number = 1.0;
  private _enabled: boolean = true;
  private lastPlayedId: Map<string, string> = new Map(); // category -> lastId

  get volume() { return this._volume; }
  set volume(v: number) {
    this._volume = Math.max(0, Math.min(1, v));
    this.clips.forEach(h => h.volume(this._volume));
  }

  get enabled() { return this._enabled; }
  set enabled(v: boolean) { this._enabled = v; }

  async preload(): Promise<void> {
    if (this.loaded) return;

    const promises = AUDIO_CLIPS.map(clip => new Promise<void>((resolve) => {
      const howl = new Howl({
        src: [clip.path],
        volume: this._volume,
        preload: true,
        onload: () => resolve(),
        onloaderror: () => {
          console.warn(`Failed to load audio: ${clip.path}`);
          resolve(); // Don't block on missing files
        },
      });
      this.clips.set(clip.id, howl);
    }));

    await Promise.all(promises);
    this.loaded = true;
  }

  play(clipId: string) {
    if (!this._enabled) return;
    const howl = this.clips.get(clipId);
    if (howl) {
      howl.volume(this._volume);
      howl.play();
    }
  }

  playRandomFromCategory(category: AudioClip['category']): string | null {
    if (!this._enabled) return null;
    const lastId = this.lastPlayedId.get(category);
    const clip = getRandomClip(category, lastId);
    if (clip) {
      this.lastPlayedId.set(category, clip.id);
      this.play(clip.id);
      return clip.id;
    }
    return null;
  }

  playCountdown(count: number) {
    if (!this._enabled) return;
    if (count === 3) this.play('three');
    else if (count === 2) this.play('two');
    else if (count === 1) this.play('one');
  }

  stopAll() {
    this.clips.forEach(h => h.stop());
  }

  destroy() {
    this.clips.forEach(h => h.unload());
    this.clips.clear();
    this.loaded = false;
  }
}
