"use client";

/**
 * Pure Web Audio API synthesizer delivering a cinema-grade Swiss-minimalist
 * soundscape for both UI interactions and the 22-second Manifesto Film.
 * Zero external audio assets required.
 */
class SoundEngine {
  private ctx: AudioContext | null = null;

  // Continuous 880Hz flatline tone state
  private flatlineOsc: OscillatorNode | null = null;
  private flatlineGain: GainNode | null = null;

  // Continuous dark minimal ambient drone state
  private droneOscSub: OscillatorNode | null = null;
  private droneOscMid: OscillatorNode | null = null;
  private droneLfo: OscillatorNode | null = null;
  private droneLfoGain: GainNode | null = null;
  private droneFilter: BiquadFilterNode | null = null;
  private droneGain: GainNode | null = null;

  // Cached short noise buffer for mechanical/percussive transients
  private noiseBuffer: AudioBuffer | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private getNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.noiseBuffer && this.noiseBuffer.sampleRate === ctx.sampleRate) {
      return this.noiseBuffer;
    }
    const length = Math.floor(ctx.sampleRate * 0.35);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i += 1) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buffer;
    return buffer;
  }

  public unlock(): void {
    this.ensureContext();
  }

  // ---------------------------------------------------------------------------
  // Global UI Micro-Interactions
  // ---------------------------------------------------------------------------

  public playClick(enabled: boolean): void {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(1450, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.024);

    gain.gain.setValueAtTime(0.075, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.028);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.03);
  }

  public playTelemetryBeep(enabled: boolean, pitch = 960): void {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(pitch, now);
    osc.frequency.setValueAtTime(pitch * 1.25, now + 0.035);

    gain.gain.setValueAtTime(0.055, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.095);
  }

  // ---------------------------------------------------------------------------
  // Continuous Dark Minimal Ambient Drone (55Hz / 110Hz + LFO Lowpass Pad)
  // ---------------------------------------------------------------------------

  public startAmbientDrone(enabled: boolean): void {
    if (!enabled) return;
    if (this.droneGain) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    const oscSub = ctx.createOscillator();
    oscSub.type = "sine";
    oscSub.frequency.setValueAtTime(55, now);

    const oscMid = ctx.createOscillator();
    oscMid.type = "triangle";
    oscMid.frequency.setValueAtTime(110.35, now);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(220, now);
    filter.Q.setValueAtTime(1.5, now);

    const lfo = ctx.createOscillator();
    lfo.type = "sine";
    lfo.frequency.setValueAtTime(0.18, now);

    const lfoGain = ctx.createGain();
    lfoGain.gain.setValueAtTime(95, now);

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.linearRampToValueAtTime(0.065, now + 0.65);

    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);

    oscSub.connect(filter);
    oscMid.connect(filter);
    filter.connect(masterGain);
    masterGain.connect(ctx.destination);

    oscSub.start(now);
    oscMid.start(now);
    lfo.start(now);

    this.droneOscSub = oscSub;
    this.droneOscMid = oscMid;
    this.droneLfo = lfo;
    this.droneLfoGain = lfoGain;
    this.droneFilter = filter;
    this.droneGain = masterGain;
  }

  public stopAmbientDrone(): void {
    const oscSub = this.droneOscSub;
    const oscMid = this.droneOscMid;
    const lfo = this.droneLfo;
    const lfoGain = this.droneLfoGain;
    const filter = this.droneFilter;
    const gain = this.droneGain;

    this.droneOscSub = null;
    this.droneOscMid = null;
    this.droneLfo = null;
    this.droneLfoGain = null;
    this.droneFilter = null;
    this.droneGain = null;

    if (!gain) return;

    if (this.ctx) {
      try {
        const now = this.ctx.currentTime;
        gain.gain.cancelScheduledValues(now);
        gain.gain.setTargetAtTime(0.0001, now, 0.1);
      } catch {
        // Ignore cleanup errors on closed context
      }
    }

    setTimeout(() => {
      [oscSub, oscMid, lfo].forEach((node) => {
        if (!node) return;
        try {
          node.stop();
          node.disconnect();
        } catch {
          // Already stopped
        }
      });
      [lfoGain, filter, gain].forEach((node) => {
        if (!node) return;
        try {
          node.disconnect();
        } catch {
          // Already disconnected
        }
      });
    }, 380);
  }

  // ---------------------------------------------------------------------------
  // Scene 01-02: Mechanical Shutter Reveal & Invert Flash Whoosh
  // ---------------------------------------------------------------------------

  public playShutterClick(enabled: boolean): void {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // Crisp mechanical transient noise
    const noise = ctx.createBufferSource();
    noise.buffer = this.getNoiseBuffer(ctx);
    const hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.setValueAtTime(2400, now);
    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.065, now);
    nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.022);

    noise.connect(hp);
    hp.connect(nGain);
    nGain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.025);

    // Pitched shutter body tick
    const osc = ctx.createOscillator();
    const oGain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(1650, now);
    osc.frequency.exponentialRampToValueAtTime(340, now + 0.028);
    oGain.gain.setValueAtTime(0.07, now);
    oGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);

    osc.connect(oGain);
    oGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.032);
  }

  public playInvertWhoosh(enabled: boolean): void {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // Filtered low-frequency air whoosh
    const noise = ctx.createBufferSource();
    noise.buffer = this.getNoiseBuffer(ctx);
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(520, now);
    bp.frequency.exponentialRampToValueAtTime(95, now + 0.17);
    bp.Q.setValueAtTime(1.8, now);

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.001, now);
    nGain.gain.linearRampToValueAtTime(0.09, now + 0.03);
    nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

    noise.connect(bp);
    bp.connect(nGain);
    nGain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.19);

    // Sub-bass invert drop
    const osc = ctx.createOscillator();
    const oGain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(145, now);
    osc.frequency.exponentialRampToValueAtTime(48, now + 0.14);
    oGain.gain.setValueAtTime(0.09, now);
    oGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);

    osc.connect(oGain);
    oGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.16);
  }

  // ---------------------------------------------------------------------------
  // Scene 03: Heavy Tactile Stamp Impact ("OUTDATED")
  // ---------------------------------------------------------------------------

  public playStamp(enabled: boolean): void {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // 120Hz punchy sub thud
    const sub = ctx.createOscillator();
    const subGain = ctx.createGain();
    sub.type = "triangle";
    sub.frequency.setValueAtTime(120, now);
    sub.frequency.exponentialRampToValueAtTime(36, now + 0.18);
    subGain.gain.setValueAtTime(0.22, now);
    subGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);

    sub.connect(subGain);
    subGain.connect(ctx.destination);
    sub.start(now);
    sub.stop(now + 0.21);

    // Tactile stamp transient snap
    const noise = ctx.createBufferSource();
    noise.buffer = this.getNoiseBuffer(ctx);
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(950, now);
    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.12, now);
    nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);

    noise.connect(lp);
    lp.connect(nGain);
    nGain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.06);
  }

  // ---------------------------------------------------------------------------
  // Scene 04: ECG Pulse Beeps, 880Hz Flatline & Reboot Synth Swell
  // ---------------------------------------------------------------------------

  public playEcgPulse(enabled: boolean, pitch = 980): void {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // Crisp monitor pulse beep
    const beep = ctx.createOscillator();
    const beepGain = ctx.createGain();
    beep.type = "sine";
    beep.frequency.setValueAtTime(pitch, now);
    beepGain.gain.setValueAtTime(0.0001, now);
    beepGain.gain.linearRampToValueAtTime(0.06, now + 0.008);
    beepGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);

    beep.connect(beepGain);
    beepGain.connect(ctx.destination);
    beep.start(now);
    beep.stop(now + 0.08);

    // Subtle low cardiac thump
    const thump = ctx.createOscillator();
    const thumpGain = ctx.createGain();
    thump.type = "sine";
    thump.frequency.setValueAtTime(72, now);
    thump.frequency.exponentialRampToValueAtTime(38, now + 0.09);
    thumpGain.gain.setValueAtTime(0.11, now);
    thumpGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);

    thump.connect(thumpGain);
    thumpGain.connect(ctx.destination);
    thump.start(now);
    thump.stop(now + 0.11);
  }

  public startFlatline(enabled: boolean): void {
    this.stopFlatline();
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(880, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.05, now + 0.06);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);

    this.flatlineOsc = osc;
    this.flatlineGain = gain;
  }

  public stopFlatline(): void {
    if (this.flatlineGain && this.ctx) {
      try {
        const now = this.ctx.currentTime;
        this.flatlineGain.gain.cancelScheduledValues(now);
        this.flatlineGain.gain.setTargetAtTime(0.0001, now, 0.02);
      } catch {
        // Ignore cleanup errors on closed context
      }
    }
    if (this.flatlineOsc) {
      const osc = this.flatlineOsc;
      setTimeout(() => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // Already stopped
        }
      }, 65);
    }
    this.flatlineOsc = null;
    this.flatlineGain = null;
  }

  public playRebootSwell(enabled: boolean): void {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(220, now);
    filter.frequency.exponentialRampToValueAtTime(2600, now + 0.36);
    filter.Q.setValueAtTime(2.2, now);

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.linearRampToValueAtTime(0.085, now + 0.24);
    masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);

    filter.connect(masterGain);
    masterGain.connect(ctx.destination);

    [110, 220].forEach((baseFreq) => {
      const osc = ctx.createOscillator();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 2, now + 0.38);
      osc.connect(filter);
      osc.start(now);
      osc.stop(now + 0.68);
    });
  }

  // ---------------------------------------------------------------------------
  // Scene 05-06: Digital Arpeggio Ticks & Velocity Percussive Hits
  // ---------------------------------------------------------------------------

  public playArpeggioTick(enabled: boolean, stepIndex: number): void {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const scale = [523.25, 659.25, 783.99, 987.77, 1046.5];
    const freq = scale[stepIndex % scale.length];
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.048, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.09);
  }

  public playVelocityHit(enabled: boolean, stage: number): void {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const pitchBoost = stage * 28;

    // Tight percussive punch
    const osc = ctx.createOscillator();
    const oGain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(170 + pitchBoost, now);
    osc.frequency.exponentialRampToValueAtTime(52, now + 0.085);
    oGain.gain.setValueAtTime(0.14, now);
    oGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.095);

    osc.connect(oGain);
    oGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.1);

    // Crisp transient click
    const noise = ctx.createBufferSource();
    noise.buffer = this.getNoiseBuffer(ctx);
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(1800 + stage * 450, now);
    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.065, now);
    nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);

    noise.connect(bp);
    bp.connect(nGain);
    nGain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.035);
  }

  // ---------------------------------------------------------------------------
  // Scene 07: Pixel-Wipe Descending Blips & Warm Resolving Signature Chord
  // ---------------------------------------------------------------------------

  public playPixelWipeBlips(enabled: boolean): void {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const freqs = [1320, 1174.66, 1046.5, 987.77, 880, 783.99, 659.25, 587.33];

    freqs.forEach((freq, idx) => {
      const t = now + idx * 0.045;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0.025, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.045);
    });
  }

  public playSignatureChord(enabled: boolean): void {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1900, now);
    filter.frequency.exponentialRampToValueAtTime(750, now + 1.5);
    filter.connect(ctx.destination);

    // Warm A-add9 resolving voicing
    const freqs = [110, 220, 329.63, 440, 554.37, 659.25];
    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = i < 2 ? "sine" : "triangle";
      const start = now + i * 0.035;
      osc.frequency.setValueAtTime(f, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(i < 2 ? 0.045 : 0.028, start + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.55);

      osc.connect(gain);
      gain.connect(filter);
      osc.start(start);
      osc.stop(start + 1.6);
    });
  }

  public stopAllFilmAudio(): void {
    this.stopFlatline();
    this.stopAmbientDrone();
  }
}

export const soundEngine = new SoundEngine();
