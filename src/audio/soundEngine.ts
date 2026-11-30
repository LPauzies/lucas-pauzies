class ProceduralSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneOscA: OscillatorNode | null = null;
  private droneOscB: OscillatorNode | null = null;
  private droneGain: GainNode | null = null;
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

  public enable(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    this.enabled = true;

    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(0.32, now, 0.25);

    if (!this.droneOscA) {
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 260;
      filter.Q.value = 1.2;

      this.droneGain = ctx.createGain();
      this.droneGain.gain.value = 0.065;
      filter.connect(this.droneGain);
      this.droneGain.connect(this.masterGain);

      this.droneOscA = ctx.createOscillator();
      this.droneOscA.type = 'sine';
      this.droneOscA.frequency.value = 65.41; // C2
      this.droneOscA.connect(filter);
      this.droneOscA.start();

      this.droneOscB = ctx.createOscillator();
      this.droneOscB.type = 'triangle';
      this.droneOscB.frequency.value = 98.0; // G2
      this.droneOscB.connect(filter);
      this.droneOscB.start();
    }

    this.playSelect(440);
  }

  public disable(): void {
    this.enabled = false;
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(0.0, now, 0.15);
  }

  public playHover(): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(587.33, now);
    osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.07);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.045, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.15);
  }

  public playSelect(baseFreq = 392): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const harmonics = [1, 1.5, 2];

    harmonics.forEach((ratio, idx) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(baseFreq * ratio, now + idx * 0.025);

      const peak = 0.055 / (idx + 1);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.025);
      gain.gain.linearRampToValueAtTime(peak, now + idx * 0.025 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42 + idx * 0.05);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now + idx * 0.025);
      osc.stop(now + 0.5 + idx * 0.05);
    });
  }

  public dispose(): void {
    try {
      this.droneOscA?.stop();
      this.droneOscB?.stop();
    } catch {
      // Oscillator already stopped
    }
    this.droneOscA = null;
    this.droneOscB = null;
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
    this.masterGain = null;
    this.enabled = false;
  }
}

export const soundEngine = new ProceduralSoundEngine();
