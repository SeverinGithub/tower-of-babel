// Modelle aller Gebäude aus einfachen Körpern. Der Boden liegt bei y = 0, vorn ist +z.
import * as THREE from 'three';
import type { StationKind } from '../data/buildings';
import { GRID } from '../data/grid';
import { isMonument } from '../sim/monuments';
import { treadmillBody } from './treadmill';
import { applyFit, fitFor, plate, type Fit } from './fit';
import { box, merge, tint } from './world';

type G = THREE.BufferGeometry;
const WOOD = 0x9a6a3c, DARK = 0x6f4826, PALE = 0xc79a63, ROPE = 0xd8bd86, STONE = 0xd3bb90, ROCK = 0xa89376, CLAY = 0x7d4a2e, POT = 0xc4673a;
const BLUE = 0x2a7fb0, TEAL = 0x2c9c98, RED = 0xc94f3d, GOLD = 0xf0b632, LEAF = 0x86b03f, WHITE = 0xf4ead4, FIRE = 0xff8a2a, INK = 0x3b2515, WATER = 0x5fb6d6;

const cyl = (rt: number, rb: number, h: number, x: number, y: number, z: number, c: number, seg = 12) =>
  tint(new THREE.CylinderGeometry(rt, rb, h, seg).translate(x, y, z), c);
/** Walze entlang der x-Achse oder der z-Achse. */
const rollX = (r: number, w: number, x: number, y: number, z: number, c: number, seg = 14) =>
  tint(new THREE.CylinderGeometry(r, r, w, seg).rotateZ(Math.PI / 2).translate(x, y, z), c);
const rollZ = (r: number, w: number, x: number, y: number, z: number, c: number, seg = 14) =>
  tint(new THREE.CylinderGeometry(r, r, w, seg).rotateX(Math.PI / 2).translate(x, y, z), c);
const ball = (r: number, x: number, y: number, z: number, c: number, sx = 1, sy = 1, sz = 1) =>
  tint(new THREE.SphereGeometry(r, 14, 10).scale(sx, sy, sz).translate(x, y, z), c);
const cone = (r: number, h: number, x: number, y: number, z: number, c: number, seg = 12) =>
  tint(new THREE.ConeGeometry(r, h, seg).translate(x, y, z), c);
/** Schräger Balken von a nach b. */
function beam(a: [number, number, number], b: [number, number, number], w: number, c: number) {
  const from = new THREE.Vector3(...a), to = new THREE.Vector3(...b), d = to.clone().sub(from);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
  return tint(new THREE.BoxGeometry(w, d.length(), w).applyQuaternion(q).translate(...from.add(to).multiplyScalar(0.5).toArray()), c);
}
const legs = (x: number, z: number, h: number, w = 0.12, c = DARK) =>
  [-x, x].flatMap((i) => [-z, z].map((k) => box(w, h, w, i, h / 2, k, c)));
const pot = (r: number, x: number, z: number, c = POT, y = 0) =>
  tint(new THREE.LatheGeometry([[0.01, 0], [0.55, 0], [1, 0.75], [0.9, 1.4], [0.45, 1.75], [0.6, 2], [0.4, 2]].map(([a, b]) => new THREE.Vector2(a * r, b * r)), 14).translate(x, y, z), c);
const trough = (w: number, h: number, d: number, y: number, c = WOOD) => [
  box(w, 0.08, d, 0, y, 0, DARK), box(w, h, 0.08, 0, y + h / 2, d / 2, c), box(w, h, 0.08, 0, y + h / 2, -d / 2, c),
  box(0.08, h, d, w / 2, y + h / 2, 0, c), box(0.08, h, d, -w / 2, y + h / 2, 0, c),
];
/** Kleiner Torbogen eines Lehmofens. */
const kiln = (r: number, h: number, c: number, glow: number) => [
  cyl(r * 0.96, r, 0.18, 0, 0.09, 0, ROCK, 16), cyl(r * 0.72, r * 0.94, h * 0.6, 0, 0.18 + h * 0.3, 0, c, 16),
  ball(r * 0.72, 0, 0.18 + h * 0.6, 0, c, 1, 0.75, 1), cyl(0.17, 0.22, 0.6, 0, h + 0.35, 0, DARK, 10),
  box(r * 0.7, h * 0.36, 0.12, 0, 0.18 + h * 0.18, r * 0.88, INK), box(r * 0.5, h * 0.22, 0.14, 0, 0.18 + h * 0.13, r * 0.89, glow),
];

