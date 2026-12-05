export const BGM_TRACK_TITLE = 'Cảm ơn người đã thức cùng tôi - Phùng Khánh Linh';
const OFFICIAL_YT_VIDEO_ID = 'J3IRYx3PzzM';
const OFFICIAL_PREVIEW_AUDIO_URL =
  'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a3/fa/2e/a3fa2e98-d8ee-db6e-7e0b-44f360f609f9/mzaf_10270272159407675108.plus.aac.p.m4a';

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  unMute: () => void;
  setVolume: (vol: number) => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  getPlayerState: () => number;
  destroy: () => void;
}

interface YTGlobal {
  Player: new (
    elementId: string | HTMLElement,
    options: {
      width?: string | number;
      height?: string | number;
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: () => void;
        onStateChange?: (event: { data: number }) => void;
        onError?: (event: { data: number }) => void;
      };
    }
  ) => YTPlayerInstance;
}

type BgmListener = (playing: boolean) => void;

interface BalladStep {
  durationMs: number;
  melody?: number;
  melodyHoldSec?: number;
  melodyVelocity?: number;
  chord?: number[];
  bass?: number;
}

// D Major Ballad palette (~112 BPM -> 8th-note = 268ms)
const N = {
  D3: 146.83,
  E3: 164.81,
  Fs3: 185.0,
  G3: 196.0,
  A3: 220.0,
  B3: 246.94,
  Cs4: 277.18,
  D4: 293.66,
  E4: 329.63,
  Fs4: 369.99,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  Cs5: 554.37,
  D5: 587.33,
  E5: 659.25,
  Fs5: 739.99,
  G5: 783.99,
  A5: 880.0,
  B5: 987.77,
  Cs6: 1108.73,
  D6: 1174.66,
};

