// Bauteile, aus denen alle Gebäude bestehen: krumme Bretter, Rundhölzer, Seile, Beschläge, Mauerwerk und Gesichter.
import * as THREE from 'three';
import { box, hash, plank, tint, type Surface } from './shapes';

export type G = THREE.BufferGeometry;
export type P3 = [number, number, number];
export const WOOD = 0x9a6a3c, DARK = 0x6f4826, PALE = 0xc79a63, ROPE = 0xd8bd86, STONE = 0xd3bb90, ROCK = 0xa89376, CLAY = 0x7d4a2e, POT = 0xc4673a;
export const BLUE = 0x2a7fb0, RED = 0xc94f3d, GOLD = 0xf0b632, BRONZE = 0xb9853f, LEAF = 0x86b03f, WHITE = 0xf4ead4, FIRE = 0xff8a2a, INK = 0x3b2515, WATER = 0x5fb6d6;
export const BRICK = 0xc07a48, TILE_BLUE = 0x2f6f8f, PURPLE = 0x7b4bb0;

export const cyl = (rt: number, rb: number, h: number, x: number, y: number, z: number, c: number, seg = 12, s?: Surface) =>
  tint(new THREE.CylinderGeometry(rt, rb, h, seg).translate(x, y, z), c, s);
/** Walze entlang der x-Achse oder der z-Achse. */
export const rollX = (r: number, w: number, x: number, y: number, z: number, c: number, seg = 14, s?: Surface) =>
  tint(new THREE.CylinderGeometry(r, r, w, seg).rotateZ(Math.PI / 2).translate(x, y, z), c, s);
export const rollZ = (r: number, w: number, x: number, y: number, z: number, c: number, seg = 14, s?: Surface) =>
  tint(new THREE.CylinderGeometry(r, r, w, seg).rotateX(Math.PI / 2).translate(x, y, z), c, s);
export const ball = (r: number, x: number, y: number, z: number, c: number, sx = 1, sy = 1, sz = 1, s?: Surface) =>
  tint(new THREE.SphereGeometry(r, 14, 10).scale(sx, sy, sz).translate(x, y, z), c, s);
export const cone = (r: number, h: number, x: number, y: number, z: number, c: number, seg = 12, s?: Surface) =>
  tint(new THREE.ConeGeometry(r, h, seg).translate(x, y, z), c, s);
/** Liegender Ring um die y-Achse. */
export const ring = (r: number, tube: number, x: number, y: number, z: number, c: number, s?: Surface) =>
  tint(new THREE.TorusGeometry(r, tube, 6, 20).rotateX(Math.PI / 2).translate(x, y, z), c, s);

/** Dreht und verschiebt ein fertiges Teil, erst drehen. */
export const move = (parts: G[], x: number, y: number, z: number, ry = 0) => parts.map((g) => g.rotateY(ry).translate(x, y, z));

function along(geo: G, a: P3, b: P3) {
  const from = new THREE.Vector3(...a), to = new THREE.Vector3(...b), d = to.clone().sub(from).normalize();
  return geo.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d)).translate(...from.add(to).multiplyScalar(0.5).toArray());
}
const span = (a: P3, b: P3) => Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
/** Schräger Balken von a nach b. */
export const beam = (a: P3, b: P3, w: number, c: number) => along(plank(w, span(a, b), w, 0, 0, 0, c), a, b);
/** Rundholz von a nach b, unten dicker, mit hellen Schnittflächen. */
export const log = (a: P3, b: P3, r: number, c = WOOD): G[] => {
  const h = span(a, b);
  return [along(cyl(r * 0.88, r, h, 0, 0, 0, c, 9), a, b), along(cyl(r * 0.72, r * 0.72, h + 0.016, 0, 0, 0, PALE, 9), a, b)];
};
export const cord = (a: P3, b: P3, r = 0.025) => along(cyl(r, r, span(a, b), 0, 0, 0, ROPE, 6), a, b);

/** Seilwicklung um einen senkrechten Pfosten. */
export const lash = (r: number, x: number, y: number, z: number, n = 3) =>
  Array.from({ length: n }, (_, i) => tint(new THREE.TorusGeometry(r, 0.03, 5, 10).rotateX(Math.PI / 2 + (i % 2 ? 0.12 : -0.1)).translate(x, y + (i - (n - 1) / 2) * 0.052, z), ROPE));
/** Nagelköpfe an diesen Stellen, etwas flachgehämmert. */
export const nails = (at: P3[], r = 0.032, c = BRONZE) => at.map(([x, y, z]) => tint(new THREE.IcosahedronGeometry(r, 0).translate(x, y, z), c));
/** Vier krumme Pfosten mit Seil am oberen Ende. */
export const posts = (x: number, z: number, h: number, r = 0.08, c = DARK, wrap = true) =>
  [-x, x].flatMap((i) => [-z, z].flatMap((k) => [...log([i * 1.03, 0, k * 1.03], [i, h, k], r, c), ...(wrap ? lash(r * 0.98, i, h - 0.16, k) : [])]));