function wheelParts(r: number, w: number, paddles: number, c = WOOD): G[] {
  const parts: G[] = [rollZ(0.13, w + 0.5, 0, 0, 0, DARK)];
  for (const s of [-1, 1]) parts.push(tint(new THREE.TorusGeometry(r * 0.9, 0.06, 6, 28).translate(0, 0, (s * w) / 2), c));
  for (let i = 0; i < paddles; i++) {
    const a = (i / paddles) * Math.PI * 2;
    parts.push(tint(new THREE.BoxGeometry(0.08, r * 0.92, 0.08).translate(0, r * 0.46, w / 2).rotateZ(a), DARK),
      tint(new THREE.BoxGeometry(0.08, r * 0.92, 0.08).translate(0, r * 0.46, -w / 2).rotateZ(a), DARK),
      tint(new THREE.BoxGeometry(0.07, r * 0.3, w).translate(0, r * 0.92, 0).rotateZ(a), PALE));
  }
  return parts;
}
function gearParts(r: number, teeth: number, w: number, c: number): G[] {
  const parts = [rollZ(r, w, 0, 0, 0, c, 20), rollZ(r * 0.3, w + 0.08, 0, 0, 0, DARK)];
  for (let i = 0; i < teeth; i++) parts.push(tint(new THREE.BoxGeometry(r * 0.22, r * 0.3, w).translate(0, r * 1.08, 0).rotateZ((i / teeth) * Math.PI * 2), c));
  return parts;
}
const hub = (sign: G[]) => [box(1.2, 0.3, 1.2, 0, 0.15, 0, DARK), box(1.04, 0.08, 1.04, 0, 0.36, 0, PALE), ...sign];
const arrow = (a: number, c: number) => tint(new THREE.ConeGeometry(0.13, 0.32, 4).rotateX(Math.PI / 2).translate(0, 0.44, 0.3).rotateY(a), c);