// Warm instrumental progression in D Major inspired by "Cảm ơn người đã thức cùng tôi"
// Verse: Gmaj7 -> D/F# -> Em7 -> D | Gmaj7 -> D/F# -> Em7 -> A7
// Chorus: G -> A7 -> F#m7 -> Bm7 | G -> D/F# -> A7 -> D
const CAM_ON_ARRANGEMENT: BalladStep[] = [
  // Bar 1: Gmaj7
  { durationMs: 268, bass: N.G3, chord: [N.B3, N.D4, N.Fs4], melody: N.D5, melodyHoldSec: 0.7 },
  { durationMs: 268, melody: N.E5, melodyHoldSec: 0.45 },
  { durationMs: 268, chord: [N.B3, N.Fs4], melody: N.Fs5, melodyHoldSec: 0.9 },
  { durationMs: 268 },
  // Bar 2: D/F#
  { durationMs: 268, bass: N.Fs3, chord: [N.A3, N.D4, N.Fs4], melody: N.A5, melodyHoldSec: 0.85 },
  { durationMs: 268, melody: N.Fs5, melodyHoldSec: 0.5 },
  { durationMs: 268, chord: [N.A3, N.D4], melody: N.E5, melodyHoldSec: 0.85 },
  { durationMs: 268 },
  // Bar 3: Em7
  { durationMs: 268, bass: N.E3, chord: [N.G3, N.B3, N.D4], melody: N.D5, melodyHoldSec: 0.65 },
  { durationMs: 268, melody: N.E5, melodyHoldSec: 0.5 },
  { durationMs: 268, chord: [N.B3, N.D4], melody: N.G5, melodyHoldSec: 0.85 },
  { durationMs: 268, melody: N.Fs5, melodyHoldSec: 0.55 },
  // Bar 4: D -> A7
  { durationMs: 268, bass: N.D3, chord: [N.A3, N.D4, N.Fs4], melody: N.E5, melodyHoldSec: 1.0 },
  { durationMs: 268 },
  { durationMs: 268, bass: N.A3, chord: [N.Cs4, N.E4, N.G4], melody: N.D5, melodyHoldSec: 0.75 },
  { durationMs: 268 },

  // Bar 5: Gmaj7
  { durationMs: 268, bass: N.G3, chord: [N.B3, N.D4, N.Fs4], melody: N.B4, melodyHoldSec: 0.55 },
  { durationMs: 268, melody: N.D5, melodyHoldSec: 0.5 },
  { durationMs: 268, chord: [N.D4, N.Fs4], melody: N.Fs5, melodyHoldSec: 0.9 },
  { durationMs: 268, melody: N.G5, melodyHoldSec: 0.5 },
  // Bar 6: D/F#
  { durationMs: 268, bass: N.Fs3, chord: [N.A3, N.D4, N.Fs4], melody: N.Fs5, melodyHoldSec: 0.8 },
  { durationMs: 268, melody: N.E5, melodyHoldSec: 0.5 },
  { durationMs: 268, chord: [N.A3, N.D4], melody: N.D5, melodyHoldSec: 0.9 },
  { durationMs: 268 },
  // Bar 7: Em7 -> A7
  { durationMs: 268, bass: N.E3, chord: [N.G3, N.B3, N.D4], melody: N.E5, melodyHoldSec: 0.7 },
  { durationMs: 268, melody: N.Fs5, melodyHoldSec: 0.5 },
  { durationMs: 268, bass: N.A3, chord: [N.Cs4, N.E4, N.G4], melody: N.E5, melodyHoldSec: 0.9 },
  { durationMs: 268 },
  // Bar 8: D (gentle pause leading to Chorus)
  { durationMs: 268, bass: N.D3, chord: [N.A3, N.D4, N.Fs4], melody: N.D5, melodyHoldSec: 1.1 },
  { durationMs: 268 },
  { durationMs: 268, chord: [N.D4, N.Fs4], melody: N.Fs5, melodyHoldSec: 0.45 },
  { durationMs: 268, melody: N.A5, melodyHoldSec: 0.5 },

  // Bar 9 (Chorus): G -> A7
  { durationMs: 268, bass: N.G3, chord: [N.B3, N.D4, N.G4], melody: N.B5, melodyHoldSec: 0.85, melodyVelocity: 1.15 },
  { durationMs: 268, melody: N.A5, melodyHoldSec: 0.5 },
  { durationMs: 268, bass: N.A3, chord: [N.Cs4, N.E4, N.G4], melody: N.A5, melodyHoldSec: 0.85, melodyVelocity: 1.1 },
  { durationMs: 268, melody: N.Fs5, melodyHoldSec: 0.5 },
  // Bar 10: F#m7 -> Bm7
  { durationMs: 268, bass: N.Fs3, chord: [N.A3, N.Cs4, N.E4], melody: N.A5, melodyHoldSec: 0.85, melodyVelocity: 1.12 },
  { durationMs: 268, melody: N.Fs5, melodyHoldSec: 0.5 },
  { durationMs: 268, bass: N.B3, chord: [N.D4, N.Fs4, N.A4], melody: N.Fs5, melodyHoldSec: 0.9 },
  { durationMs: 268, melody: N.D5, melodyHoldSec: 0.5 },
  // Bar 11: G -> D/F#
  { durationMs: 268, bass: N.G3, chord: [N.B3, N.D4, N.G4], melody: N.G5, melodyHoldSec: 0.85, melodyVelocity: 1.12 },
  { durationMs: 268, melody: N.Fs5, melodyHoldSec: 0.5 },
  { durationMs: 268, bass: N.Fs3, chord: [N.A3, N.D4, N.Fs4], melody: N.E5, melodyHoldSec: 0.7 },
  { durationMs: 268, melody: N.D5, melodyHoldSec: 0.55 },
  // Bar 12: A7 -> D
  { durationMs: 268, bass: N.A3, chord: [N.Cs4, N.E4, N.G4], melody: N.E5, melodyHoldSec: 0.95 },
  { durationMs: 268, melody: N.Cs5, melodyHoldSec: 0.5 },
  { durationMs: 268, bass: N.D3, chord: [N.A3, N.D4, N.Fs4], melody: N.D5, melodyHoldSec: 1.25 },
  { durationMs: 268 },
];

class SoundManager {
  private ctx: AudioContext | null = null;
  private isBgmPlaying = false;
  private bgmTimer: number | null = null;
  private listeners = new Set<BgmListener>();
  private unlockBound = false;
  private audioTrackUrl: string | null = null;
  private audioEl: HTMLAudioElement | null = null;
  private audioElFailed = false;

  private ytPlayer: YTPlayerInstance | null = null;
  private ytInitStarted = false;
  private ytReady = false;
  private ytFailed = false;
  private ytActuallyPlaying = false;
  private ytCheckTimer: number | null = null;

  private fallbackAudioEl: HTMLAudioElement | null = null;
  private fallbackAudioFailed = false;