export const legs = (x: number, z: number, h: number, w = 0.12, c = DARK) => [-x, x].flatMap((i) => [-z, z].map((k) => plank(w, h, w, i, h / 2, k, c)));
/** Dielen nebeneinander, entlang z, abwechselnd im Ton. */
export const deck = (w: number, h: number, d: number, x: number, y: number, z: number, n: number, tones = [WOOD, PALE, WOOD, DARK]) =>
  Array.from({ length: n }, (_, i) => plank(w / n - 0.018, h, d - hash(i, w, d) * 0.05, x + ((i + 0.5) / n - 0.5) * w, y + (hash(i, d) - 0.5) * 0.014, z, tones[i % tones.length]));
/** Sockel aus groben Steinen um einen Kern. */
export function footing(w: number, d: number, h: number, c = ROCK): G[] {
  const out = [box(w - 0.12, h - 0.02, d - 0.12, 0, (h - 0.02) / 2, 0, c)], nx = Math.max(2, Math.round(w / 0.42)), nz = Math.max(1, Math.round(d / 0.42));
  for (let i = 0; i < nx; i++) for (const s of [-1, 1]) out.push(plank(w / nx - 0.02, h, 0.2, ((i + 0.5) / nx - 0.5) * w, h / 2, s * (d / 2 - 0.1), hash(i, s, w) < 0.5 ? c : STONE));
  for (let i = 0; i < nz; i++) for (const s of [-1, 1]) out.push(plank(0.2, h, (d - 0.4) / nz - 0.02, s * (w / 2 - 0.1), h / 2, ((i + 0.5) / nz - 0.5) * (d - 0.4), hash(i, s, d) < 0.5 ? STONE : c));
  return out;
}
/** Runder Sockel aus Findlingen. */
export const boulders = (r: number, size: number, n: number, y = size * 0.4) => Array.from({ length: n }, (_, i) => {
  const a = (i / n) * Math.PI * 2, s = size * (0.82 + hash(i, r) * 0.36);
  return tint(new THREE.IcosahedronGeometry(s, 1).scale(1.05, 0.8, 0.9).rotateY(i * 1.7).translate(Math.cos(a) * r, y, Math.sin(a) * r), i % 3 ? ROCK : STONE);
});
/** Eine Reihe Ziegel im Kreis. In Richtung +z bleiben `gap` Bogenmaß frei. */
export function course(r: number, y: number, n: number, h: number, depth: number, c: number, shift = 0, gap = 0) {
  const out: G[] = [], w = (2 * Math.PI * r) / n - 0.02;
  for (let i = 0; i < n; i++) {
    const a = ((i + shift) / n) * Math.PI * 2, off = Math.abs(Math.atan2(Math.sin(a), Math.cos(a)));
    if (off < gap) continue;
    const tone = new THREE.Color(c).multiplyScalar(0.84 + hash(i, y, r) * 0.3).getHex();
    out.push(plank(w, h - 0.018, depth, 0, y, r - depth / 2, tone, 'clay').rotateY(a));
  }
  return out;
}
export const pot = (r: number, x: number, z: number, c = POT, y = 0) =>
  tint(new THREE.LatheGeometry([[0.01, 0], [0.55, 0], [0.86, 0.32], [1, 0.75], [0.96, 1.1], [0.76, 1.48], [0.45, 1.72], [0.44, 1.86], [0.64, 1.98], [0.62, 2.06], [0.4, 2.02], [0.36, 1.8]]
    .map(([a, b]) => new THREE.Vector2(a * r, b * r)), 16).translate(x, y, z), c, c === GOLD ? 'metal' : c === BLUE ? 'glaze' : 'pot');