const MODELS: Record<Exclude<StationKind, 'gate' | 'procession' | 'gardens' | 'lion' | 'ziggurat'>, () => G[]> = {
  rack: () => [...legs(1, 0.65, 0.5), ...[-0.55, 0.55].flatMap((x) => [-0.36, 0.36].flatMap((z) => trough(1, 0.26, 0.64, 0.5).map((g) => g.translate(x, 0, z))))],
  sunstone: () => [
    box(1.3, 0.25, 1.3, 0, 0.12, 0, ROCK), box(0.95, 0.25, 0.95, 0, 0.36, 0, STONE),
    tint(new THREE.CylinderGeometry(0.28, 0.5, 2.5, 4).rotateY(Math.PI / 4).translate(0, 1.7, 0), STONE),
    ball(0.36, 0, 3.2, 0, GOLD), tint(new THREE.TorusGeometry(0.5, 0.05, 6, 24).translate(0, 3.2, 0), GOLD),
  ],
  clayPile: () => [...[0, 1, 2, 3, 4, 5, 6].map((i) => ball(0.2, Math.cos(i * 0.9) * 1.05, 0.08, Math.sin(i * 0.9) * 1.05, ROCK)), cyl(1, 1.12, 0.1, 0, 0.05, 0, DARK, 18)],
  oven: () => kiln(1, 1.4, POT, FIRE),
  mudWheel: () => [...[-1, 1].flatMap((s) => [beam([-0.8, 0, s * 0.7], [0, 1.5, s * 0.7], 0.14, DARK), beam([0.8, 0, s * 0.7], [0, 1.5, s * 0.7], 0.14, DARK)]), box(1.4, 0.12, 0.35, -0.9, 1.9, 0, PALE), box(1.9, 0.12, 1.7, 0, 0.06, 0, WOOD)],
  press: () => [
    box(1.9, 0.3, 1.5, 0, 0.15, 0, ROCK), ...[-0.75, 0.75].flatMap((x) => [box(0.22, 2.1, 0.22, x, 1.2, 0, DARK)]), box(1.9, 0.28, 0.4, 0, 2.3, 0, WOOD),
    cyl(0.12, 0.12, 1, 0, 1.85, 0, STONE), ...trough(1.1, 0.35, 0.9, 0.4), cyl(0.5, 0.25, 0.5, 0, 2.7, 0, CLAY, 4),
  ],
  bellows: () => [
    box(1.1, 0.12, 1.4, 0, 0.3, 0, WOOD), ...legs(0.45, 0.6, 0.3), cone(0.16, 0.5, 0, 0.55, 0.95, ROCK).rotateX(0),
    ...[0, 1, 2].map((i) => cyl(0.52 - (i % 2) * 0.08, 0.52 - ((i + 1) % 2) * 0.08, 0.17, 0, 0.45 + i * 0.17, 0, RED, 14)), box(0.12, 0.12, 0.7, 0, 0.5, 0.75, ROCK),
  ],
  dredge: () => [
    box(3, 0.25, 2.2, 0, 0.3, 0, WOOD), ...[-1.2, 1.2].map((x) => rollZ(0.3, 2.3, x, 0.2, 0, PALE)), box(1.1, 1.1, 1, -0.8, 1, 0, DARK), box(1.3, 0.14, 1.2, -0.8, 1.62, 0, BLUE),
    beam([0, 0.6, 0.5], [0.9, 2.2, 0.5], 0.14, DARK), beam([0, 0.6, -0.5], [0.9, 2.2, -0.5], 0.14, DARK),
  ],
  walkway: () => [box(1.5, 0.06, 2.1, 0, 0.03, 0, DARK), box(1.3, 0.05, 2.08, 0, 0.07, 0, RED), ...[-0.6, 0, 0.6].map((z) => tint(new THREE.ConeGeometry(0.28, 0.42, 3).rotateX(Math.PI / 2).scale(1, 0.05, 1).translate(0, 0.1, z), GOLD))],
  cart: () => [...trough(1.1, 0.34, 1.3, 0.42), rollX(0.32, 0.1, 0.62, 0.32, 0, DARK), rollX(0.32, 0.1, -0.62, 0.32, 0, DARK), beam([0.4, 0.55, 0.6], [0.4, 0.95, 1.2], 0.07, PALE), beam([-0.4, 0.55, 0.6], [-0.4, 0.95, 1.2], 0.07, PALE), box(0.9, 0.07, 0.07, 0, 0.95, 1.2, PALE)],
  loader: () => [cyl(0.4, 0.5, 0.2, 0, 0.1, 0, ROCK), cyl(0.1, 0.13, 1.5, 0, 0.9, 0, DARK)],
  workPost: () => [cyl(0.09, 0.11, 2.1, 0, 1.05, 0, DARK), box(0.95, 0.55, 0.08, 0, 1.75, 0.05, PALE), rollZ(0.15, 0.04, -0.2, 1.75, 0.11, RED), box(0.35, 0.07, 0.04, 0.2, 1.82, 0.11, INK), box(0.35, 0.07, 0.04, 0.2, 1.68, 0.11, INK), cyl(0.4, 0.45, 0.1, 0, 0.05, 0, ROCK)],
  store: () => [
    box(3.4, 0.2, 3.4, 0, 0.1, 0, ROCK), box(3, 0.35, 0.16, 0, 0.4, -1.42, STONE), ...[-1.42, 1.42].map((x) => box(0.16, 0.35, 3, x, 0.4, 0, STONE)),
    ...legs(1.4, 1.4, 2.5, 0.2, WOOD), box(3.5, 0.14, 3.5, 0, 2.56, 0, DARK), ...[0, 1, 2].map((i) => box(3.3 - i * 0.7, 0.16, 3.3 - i * 0.7, 0, 2.7 + i * 0.16, 0, i % 2 ? ROPE : PALE)),
  ],
  quay: () => [
    ...[-0.9, -0.3, 0.3, 0.9].map((x) => box(0.52, 0.1, 3.6, x, 0.45, 0.4, x > 0 ? WOOD : PALE)), ...[-1.05, 1.05].flatMap((x) => [-1.1, 0.4, 1.9].map((z) => cyl(0.11, 0.13, 1.3, x, 0.4, z, DARK))),
    cyl(0.05, 0.05, 2.2, -1.05, 1.5, -1.1, DARK), box(0.75, 0.45, 0.04, -0.66, 2.3, -1.1, BLUE), pot(0.2, 0.8, -0.8, POT, 0.5), box(0.5, 0.4, 0.5, 0.75, 0.7, 0, DARK),
  ],
  arm: () => [cyl(0.75, 0.85, 0.3, 0, 0.15, 0, ROCK, 16), cyl(0.5, 0.6, 0.35, 0, 0.45, 0, DARK), ...gearParts(0.35, 10, 0.12, GOLD).map((g) => g.translate(0, 0.55, 0.62))],
  merger: () => hub([arrow(0, GOLD)]),
  splitter: () => hub([arrow(-Math.PI / 2, GOLD), arrow(0, GOLD), arrow(Math.PI / 2, GOLD)]),
  sorter: () => hub([cyl(0.05, 0.05, 0.8, 0, 0.8, -0.3, DARK), box(0.75, 0.3, 0.06, 0, 1.2, -0.3, PALE), ...[STONE, BLUE, GOLD].map((c, i) => box(0.17, 0.17, 0.04, (i - 1) * 0.23, 1.2, -0.25, c))]),
  stacker: () => hub([...[-0.42, 0.42].map((x) => box(0.08, 1, 0.5, x, 0.85, 0, WOOD)), box(0.92, 0.08, 0.5, 0, 1.38, 0, DARK)]),
  shaft: () => [box(0.4, 0.1, 0.4, 0, 0.05, 0, ROCK), box(0.13, 0.75, 0.13, 0, 0.4, 0, DARK), box(0.3, 0.22, 0.3, 0, 0.75, 0, WOOD)],
  gearbox: () => [box(0.55, 0.1, 0.55, 0, 0.05, 0, ROCK), box(0.55, 0.75, 0.55, 0, 0.45, 0, WOOD), box(0.62, 0.1, 0.62, 0, 0.86, 0, DARK), ...gearParts(0.2, 8, 0.06, GOLD).map((g) => g.translate(0, 0.5, 0.31))],
  crank: () => [box(0.9, 0.12, 0.7, 0, 0.06, 0, ROCK), ...[-0.3, 0.3].map((x) => box(0.12, 0.85, 0.3, x, 0.45, 0, DARK)), rollX(0.17, 0.5, 0, 0.8, 0, WOOD)],
  treadwheel: () => [box(2.6, 0.12, 1.6, 0, 0.06, 0, WOOD), ...[-1, 1].flatMap((s) => [beam([-1.1, 0, s * 0.8], [0, 1.6, s * 0.8], 0.16, DARK), beam([1.1, 0, s * 0.8], [0, 1.6, s * 0.8], 0.16, DARK)])],
  highShaft: () => [box(0.8, 0.14, 0.8, 0, 0.07, 0, ROCK), beam([-0.35, 0, -0.35], [0, 2.4, 0], 0.1, DARK), beam([0.35, 0, -0.35], [0, 2.4, 0], 0.1, DARK), beam([0, 0, 0.4], [0, 2.4, 0], 0.1, DARK), box(0.4, 0.3, 0.4, 0, 2.4, 0, WOOD)],
  cogs: () => [box(0.9, 0.1, 0.6, 0, 0.05, 0, ROCK), ...[-0.35, 0.35].map((x) => box(0.1, 0.8, 0.3, x, 0.45, -0.2, DARK))],
  waterWheel: () => [...[-1, 1].flatMap((s) => [beam([-1, 0, s * 0.85], [0, 1.7, s * 0.85], 0.17, DARK), beam([1, 0, s * 0.85], [0, 1.7, s * 0.85], 0.17, DARK)]), box(2.7, 0.14, 1.9, 0, 0.07, 0, ROCK), box(2.1, 0.06, 1, 0, 0.16, 0, WATER)],
  polishStone: () => [...legs(0.45, 0.35, 0.6), box(1.2, 0.12, 0.9, 0, 0.62, 0, WOOD), ball(0.42, 0, 0.72, 0, ROCK, 1.1, 0.4, 0.8), pot(0.13, 0.48, -0.25, BLUE, 0.68)],
  polishWheel: () => [box(1.8, 0.14, 1.1, 0, 0.07, 0, ROCK), ...trough(1.5, 0.3, 0.8, 0.2), ...[-1, 1].map((s) => box(0.16, 1.1, 0.16, 0, 0.6, s * 0.5, DARK))],
  scribe: () => [...legs(0.65, 0.35, 0.65), box(1.6, 0.1, 0.95, 0, 0.7, 0, WOOD), box(0.42, 0.22, 0.36, -0.1, 0.86, 0, STONE), ...[-0.1, 0, 0.1].map((x) => box(0.05, 0.02, 0.2, x - 0.1, 0.98, 0, INK)), pot(0.09, 0.55, -0.2, BLUE, 0.75), beam([0.35, 0.76, 0.1], [0.6, 0.95, 0.25], 0.03, DARK), box(0.9, 0.1, 0.35, 0, 0.35, 0.75, PALE)],
  glazeKiln: () => [...kiln(1.2, 1.7, BLUE, FIRE), tint(new THREE.TorusGeometry(0.98, 0.07, 6, 28).rotateX(Math.PI / 2).translate(0, 0.95, 0), GOLD)],
  sealPress: () => [box(1.8, 0.3, 1.4, 0, 0.15, 0, ROCK), ...[-0.75, 0.75].map((x) => box(0.24, 1.9, 0.5, x, 1.1, 0, WOOD)), box(1.9, 0.22, 0.7, 0, 2.1, 0, DARK), box(1.2, 0.18, 1.1, 0, 0.55, 0, PALE)],
  coffer: () => [box(1.1, 0.5, 0.7, 0, 0.28, 0, DARK), rollX(0.35, 1.1, 0, 0.53, 0, WOOD, 16), ...[-0.4, 0.4].map((x) => rollX(0.37, 0.08, x, 0.53, 0, GOLD, 16)), box(0.2, 0.24, 0.08, 0, 0.5, 0.37, GOLD)],
  sieve: () => [...legs(0.6, 0.45, 0.55), ...trough(1.4, 0.2, 1.1, 0.6), box(1.3, 0.03, 1, 0, 0.7, 0, ROPE), pot(0.16, 0.85, 0.5, GOLD)],
  crucible: () => [cyl(1, 1.05, 0.35, 0, 0.18, 0, ROCK, 16), cyl(0.8, 0.6, 0.75, 0, 0.75, 0, INK, 16), cyl(0.68, 0.68, 0.06, 0, 1.12, 0, GOLD, 16), ...[0, 1, 2, 3, 4, 5].map((i) => cone(0.16, 0.4, Math.cos(i * 1.05) * 0.85, 0.5, Math.sin(i * 1.05) * 0.85, FIRE, 6))],
  cradle: () => [...trough(1.9, 0.4, 1, 0.55), ...[-0.7, 0.7].map((x) => tint(new THREE.TorusGeometry(0.6, 0.07, 6, 16, Math.PI).rotateY(Math.PI / 2).rotateX(Math.PI).translate(x, 0.65, 0), DARK)), cyl(0.45, 0.25, 0.4, -0.5, 1.15, 0, CLAY, 4), pot(0.2, 1.1, 0.4, GOLD)],
  table: () => [...legs(0.7, 0.45, 0.8), box(1.7, 0.09, 1.15, 0, 0.84, 0, WOOD), box(1.1, 0.02, 0.8, -0.15, 0.9, 0, WHITE), cone(0.22, 0.5, -0.15, 1.12, 0, STONE, 8), cyl(0.05, 0.05, 0.9, 0.62, 0.93, 0, PALE).rotateX(0)],
  ramp: () => [
    // Keil von z = -2,1 bis +2,1
    tint(new THREE.ExtrudeGeometry(new THREE.Shape([new THREE.Vector2(-2.1, 0), new THREE.Vector2(2.1, 0), new THREE.Vector2(2.1, 2.5)]), { depth: 1.8, bevelEnabled: false }).rotateY(-Math.PI / 2).translate(0.9, 0, 0), STONE),
    ...[-0.86, 0.86].map((x) => beam([x, 0.1, -2.05], [x, 2.6, 2.05], 0.12, ROCK)),
  ],
  chisel: () => [box(1.3, 0.5, 0.8, 0, 0.25, 0, ROCK), box(0.7, 0.45, 0.5, -0.15, 0.72, 0, STONE), beam([0.35, 0.55, 0.1], [0.55, 0.95, 0.1], 0.06, INK), beam([0.45, 0.56, -0.2], [0.7, 0.62, 0.3], 0.07, WOOD), box(0.24, 0.16, 0.16, 0.7, 0.64, 0.3, DARK)],
  scaffold: () => scaffold(1.1), wideScaffold: () => scaffold(2.2),
  lift: () => [box(1.7, 0.16, 1.7, 0, 0.08, 0, ROCK), ...legs(0.65, 0.65, 4.2, 0.13, DARK), ...[1.2, 2.5, 3.8].flatMap((y) => [box(1.4, 0.09, 0.09, 0, y, 0.65, WOOD), box(1.4, 0.09, 0.09, 0, y, -0.65, WOOD), box(0.09, 0.09, 1.4, 0.65, y, 0, WOOD), box(0.09, 0.09, 1.4, -0.65, y, 0, WOOD)]), box(1.6, 0.14, 1.6, 0, 4.25, 0, WOOD), box(1, 0.1, 1, 0, 0.5, 0, PALE)],
  royalMill: () => [treadmillBody(true)],
  tea: () => [cyl(0.3, 0.34, 0.6, 0, 0.3, 0, WOOD), cyl(0.45, 0.45, 0.05, 0, 0.63, 0, GOLD, 18), pot(0.13, 0, 0, TEAL, 0.65), ...[0, 2.1, 4.2].map((a) => cyl(0.07, 0.05, 0.1, Math.cos(a) * 0.3, 0.7, Math.sin(a) * 0.3, WHITE))],
  awning: () => [...legs(1.2, 1, 2.2, 0.1), ...[0, 1, 2, 3, 4].map((i) => box(0.56, 0.06, 2.4, (i - 2) * 0.56, 2.25 + (i % 2) * 0.02, 0, i % 2 ? WHITE : RED)), box(2, 0.12, 0.9, 0, 0.25, 0, PALE), ...legs(0.85, 0.35, 0.22, 0.1)],
  hearth: () => [cyl(0.8, 0.85, 0.3, 0, 0.15, 0, ROCK, 14), ...[0, 1, 2, 3].map((i) => cone(0.18, 0.45, Math.cos(i * 1.57) * 0.25, 0.45, Math.sin(i * 1.57) * 0.25, FIRE, 6)), ...[0, 2.1, 4.2].map((a) => beam([Math.cos(a) * 0.75, 0.2, Math.sin(a) * 0.75], [0, 1.6, 0], 0.07, DARK)), cyl(0.4, 0.3, 0.38, 0, 0.88, 0, INK, 16), cyl(0.36, 0.36, 0.03, 0, 1.07, 0, POT, 16)],
  jar: () => [cyl(0.42, 0.45, 0.14, 0, 0.07, 0, ROCK), pot(0.42, 0, 0, POT, 0.14), cyl(0.2, 0.2, 0.02, 0, 0.95, 0, WATER)],
  wardrobe: () => [box(1.4, 2, 0.65, 0, 1.05, 0, WOOD), box(1.5, 0.12, 0.75, 0, 2.1, 0, DARK), box(0.62, 1.7, 0.05, -0.33, 1.05, 0.34, PALE), box(0.62, 1.7, 0.05, 0.33, 1.05, 0.34, PALE), ...[-0.06, 0.06].map((x) => ball(0.045, x, 1.05, 0.39, GOLD)), box(0.3, 0.9, 0.04, 0.33, 1.2, 0.38, BLUE)],
  lounger: () => [box(0.95, 0.1, 1.9, 0, 0.35, 0.1, ROPE), ...legs(0.4, 0.75, 0.32), box(0.95, 0.1, 0.85, 0, 0.62, -0.95, ROPE).rotateX(0), rollX(0.13, 0.8, 0, 0.78, -0.95, BLUE), box(0.95, 0.3, 0.1, 0, 0.48, -0.55, PALE)],
  drum: () => [cyl(0.6, 0.45, 0.85, 0, 0.48, 0, RED, 18), cyl(0.62, 0.62, 0.07, 0, 0.9, 0, WHITE, 18), ...[0, 1, 2, 3, 4, 5].map((i) => beam([Math.cos(i * 1.05) * 0.6, 0.88, Math.sin(i * 1.05) * 0.6], [Math.cos(i * 1.05 + 0.5) * 0.47, 0.1, Math.sin(i * 1.05 + 0.5) * 0.47], 0.035, ROPE)), beam([-0.35, 0.97, -0.1], [0.3, 1.02, 0.25], 0.05, DARK)],
  goat: () => [
    ball(0.36, 0, 0.72, 0, WHITE, 0.85, 0.85, 1.35), ...[-0.17, 0.17].flatMap((x) => [-0.3, 0.3].map((z) => cyl(0.055, 0.045, 0.5, x, 0.25, z, DARK))),
    ball(0.2, 0, 1.08, 0.52, WHITE, 0.85, 1, 1.2), ball(0.1, 0, 1, 0.72, PALE), ...[-1, 1].flatMap((s) => [beam([s * 0.08, 1.22, 0.45], [s * 0.2, 1.5, 0.3], 0.055, DARK), ball(0.035, s * 0.13, 1.13, 0.68, INK), ball(0.08, s * 0.23, 1.1, 0.42, PALE, 1.4, 0.5, 0.8)]),
    cone(0.07, 0.24, 0, 0.8, 0.7, WHITE).rotateX(0), ball(0.08, 0, 0.9, -0.5, WHITE),
  ],
  gong: () => [...[-0.75, 0.75].map((x) => box(0.14, 2.1, 0.14, x, 1.05, 0, DARK)), box(1.9, 0.15, 0.2, 0, 2.1, 0, RED), rollZ(0.58, 0.07, 0, 1.25, 0, GOLD, 26), rollZ(0.17, 0.12, 0, 1.25, 0, POT, 18), ...[-0.3, 0.3].map((x) => box(0.03, 0.4, 0.03, x, 1.9, 0, ROPE)), box(1.8, 0.1, 0.6, 0, 0.05, 0, ROCK)],
  litter: () => [box(1.1, 0.12, 1.3, 0, 0.5, 0, WOOD), ...[-0.6, 0.6].map((x) => rollZ(0.05, 2.9, x, 0.62, 0, GOLD)), box(0.9, 0.2, 0.8, 0, 0.66, 0.1, RED), ...[-0.5, 0.5].flatMap((x) => [-0.6, 0.6].map((z) => box(0.06, 0.5, 0.06, x, 0.25, z, DARK))), box(0.9, 0.7, 0.1, 0, 1, 0.55, RED)],
  horn: () => [box(1.1, 0.2, 1.1, 0, 0.1, 0, ROCK), beam([0, 0.2, -0.3], [0, 1.2, 0], 0.13, DARK), ...Array.from({ length: 9 }, (_, i) => { const a = i * 0.28; return ball(0.09 + i * 0.03, 0, 1.25 + Math.sin(a) * 0.7 - 0.2, -0.7 + i * 0.17, i > 6 ? GOLD : PALE); })],
  flinger: () => [box(1.5, 0.25, 1.5, 0, 0.12, 0, DARK), cyl(0.16, 0.2, 0.7, 0, 0.5, -0.45, WOOD), beam([0, 0.8, -0.6], [0, 0.45, 0.75], 0.13, LEAF), cyl(0.4, 0.3, 0.16, 0, 0.5, 0.75, ROPE), ...[-0.4, 0, 0.4].map((x) => beam([0, 0.85, -0.6], [x, 1.25, -1.1], 0.09, LEAF))],
  catapult: () => [box(1.2, 0.2, 2.4, 0, 0.45, 0, WOOD), ...[-0.68, 0.68].flatMap((x) => [-0.8, 0.8].map((z) => rollX(0.38, 0.12, x, 0.38, z, DARK))), ...[-0.5, 0.5].map((x) => box(0.14, 1.2, 0.2, x, 1.1, -0.2, DARK)), box(1.2, 0.14, 0.2, 0, 1.65, -0.2, DARK)],
  trebuchet: () => [box(2.4, 0.2, 0.3, 0, 0.1, 0.9, WOOD), box(2.4, 0.2, 0.3, 0, 0.1, -0.9, WOOD), ...[-0.8, 0.8].flatMap((x) => [box(0.24, 0.2, 3, x, 0.12, 0, DARK), beam([x, 0.1, -1.2], [x, 3, 0], 0.18, WOOD), beam([x, 0.1, 1.2], [x, 3, 0], 0.18, WOOD)]), rollX(0.1, 1.9, 0, 3, 0, INK)],
  ape: () => [
    ball(0.32, 0, 0.5, 0, DARK, 1, 1.2, 0.9), ball(0.22, 0, 0.5, 0.15, PALE, 1, 1.1, 0.8), ball(0.24, 0, 1.05, 0.05, DARK), ball(0.17, 0, 1.02, 0.18, PALE, 1, 0.9, 0.7),
    ...[-1, 1].flatMap((s) => [ball(0.09, s * 0.25, 1.1, 0.03, PALE), ball(0.035, s * 0.07, 1.08, 0.29, INK), beam([s * 0.28, 0.75, 0], [s * 0.45, 0.25, 0.2], 0.1, DARK), ball(0.11, s * 0.2, 0.1, 0.15, DARK, 1, 0.7, 1.5)]), beam([0, 0.3, -0.25], [0, 0.75, -0.6], 0.07, DARK),
  ],
  storks: () => [cyl(0.16, 0.26, 3, 0, 1.5, 0, DARK), tint(new THREE.TorusGeometry(0.75, 0.2, 8, 20).rotateX(Math.PI / 2).translate(0, 3.05, 0), PALE), cyl(0.75, 0.55, 0.14, 0, 2.95, 0, WOOD, 16), cyl(1.1, 1.2, 0.16, 0, 0.08, 0, ROCK, 14), ...[-0.3, 0.32].flatMap((x) => [ball(0.2, x, 3.4, 0, WHITE, 0.8, 0.8, 1.5), cyl(0.04, 0.05, 0.4, x, 3.65, 0.25, WHITE), ball(0.09, x, 3.87, 0.27, WHITE), beam([x, 3.86, 0.3], [x, 3.8, 0.62], 0.035, RED)])],
  idol: () => [box(2.2, 0.35, 2.2, 0, 0.17, 0, ROCK), box(1.6, 0.35, 1.6, 0, 0.52, 0, STONE), cyl(0.4, 0.62, 1.5, 0, 1.45, 0, GOLD, 16), ball(0.36, 0, 2.5, 0, GOLD), cyl(0.3, 0.38, 0.45, 0, 2.85, 0, BLUE, 12), ...[-1, 1].map((s) => beam([s * 0.4, 2, 0], [s * 0.75, 2.9, 0.1], 0.18, GOLD)), box(0.7, 0.24, 0.34, 0, 3.05, 0.1, GOLD)],
};
function scaffold(w: number) {
  return [...legs(w - 0.1, 1, 2.4, 0.12, DARK), box(w * 2, 0.12, 2.2, 0, 2.44, 0, PALE), beam([-w + 0.1, 0.2, 1], [w - 0.1, 2.2, 1], 0.08, WOOD), beam([w - 0.1, 0.2, -1], [-w + 0.1, 2.2, -1], 0.08, WOOD), ...[-1, 1].map((z) => box(w * 2, 0.09, 0.09, 0, 1.2, z, WOOD))];
}