  subscribe(listener: BgmListener): () => void {
    this.listeners.add(listener);
    listener(this.isBgmPlaying);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notifyListeners() {
    this.listeners.forEach((fn) => fn(this.isBgmPlaying));
  }

  initYouTubePlayer() {
    if (typeof window === 'undefined' || this.ytInitStarted || this.ytFailed) return;
    this.ytInitStarted = true;

    const mountPlayer = () => {
      if (this.ytPlayer || this.ytFailed) return;
      const win = window as unknown as { YT?: YTGlobal };
      if (!win.YT || !win.YT.Player) return;

      let host = document.getElementById('yt-bgm-host');
      if (!host) {
        host = document.createElement('div');
        host.id = 'yt-bgm-host';
        host.className = 'fixed -bottom-64 -right-64 w-56 h-56 opacity-[0.01] pointer-events-none -z-10';
        host.setAttribute('aria-hidden', 'true');
        document.body.appendChild(host);
      }

      try {
        this.ytPlayer = new win.YT.Player('yt-bgm-host', {
          width: 220,
          height: 220,
          videoId: OFFICIAL_YT_VIDEO_ID,
          playerVars: {
            autoplay: 0,
            controls: 0,
            disablekb: 1,
            fs: 0,
            loop: 1,
            playlist: OFFICIAL_YT_VIDEO_ID,
            playsinline: 1,
            rel: 0,
            modestbranding: 1,
            origin: window.location.origin,
          },
          events: {
            onReady: () => {
              this.ytReady = true;
              if (this.isBgmPlaying && !this.audioTrackUrl) {
                this.tryPlayYouTube();
              }
            },
            onStateChange: (event) => {
              if (event.data === 1) {
                this.ytActuallyPlaying = true;
                this.clearYtCheckTimer();
                this.stopFallbackVocalAndSynth();
              } else if (event.data === 0) {
                if (this.isBgmPlaying && !this.audioTrackUrl) {
                  try {
                    this.ytPlayer?.seekTo(0, true);
                    this.ytPlayer?.playVideo();
                  } catch {}
                }
              }
            },
            onError: () => {
              this.ytFailed = true;
              this.ytActuallyPlaying = false;
              this.clearYtCheckTimer();
              if (this.isBgmPlaying && !this.audioTrackUrl) {
                this.playFallbackVocalOrSynth();
              }
            },
          },
        });
      } catch {
        this.ytFailed = true;
      }
    };

    const win = window as unknown as {
      YT?: YTGlobal;
      onYouTubeIframeAPIReady?: () => void;
    };

    if (win.YT && win.YT.Player) {
      mountPlayer();
      return;
    }

    const prevReady = win.onYouTubeIframeAPIReady;
    win.onYouTubeIframeAPIReady = () => {
      prevReady?.();
      mountPlayer();
    };

    if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.async = true;
      tag.onerror = () => {
        this.ytFailed = true;
        if (this.isBgmPlaying && !this.audioTrackUrl) {
          this.playFallbackVocalOrSynth();
        }
      };
      document.head.appendChild(tag);
    }
  }

  private clearYtCheckTimer() {
    if (this.ytCheckTimer) {
      window.clearTimeout(this.ytCheckTimer);
      this.ytCheckTimer = null;
    }
  }

  private tryPlayYouTube() {
    if (!this.ytReady || !this.ytPlayer || this.ytFailed) return;
    try {
      this.ytPlayer.unMute();
      this.ytPlayer.setVolume(65);
      this.ytPlayer.playVideo();
    } catch {}
  }

  setAudioTrackUrl(url: string | null) {
    const normalized = url && url.trim() ? url.trim() : null;
    if (this.audioTrackUrl === normalized) return;

    this.audioTrackUrl = normalized;
    this.audioElFailed = false;

    if (this.audioEl) {
      this.audioEl.pause();
      this.audioEl.src = '';
      this.audioEl = null;
    }

    if (this.isBgmPlaying) {
      if (this.audioTrackUrl) {
        this.pauseYouTubeOnly();
        this.stopFallbackVocalAndSynth();
        this.playExternalAudio();
      } else {
        this.startDefaultOfficialTrack();
      }
    }
  }

  private pauseYouTubeOnly() {
    this.clearYtCheckTimer();
    this.ytActuallyPlaying = false;
    if (this.ytReady && this.ytPlayer) {
      try {
        this.ytPlayer.pauseVideo();
      } catch {}
    }
  }

  private getOrCreateAudioEl(): HTMLAudioElement | null {
    if (typeof window === 'undefined' || !this.audioTrackUrl || this.audioElFailed) {
      return null;
    }
    if (!this.audioEl) {
      const el = new Audio(this.audioTrackUrl);
      el.loop = true;
      el.volume = 0.55;
      el.preload = 'auto';
      el.addEventListener('error', () => {
        this.audioElFailed = true;
        if (this.isBgmPlaying) {
          this.startDefaultOfficialTrack();
        }
      });
      this.audioEl = el;
    }
    return this.audioEl;
  }