/** Bretterkasten mit Eckleisten und Nägeln. */
export const trough = (w: number, h: number, d: number, y: number, c = WOOD): G[] => [
  box(w - 0.02, 0.08, d - 0.02, 0, y, 0, DARK),
  ...[-1, 1].flatMap((s) => [
    ...[0, 1].map((i) => plank(w, h / 2 - 0.012, 0.08, 0, y + (i + 0.5) * h / 2, s * d / 2, i ? c : PALE)),
    ...[0, 1].map((i) => plank(0.08, h / 2 - 0.012, d, s * w / 2, y + (i + 0.5) * h / 2, 0, i ? c : PALE)),
    ...[-1, 1].map((t) => plank(0.13, h + 0.07, 0.13, s * w / 2, y + h / 2, t * d / 2, DARK)),
    ...nails([-1, 1].map((t): P3 => [t * (w / 2 - 0.15), y + h * 0.72, s * (d / 2 + 0.045)])),
  ]),
];
/** Flamme aus zwei Zungen. */
export const flame = (r: number, h: number, x: number, y: number, z: number): G[] => [
  tint(new THREE.SphereGeometry(r, 9, 8).scale(1, 0.75, 1).translate(x, y + r * 0.6, z), FIRE), cone(r * 0.86, h, x + r * 0.12, y + r * 0.7 + h / 2, z, FIRE, 8), cone(r * 0.5, h * 0.6, x - r * 0.6, y + r * 0.5 + h * 0.3, z + r * 0.2, FIRE, 7),
];
/** Glupschaugen mit Brauen, Blick nach +z. `mood` kippt die Brauen: positiv ist grimmig, negativ besorgt. */
export const eyes = (x: number, y: number, z: number, r: number, gap: number, mood = 0.35, brow = INK): G[] => [-1, 1].flatMap((s) => {
  const size = s < 0 ? r : r * 0.86;
  return [
    ball(size, x + s * gap, y, z, 0xffffff, 1, 1.08, 0.7), ball(size * 0.44, x + s * gap - s * size * 0.22, y - size * 0.08, z + size * 0.56, 0x1c120c, 1, 1, 0.6),
    tint(new THREE.BoxGeometry(size * 2.3, size * 0.5, size * 0.6).rotateZ(s * mood).translate(x + s * gap, y + size * 1.25, z + size * 0.35), brow, 'plain'),
  ];
});
/** Wimpel an einer Schnur, von a nach b durchhängend. */
export function pennants(a: P3, b: P3, n: number, colors = [RED, WHITE, BLUE, GOLD]): G[] {
  const at = (t: number): P3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - Math.sin(t * Math.PI) * 0.14, a[2] + (b[2] - a[2]) * t];
  const turn = -Math.atan2(b[2] - a[2], b[0] - a[0]), out: G[] = [];
  for (let i = 0; i < n; i++) {
    const [x, y, z] = at((i + 0.5) / n);
    out.push(cord(at(i / n), at((i + 1) / n), 0.014), tint(new THREE.ConeGeometry(0.1, 0.2, 3).rotateX(Math.PI).rotateY(Math.PI / 2).scale(1, 1, 0.16).rotateY(turn).translate(x, y - 0.11, z), colors[i % colors.length], 'cloth'));
  }
  return out;
}
/** Achtstrahliger Stern, flach mit Blick nach +z. */
export const star = (r: number, x: number, y: number, z: number, c = GOLD): G[] =>
  [0, 1, 2, 3].map((i) => tint(new THREE.OctahedronGeometry(r, 0).scale(1, 0.24, 0.2).rotateZ((i * Math.PI) / 4).translate(x, y, z), c, 'metal'));
/** Lager für eine Achse in Höhe `y`: zwei Balken und eine Bronzeschale. */
export const bearing = (x: number, y: number, z: number, w = 0.3) => [plank(w, 0.2, 0.16, x, y - 0.12, z, DARK), rollZ(0.13, 0.18, x, y, z, BRONZE)];

export function wheelParts(r: number, w: number, paddles: number, c = WOOD, buckets = false): G[] {
  const parts: G[] = [rollZ(0.12, w + 0.5, 0, 0, 0, DARK, 8), rollZ(0.27, w * 0.5, 0, 0, 0, WOOD, 10), ...[-1, 1].flatMap((s) => [rollZ(0.21, 0.12, 0, 0, s * w / 2, BRONZE, 12), rollZ(0.15, 0.06, 0, 0, s * (w / 2 + 0.25), PALE, 8)])];
  const n = 10, len = 2 * r * 0.88 * Math.tan(Math.PI / n) + 0.05;
  for (const s of [-1, 1]) for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    parts.push(plank(len, 0.17, 0.1, 0, r * 0.88, s * w / 2, i % 2 ? c : PALE).rotateZ(a), ...nails([[len / 2, r * 0.9, s * (w / 2 + 0.06)]], 0.035).map((g) => g.rotateZ(a)));
    if (i % 2 === 0) parts.push(plank(0.1, r * 0.84, 0.09, 0, r * 0.44, s * w / 2, DARK).rotateZ(a));
  }
  for (let i = 0; i < paddles; i++) {
    const a = (i / paddles) * Math.PI * 2;
    if (buckets) parts.push(tint(new THREE.CylinderGeometry(0.2, 0.13, 0.36, 10).rotateZ(1.25).translate(0, r * 0.94, 0), POT, 'pot').rotateZ(a), rollZ(0.04, w, 0, r * 0.88, 0, DARK, 6).rotateZ(a));
    else parts.push(plank(0.07, r * 0.3, w - 0.06, 0, r * 0.88, 0, i % 3 ? PALE : WOOD).rotateZ(a));
  }
  return parts;
}
/** Zahnrad aus Holz mit Zapfen und Speichenlöchern. */
export function gearParts(r: number, teeth: number, w: number, c: number): G[] {
  const parts = [rollZ(r, w, 0, 0, 0, c, 20), rollZ(r * 0.78, w + 0.02, 0, 0, 0, DARK, 18), rollZ(r * 0.32, w + 0.07, 0, 0, 0, BRONZE)];
  for (let i = 0; i < 4; i++) parts.push(box(r * 0.18, r * 1.7, w + 0.035, 0, 0, 0, c).rotateZ((i * Math.PI) / 4));
  for (let i = 0; i < teeth; i++) parts.push(plank(r * 0.24, r * 0.34, w * 0.9, 0, r * 1.08, 0, PALE).rotateZ((i / teeth) * Math.PI * 2));
  return parts;
}
