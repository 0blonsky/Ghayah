import { AudioMixState } from '../types';

/**
 * Pure Web Audio API soundscape engine.
 * Generates soft rain, forest wind, gentle stream, white noise,
 * a warm Pomodoro completion bell, and a serene Chopin Ballade no.1 inspired piano motif.
 */
class RelaxAudioEngine {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private pinkBuffer: AudioBuffer | null = null;
  private brownBuffer: AudioBuffer | null = null;

  private gains: {
    rain?: GainNode;
    wind?: GainNode;
    stream?: GainNode;
    whiteNoise?: GainNode;
    music?: GainNode;
  } = {};

  private initialized = false;
  private musicTimer: number | null = null;
  private musicStep = 0;

  // Soft G minor arpeggiated piano notes inspired by Chopin Ballade no. 1 opening mood
  private readonly pianoMotif: Array<{ freq: number; dur: number }> = [
    { freq: 196.0, dur: 1.4 },  // G3
    { freq: 233.08, dur: 1.1 }, // Bb3
    { freq: 293.66, dur: 1.2 }, // D4
    { freq: 392.0, dur: 2.0 },  // G4
    { freq: 349.23, dur: 1.2 }, // F4
    { freq: 311.13, dur: 1.6 }, // Eb4
    { freq: 293.66, dur: 1.8 }, // D4
    { freq: 233.08, dur: 1.3 }, // Bb3
    { freq: 196.0, dur: 1.6 },  // G3
    { freq: 261.63, dur: 1.2 }, // C4
    { freq: 311.13, dur: 1.5 }, // Eb4
    { freq: 392.0, dur: 1.8 },  // G4
    { freq: 369.99, dur: 1.4 }, // F#4
    { freq: 293.66, dur: 2.2 }, // D4
    { freq: 220.0, dur: 1.4 },  // A3
    { freq: 196.0, dur: 2.4 },  // G3
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (!this.initialized) {
      this.setupNodes(this.ctx);
      this.initialized = true;
    }
    return this.ctx;
  }

