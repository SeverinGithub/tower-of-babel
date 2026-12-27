/** Alle Töne entstehen hier mit der Web Audio API, ohne Dateien. */
export class Sound {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private noise: AudioBuffer | null = null;
  private streak = 0;
  private lastPlace = 0;
  private busy = 0;
  private foot = false;
  volume = 0.6;

  /** Erst nach einer Eingabe des Spielers erlaubt. */
  start() {
    if (!this.ctx) {
      this.ctx = new AudioContext();
      this.master = this.ctx.createGain();
      this.master.connect(this.ctx.destination);
      this.noise = this.ctx.createBuffer(1, this.ctx.sampleRate, this.ctx.sampleRate);
      const d = this.noise.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    void this.ctx.resume();
    this.setVolume(this.volume);
  }

  setVolume(v: number) {
    this.volume = v;
    if (this.master) this.master.gain.value = v * v;
  }

  private tone(freq: number, dur: number, gain: number, type: OscillatorType = 'sine', delay = 0, bend = 1) {
    if (!this.ctx || !this.master) return;
    const t = this.ctx.currentTime + delay;
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    o.frequency.exponentialRampToValueAtTime(freq * bend, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.master);
    o.start(t);
    o.stop(t + dur + 0.02);
  }

  private hiss(freq: number, q: number, dur: number, gain: number, delay = 0) {
    if (!this.ctx || !this.master || !this.noise) return;
    const t = this.ctx.currentTime + delay;
    const s = this.ctx.createBufferSource(), f = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
    s.buffer = this.noise;
    f.type = 'bandpass';
    f.frequency.value = freq;
    f.Q.value = q;
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f).connect(g).connect(this.master);
    s.start(t, Math.random() * 0.5);
    s.stop(t + dur);
  }

  scoop() { this.hiss(500, 1.2, 0.22, 0.7); this.tone(150, 0.16, 0.25, 'sine', 0, 0.6); }
  fill() { this.hiss(320, 1, 0.28, 0.8); this.tone(110, 0.2, 0.35, 'sine', 0, 0.55); }
  take() { this.hiss(1400, 2, 0.07, 0.5); this.tone(260, 0.08, 0.25, 'triangle'); }
  blow() { this.hiss(900, 0.6, 0.35, 0.16); }
  buy() { [660, 880, 1320].forEach((f, i) => this.tone(f, 0.16, 0.16, 'triangle', i * 0.06)); }
  deny() { this.tone(170, 0.14, 0.2, 'square', 0, 0.8); }
  remove() { this.hiss(400, 1, 0.25, 0.6); }
  star() { [784, 988, 1175, 1568].forEach((f, i) => this.tone(f, 0.5, 0.12, 'sine', i * 0.09)); }

  /** Ein Vogel fliegt auf: ein paar schnelle, leiser werdende Flügelschläge. */
  flutter(nearness: number) {
    for (let i = 0; i < 6; i++) this.hiss(700 + Math.random() * 500, 0.9, 0.07, 0.2 * nearness * (1 - i / 7), i * 0.09);
  }

  /** Hantelzug: Mit der Combo steigt der Ton. */
  lift(quality: 'perfect' | 'good' | 'miss', combo: number) {
    this.hiss(260, 0.8, 0.3, 0.3);
    if (quality === 'miss') { this.tone(120, 0.25, 0.4, 'sine', 0, 0.6); return; }
    const f = 330 * 2 ** (Math.min(12, combo) / 12);
    this.tone(f, 0.18, 0.14, 'triangle');
    if (quality === 'perfect') this.tone(f * 1.5, 0.26, 0.12, 'triangle', 0.07);
  }

  /** Arbeiten an einer Maschine: schaben und klopfen. */
  work() { this.hiss(1300, 1.4, 0.16, 0.28); this.tone(210, 0.07, 0.16, 'triangle', 0.05, 0.8); }
  /** Wurf einer Maschine. */
  whoosh(nearness: number) { this.hiss(420, 0.7, 0.45, 0.5 * nearness); this.tone(95, 0.2, 0.4 * nearness, 'sine', 0, 0.6); }
  /** Trommel, Gong und Horn. */
  call(kind: 'drum' | 'gong' | 'horn') {
    if (kind === 'drum') [0, 0.22, 0.44, 0.55, 0.66].forEach((d) => this.tone(96, 0.24, 0.6, 'sine', d, 0.5));
    if (kind === 'gong') [98, 147, 233, 311].forEach((f) => this.tone(f, 3, 0.16, 'sine', 0, 0.97));
    if (kind === 'horn') [147, 220, 294].forEach((f, i) => this.tone(f, 1.8, 0.1, 'sawtooth', i * 0.12, 1.03));
  }

  /** Ein Schritt auf den Latten, links und rechts klingen verschieden. */
  stride(fast: boolean) {
    this.foot = !this.foot;
    this.hiss(this.foot ? 420 : 520, 1.2, 0.07, 0.35);
    this.tone(this.foot ? 105 : 125, 0.09, 0.3, 'sine', 0, 0.6);
    if (fast) this.tone(this.foot ? 523 : 659, 0.07, 0.04, 'triangle', 0.01);
  }

  /** Klack. Wer zügig setzt, hört eine kleine Tonleiter. */
  place(nearness: number) {
    const now = performance.now();
    if (nearness < 1 && now - this.busy < 60) return;
    this.busy = now;
    if (nearness === 1) {
      this.streak = now - this.lastPlace < 900 ? Math.min(14, this.streak + 1) : 0;
      this.lastPlace = now;
      const scale = [0, 2, 4, 7, 9];
      const n = scale[this.streak % 5] + 12 * Math.floor(this.streak / 5);
      this.tone(392 * 2 ** (n / 12), 0.12, 0.1, 'triangle', 0.02);
    }
    this.hiss(1900, 1.5, 0.05, 0.9 * nearness);
    this.tone(180, 0.1, 0.5 * nearness, 'sine', 0, 0.5);
  }

  layer() {
    [262, 330, 392, 523, 659].forEach((f, i) => this.tone(f, 1.1, 0.13, 'triangle', i * 0.1));
    this.tone(65, 1.2, 0.5, 'sine', 0, 0.7);
  }

  finish() {
    [262, 392, 523, 659, 784, 1047, 1319].forEach((f, i) => this.tone(f, 2.4, 0.13, 'triangle', i * 0.18));
  }
}
