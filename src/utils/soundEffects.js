/**
 * Synthesized Web Audio Sound Effects Engine
 * 100% self-contained using Web Audio API — zero external MP3/WAV files required.
 * Provides tactile audio feedback for clicks, whooshes, chimes, pops, and celebrations.
 */

class SoundEffectsEngine {
  constructor() {
    this.audioCtx = null;
    this.muted = false;
    this.musicPlaying = false;
    this.musicTimer = null;
    this.musicGain = null;
    this.noiseBuffer = null;
    this.currentStep = 0;
  }

  init() {
    if (!this.audioCtx && typeof window !== 'undefined') {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        this.audioCtx = new AudioContextClass();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.musicGain && this.audioCtx) {
      this.musicGain.gain.setTargetAtTime(muted ? 0 : 0.16, this.audioCtx.currentTime, 0.05);
    }
  }

  isMuted() {
    return this.muted;
  }

  // Soft tactile click
  playClick() {
    if (this.muted) return;
    this.init();
    if (!this.audioCtx) return;

    try {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(600, this.audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(180, this.audioCtx.currentTime + 0.04);

      gain.gain.setValueAtTime(0.08, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.04);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start();
      osc.stop(this.audioCtx.currentTime + 0.04);
    } catch (e) {
      // Audio autoplay policy fallback
    }
  }

  // Smooth stage slide / whoosh
  playWhoosh() {
    if (this.muted) return;
    this.init();
    if (!this.audioCtx) return;

    try {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(220, this.audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(480, this.audioCtx.currentTime + 0.12);
      osc.frequency.exponentialRampToValueAtTime(120, this.audioCtx.currentTime + 0.22);

      gain.gain.setValueAtTime(0.001, this.audioCtx.currentTime);
      gain.gain.linearRampToValueAtTime(0.06, this.audioCtx.currentTime + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.22);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start();
      osc.stop(this.audioCtx.currentTime + 0.22);
    } catch (e) {}
  }

  // Sparkle / Lightbulb discovery chime
  playSparkle() {
    if (this.muted) return;
    this.init();
    if (!this.audioCtx) return;

    try {
      const freqs = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6 arpeggio
      freqs.forEach((freq, idx) => {
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime + idx * 0.05);

        gain.gain.setValueAtTime(0.001, this.audioCtx.currentTime + idx * 0.05);
        gain.gain.linearRampToValueAtTime(0.05, this.audioCtx.currentTime + idx * 0.05 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + idx * 0.05 + 0.25);

        osc.connect(gain);
        gain.connect(this.audioCtx.destination);

        osc.start(this.audioCtx.currentTime + idx * 0.05);
        osc.stop(this.audioCtx.currentTime + idx * 0.05 + 0.25);
      });
    } catch (e) {}
  }

  // Bubble pop
  playPop() {
    if (this.muted) return;
    this.init();
    if (!this.audioCtx) return;

    try {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(320, this.audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(900, this.audioCtx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.1, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.08);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start();
      osc.stop(this.audioCtx.currentTime + 0.08);
    } catch (e) {}
  }

  // Celebratory Milestone Chord (Admitted!)
  playCelebration() {
    if (this.muted) return;
    this.init();
    if (!this.audioCtx) return;

    try {
      // Major triad chord: C, E, G, High C
      const chord = [261.63, 329.63, 392.0, 523.25];
      chord.forEach((freq) => {
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);

        gain.gain.setValueAtTime(0.001, this.audioCtx.currentTime);
        gain.gain.linearRampToValueAtTime(0.06, this.audioCtx.currentTime + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.8);

        osc.connect(gain);
        gain.connect(this.audioCtx.destination);

        osc.start();
        osc.stop(this.audioCtx.currentTime + 0.8);
      });
    } catch (e) {}
  }

  // =========================================================================
  // FUNKY STORY GROOVE ENGINE (108 BPM E-Dorian Synth-Funk Loop)
  // Zero external audio files — lightweight Web Audio lookahead scheduler
  // =========================================================================
  _ensureNoiseBuffer() {
    if (this.noiseBuffer || !this.audioCtx) return;
    const length = this.audioCtx.sampleRate * 0.25;
    const buffer = this.audioCtx.createBuffer(1, length, this.audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buffer;
  }

  _playFunkKick(time) {
    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(135, time);
    osc.frequency.exponentialRampToValueAtTime(44, time + 0.11);
    gain.gain.setValueAtTime(0.55, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.16);
    osc.connect(gain);
    gain.connect(this.musicGain);
    osc.start(time);
    osc.stop(time + 0.17);
  }

  _playFunkSnare(time) {
    this._ensureNoiseBuffer();
    if (this.noiseBuffer) {
      const noise = this.audioCtx.createBufferSource();
      noise.buffer = this.noiseBuffer;
      const filter = this.audioCtx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1800, time);
      const gain = this.audioCtx.createGain();
      gain.gain.setValueAtTime(0.24, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.12);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.musicGain);
      noise.start(time);
      noise.stop(time + 0.13);
    }
    const body = this.audioCtx.createOscillator();
    const bGain = this.audioCtx.createGain();
    body.type = 'triangle';
    body.frequency.setValueAtTime(195, time);
    body.frequency.exponentialRampToValueAtTime(110, time + 0.06);
    bGain.gain.setValueAtTime(0.18, time);
    bGain.gain.exponentialRampToValueAtTime(0.001, time + 0.07);
    body.connect(bGain);
    bGain.connect(this.musicGain);
    body.start(time);
    body.stop(time + 0.08);
  }

