// Malt alle Texturen des Spiels selbst, wie mit Pinsel und Tusche. Keine Bilddateien, keine fremden Vorlagen.
// Jede Ebene ist fast grau und wird mit der Farbe des Modells malgenommen. Der Alphakanal trägt die Schraffur.
import * as THREE from 'three';
import { SURFACES, type Surface } from './shapes';

const SIZE = 512, TAU = Math.PI * 2;
/** Dieses Grau lässt die Modellfarbe, wie sie ist. `GAIN` hebt es im Shader wieder auf eins. */
const BASE = 170;
export const GAIN = 1 / ((BASE / 255 + 0.055) / 1.055) ** 2.4;

type Ctx = CanvasRenderingContext2D;
type Rand = () => number;
const INK = (a: number) => `rgba(48,24,12,${a})`, LIGHT = (a: number) => `rgba(255,250,232,${a})`;

function random(seed: number): Rand {
  let s = seed * 7919 + 13;
  return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

/** Zeichnet etwas mit Radius `r` um x, y und wiederholt es über den Rand, damit die Kachel nahtlos bleibt. */
function wrap(c: Ctx, x: number, y: number, r: number, draw: () => void) {
  for (const ox of [-SIZE, 0, SIZE]) for (const oy of [-SIZE, 0, SIZE]) {
    if (x + ox + r < 0 || x + ox - r > SIZE || y + oy + r < 0 || y + oy - r > SIZE) continue;
    c.save();
    c.translate(x + ox, y + oy);
    draw();
    c.restore();
  }
}
/** Weiche Farbflecken: der gemalte Untergrund. */
function blotches(c: Ctx, rnd: Rand, n: number, size: number, strength: number) {
  for (let i = 0; i < n; i++) {
    const r = size * (0.5 + rnd()), warm = rnd(), a = strength * (0.4 + rnd() * 0.6);
    const color = warm < 0.4 ? `70,38,20` : warm < 0.75 ? `255,240,208` : warm < 0.9 ? `210,140,90` : `120,130,150`;
    wrap(c, rnd() * SIZE, rnd() * SIZE, r, () => {
      const g = c.createRadialGradient(0, 0, 0, 0, 0, r);
      g.addColorStop(0, `rgba(${color},${a})`);
      g.addColorStop(0.6, `rgba(${color},${a * 0.6})`);
      g.addColorStop(1, `rgba(${color},0)`);
      c.fillStyle = g;
      c.fillRect(-r, -r, 2 * r, 2 * r);
    });
  }
}
/** Tuschestrich, der dünn beginnt, anschwillt und dünn endet. Punkte relativ zum Anfang. */
function stroke(c: Ctx, pts: [number, number][], width: number, color: string) {
  const left: [number, number][] = [], right: [number, number][] = [];
  pts.forEach(([x, y], i) => {
    const [ax, ay] = pts[Math.max(0, i - 1)], [bx, by] = pts[Math.min(pts.length - 1, i + 1)], l = Math.hypot(bx - ax, by - ay) || 1;
    const w = width * 0.5 * Math.sin(Math.PI * (0.08 + 0.84 * (i / (pts.length - 1)))), nx = (-(by - ay) / l) * w, ny = ((bx - ax) / l) * w;
    left.push([x + nx, y + ny]);
    right.unshift([x - nx, y - ny]);
  });
  c.fillStyle = color;
  c.beginPath();
  [...left, ...right].forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.closePath();
  c.fill();
}
/** Riss mit Knicken, daneben eine helle Kante: So wirkt er eingeritzt. */
function crack(c: Ctx, rnd: Rand, x: number, y: number, len: number, angle: number, width: number) {
  const pts: [number, number][] = [[0, 0]];
  let a = angle;
  for (let i = 0, px = 0, py = 0; i < 6; i++) { a += (rnd() - 0.5) * 1.3; px += Math.cos(a) * len / 6; py += Math.sin(a) * len / 6; pts.push([px, py]); }
  const branch = pts[3], b = a + 1.1;
  wrap(c, x, y, len, () => {
    c.save(); c.translate(1.8, 2); stroke(c, pts, width, LIGHT(0.55)); c.restore();
    stroke(c, pts, width, INK(0.8));
    stroke(c, [branch, [branch[0] + Math.cos(b) * len * 0.13, branch[1] + Math.sin(b) * len * 0.13], [branch[0] + Math.cos(b + 0.4) * len * 0.26, branch[1] + Math.sin(b + 0.4) * len * 0.26]], width * 0.7, INK(0.7));
  });
}
function specks(c: Ctx, rnd: Rand, n: number, max: number, dark = 0.5) {
  for (let i = 0; i < n; i++) {
    const r = 1 + rnd() * max, ink = rnd() < 0.6, x = rnd() * SIZE, y = rnd() * SIZE, turn = rnd() * TAU;
    wrap(c, x, y, r * 2, () => { c.rotate(turn); c.fillStyle = ink ? INK(dark) : LIGHT(0.5); c.beginPath(); c.ellipse(0, 0, r * 1.4, r, 0, 0, TAU); c.fill(); });
  }
}
/** Abgeplatzte Stelle mit Tuschekante oben und Licht unten. */
function chip(c: Ctx, rnd: Rand, x: number, y: number, r: number) {
  const pts = Array.from({ length: 7 }, (_, i) => { const a = (i / 7) * TAU, q = r * (0.6 + rnd() * 0.5); return [Math.cos(a) * q, Math.sin(a) * q * 0.8] as const; });
  wrap(c, x, y, r * 1.5, () => {
    const path = () => { c.beginPath(); pts.forEach(([a, b], i) => (i ? c.lineTo(a, b) : c.moveTo(a, b))); c.closePath(); };
    c.save(); c.translate(1.5, 2.5); path(); c.fillStyle = LIGHT(0.6); c.fill(); c.restore();
    path(); c.fillStyle = 'rgba(96,58,36,.5)'; c.fill();
    c.strokeStyle = INK(0.6); c.lineWidth = 2; c.stroke();
  });
}
const wave = (rnd: Rand, len: number, sway: number, n = 9): [number, number][] => {
  const p = rnd() * TAU, f = 1 + rnd() * 1.5;
  return Array.from({ length: n }, (_, i) => [Math.sin(p + (i / (n - 1)) * TAU * f * 0.5) * sway, (i / (n - 1)) * len]);
};

/** Ein Ziegel oder Turmblock: ein Bild pro Seite, mit Tuscherand, abgestoßenen Ecken und Strohhalmen im Lehm. */
function block(c: Ctx, rnd: Rand, border: number) {
  blotches(c, rnd, 26, 120, 0.3);
  for (let i = 0; i < 26; i++) {
    const w = 60 + rnd() * 160, y = rnd() * SIZE, x = rnd() * SIZE;
    c.save(); c.translate(x, y); c.rotate(-Math.PI / 2 + (rnd() - 0.5) * 0.16);
    stroke(c, wave(rnd, w, 5), 4 + rnd() * 9, rnd() < 0.5 ? INK(0.1) : LIGHT(0.2)); c.restore();
  }
  for (let i = 0; i < 20; i++) {
    c.save(); c.translate(rnd() * SIZE, rnd() * SIZE); c.rotate(rnd() * TAU);
    const l = 12 + rnd() * 24;
    c.lineCap = 'round'; c.strokeStyle = INK(0.55); c.lineWidth = 6; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(l / 2, 5, l, 0); c.stroke();
    c.strokeStyle = 'rgba(255,226,150,.95)'; c.lineWidth = 3; c.stroke(); c.restore();
  }
  specks(c, rnd, 40, 3, 0.4);
  for (let i = 0; i < 3; i++) crack(c, rnd, 80 + rnd() * 350, 80 + rnd() * 350, 90 + rnd() * 130, rnd() * TAU, 6);
  for (let i = 0; i < 4; i++) chip(c, rnd, 60 + rnd() * 400, 60 + rnd() * 400, 9 + rnd() * 16);
  // Licht oben und links, Schatten unten und rechts, außen eine wackelige Tuschelinie
  const rim = (color: string, w: number, side: 'light' | 'dark') => {
    c.fillStyle = color;
    const e = Array.from({ length: 15 }, (_, i) => [i / 14 * SIZE, border * 0.7 + w * (0.55 + rnd() * 0.6)]);
    c.beginPath();
    if (side === 'light') { c.moveTo(0, 0); c.lineTo(SIZE, 0); [...e].reverse().forEach(([x, y]) => c.lineTo(x, y)); } else { c.moveTo(0, SIZE); c.lineTo(SIZE, SIZE); [...e].reverse().forEach(([x, y]) => c.lineTo(x, SIZE - y)); }
    c.closePath(); c.fill();
    c.beginPath();
    if (side === 'light') { c.moveTo(0, 0); c.lineTo(0, SIZE); [...e].reverse().forEach(([y, x]) => c.lineTo(x, y)); } else { c.moveTo(SIZE, 0); c.lineTo(SIZE, SIZE); [...e].reverse().forEach(([y, x]) => c.lineTo(SIZE - x, y)); }
    c.closePath(); c.fill();
  };
  rim(LIGHT(0.26), 15, 'light');
  rim(INK(0.26), 24, 'dark');
  for (let k = 0; k < 4; k++) {
    c.save(); c.translate(SIZE / 2, SIZE / 2); c.rotate(k * Math.PI / 2); c.translate(-SIZE / 2, -SIZE / 2);
    c.fillStyle = INK(0.85); c.beginPath(); c.moveTo(0, 0); c.lineTo(SIZE, 0);
    for (let i = 14; i >= 0; i--) c.lineTo((i / 14) * SIZE, border * (0.55 + rnd() * 0.7));
    c.closePath(); c.fill();
    c.beginPath(); const q = border + 10 + rnd() * 22; c.moveTo(0, 0); c.lineTo(q, 0); c.lineTo(q * 0.5, q * 0.4); c.lineTo(0, q); c.closePath(); c.fill(); c.restore();
  }
}
/** Was Maurer in ihrer Pause so hinterlassen: Männchen, Ziege, Handabdruck und Strichliste. */
function doodles(c: Ctx) {
  const lines = (w: number, color: string) => {
    c.strokeStyle = color; c.lineWidth = w; c.lineCap = c.lineJoin = 'round';
    c.beginPath();
    // Männchen, das einen Ziegel stemmt
    c.moveTo(168, 190); c.arc(140, 190, 28, 0, TAU);
    c.moveTo(140, 218); c.lineTo(138, 300); c.lineTo(112, 352); c.moveTo(138, 300); c.lineTo(168, 350);
    c.moveTo(138, 240); c.lineTo(96, 202); c.lineTo(92, 140); c.moveTo(138, 240); c.lineTo(184, 200); c.lineTo(188, 140);
    c.rect(76, 96, 128, 42);
    c.moveTo(128, 196); c.quadraticCurveTo(140, 210, 153, 195);
    // Ziege
    c.moveTo(300, 310); c.quadraticCurveTo(350, 280, 402, 306); c.quadraticCurveTo(410, 350, 396, 360); c.lineTo(306, 360); c.quadraticCurveTo(290, 340, 300, 310);
    for (const x of [314, 332, 376, 392]) { c.moveTo(x, 360); c.lineTo(x - 2, 402); }
    c.moveTo(398, 312); c.lineTo(424, 276); c.lineTo(456, 288); c.lineTo(446, 306); c.lineTo(408, 322);
    c.moveTo(424, 276); c.quadraticCurveTo(414, 244, 392, 246); c.moveTo(434, 278); c.quadraticCurveTo(430, 244, 410, 234); c.moveTo(446, 306); c.lineTo(440, 330);
    // Strichliste
    for (let i = 0; i < 4; i++) { c.moveTo(300 + i * 20, 120); c.lineTo(296 + i * 20, 182); }
    c.moveTo(286, 170); c.lineTo(372, 130); c.moveTo(392, 120); c.lineTo(388, 182); c.moveTo(412, 122); c.lineTo(410, 180);
    c.stroke();
  };
  c.save(); c.translate(2.5, 3); lines(8, LIGHT(0.6)); c.restore();
  lines(8, INK(0.85));
  c.fillStyle = INK(0.9);
  for (const [x, y] of [[131, 184], [149, 184], [436, 288]]) { c.beginPath(); c.arc(x, y, 4.5, 0, TAU); c.fill(); }
}

const PAINT: Record<Surface, (c: Ctx, rnd: Rand) => void> = {
  plain(c, rnd) { blotches(c, rnd, 24, 110, 0.16); },
  wood(c, rnd) {
    blotches(c, rnd, 18, 110, 0.26);
    for (let i = 0; i < 70; i++) {
      const len = 120 + rnd() * 380, w = 1.5 + rnd() ** 2 * 7, pts = wave(rnd, len, 3 + rnd() * 9), color = rnd() < 0.62 ? INK(0.16 + rnd() * 0.45) : LIGHT(0.14 + rnd() * 0.28);
      wrap(c, rnd() * SIZE, rnd() * SIZE, len, () => stroke(c, pts, w, color));
    }
    for (let i = 0; i < 4; i++) {
      const r = 14 + rnd() * 16, x = rnd() * SIZE, y = rnd() * SIZE;
      wrap(c, x, y, r * 4, () => {
        c.scale(0.72, 1.5);
        c.fillStyle = 'rgba(150,96,56,.55)'; c.beginPath(); c.arc(0, 0, r * 1.5, 0, TAU); c.fill();
        for (const k of [1.5, 1.08, 0.68]) { c.strokeStyle = INK(0.6); c.lineWidth = 2.6; c.beginPath(); c.ellipse(k, k * 2, r * k, r * k, 0, 0, TAU); c.stroke(); }
        c.fillStyle = INK(0.85); c.beginPath(); c.arc(1, 2, r * 0.36, 0, TAU); c.fill();
        c.strokeStyle = LIGHT(0.5); c.lineWidth = 2.5; c.beginPath(); c.arc(0, 0, r * 1.62, 2.6, 4.5); c.stroke();
      });
    }
    for (let i = 0; i < 5; i++) crack(c, rnd, rnd() * SIZE, rnd() * SIZE, 70 + rnd() * 90, Math.PI / 2, 5);
  },
  stone(c, rnd) {
    blotches(c, rnd, 34, 90, 0.3);
    // Behauene Facetten
    for (let i = 0; i < 34; i++) {
      const r = 24 + rnd() * 46, pts = Array.from({ length: 5 }, (_, k) => [Math.cos(k / 5 * TAU + rnd()) * r, Math.sin(k / 5 * TAU + rnd()) * r]), light = rnd() < 0.5;
      wrap(c, rnd() * SIZE, rnd() * SIZE, r * 1.4, () => { c.fillStyle = light ? LIGHT(0.16) : INK(0.1); c.beginPath(); pts.forEach(([x, y], k) => (k ? c.lineTo(x, y) : c.moveTo(x, y))); c.fill(); });
    }
    for (let i = 0; i < 26; i++) { const p: [number, number][] = [[0, 0], [9, 3], [20 + rnd() * 20, 5]], x = rnd() * SIZE, y = rnd() * SIZE, a = rnd() * 0.8 + 0.3; wrap(c, x, y, 50, () => { c.rotate(a); stroke(c, p, 5, INK(0.4)); }); }
    specks(c, rnd, 90, 3.4, 0.45);
    for (let i = 0; i < 6; i++) crack(c, rnd, rnd() * SIZE, rnd() * SIZE, 110 + rnd() * 130, rnd() * TAU, 6);
    for (let i = 0; i < 7; i++) chip(c, rnd, rnd() * SIZE, rnd() * SIZE, 8 + rnd() * 14);
  },
  clay(c, rnd) {
    blotches(c, rnd, 30, 90, 0.26);
    // Glattgestrichen mit den Fingern
    for (let i = 0; i < 26; i++) {
      const x = rnd() * SIZE, y = rnd() * SIZE, r = 40 + rnd() * 60, a = rnd() * TAU;
      wrap(c, x, y, r + 20, () => { for (let k = 0; k < 3; k++) { c.strokeStyle = k % 2 ? LIGHT(0.26) : INK(0.17); c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.arc(0, 0, r - k * 9, a, a + 1); c.stroke(); } });
    }
    specks(c, rnd, 60, 3, 0.4);
    for (let i = 0; i < 4; i++) crack(c, rnd, rnd() * SIZE, rnd() * SIZE, 70 + rnd() * 90, rnd() * TAU, 5);
  },
  cloth(c, rnd) {
    blotches(c, rnd, 20, 100, 0.18);
    const step = SIZE / 32;
    for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) {
      c.fillStyle = (x + y) % 2 ? INK(0.1 + rnd() * 0.08) : LIGHT(0.1 + rnd() * 0.12);
      if ((x + y) % 2) c.fillRect(x * step + 1, y * step + step * 0.25, step - 2, step * 0.6); else c.fillRect(x * step + step * 0.25, y * step + 1, step * 0.6, step - 2);
    }
    for (let i = 0; i < 9; i++) { const len = 160 + rnd() * 200, p = wave(rnd, len, 16); wrap(c, rnd() * SIZE, rnd() * SIZE, len, () => { stroke(c, p, 15, INK(0.13)); c.translate(11, 0); stroke(c, p, 9, LIGHT(0.18)); }); }
    // Ein Flicken mit Stichen
    c.save(); c.translate(330, 160); c.rotate(0.2); c.fillStyle = 'rgba(255,238,200,.3)'; c.fillRect(-46, -40, 92, 80);
    c.strokeStyle = INK(0.7); c.lineWidth = 4; c.setLineDash([13, 9]); c.strokeRect(-46, -40, 92, 80); c.restore();
  },
  rope(c, rnd) {
    for (let i = -2; i < 6; i++) for (let k = 0; k < 2; k++) {
      const y = i * SIZE / 4;
      c.fillStyle = INK(0.75); c.beginPath(); c.moveTo(0, y); c.lineTo(SIZE, y + SIZE / 2); c.lineTo(SIZE, y + SIZE / 2 + 26); c.lineTo(0, y + 26); c.fill();
      c.fillStyle = LIGHT(0.2); c.beginPath(); c.moveTo(0, y + 36); c.lineTo(SIZE, y + SIZE / 2 + 36); c.lineTo(SIZE, y + SIZE / 2 + 66); c.lineTo(0, y + 66); c.fill();
    }
    for (let i = 0; i < 60; i++) { const x = rnd() * SIZE, y = rnd() * SIZE; wrap(c, x, y, 120, () => { c.rotate(-1.107); stroke(c, wave(rnd, 60 + rnd() * 50, 2), 5, INK(0.28)); }); }
  },
  metal(c, rnd) {
    blotches(c, rnd, 20, 100, 0.22);
    for (let i = 0; i < 70; i++) {
      const r = 14 + rnd() * 24;
      wrap(c, rnd() * SIZE, rnd() * SIZE, r + 4, () => { c.strokeStyle = LIGHT(0.4); c.lineWidth = 4; c.beginPath(); c.arc(0, 0, r, 0.4, 2.3); c.stroke(); c.strokeStyle = INK(0.26); c.beginPath(); c.arc(0, 0, r, 3.5, 5.5); c.stroke(); });
    }
    for (let i = 0; i < 9; i++) { const p: [number, number][] = [[0, 0], [30, -22], [60 + rnd() * 50, -50]]; wrap(c, rnd() * SIZE, rnd() * SIZE, 130, () => { stroke(c, p, 5, LIGHT(0.7)); c.translate(2, 3); stroke(c, p, 3, INK(0.4)); }); }
    for (let i = 0; i < 5; i++) { const r = 16 + rnd() * 20; wrap(c, rnd() * SIZE, rnd() * SIZE, r, () => { c.fillStyle = 'rgba(70,150,120,.32)'; c.beginPath(); c.ellipse(0, 0, r, r * 0.6, rnd(), 0, TAU); c.fill(); }); }
  },
  leaf(c, rnd) {
    blotches(c, rnd, 16, 90, 0.2);
    for (let i = 0; i < 16; i++) { const y = i * SIZE / 16; for (const s of [-1, 1]) { stroke(c, [[SIZE / 2, y], [SIZE / 2 + s * 110, y - 34], [SIZE / 2 + s * 250, y - 84]], 9, INK(0.42)); stroke(c, [[SIZE / 2, y + 9], [SIZE / 2 + s * 110, y - 24], [SIZE / 2 + s * 250, y - 74]], 8, LIGHT(0.32)); } }
    c.fillStyle = INK(0.55); c.fillRect(SIZE / 2 - 7, 0, 14, SIZE); c.fillStyle = LIGHT(0.7); c.fillRect(SIZE / 2 - 3, 0, 6, SIZE);
  },
  glaze(c, rnd) {
    blotches(c, rnd, 26, 100, 0.24);
    for (let i = 0; i < 22; i++) { const p: [number, number][] = [[0, 0]]; let a = rnd() * TAU; for (let k = 0; k < 4; k++) { a += (rnd() - 0.5) * 1.8; const q = p[p.length - 1]; p.push([q[0] + Math.cos(a) * 34, q[1] + Math.sin(a) * 34]); } wrap(c, rnd() * SIZE, rnd() * SIZE, 140, () => stroke(c, p, 3.4, INK(0.36))); }
    for (let i = 0; i < 12; i++) { const r = 12 + rnd() * 26; wrap(c, rnd() * SIZE, rnd() * SIZE, r * 2, () => { c.rotate(-0.6); c.fillStyle = LIGHT(0.6); c.beginPath(); c.ellipse(0, 0, r, r * 0.26, 0, 0, TAU); c.fill(); }); }
  },
  straw(c, rnd) {
    c.fillStyle = INK(0.3); c.fillRect(0, 0, SIZE, SIZE);
    for (let i = 0; i < 260; i++) {
      const len = 70 + rnd() * 120, a = (rnd() - 0.5) * 0.5, p: [number, number][] = [[0, 0], [2, len / 2], [0, len]], v = rnd();
      wrap(c, rnd() * SIZE, rnd() * SIZE, len, () => { c.rotate(a); stroke(c, p, 14, INK(0.55)); stroke(c, p, 9, v < 0.5 ? 'rgba(196,182,150,1)' : v < 0.8 ? 'rgba(226,212,170,1)' : 'rgba(158,140,110,1)'); });
    }
  },
  fire(c) {
    const g = c.createLinearGradient(0, 0, 0, SIZE);
    g.addColorStop(0, '#a04a30'); g.addColorStop(0.5, '#c08a60'); g.addColorStop(1, '#f4f0a8');
    c.fillStyle = g; c.fillRect(0, 0, SIZE, SIZE);
    const tongue = (x: number, w: number, h: number, color: string) => { c.fillStyle = color; c.beginPath(); c.moveTo(x - w, SIZE); c.bezierCurveTo(x - w * 1.2, SIZE - h * 0.5, x + w * 0.4, SIZE - h * 0.5, x - w * 0.1, SIZE - h); c.bezierCurveTo(x + w * 1.3, SIZE - h * 0.6, x + w * 0.9, SIZE - h * 0.3, x + w, SIZE); c.fill(); };
    for (let i = 0; i <= 4; i++) tongue(i * 128, 72, 430 - (i % 2) * 90, '#d8903c');
    for (let i = 0; i <= 4; i++) tongue(i * 128, 48, 280 - (i % 2) * 60, '#fff08a');
  },
  fur(c, rnd) {
    blotches(c, rnd, 20, 90, 0.2);
    for (let i = 0; i < 110; i++) { const r = 11 + rnd() * 15, a = rnd() * TAU; wrap(c, rnd() * SIZE, rnd() * SIZE, r + 4, () => { c.rotate(a); c.lineCap = 'round'; c.lineWidth = 5; c.strokeStyle = LIGHT(0.5); c.beginPath(); c.arc(2, 3, r, 0, 4); c.stroke(); c.lineWidth = 3.6; c.strokeStyle = INK(0.42); c.beginPath(); c.arc(0, 0, r, 0, 4); c.arc(0, 0, r * 0.45, 4, 7); c.stroke(); }); }
  },
  sand(c, rnd) {
    blotches(c, rnd, 26, 120, 0.09);
    for (let i = 0; i < 26; i++) { const len = 70 + rnd() * 170, p = wave(rnd, len, 8), a = Math.PI / 2 + (rnd() - 0.5) * 0.3, w = 2 + rnd() * 3; wrap(c, rnd() * SIZE, rnd() * SIZE, len, () => { c.rotate(a); stroke(c, p, w, INK(0.17)); c.translate(-5, 0); stroke(c, p, w + 2, LIGHT(0.2)); }); }
    specks(c, rnd, 130, 1.5, 0.3);
  },
  mud(c, rnd) {
    blotches(c, rnd, 30, 90, 0.34);
    for (let i = 0; i < 24; i++) { const r = 18 + rnd() * 40, a = rnd() * TAU; wrap(c, rnd() * SIZE, rnd() * SIZE, r + 6, () => { c.rotate(a); c.lineCap = 'round'; c.lineWidth = 7; c.strokeStyle = INK(0.3); c.beginPath(); c.ellipse(0, 0, r, r * 0.6, 0, 0, 3.6); c.stroke(); c.lineWidth = 4; c.strokeStyle = LIGHT(0.42); c.beginPath(); c.ellipse(3, 5, r * 0.86, r * 0.5, 0, 3.4, 5.2); c.stroke(); }); }
    for (let i = 0; i < 14; i++) { const r = 4 + rnd() * 7; wrap(c, rnd() * SIZE, rnd() * SIZE, r + 4, () => { c.strokeStyle = INK(0.55); c.lineWidth = 2.6; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke(); c.fillStyle = LIGHT(0.8); c.beginPath(); c.arc(-r * 0.3, -r * 0.4, r * 0.3, 0, TAU); c.fill(); }); }
  },
  pot(c, rnd) {
    blotches(c, rnd, 22, 90, 0.24);
    for (let i = 0; i < 40; i++) { c.fillStyle = rnd() < 0.5 ? INK(0.1) : LIGHT(0.12); c.fillRect(0, rnd() * SIZE, SIZE, 2 + rnd() * 5); }
    const band = (y: number, h: number, color: string) => { c.fillStyle = color; c.fillRect(0, y, SIZE, h); };
    band(150, 8, INK(0.75)); band(262, 8, INK(0.75)); band(164, 92, 'rgba(255,232,188,.62)'); band(330, 14, 'rgba(60,96,124,.75)');
    c.lineWidth = 13; c.lineJoin = 'round'; c.strokeStyle = 'rgba(66,34,22,.85)'; c.beginPath();
    for (let i = 0; i <= 16; i++) c.lineTo(i * SIZE / 16, i % 2 ? 180 : 240);
    c.stroke();
    for (let i = 0; i < 3; i++) crack(c, rnd, rnd() * SIZE, rnd() * SIZE, 90, rnd() * TAU, 5);
  },
  brick(c, rnd) { block(c, rnd, 13); },
  block(c, rnd) { block(c, rnd, 9); },
  block2(c, rnd) { block(c, rnd, 9); },
  block3(c, rnd) { block(c, rnd, 9); },
  doodle(c, rnd) { block(c, rnd, 9); doodles(c); },
};

