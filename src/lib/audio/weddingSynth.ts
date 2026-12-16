"use client";

/**
 * Generates a warm, romantic ambient kora/harp-inspired wedding melody
 * using the Web Audio API when no custom MP3 file is supplied.
 */
export class WeddingMelodySynth {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private intervalId: number | null = null;
  private isPlaying = false;
  private isMuted = false;
  private step = 0;

  // Warm D-major pentatonic / maj7 arpeggio notes (Hz)
  private readonly sequence = [
    293.66, 369.99, 440.0, 554.37, 587.33, 440.0, 369.99, 554.37, // Dmaj7
    246.94, 369.99, 440.0, 493.88, 587.33, 493.88, 440.0, 369.99, // Bm7
    196.0, 293.66, 369.99, 493.88, 587.33, 493.88, 369.99, 293.66, // Gmaj7
    220.0, 329.63, 440.0, 554.37, 659.25, 554.37, 440.0, 329.63, // A6
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : 0.22;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playPluck(freq: number, when: number, duration = 1.6) {
    const ctx = this.ctx;
    const master = this.masterGain;
    if (!ctx || !master) return;

    const osc = ctx.createOscillator();
    const subOsc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, when);

    subOsc.type = "sine";
    subOsc.frequency.setValueAtTime(freq * 2, when);

    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.18, when);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2200, when);
    filter.frequency.exponentialRampToValueAtTime(480, when + duration);

    gain.gain.setValueAtTime(0.001, when);
    gain.gain.linearRampToValueAtTime(0.32, when + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0008, when + duration);

    osc.connect(filter);
    subOsc.connect(subGain);
    subGain.connect(filter);
    filter.connect(gain);
    gain.connect(master);

    osc.start(when);
    subOsc.start(when);
    osc.stop(when + duration + 0.05);
    subOsc.stop(when + duration + 0.05);
  }

  private playWarmPad(freq: number, when: number, duration = 3.6) {
    const ctx = this.ctx;
    const master = this.masterGain;
    if (!ctx || !master) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq / 2, when);

    gain.gain.setValueAtTime(0.001, when);
    gain.gain.linearRampToValueAtTime(0.14, when + 0.9);
    gain.gain.exponentialRampToValueAtTime(0.001, when + duration);

    osc.connect(gain);
    gain.connect(master);

    osc.start(when);
    osc.stop(when + duration + 0.05);
  }

  public start() {
    if (this.isPlaying) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.isPlaying = true;
    const tick = () => {
      if (!this.ctx || !this.isPlaying) return;
      const now = this.ctx.currentTime;
      const noteFreq = this.sequence[this.step % this.sequence.length];
      this.playPluck(noteFreq, now, 1.7);

      if (this.step % 8 === 0) {
        this.playWarmPad(noteFreq, now, 3.8);
      }
      this.step += 1;
    };

    tick();
    this.intervalId = window.setInterval(tick, 460);
  }

  public stop() {
    this.isPlaying = false;
    if (this.intervalId !== null) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        muted ? 0 : 0.22,
        this.ctx.currentTime,
        0.08
      );
    }
  }

  public dispose() {
    this.stop();
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
      this.masterGain = null;
    }
  }
}