/** Modell in seiner eigenen Größe, noch nicht auf das Raster angepasst. */
const raw = (kind: StationKind) => {
  // Von einem Monument ist anfangs nur der Grundriss zu sehen
  const { size: [w, d] } = GRID[kind];
  return merge((isMonument(kind) ? [box(w, 0.06, d, 0, 0.03, 0, ROCK)] : MODELS[kind as keyof typeof MODELS]()).map((g) => { g.deleteAttribute('uv'); return g; }));
};
const fits = new Map<StationKind, Fit>();
/** Wie das Modell auf seine Zellen angepasst wird. Räder zählen mit, schwenkende Arme dürfen überstehen. */
export function fitOf(kind: StationKind) {
  let f = fits.get(kind);
  if (!f) {
    const geo = raw(kind), mover = rawMover(kind), bounds = new THREE.Box3();
    geo.computeBoundingBox();
    bounds.copy(geo.boundingBox!);
    if (mover && !mover.swing) { mover.geo.computeBoundingBox(); bounds.union(mover.geo.boundingBox!.clone().translate(new THREE.Vector3(...mover.at))); }
    fits.set(kind, f = fitFor(kind, bounds));
  }
  return f;
}
export const stationModel = (kind: StationKind) => merge([applyFit(raw(kind), fitOf(kind)), ...plate(kind)]);