  _playFunkHat(time, accent = false) {
    this._ensureNoiseBuffer();
    if (!this.noiseBuffer) return;
    const noise = this.audioCtx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    const filter = this.audioCtx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(6500, time);
    const gain = this.audioCtx.createGain();
    gain.gain.setValueAtTime(accent ? 0.1 : 0.045, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + (accent ? 0.06 : 0.03));
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicGain);
    noise.start(time);
    noise.stop(time + 0.07);
  }

  _playFunkBass(time, freq, dur = 0.16) {
    const osc = this.audioCtx.createOscillator();
    const filter = this.audioCtx.createBiquadFilter();
    const gain = this.audioCtx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, time);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(950, time);
    filter.frequency.exponentialRampToValueAtTime(240, time + dur);
    filter.Q.value = 3.5;
    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(0.28, time + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, time + dur);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicGain);
    osc.start(time);
    osc.stop(time + dur + 0.02);
  }

  _playFunkClav(time, freqs) {
    freqs.forEach((freq) => {
      const osc = this.audioCtx.createOscillator();
      const filter = this.audioCtx.createBiquadFilter();
      const gain = this.audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, time);
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1400, time);
      gain.gain.setValueAtTime(0.001, time);
      gain.gain.linearRampToValueAtTime(0.075, time + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.14);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.musicGain);
      osc.start(time);
      osc.stop(time + 0.15);
    });
  }

  startStoryMusic() {
    this.init();
    if (this.musicPlaying || !this.audioCtx) return;

    try {
      if (!this.musicGain) {
        this.musicGain = this.audioCtx.createGain();
        this.musicGain.gain.value = this.muted ? 0 : 0.16;
        this.musicGain.connect(this.audioCtx.destination);
      } else {
        this.musicGain.gain.setTargetAtTime(this.muted ? 0 : 0.16, this.audioCtx.currentTime, 0.08);
      }

      this.musicPlaying = true;
      this.currentStep = 0;

      // 108 BPM -> 16th note = 138.89ms
      const stepDur = 60 / 108 / 4;
      let nextNoteTime = this.audioCtx.currentTime + 0.05;

      // 32-step (2-bar) E-Dorian funk bassline (Hz)
      const bassPattern = [
        82.41, null, 82.41, 98.00,  null, null, 110.00, 123.47,
        82.41, null, 146.83, null,  123.47, 110.00, 98.00, null,
        82.41, null, 82.41, 98.00,  null, 110.00, null, 123.47,
        146.83, null, 164.81, 146.83, 123.47, null, 110.00, 98.00
      ];
      const kickSteps = [1, 0, 0, 0,  0, 0, 1, 0,  0, 0, 1, 0,  0, 0, 0, 0];
      const snareSteps = [0, 0, 0, 0,  1, 0, 0, 0,  0, 0, 0, 0,  1, 0, 0, 1];
      const clavChords = {
        6: [329.63, 392.0, 493.88],   // Em7
        14: [293.66, 369.99, 440.0],  // D/A
        22: [329.63, 392.0, 493.88],  // Em7
        28: [293.66, 392.0, 493.88]   // G/D
      };

      const schedule = () => {
        if (!this.musicPlaying || !this.audioCtx) return;
        while (nextNoteTime < this.audioCtx.currentTime + 0.18) {
          const step16 = this.currentStep % 16;
          const step32 = this.currentStep % 32;

          if (!this.muted && this.audioCtx.state === 'running') {
            if (kickSteps[step16]) this._playFunkKick(nextNoteTime);
            if (snareSteps[step16]) this._playFunkSnare(nextNoteTime);
            this._playFunkHat(nextNoteTime, step16 % 4 === 2);
            if (bassPattern[step32]) this._playFunkBass(nextNoteTime, bassPattern[step32]);
            if (clavChords[step32]) this._playFunkClav(nextNoteTime, clavChords[step32]);
          }

          nextNoteTime += stepDur;
          this.currentStep = (this.currentStep + 1) % 32;
        }
        this.musicTimer = setTimeout(schedule, 50);
      };

      schedule();
    } catch (e) {
      this.musicPlaying = false;
    }
  }

  stopStoryMusic() {
    this.musicPlaying = false;
    if (this.musicTimer) {
      clearTimeout(this.musicTimer);
      this.musicTimer = null;
    }
    if (this.musicGain && this.audioCtx) {
      this.musicGain.gain.setTargetAtTime(0, this.audioCtx.currentTime, 0.03);
    }
  }
}

export const sfx = new SoundEffectsEngine();