  private playExternalAudio() {
    const el = this.getOrCreateAudioEl();
    if (!el) {
      this.startDefaultOfficialTrack();
      return;
    }
    el.play().catch(() => {
      this.attachUnlockOnGesture();
    });
  }

  private getOrCreateFallbackAudioEl(): HTMLAudioElement | null {
    if (typeof window === 'undefined' || this.fallbackAudioFailed) {
      return null;
    }
    if (!this.fallbackAudioEl) {
      const el = new Audio(OFFICIAL_PREVIEW_AUDIO_URL);
      el.loop = true;
      el.volume = 0.58;
      el.preload = 'auto';
      el.addEventListener('error', () => {
        this.fallbackAudioFailed = true;
        if (this.isBgmPlaying && !this.ytActuallyPlaying && !this.audioTrackUrl) {
          this.startSynthLoop();
        }
      });
      this.fallbackAudioEl = el;
    }
    return this.fallbackAudioEl;
  }

  private playFallbackVocalOrSynth() {
    if (!this.isBgmPlaying || this.ytActuallyPlaying || (this.audioTrackUrl && !this.audioElFailed)) {
      return;
    }
    const el = this.getOrCreateFallbackAudioEl();
    if (el) {
      el.play()
        .then(() => {
          this.stopSynthTimerOnly();
        })
        .catch((err: unknown) => {
          const errName = (err as { name?: string } | null)?.name;
          if (errName === 'NotAllowedError') {
            this.attachUnlockOnGesture();
          } else {
            this.fallbackAudioFailed = true;
            this.startSynthLoop();
          }
        });
    } else {
      this.startSynthLoop();
    }
  }

  private stopFallbackVocalAndSynth() {
    this.stopSynthTimerOnly();
    if (this.fallbackAudioEl) {
      this.fallbackAudioEl.pause();
    }
  }

  private startDefaultOfficialTrack() {
    if (!this.ytFailed) {
      this.initYouTubePlayer();
      this.tryPlayYouTube();
      this.attachUnlockOnGesture();

      this.clearYtCheckTimer();
      this.ytCheckTimer = window.setTimeout(() => {
        if (this.isBgmPlaying && !this.ytActuallyPlaying && !this.audioTrackUrl) {
          this.playFallbackVocalOrSynth();
        }
      }, 1800);
      return;
    }

    this.playFallbackVocalOrSynth();
  }

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private attachUnlockOnGesture() {
    if (typeof window === 'undefined' || this.unlockBound) return;
    this.unlockBound = true;

    const removeUnlock = () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('touchstart', unlock);
      window.removeEventListener('keydown', unlock);
      this.unlockBound = false;
    };

    const unlock = () => {
      if (!this.isBgmPlaying) {
        removeUnlock();
        return;
      }

      if (this.audioTrackUrl && !this.audioElFailed) {
        const el = this.getOrCreateAudioEl();
        if (el) {
          el.play()
            .then(removeUnlock)
            .catch(() => {});
          return;
        }
      }

      if (!this.ytFailed && this.ytReady && this.ytPlayer && !this.ytActuallyPlaying) {
        this.tryPlayYouTube();
      }

      if (!this.ytActuallyPlaying && !this.fallbackAudioFailed) {
        const fallbackEl = this.getOrCreateFallbackAudioEl();
        if (fallbackEl) {
          fallbackEl.play().catch(() => {});
        }
      }

      const ctx = this.getContext();
      if (ctx && ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }

      if (this.ytActuallyPlaying || (this.fallbackAudioEl && !this.fallbackAudioEl.paused)) {
        removeUnlock();
      }
    };

    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('touchstart', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
  }

  // Dreamy ascending D-major harp/celesta glissando when opening the invitation curtain
  playOpeningReveal() {
    const ctx = this.getContext();
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
      this.attachUnlockOnGesture();
    }

