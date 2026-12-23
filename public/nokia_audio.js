// =============================================================================
// Nokia 3310 Monophonic Audio Synthesizer (Pure Web Audio API Oscillator)
// Generates authentic 8-bit square-wave sound effects without external audio files
// =============================================================================

class NokiaSoundEngine {
  constructor() {
    this.audioCtx = null;
    this.soundEnabled = true;
  }

  init() {
    if (!this.audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.audioCtx = new AudioContext();
    }
  }

  playTone(freq, durationMs, type = 'square') {
    if (!this.soundEnabled) return;
    try {
      this.init();
      if (this.audioCtx.state === 'suspended') {
        this.audioCtx.resume();
      }

      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);

      gain.gain.setValueAtTime(0.08, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + (durationMs / 1000));

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start();
      osc.stop(this.audioCtx.currentTime + (durationMs / 1000));
    } catch (e) {
      // Audio autoplay policy fallback
    }
  }

  // Extended 8-bit Retro Game Sound Effects
  playNote(freq) { this.playTone(freq, 140, 'square'); }
  keyClick() { this.playTone(1100, 18, 'triangle'); }
  themeSwitch() { this.playTone(660, 45, 'sine'); }
  shoot() { this.playTone(720, 45, 'square'); }
  alienExplode() { this.playTone(160, 140, 'sawtooth'); }
  paddleHit() { this.playTone(600, 40, 'square'); }
  scorePoint() { this.playTone(1050, 90, 'sine'); }
  carromClack() { this.playTone(320, 35, 'triangle'); }
  cricketSmack() { this.playTone(240, 110, 'sawtooth'); }
  gameOverTune() {
    [330, 294, 261, 196].forEach((f, i) => {
      setTimeout(() => this.playTone(f, 150, 'sawtooth'), i * 160);
    });
  }

  // Sound FX
  beep() { this.playTone(880, 50); }
  eatFood() { this.playTone(1320, 80); }
  laser() { this.playTone(550, 60); }
  bounce() { this.playTone(440, 70); }
  hit() { this.playTone(180, 120); }

  // Legendary Nokia Tune (Gran Vals by Francisco Tárrega)
  playNokiaTune() {
    const melody = [
      { f: 1318.51, d: 140 }, // E6
      { f: 1174.66, d: 140 }, // D6
      { f: 739.99,  d: 280 }, // F#5
      { f: 830.61,  d: 280 }, // G#5
      { f: 1108.73, d: 140 }, // C#6
      { f: 987.77,  d: 140 }, // B5
      { f: 587.33,  d: 280 }, // D5
      { f: 659.25,  d: 280 }, // E5
      { f: 987.77,  d: 140 }, // B5
      { f: 880.00,  d: 140 }, // A5
      { f: 554.37,  d: 280 }, // C#5
      { f: 659.25,  d: 280 }, // E5
      { f: 880.00,  d: 560 }  // A5
    ];

    let timeOffset = 0;
    melody.forEach((note) => {
      setTimeout(() => {
        this.playTone(note.f, note.d * 0.9, 'square');
      }, timeOffset);
      timeOffset += note.d * 1.15;
    });
  }

  playCoin() {
    this.playTone(987.77, 70, 'square');
    setTimeout(() => this.playTone(1318.51, 220, 'square'), 75);
  }

  playLevelUp() {
    [523.25, 659.25, 783.99, 1046.50].forEach((f, i) => {
      setTimeout(() => this.playTone(f, 100, 'square'), i * 95);
    });
  }

  playTetrisTheme() {
    const notes = [
      { f: 659.25, d: 220 }, { f: 493.88, d: 110 }, { f: 523.25, d: 110 },
      { f: 587.33, d: 220 }, { f: 523.25, d: 110 }, { f: 493.88, d: 110 },
      { f: 440.00, d: 220 }, { f: 440.00, d: 110 }, { f: 523.25, d: 110 },
      { f: 659.25, d: 220 }, { f: 587.33, d: 110 }, { f: 523.25, d: 110 },
      { f: 493.88, d: 330 }
    ];
    let t = 0;
    notes.forEach(n => {
      setTimeout(() => this.playTone(n.f, n.d * 0.85, 'square'), t);
      t += n.d;
    });
  }
}

window.nokiaAudio = new NokiaSoundEngine();
