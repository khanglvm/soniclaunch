/**
 * SonicLaunch — Zero-dependency Web Audio Engine & React Hook
 * Licensed under MIT (engine code). Audio pack license depends on edition (Lite MIT / Pro Commercial).
 * https://github.com/khanglvm/soniclaunch
 */

export interface SoundEntry {
  url: string;
  volume?: number;
  /** Random pitch variance (e.g., 0.03 = +/- 3%) to keep repeated clicks natural */
  pitchJitter?: number;
}

export interface SoundKitOptions {
  /** Base master volume from 0 to 1 (default: 0.85) */
  masterVolume?: number;
  /** Persist mute preference in localStorage under this key (default: 'soniclaunch:muted') */
  storageKey?: string;
  /** Respect prefers-reduced-motion as a soft cue if desired (default: false) */
  respectReducedMotion?: boolean;
}

export class SoundEngine<T extends Record<string, SoundEntry | string>> {
  private ctx: AudioContext | null = null;
  private buffers = new Map<keyof T, AudioBuffer>();
  private loading = new Map<keyof T, Promise<AudioBuffer | null>>();
  private entries: Record<keyof T, SoundEntry>;
  private masterVolume: number;
  private storageKey: string;
  private muted: boolean;

  constructor(manifest: T, options: SoundKitOptions = {}) {
    this.masterVolume = options.masterVolume ?? 0.85;
    this.storageKey = options.storageKey ?? "soniclaunch:muted";
    this.muted = this.readStoredMute();
    this.entries = {} as Record<keyof T, SoundEntry>;
    for (const key of Object.keys(manifest) as Array<keyof T>) {
      const val = manifest[key];
      this.entries[key] = typeof val === "string" ? { url: val } : val;
    }
  }

  private readStoredMute(): boolean {
    if (typeof window === "undefined") return false;
    try {
      return window.localStorage.getItem(this.storageKey) === "1";
    } catch {
      return false;
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return null;
      this.ctx = new Ctx();
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  async preload(keys?: Array<keyof T>): Promise<void> {
    const list = keys ?? (Object.keys(this.entries) as Array<keyof T>);
    await Promise.all(list.map((k) => this.loadBuffer(k)));
  }

  private async loadBuffer(key: keyof T): Promise<AudioBuffer | null> {
    const existing = this.buffers.get(key);
    if (existing) return existing;
    const inflight = this.loading.get(key);
    if (inflight) return inflight;

    const ctx = this.ensureContext();
    if (!ctx) return null;

    const entry = this.entries[key];
    const p = fetch(entry.url)
      .then((r) => {
        if (!r.ok) throw new Error(`Failed to fetch ${entry.url}: ${r.status}`);
        return r.arrayBuffer();
      })
      .then((ab) => ctx.decodeAudioData(ab))
      .then((buf) => {
        this.buffers.set(key, buf);
        this.loading.delete(key);
        return buf;
      })
      .catch(() => {
        this.loading.delete(key);
        return null;
      });

    this.loading.set(key, p);
    return p;
  }

  async play(key: keyof T, overrides?: { volume?: number; rate?: number }): Promise<void> {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const buffer = this.buffers.get(key) ?? (await this.loadBuffer(key));
    if (!buffer) return;

    const entry = this.entries[key];
    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const jitter = entry.pitchJitter ?? 0.015;
    const randShift = jitter > 0 ? 1 + (Math.random() * 2 - 1) * jitter : 1;
    src.playbackRate.value = (overrides?.rate ?? 1) * randShift;

    const gain = ctx.createGain();
    const vol = (overrides?.volume ?? entry.volume ?? 1) * this.masterVolume;
    gain.gain.value = Math.max(0, Math.min(1, vol));

    src.connect(gain);
    gain.connect(ctx.destination);
    src.start(0);
  }

  isMuted(): boolean {
    return this.muted;
  }

  setMuted(value: boolean): void {
    this.muted = value;
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(this.storageKey, value ? "1" : "0");
      } catch {
        // ignore storage errors
      }
    }
  }

  toggleMute(): boolean {
    this.setMuted(!this.muted);
    return this.muted;
  }

  setMasterVolume(volume: number): void {
    this.masterVolume = Math.max(0, Math.min(1, volume));
  }
}

export function createSoundKit<T extends Record<string, SoundEntry | string>>(
  manifest: T,
  options?: SoundKitOptions
): SoundEngine<T> {
  return new SoundEngine(manifest, options);
}