    const notes = [587.33, 659.25, 739.99, 880.0, 987.77, 1174.66, 1479.98]; // D5 major pentatonic sparkle
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const startTime = ctx.currentTime + idx * 0.085;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0.001, startTime);
      gain.gain.linearRampToValueAtTime(0.11, startTime + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.9);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + 0.95);
    });
  }

  // Play cute chime when clicking or opening a gift box
  playGiftOpenChime() {
    const ctx = this.getContext();
    if (!ctx) return;

    const notes = [587.33, 739.99, 880.0, 1174.66]; // D5, F#5, A5, D6
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.08);

      gain.gain.setValueAtTime(0.001, ctx.currentTime + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + idx * 0.08 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + idx * 0.08 + 0.6);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(ctx.currentTime + idx * 0.08);
      osc.stop(ctx.currentTime + idx * 0.08 + 0.65);
    });
  }

  // Play soft celebratory victory bell
  playSuccessFanfare() {
    const ctx = this.getContext();
    if (!ctx) return;

    const notes = [440, 554.37, 659.25, 880]; // A4, C#5, E5, A5
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.09);

      gain.gain.setValueAtTime(0.01, ctx.currentTime + idx * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.2, ctx.currentTime + idx * 0.09 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + idx * 0.09 + 0.7);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(ctx.currentTime + idx * 0.09);
      osc.stop(ctx.currentTime + idx * 0.09 + 0.75);
    });
  }

  // Play gentle pop sound when liking a wish
  playHeartPop() {
    const ctx = this.getContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.12); // A5

    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.16);
  }

  // Soft pleasant chime sound when switching cards or shuffling
  playChime() {
    const ctx = this.getContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(783.99, ctx.currentTime); // G5
    osc.frequency.exponentialRampToValueAtTime(1046.5, ctx.currentTime + 0.08); // C6

    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.22);
  }

  toggleBackgroundMusic(onStateChange?: (playing: boolean) => void) {
    if (this.isBgmPlaying) {
      this.stopBackgroundMusic();
      onStateChange?.(false);
      return false;
    } else {
      this.startBackgroundMusic();
      onStateChange?.(true);
      return true;
    }
  }

  private playWarmPianoTone(
    ctx: AudioContext,
    freq: number,
    peakGain: number,
    durationSec: number,
    waveform: OscillatorType = 'triangle',
    cutoffHz = 1850
  ) {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = waveform;
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoffHz, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peakGain, now + 0.032);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + durationSec + 0.04);
  }

  private stopSynthTimerOnly() {
    if (this.bgmTimer) {
      window.clearTimeout(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  private runMelodyLoop() {
    this.stopSynthTimerOnly();
    let stepIdx = 0;

    const playNext = () => {
      if (
        !this.isBgmPlaying ||
        !this.ctx ||
        this.ytActuallyPlaying ||
        (this.audioTrackUrl && !this.audioElFailed)
      ) {
        this.bgmTimer = null;
        return;
      }

      const currentStep = CAM_ON_ARRANGEMENT[stepIdx % CAM_ON_ARRANGEMENT.length];
      stepIdx++;

      if (this.ctx.state === 'running') {
        if (currentStep.bass) {
          this.playWarmPianoTone(this.ctx, currentStep.bass, 0.032, 1.15, 'sine', 900);
        }
        if (currentStep.chord) {
          currentStep.chord.forEach((cFreq, idx) => {
            window.setTimeout(() => {
              if (this.ctx && this.isBgmPlaying && this.ctx.state === 'running') {
                this.playWarmPianoTone(this.ctx, cFreq, 0.018, 0.95, 'sine', 1400);
              }
            }, idx * 24);
          });
        }
        if (currentStep.melody) {
          const vel = currentStep.melodyVelocity ?? 1;
          this.playWarmPianoTone(
            this.ctx,
            currentStep.melody,
            0.046 * vel,
            currentStep.melodyHoldSec ?? 0.65,
            'triangle',
            2000
          );
        }
      }

      this.bgmTimer = window.setTimeout(playNext, currentStep.durationMs);
    };

    playNext();
  }

  private startSynthLoop() {
    const ctx = this.getContext();
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      this.attachUnlockOnGesture();
      ctx.resume().catch(() => {});
    }

    if (!this.bgmTimer) {
      this.runMelodyLoop();
    }
  }

  startBackgroundMusic() {
    this.isBgmPlaying = true;
    this.notifyListeners();

    if (this.audioTrackUrl && !this.audioElFailed) {
      this.pauseYouTubeOnly();
      this.stopFallbackVocalAndSynth();
      this.playExternalAudio();
      return;
    }

    this.startDefaultOfficialTrack();
  }

  stopBackgroundMusic() {
    this.isBgmPlaying = false;
    this.notifyListeners();
    this.pauseYouTubeOnly();
    this.stopFallbackVocalAndSynth();
    if (this.audioEl) {
      this.audioEl.pause();
    }
  }

  isPlaying() {
    return this.isBgmPlaying;
  }
}

export const soundManager = new SoundManager();