/** Bewegliches Teil: wo es sitzt, um welche Achse es sich dreht und was es antreibt. */
export interface Mover { geo: G; at: [number, number, number]; axis: 'x' | 'y' | 'z'; rate: number; by: 'speed' | 'on' | 'always'; swing?: number }

export function stationMover(kind: StationKind): Mover | null {
  const m = rawMover(kind), f = fitOf(kind);
  if (!m) return null;
  return { ...m, geo: m.geo.scale(f.sx, f.sy, f.sz), at: [m.at[0] * f.sx + f.x, m.at[1] * f.sy, m.at[2] * f.sz + f.z] };
}
function rawMover(kind: StationKind): Mover | null {
  const m = (parts: G[], at: Mover['at'], axis: Mover['axis'], rate: number, by: Mover['by'], swing?: number): Mover => ({ geo: merge(parts), at, axis, rate, by, swing });
  switch (kind) {
    case 'mudWheel': return m(wheelParts(1.35, 0.9, 8), [0, 1.5, 0], 'z', 1.2, 'on');
    case 'waterWheel': return m(wheelParts(1.6, 1.2, 10), [0, 1.7, 0], 'z', 0.9, 'always');
    case 'treadwheel': return m(wheelParts(1.45, 1.1, 14, PALE), [0, 1.6, 0], 'z', 2, 'on');
    case 'dredge': return m([rollZ(0.35, 1, 0, 0, 0, DARK), ...[0, 1, 2, 3, 4, 5].map((i) => tint(new THREE.BoxGeometry(0.4, 0.4, 0.8).translate(0, 0.75, 0).rotateZ(i * 1.05), PALE))], [1.1, 1.3, 0], 'z', 2.5, 'speed');
    case 'crank': return m([rollX(0.05, 0.9, 0.2, 0, 0, INK), box(0.07, 0.45, 0.07, 0.6, 0.2, 0, INK), rollX(0.05, 0.3, 0.75, 0.4, 0, WOOD)], [0, 0.8, 0], 'x', 5, 'on');
    case 'cogs': return m([...gearParts(0.42, 12, 0.14, GOLD), ...gearParts(0.22, 8, 0.14, POT).map((g) => g.translate(0, 0, 0.2))], [0, 0.75, 0.05], 'z', 4, 'speed');
    case 'polishWheel': return m([rollZ(0.62, 0.3, 0, 0, 0, ROCK, 24), rollZ(0.1, 1.2, 0, 0, 0, DARK), box(0.9, 0.06, 0.32, 0, 0, 0, STONE)], [0, 1.1, 0], 'z', 5, 'on');
    case 'sealPress': return m([rollX(0.38, 1.1, 0, 0, 0, STONE, 18), ...[0, 1, 2, 3, 4, 5].map((i) => tint(new THREE.BoxGeometry(0.9, 0.06, 0.12).translate(0, 0.38, 0).rotateX(i * 1.05), INK))], [0, 1.15, 0], 'x', 3, 'on');
    case 'loader': return m([box(0.1, 0.1, 1.6, 0, 0, 0.5, WOOD), box(0.4, 0.3, 0.4, 0, -0.35, 1.2, PALE), box(0.3, 0.3, 0.3, 0, 0, -0.35, ROCK)], [0, 1.65, 0], 'y', 1.6, 'on', 1.2);
    case 'arm': return m([beam([0, 0, 0], [0, 1.5, 0.7], 0.18, WOOD), beam([0, 1.5, 0.7], [0, 0.9, 2], 0.14, PALE), ...[-1, 0, 1].map((s) => beam([s * 0.05, 0.9, 2], [s * 0.25, 0.5, 2.05], 0.07, INK))], [0, 0.6, 0], 'y', 2, 'on', 1.5);
    case 'catapult': return m([beam([0, 0, 0.1], [0, 0.35, 1.7], 0.14, PALE), cyl(0.36, 0.22, 0.24, 0, 0.45, 1.7, DARK)], [0, 0.75, -0.6], 'x', 1.2, 'on', -0.45);
    case 'trebuchet': return m([beam([0, 0.6, -1.1], [0, -1.6, 2.9], 0.18, PALE), box(0.9, 0.9, 0.9, 0, 0.3, -1.4, ROCK), cyl(0.4, 0.25, 0.22, 0, -1.6, 2.9, ROPE)], [0, 3, 0], 'x', 0.8, 'on', -0.35);
    case 'sieve': return m([box(1.2, 0.08, 0.9, 0, 0, 0, CLAY)], [0, 0.78, 0], 'z', 9, 'on', 0.08);
    case 'cradle': return m([box(1.75, 0.1, 0.85, 0, 0, 0, CLAY)], [0, 0.85, 0], 'x', 5, 'on', 0.12);
    default: return null;
  }
}