/** Kreuzweise gezogene Striche für die Schattenseite, nahtlos in jeder Richtung. */
function hatching(c: Ctx, rnd: Rand) {
  c.fillStyle = '#000'; c.fillRect(0, 0, SIZE, SIZE);
  const n = 20, gap = SIZE / n;
  c.lineCap = 'round';
  for (let i = -n; i < n; i++) for (let k = 0; k < 4; k++) {
    if (rnd() < 0.14) continue;
    const a = (k + rnd() * 0.15) / 4 * SIZE, b = (k + 0.86 + rnd() * 0.12) / 4 * SIZE;
    c.strokeStyle = `rgba(255,255,255,${0.6 + rnd() * 0.4})`; c.lineWidth = 3.5 + rnd() * 4;
    c.beginPath(); c.moveTo(a + i * gap, a); c.lineTo(b + i * gap, b); c.stroke();
  }
}

let texture: THREE.DataArrayTexture | null = null;
/** Alle Ebenen als eine Textur. Entsteht beim ersten Aufruf und braucht einen Browser. */
export function comicTextures() {
  if (texture) return texture;
  const cv = document.createElement('canvas');
  cv.width = cv.height = SIZE;
  const c = cv.getContext('2d', { willReadFrequently: true })!, layer = SIZE * SIZE * 4, data = new Uint8Array(layer * SURFACES.length);
  hatching(c, random(99));
  const hatch = c.getImageData(0, 0, SIZE, SIZE).data;
  SURFACES.forEach((name, i) => {
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.fillStyle = `rgb(${BASE},${BASE},${BASE})`;
    c.fillRect(0, 0, SIZE, SIZE);
    PAINT[name](c, random(i + 1));
    const pixels = c.getImageData(0, 0, SIZE, SIZE).data, row = SIZE * 4;
    // Im Canvas liegt die erste Zeile oben, in der Textur unten
    for (let y = 0; y < SIZE; y++) data.set(pixels.subarray((SIZE - 1 - y) * row, (SIZE - y) * row), i * layer + y * row);
    for (let k = 3; k < layer; k += 4) data[i * layer + k] = hatch[k - 3];
  });
  texture = new THREE.DataArrayTexture(data, SIZE, SIZE, SURFACES.length);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}
