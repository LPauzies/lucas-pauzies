import type { FinishId } from '../data/portfolio';

/**
 * Seasonal YouTube Ambient Soundtrack + Delicate Celtic Harp UI Chime Engine
 * - Spring / Summer (and Autumn): https://www.youtube.com/watch?v=JuYp5V3Xq_E
 * - Winter:                       https://www.youtube.com/watch?v=eiPGbPoBNtU
 * - Enabled by default with automatic first-gesture browser autoplay unlock
 * - Preserves subtle Web Audio harp chimes on chapter navigation
 */

const SEASON_YOUTUBE_IDS: Record<FinishId, string> = {
  spring: 'JuYp5V3Xq_E',
  summer: 'JuYp5V3Xq_E',
  autumn: 'JuYp5V3Xq_E',
  winter: 'eiPGbPoBNtU',
};

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  setVolume: (volume: number) => void;
  getPlayerState: () => number;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement | string,
    options: {
      height: string | number;
      width: string | number;
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayer }) => void;
        onStateChange?: (event: { data: number; target: YTPlayer }) => void;
      };
    }
  ) => YTPlayer;
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

class SeasonalSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private enabled = true;
  private currentVideoId: string = SEASON_YOUTUBE_IDS.spring;

  private ytPlayer: YTPlayer | null = null;
  private ytContainer: HTMLDivElement | null = null;
  private ytReady = false;
  private ytPlaying = false;
  private gestureListenersBound = false;

  public isEnabled(): boolean {
    return this.enabled;
  }

  public initSeasonAudio(season: FinishId): void {
    this.currentVideoId = SEASON_YOUTUBE_IDS[season] ?? SEASON_YOUTUBE_IDS.spring;
    this.enabled = true;
    this.mountYouTubePlayer(this.currentVideoId);
    this.bindGestureUnlock();
  }

  public toggle(): boolean {
    if (this.enabled) {
      this.disable();
    } else {
      this.enable();
    }
    return this.enabled;
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.28;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private mountYouTubePlayer(videoId: string): void {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    if (this.ytPlayer) return;

    if (!this.ytContainer) {
      const host = document.createElement('div');
      host.setAttribute('aria-hidden', 'true');
      host.style.position = 'fixed';
      host.style.left = '-9999px';
      host.style.top = '-9999px';
      host.style.width = '1px';
      host.style.height = '1px';
      host.style.opacity = '0';
      host.style.pointerEvents = 'none';
      const inner = document.createElement('div');
      host.appendChild(inner);
      document.body.appendChild(host);
      this.ytContainer = host;
    }

    const createPlayer = () => {
      if (!window.YT?.Player || !this.ytContainer || this.ytPlayer) return;
      const targetEl = this.ytContainer.firstElementChild as HTMLElement;
      this.ytPlayer = new window.YT.Player(targetEl, {
        width: 1,
        height: 1,
        videoId,
        playerVars: {
          autoplay: 1,
          loop: 1,
          playlist: videoId,
          controls: 0,
          disablekb: 1,
          fs: 0,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
          origin: window.location.origin,
        },
        events: {
          onReady: (event) => {
            this.ytReady = true;
            event.target.setVolume(45);
            if (this.enabled) {
              event.target.unMute();
              event.target.playVideo();
            } else {
              event.target.mute();
              event.target.pauseVideo();
            }
          },
          onStateChange: (event) => {
            // 1 = PLAYING, 0 = ENDED
            if (event.data === 1) {
              this.ytPlaying = true;
              this.unbindGestureUnlock();
            } else if (event.data === 0 && this.enabled) {
              event.target.playVideo();
            } else if (event.data === 2) {
              this.ytPlaying = false;
            }
          },
        },
      });
    };

    if (window.YT?.Player) {
      createPlayer();
      return;
    }

    const previousCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previousCallback?.();
      createPlayer();
    };

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.youtube.com/iframe_api"]'
    );
    if (!existingScript) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      document.head.appendChild(script);
    }
  }

  private handleFirstGesture = (): void => {
    if (!this.enabled) return;
    this.ensureContext();
    if (this.ytPlayer && this.ytReady) {
      try {
        this.ytPlayer.unMute();
        this.ytPlayer.setVolume(45);
        this.ytPlayer.playVideo();
      } catch {
        // Ignore transient player errors before full iframe hydration
      }
    }
    if (this.ytPlaying) {
      this.unbindGestureUnlock();
    }
  };

  private bindGestureUnlock(): void {
    if (typeof window === 'undefined' || this.gestureListenersBound) return;
    this.gestureListenersBound = true;
    window.addEventListener('pointerdown', this.handleFirstGesture, { passive: true });
    window.addEventListener('keydown', this.handleFirstGesture, { passive: true });
    window.addEventListener('wheel', this.handleFirstGesture, { passive: true });
    window.addEventListener('touchstart', this.handleFirstGesture, { passive: true });
  }

  private unbindGestureUnlock(): void {
    if (typeof window === 'undefined' || !this.gestureListenersBound) return;
    this.gestureListenersBound = false;
    window.removeEventListener('pointerdown', this.handleFirstGesture);
    window.removeEventListener('keydown', this.handleFirstGesture);
    window.removeEventListener('wheel', this.handleFirstGesture);
    window.removeEventListener('touchstart', this.handleFirstGesture);
  }

  public enable(): void {
    this.enabled = true;
    const ctx = this.ensureContext();
    if (ctx && this.masterGain) {
      const now = ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.28, now, 0.25);
    }

    if (!this.ytPlayer) {
      this.mountYouTubePlayer(this.currentVideoId);
    } else if (this.ytReady) {
      try {
        this.ytPlayer.unMute();
        this.ytPlayer.setVolume(45);
        this.ytPlayer.playVideo();
      } catch {
        // Retry on next gesture
      }
    }
    this.bindGestureUnlock();
    this.playSelect(293.66);
  }

  public disable(): void {
    this.enabled = false;
    this.ytPlaying = false;
    this.unbindGestureUnlock();

    if (this.ytPlayer && this.ytReady) {
      try {
        this.ytPlayer.mute();
        this.ytPlayer.pauseVideo();
      } catch {
        // Already paused
      }
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.0, now, 0.15);
    }
  }

  public playHover(): void {
    if (!this.enabled || !this.ctx || !this.masterGain || this.ctx.state !== 'running') {
      return;
    }
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(587.33, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.028, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.24);
  }

  public playSelect(baseFreq = 293.66): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    const ratios = [1, 1.1892, 1.4983, 2];

    ratios.forEach((ratio, idx) => {
      if (!this.masterGain) return;
      const start = now + idx * 0.055;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(baseFreq * ratio, start);

      const peak = 0.038 / (1 + idx * 0.35);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(peak, start + 0.014);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.68);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(start);
      osc.stop(start + 0.72);
    });
  }

  public dispose(): void {
    this.unbindGestureUnlock();
    if (this.ytPlayer) {
      try {
        this.ytPlayer.destroy();
      } catch {
        // Ignore teardown errors
      }
      this.ytPlayer = null;
    }
    if (this.ytContainer) {
      this.ytContainer.remove();
      this.ytContainer = null;
    }
    this.ytReady = false;
    this.ytPlaying = false;
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
    this.masterGain = null;
    this.enabled = false;
  }
}

export const soundEngine = new SeasonalSoundEngine();
