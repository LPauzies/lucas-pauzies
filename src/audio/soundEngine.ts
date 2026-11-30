/**
 * Procedural Heroic Fantasy Ambience & Medieval Harp Sound Engine (Web Audio API)
 * Inspired by Baldur's Gate 3 "Down by the River":
 * - Gentle babbling river ambience (filtered pink noise with soft wave LFO)
 * - Warm D-Dorian orchestral string/pad drone
 * - Delicate Celtic harp / lute arpeggios on chapter steps and arcane pulses
 */
class ProceduralSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private riverSource: AudioBufferSourceNode | null = null;
  private riverLfo: OscillatorNode | null = null;
  private droneOscs: OscillatorNode[] = [];
  private enabled = false;

  public isEnabled(): boolean {
    return this.enabled;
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
      this.masterGain.gain.value = 0.0;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private startAmbience(ctx: AudioContext, master: GainNode): void {
    // 1. Soft flowing river stream (pink-filtered looping noise buffer + slow wave LFO)
    const sampleRate = ctx.sampleRate;
    const bufferLength = sampleRate * 4;
    const noiseBuffer = ctx.createBuffer(1, bufferLength, sampleRate);
    const data = noiseBuffer.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < bufferLength; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.95 * b2 + white * 0.048;
      data[i] = (b0 + b1 + b2 + white * 0.015) * 0.45;
    }

    const riverFilter = ctx.createBiquadFilter();
    riverFilter.type = 'bandpass';
    riverFilter.frequency.value = 460;
    riverFilter.Q.value = 0.65;

    const riverGain = ctx.createGain();
    riverGain.gain.value = 0.095;

    // Gentle wave modulation so the water feels alive
    this.riverLfo = ctx.createOscillator();
    this.riverLfo.type = 'sine';
    this.riverLfo.frequency.value = 0.18;
    const lfoDepth = ctx.createGain();
    lfoDepth.gain.value = 115;
    this.riverLfo.connect(lfoDepth);
    lfoDepth.connect(riverFilter.frequency);
    this.riverLfo.start();

    this.riverSource = ctx.createBufferSource();
    this.riverSource.buffer = noiseBuffer;
    this.riverSource.loop = true;
    this.riverSource.connect(riverFilter);
    riverFilter.connect(riverGain);
    riverGain.connect(master);
    this.riverSource.start();

    // 2. Warm D-Dorian heroic fantasy pad (D2, A2, F3 lowpass-filtered)
    const padFilter = ctx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.value = 280;
    padFilter.Q.value = 0.8;

    const padGain = ctx.createGain();
    padGain.gain.value = 0.042;
    padFilter.connect(padGain);
    padGain.connect(master);

    const freqs = [73.42, 110.0, 174.61]; // D2, A2, F3
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.value = f;
      osc.connect(padFilter);
      osc.start();
      this.droneOscs.push(osc);
    });
  }

  public enable(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    this.enabled = true;

    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(0.38, now, 0.35);

    if (!this.riverSource) {
      this.startAmbience(ctx, this.masterGain);
    }

    // Play welcoming D-Dorian harp chord
    this.playSelect(293.66);
  }

  public disable(): void {
    this.enabled = false;
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(0.0, now, 0.18);
  }

  public playHover(): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    // Soft single harp pluck
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(587.33, now); // D5

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.036, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.26);
  }

  public playSelect(baseFreq = 293.66): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    // Celtic / BG3 harp arpeggio (root, minor third / fifth, octave)
    const ratios = [1, 1.1892, 1.4983, 2];

    ratios.forEach((ratio, idx) => {
      if (!this.ctx || !this.masterGain) return;
      const start = now + idx * 0.055;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(baseFreq * ratio, start);

      const peak = 0.048 / (1 + idx * 0.35);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(peak, start + 0.014);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.72);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(start);
      osc.stop(start + 0.76);
    });
  }

  public dispose(): void {
    try {
      this.riverSource?.stop();
      this.riverLfo?.stop();
      this.droneOscs.forEach((o) => o.stop());
    } catch {
      // Already stopped
    }
    this.riverSource = null;
    this.riverLfo = null;
    this.droneOscs = [];
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
    this.masterGain = null;
    this.enabled = false;
  }
}

export const soundEngine = new ProceduralSoundEngine();