  private createNoiseBuffers(ctx: AudioContext) {
    const length = ctx.sampleRate * 3;

    // White noise
    const white = ctx.createBuffer(1, length, ctx.sampleRate);
    const wData = white.getChannelData(0);
    for (let i = 0; i < length; i += 1) {
      wData[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = white;

    // Pink noise (gentle rain / soft hiss)
    const pink = ctx.createBuffer(1, length, ctx.sampleRate);
    const pData = pink.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    let b3 = 0;
    let b4 = 0;
    let b5 = 0;
    let b6 = 0;
    for (let i = 0; i < length; i += 1) {
      const whiteVal = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + whiteVal * 0.0555179;
      b1 = 0.99332 * b1 + whiteVal * 0.0750759;
      b2 = 0.969 * b2 + whiteVal * 0.153852;
      b3 = 0.8665 * b3 + whiteVal * 0.3104856;
      b4 = 0.55 * b4 + whiteVal * 0.5329522;
      b5 = -0.7616 * b5 - whiteVal * 0.016898;
      pData[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + whiteVal * 0.5362) * 0.08;
      b6 = whiteVal * 0.115926;
    }
    this.pinkBuffer = pink;

    // Brown noise (forest wind / stream rumble)
    const brown = ctx.createBuffer(1, length, ctx.sampleRate);
    const brData = brown.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < length; i += 1) {
      const whiteVal = Math.random() * 2 - 1;
      brData[i] = (lastOut + 0.02 * whiteVal) / 1.02;
      lastOut = brData[i];
      brData[i] *= 2.4;
    }
    this.brownBuffer = brown;
  }

  private setupNodes(ctx: AudioContext) {
    this.createNoiseBuffers(ctx);

    const createLoop = (buffer: AudioBuffer) => {
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.loop = true;
      return src;
    };

    // Rain: pink noise bandpass around soft droplets
    if (this.pinkBuffer) {
      const rainSrc = createLoop(this.pinkBuffer);
      const rainFilter = ctx.createBiquadFilter();
      rainFilter.type = 'bandpass';
      rainFilter.frequency.value = 1400;
      rainFilter.Q.value = 0.7;
      const rainGain = ctx.createGain();
      rainGain.gain.value = 0;
      rainSrc.connect(rainFilter).connect(rainGain).connect(ctx.destination);
      rainSrc.start();
      this.gains.rain = rainGain;
    }

    // Wind: brown noise lowpass with subtle slow drift
    if (this.brownBuffer) {
      const windSrc = createLoop(this.brownBuffer);
      const windFilter = ctx.createBiquadFilter();
      windFilter.type = 'lowpass';
      windFilter.frequency.value = 340;
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 0.14;
      lfoGain.gain.value = 140;
      lfo.connect(lfoGain).connect(windFilter.frequency);
      lfo.start();
      const windGain = ctx.createGain();
      windGain.gain.value = 0;
      windSrc.connect(windFilter).connect(windGain).connect(ctx.destination);
      windSrc.start();
      this.gains.wind = windGain;
    }

    // Gentle stream: pink noise low-mid shimmer
    if (this.pinkBuffer) {
      const streamSrc = createLoop(this.pinkBuffer);
      const streamFilter = ctx.createBiquadFilter();
      streamFilter.type = 'bandpass';
      streamFilter.frequency.value = 520;
      streamFilter.Q.value = 1.2;
      const streamGain = ctx.createGain();
      streamGain.gain.value = 0;
      streamSrc.connect(streamFilter).connect(streamGain).connect(ctx.destination);
      streamSrc.start();
      this.gains.stream = streamGain;
    }

    // White Noise: softly filtered so it feels warm and non-harsh
    if (this.noiseBuffer) {
      const wnSrc = createLoop(this.noiseBuffer);
      const wnFilter = ctx.createBiquadFilter();
      wnFilter.type = 'lowpass';
      wnFilter.frequency.value = 3800;
      const wnGain = ctx.createGain();
      wnGain.gain.value = 0;
      wnSrc.connect(wnFilter).connect(wnGain).connect(ctx.destination);
      wnSrc.start();
      this.gains.whiteNoise = wnGain;
    }

    // Music bus
    const musicGain = ctx.createGain();
    musicGain.gain.value = 0;
    musicGain.connect(ctx.destination);
    this.gains.music = musicGain;
  }

  public applyMix(mix: AudioMixState) {
    const anyActive =
      mix.rain > 0 || mix.wind > 0 || mix.stream > 0 || mix.whiteNoise > 0 || (mix.musicPlaying && mix.music > 0);
    if (!anyActive && !this.ctx) return;

    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    this.gains.rain?.gain.setTargetAtTime(mix.rain * 0.45, now, 0.15);
    this.gains.wind?.gain.setTargetAtTime(mix.wind * 0.36, now, 0.15);
    this.gains.stream?.gain.setTargetAtTime(mix.stream * 0.42, now, 0.15);
    this.gains.whiteNoise?.gain.setTargetAtTime(mix.whiteNoise * 0.18, now, 0.15);
    this.gains.music?.gain.setTargetAtTime(mix.musicPlaying ? mix.music * 0.28 : 0, now, 0.2);

    if (mix.musicPlaying && mix.music > 0) {
      this.startMusicLoop();
    } else {
      this.stopMusicLoop();
    }
  }

  private playPianoNote(freq: number, dur: number) {
    const ctx = this.ctx;
    const bus = this.gains.music;
    if (!ctx || !bus) return;

    const now = ctx.currentTime;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const env = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, now);
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1200, now);
    filter.frequency.exponentialRampToValueAtTime(420, now + dur);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.65, now + 0.04);
    env.gain.exponentialRampToValueAtTime(0.001, now + dur);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(env).connect(bus);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + dur + 0.08);
    osc2.stop(now + dur + 0.08);
  }

  private startMusicLoop() {
    if (this.musicTimer !== null) return;
    const tick = () => {
      const note = this.pianoMotif[this.musicStep % this.pianoMotif.length];
      this.playPianoNote(note.freq, note.dur);
      this.musicStep += 1;
    };
    tick();
    this.musicTimer = window.setInterval(tick, 1150);
  }

  private stopMusicLoop() {
    if (this.musicTimer !== null) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  public playChime() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const freqs = [523.25, 659.25, 783.99];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + idx * 0.14);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.14);
      gain.gain.linearRampToValueAtTime(0.14, now + idx * 0.14 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.14 + 1.6);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now + idx * 0.14);
      osc.stop(now + idx * 0.14 + 1.7);
    });
  }

  public muteAll() {
    this.stopMusicLoop();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    this.gains.rain?.gain.setTargetAtTime(0, now, 0.1);
    this.gains.wind?.gain.setTargetAtTime(0, now, 0.1);
    this.gains.stream?.gain.setTargetAtTime(0, now, 0.1);
    this.gains.whiteNoise?.gain.setTargetAtTime(0, now, 0.1);
    this.gains.music?.gain.setTargetAtTime(0, now, 0.1);
  }
}

export const audioEngine = new RelaxAudioEngine();
