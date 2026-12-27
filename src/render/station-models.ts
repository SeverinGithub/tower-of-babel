// Modelle aller Gebäude aus einfachen Körpern. Der Boden liegt bei y = 0, vorn ist +z.
import * as THREE from 'three';
import type { StationKind } from '../data/buildings';
import { GRID } from '../data/grid';
import { isMonument } from '../sim/monuments';
import { applyFit, fitFor, plate, type Fit } from './fit';
import {
  ball, beam, bearing, BLUE, boulders, BRICK, BRONZE, CLAY, cone, cord, course, cyl, DARK, deck, eyes, FIRE, flame, footing, gearParts, GOLD, INK, lash, LEAF, legs, log, move, nails,
  PALE, pennants, posts, POT, pot, PURPLE, RED, ring, ROCK, rollX, rollZ, ROPE, star, STONE, TILE_BLUE, trough, WATER, wheelParts, WHITE, WOOD, type G, type P3,
} from './parts';
import { box, hash, merge, plank, tint } from './shapes';

/** Bienenkorbofen aus Ziegelreihen mit einem Gesicht: Das Feuer brennt im Maul. */
function kiln(r: number, h: number, c: number, mood: number): G[] {
  const out: G[] = [...boulders(r * 0.9, 0.17, 14, 0.09), cyl(r * 0.84, r * 0.9, 0.2, 0, 0.1, 0, ROCK, 16), cyl(r * 0.66, r * 0.8, h * 0.74, 0, h * 0.4, 0, INK, 14, 'clay')];
  const rows = 7, step = (h * 1.02) / rows;
  for (let i = 0; i < rows; i++) {
    const k = i / (rows - 1), rad = r * 0.92 * Math.sqrt(1 - (k * 0.86) ** 2.4);
    out.push(...course(rad, 0.2 + step * (i + 0.5), Math.max(7, Math.round(rad * 13)), step, 0.2, c, (i % 2) * 0.5, i < 3 ? 0.5 : 0));
  }
  const top = 0.2 + h * 1.02, front = r * 0.86;
  out.push(ball(r * 0.6, 0, top - r * 0.3, 0, c, 1, 0.62, 1, 'clay'), cyl(0.16, 0.24, 0.5, 0, top + 0.16, 0, BRICK, 10, 'clay'), cyl(0.23, 0.2, 0.12, 0, top + 0.43, 0, ROCK, 10), cyl(0.14, 0.14, 0.02, 0, top + 0.495, 0, INK, 10));
  // Maul mit Lippe, Zähnen und Glut
  const w = r * 0.42, y = 0.2 + step * 1.3;
  out.push(tint(new THREE.TorusGeometry(w, 0.085, 7, 16, Math.PI).scale(1, 1.05, 1).translate(0, y - step * 0.6, front), STONE), box(w * 2.3, 0.13, 0.26, 0, 0.24, front, STONE));
  out.push(tint(new THREE.CircleGeometry(w, 14, 0, Math.PI).translate(0, y - step * 0.6, front - 0.05), INK, 'plain'), ...flame(w * 0.42, step * 1.5, 0, 0.26, front - 0.02), ...flame(w * 0.3, step * 0.9, -w * 0.5, 0.26, front), ...flame(w * 0.3, step * 0.8, w * 0.52, 0.26, front));
  for (const x of [-0.5, 0.45]) out.push(box(w * 0.32, 0.12, 0.07, x * w, y - step * 0.6 + w * 0.76, front + 0.04, WHITE, 'plain'));
  return [...out, ...eyes(0, 0.2 + step * 4.35, r * 0.74, r * 0.15, r * 0.24, mood, c === BLUE ? GOLD : INK)];
}
const arrow = (a: number, c: number) => [
  box(0.13, 0.05, 0.26, 0, 0.35, 0.22, c, 'metal').rotateY(a), tint(new THREE.CylinderGeometry(0.19, 0.19, 0.05, 3).translate(0, 0.35, 0.42), c, 'metal').rotateY(a)];
/** Knoten auf dem Band: Steinfuß, Holzteller, Seilkranz und Pfeile in Laufrichtung. */
const hub = (sign: G[]): G[] => [
  ...legs(0.5, 0.5, 0.26, 0.17), plank(1.18, 0.13, 1.18, 0, 0.21, 0, DARK), cyl(0.54, 0.54, 0.07, 0, 0.3, 0, PALE, 20), ring(0.53, 0.035, 0, 0.31, 0, ROPE),
  ...nails([-0.5, 0.5].flatMap((x) => [-0.5, 0.5].map((z): P3 => [x, 0.29, z])), 0.05), ...sign];
/** Strohdach aus überlappenden Lagen. */
const thatch = (w: number, d: number, y: number, n = 3): G[] => Array.from({ length: n }, (_, i) => {
  const k = 1 - i / (n + 0.6);
  return tint(new THREE.CylinderGeometry(0.62 * k, 0.74 * k, 0.24, 4, 1).rotateY(Math.PI / 4).scale(w, 1, d).translate(0, y + i * 0.19, 0), i % 2 ? 0xcfae6a : 0xe0c27e, 'straw');
});
/** Gebogenes Stück Horn von a nach b, etwas länger, damit die Stücke ineinandergreifen. */
function beamRound(a: P3, b: P3, r: number) {
  const from = new THREE.Vector3(...a), d = new THREE.Vector3(...b).sub(from), g = new THREE.CylinderGeometry(r * 0.86, r, d.length() * 1.25, 9).translate(0, d.length() / 2, 0);
  return g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())).translate(...a);
}
const mud = (r: number, x: number, y: number, z: number, h = 0.4) => ball(r, x, y, z, CLAY, 1, h, 1);
/** Kleiner Vorratskram, damit nichts nackt herumsteht. */
const sack = (x: number, z: number, y = 0): G[] => [ball(0.19, x, y + 0.16, z, ROPE, 1, 0.95, 0.85, 'cloth'), cone(0.09, 0.14, x, y + 0.38, z, ROPE, 8, 'cloth').rotateX(0), ring(0.055, 0.02, x, y + 0.33, z, RED, 'cloth')];

const MODELS: Record<Exclude<StationKind, 'gate' | 'procession' | 'gardens' | 'lion' | 'ziggurat'>, () => G[]> = {
  clayPile: () => [
    cyl(1.0, 1.08, 0.12, 0, 0.06, 0, CLAY, 18), ...boulders(0.98, 0.17, 13, 0.1), mud(0.55, 0.05, 0.12, 0, 0.25),
    // Vergessene Schaufel
    ...log([-0.72, 0.1, -0.5], [-0.95, 1.05, -0.62], 0.035, PALE), plank(0.24, 0.3, 0.05, -0.68, 0.16, -0.47, BRONZE).rotateX(0),
  ],
  oven: () => kiln(1, 1.35, BRICK, 0.38),
  mudWheel: () => [
    ...deck(1.9, 0.12, 1.7, 0, 0.07, 0, 6), ...[-1, 1].flatMap((s) => [
      ...log([-0.82, 0.1, s * 0.72], [0.06, 1.62, s * 0.72], 0.085, DARK), ...log([0.82, 0.1, s * 0.72], [-0.06, 1.62, s * 0.72], 0.085, DARK), plank(1.1, 0.1, 0.1, 0, 0.62, s * 0.72, WOOD), ...bearing(0, 1.5, s * 0.72), ...lash(0.11, 0, 1.68, s * 0.72)]),
    // Rinne, in die sich die Töpfe leeren
    plank(1.3, 0.07, 0.4, -0.85, 1.92, 0, PALE), plank(1.3, 0.17, 0.06, -0.85, 1.99, 0.2, WOOD), plank(1.3, 0.17, 0.06, -0.85, 1.99, -0.2, WOOD), box(1.2, 0.05, 0.3, -0.85, 1.97, 0, CLAY), ...log([-1.3, 0.1, 0], [-1.3, 1.9, 0], 0.07, DARK),
  ],
  press: () => [
    ...footing(1.9, 1.5, 0.3), ...[-0.76, 0.76].flatMap((x) => [plank(0.26, 2.1, 0.32, x, 1.3, 0, DARK), box(0.3, 0.09, 0.36, x, 0.85, 0, BRONZE), box(0.3, 0.09, 0.36, x, 1.75, 0, BRONZE), ...nails([[x, 0.85, 0.2], [x, 1.75, 0.2]], 0.045)]),
    plank(1.96, 0.34, 0.5, 0, 2.3, 0, WOOD), ...lash(0.3, -0.5, 2.3, 0).map((g) => g), ...[0, 1, 2, 3, 4].map((i) => ring(0.13, 0.04, 0, 1.55 + i * 0.13, 0, BRONZE)), cyl(0.12, 0.12, 0.9, 0, 1.75, 0, STONE),
    // Stempel mit Gebiss: Hier wird gekaut
    plank(1.1, 0.24, 0.86, 0, 1.28, 0, WOOD), ...[-0.4, -0.2, 0, 0.2, 0.4].map((x) => box(0.17, 0.13, 0.08, x, 1.12, 0.38, WHITE, 'plain')), ...eyes(0, 1.48, 0.42, 0.13, 0.22, 0.4),
    ...trough(1.14, 0.34, 0.94, 0.4), box(1.04, 0.1, 0.84, 0, 0.58, 0, CLAY), ...[-0.4, -0.2, 0, 0.2, 0.4].map((x) => box(0.17, 0.12, 0.08, x, 0.8, 0.44, WHITE, 'plain')),
    tint(new THREE.CylinderGeometry(0.62, 0.26, 0.5, 4, 1).rotateY(Math.PI / 4).translate(0, 2.7, 0), PALE), mud(0.42, 0, 2.94, 0, 0.45),
  ],
  bellows: () => [
    ...deck(1.1, 0.1, 1.3, 0, 0.32, 0, 4), ...legs(0.45, 0.56, 0.32, 0.15), ...[0, 1, 2, 3].map((i) => ring(0.44, 0.1, 0, 0.47 + i * 0.13, -0.05, i % 2 ? 0xa83c30 : RED, 'cloth')), cyl(0.44, 0.44, 0.5, 0, 0.66, -0.05, 0x7a2a22, 16, 'cloth'),
    // Pausbacken, die aus vollem Hals blasen
    ball(0.42, 0, 1.02, -0.05, 0xd98a66, 1.08, 0.72, 1, 'clay'), ...[-1, 1].map((s) => ball(0.17, s * 0.3, 0.98, 0.24, 0xe08a70, 1, 0.9, 0.9, 'clay')), ...eyes(0, 1.17, 0.24, 0.085, 0.13, -0.3), ring(0.42, 0.03, 0, 1.0, -0.05, ROPE),
    tint(new THREE.CylinderGeometry(0.07, 0.15, 0.55, 12).rotateX(Math.PI / 2).translate(0, 0.92, 0.62), BRONZE), tint(new THREE.TorusGeometry(0.085, 0.03, 6, 14).translate(0, 0.92, 0.9), GOLD), ...log([-0.4, 1.28, -0.35], [0.4, 1.28, -0.35], 0.045, PALE),
  ],
  dredge: () => [
    // Floß mit Hütte und grimmigem Bug
    ...[-0.88, -0.44, 0, 0.44, 0.88].flatMap((z) => log([-1.5, 0.22, z], [1.42, 0.22, z], 0.21, z % 0.88 ? WOOD : PALE)), ...[-1, 0.9].map((x) => plank(0.16, 0.09, 2.1, x, 0.46, 0, DARK)),
    ...[-1, 0.9].flatMap((x) => [-0.66, 0.66].map((z) => tint(new THREE.TorusGeometry(0.24, 0.035, 5, 12).rotateY(Math.PI / 2).translate(x + 0.14, 0.24, z), ROPE))),
    ...deck(1.1, 0.9, 1.0, -0.8, 0.92, 0, 5, [WOOD, DARK, PALE]), box(0.36, 0.55, 0.05, -0.8, 0.82, 0.52, INK), ...move(thatch(1.05, 1.05, 0, 3), -0.8, 1.48, 0),
    ...[-1, 1].flatMap((s) => [...log([0.1, 0.45, s * 0.55], [1.12, 1.45, s * 0.55], 0.075, DARK), ...log([1.35, 0.4, s * 0.55], [1.08, 1.45, s * 0.55], 0.075, DARK), ...bearing(1.1, 1.3, s * 0.55, 0.26)]),
    ...log([-0.1, 0.4, -0.8], [-0.1, 2.3, -0.8], 0.05, DARK), ...pennants([-0.1, 2.25, -0.8], [1.1, 1.55, -0.6], 5), pot(0.17, 0.2, 0.75, POT, 0.42),
  ],
  walkway: () => [
    ...[-0.6, -0.2, 0.2, 0.6].flatMap((z, i) => [plank(1.48, 0.06, 0.5, 0, 0.035, z * 1.3, i % 2 ? PALE : WOOD)]), box(1.04, 0.022, 2.08, 0, 0.078, 0, RED), ...[-1, 1].map((s) => box(0.07, 0.026, 2.08, s * 0.47, 0.08, 0, GOLD, 'cloth')),
    ...[-0.66, 0, 0.66].map((z) => tint(new THREE.ConeGeometry(0.27, 0.42, 3).rotateX(Math.PI / 2).scale(1, 0.05, 1).translate(0, 0.095, z), GOLD, 'cloth')),
  ],
  cart: () => [
    ...trough(1.1, 0.34, 1.3, 0.42), rollX(0.06, 1.42, 0, 0.32, 0, DARK, 8),
    ...[-0.64, 0.64].flatMap((x) => [rollX(0.32, 0.09, x, 0.32, 0, WOOD, 16), tint(new THREE.TorusGeometry(0.31, 0.035, 6, 18).rotateY(Math.PI / 2).translate(x, 0.32, 0), DARK), rollX(0.09, 0.15, x, 0.32, 0, BRONZE), box(0.1, 0.56, 0.07, x, 0.32, 0, PALE), box(0.1, 0.07, 0.56, x, 0.32, 0, PALE)]),
    ...[-0.42, 0.42].flatMap((x) => log([x, 0.52, 0.58], [x, 0.95, 1.2], 0.04, PALE)), ...log([-0.5, 0.95, 1.2], [0.5, 0.95, 1.2], 0.04, WOOD), ...[-0.28, 0.28].map((x) => rollX(0.052, 0.2, x, 0.95, 1.2, ROPE, 8)), ...eyes(0, 0.64, -0.7, 0.09, 0.17, -0.2).map((g) => g.translate(0, 0, 0.7).rotateY(Math.PI).translate(0, 0, -0.7)),
  ],
  loader: () => [cyl(0.4, 0.5, 0.2, 0, 0.1, 0, ROCK, 10), ...boulders(0.4, 0.12, 9, 0.08), ...log([0, 0.1, 0], [0, 1.58, 0], 0.13, DARK), ...lash(0.13, 0, 0.55, 0, 4), rollX(0.12, 0.14, 0, 1.55, 0, BRONZE), ...[0, 2.1, 4.2].map((a) => beam([Math.cos(a) * 0.36, 0.16, Math.sin(a) * 0.36], [0, 0.85, 0], 0.07, WOOD))],
  store: () => [
    ...footing(3.44, 3.44, 0.2), ...deck(3, 0.06, 3, 0, 0.2, 0, 8), plank(2.8, 0.42, 0.18, 0, 0.42, -1.52, STONE), ...[-1.52, 1.52].map((x) => plank(0.18, 0.42, 0.9, x, 0.42, -1.05, STONE)), ...posts(1.5, 1.5, 2.5, 0.12, WOOD),
    ...[-1, 1].flatMap((s) => [plank(3.4, 0.16, 0.14, 0, 2.5, s * 1.5, DARK), plank(0.14, 0.16, 3.4, s * 1.5, 2.52, 0, DARK)]), ...thatch(3.35, 3.35, 2.7, 4), cone(0.2, 0.34, 0, 3.55, 0, GOLD, 8, 'metal'),
    // Ladenschild mit Ziegel und Wimpel
    plank(1.3, 0.42, 0.08, 0, 2.2, 1.6, PALE), box(0.4, 0.22, 0.08, 0, 2.2, 1.65, BRICK, 'brick'), cord([-0.5, 2.5, 1.55], [-0.5, 2.4, 1.6]), cord([0.5, 2.5, 1.55], [0.5, 2.4, 1.6]), ...pennants([-1.5, 2.4, 1.62], [-0.65, 2.4, 1.62], 3), ...pennants([0.65, 2.4, 1.62], [1.5, 2.4, 1.62], 3),
  ],
  quay: () => [
    ...Array.from({ length: 9 }, (_, i) => plank(2.06 + hash(i) * 0.08, 0.1, 0.36, (hash(i, 3) - 0.5) * 0.05, 0.47, -1.2 + i * 0.4, [WOOD, PALE, WOOD, DARK][i % 4])), ...[-0.8, 0.8].map((x) => plank(0.14, 0.14, 3.5, x, 0.36, 0.4, DARK)),
    ...[-0.98, 0.98].flatMap((x) => [-1.1, 0.4, 1.9].flatMap((z) => [...log([x, -0.3, z], [x, 1.05, z], 0.11, DARK), ...lash(0.11, x, 0.72, z)])), ...[-1.1, 0.4].flatMap((z) => [cord([-0.98, 0.9, z], [-0.98, 0.72, z + 0.75], 0.035), cord([-0.98, 0.72, z + 0.75], [-0.98, 0.9, z + 1.5], 0.035)]),
    ...log([-0.98, 1, -1.1], [-0.98, 2.75, -1.1], 0.06, DARK), tint(new THREE.BoxGeometry(0.8, 0.52, 0.04, 6, 1, 1).translate(-0.55, 2.4, -1.1), BLUE, 'cloth'), ...star(0.18, -0.55, 2.4, -1.06), pot(0.2, 0.72, -0.8, POT, 0.52), pot(0.15, 0.42, -0.95, BLUE, 0.52), ...sack(0.75, 0.1, 0.5),
  ],
  merger: () => hub(arrow(0, GOLD)),
  splitter: () => hub([...arrow(-Math.PI / 2, GOLD), ...arrow(0, GOLD), ...arrow(Math.PI / 2, GOLD)]),
  sorter: () => hub([...log([-0.42, 0.25, -0.42], [-0.42, 1.2, -0.42], 0.045, DARK), ...log([0.42, 0.25, -0.42], [0.42, 1.2, -0.42], 0.045, DARK), plank(1.05, 0.34, 0.08, 0, 1.2, -0.42, PALE), ...[STONE, BLUE, GOLD].map((c, i) => box(0.22, 0.19, 0.07, (i - 1) * 0.3, 1.2, -0.36, c)), ...arrow(0, GOLD)]),
  stacker: () => hub([...[-0.46, 0.46].flatMap((x) => [...log([x, 0.25, -0.2], [x, 1.38, -0.2], 0.05, WOOD), ...log([x, 0.25, 0.2], [x, 1.38, 0.2], 0.05, WOOD)]), plank(1.12, 0.11, 0.6, 0, 1.4, 0, DARK), rollX(0.1, 0.5, 0, 1.52, 0, BRONZE), cord([0, 1.5, 0.1], [0, 1.2, 0.1])]),
  shaft: () => [plank(0.4, 0.12, 0.4, 0, 0.06, 0, ROCK), ...log([0, 0.1, 0], [0, 0.68, 0], 0.075, DARK), ...lash(0.08, 0, 0.5, 0), plank(0.3, 0.2, 0.28, 0, 0.77, 0, WOOD), ...[-1, 1].map((s) => rollZ(0.09, 0.05, 0, 0.78, s * 0.15, BRONZE)), box(0.32, 0.04, 0.3, 0, 0.89, 0, BRONZE)],
  gearbox: () => [
    plank(0.6, 0.12, 0.6, 0, 0.06, 0, ROCK), ...deck(0.52, 0.72, 0.52, 0, 0.48, 0, 3, [WOOD, PALE, WOOD]), plank(0.62, 0.1, 0.62, 0, 0.88, 0, DARK), ...[-1, 1].flatMap((x) => [-1, 1].map((z) => plank(0.09, 0.76, 0.09, x * 0.26, 0.48, z * 0.26, DARK))),
    ...gearParts(0.17, 8, 0.05, GOLD).map((g) => g.translate(-0.05, 0.55, 0.28)), ...gearParts(0.09, 6, 0.05, BRONZE).map((g) => g.translate(0.15, 0.35, 0.28)), ...eyes(0, 1.0, 0.1, 0.075, 0.11, -0.25),
  ],
  crank: () => [...footing(0.9, 0.7, 0.14), ...[-0.32, 0.32].flatMap((x) => [plank(0.14, 0.86, 0.34, x, 0.5, 0, DARK), rollX(0.12, 0.17, x, 0.8, 0, BRONZE), beam([x, 0.12, 0.3], [x, 0.6, 0.12], 0.08, WOOD)]), rollX(0.17, 0.5, 0, 0.8, 0, WOOD), ...[-0.12, -0.04, 0.04, 0.12].map((x) => rollX(0.195, 0.06, x, 0.8, 0, ROPE, 12))],
  treadwheel: () => [
    ...deck(2.6, 0.13, 1.6, 0, 0.07, 0, 8), ...[-1, 1].flatMap((s) => [...log([-1.12, 0.1, s * 0.76], [0.07, 1.75, s * 0.76], 0.1, DARK), ...log([1.12, 0.1, s * 0.76], [-0.07, 1.75, s * 0.76], 0.1, DARK), ...lash(0.13, 0, 1.78, s * 0.76), ...bearing(0, 1.6, s * 0.76)]),
    // Der Anreiz zum Laufen: ein Fladenbrot an der Angel
    ...log([1.15, 0.12, 0.66], [1.2, 2.75, 0.5], 0.05, DARK), ...log([1.2, 2.7, 0.5], [0.7, 2.95, 0], 0.035, PALE), cord([0.72, 2.94, 0], [0.72, 2.68, 0], 0.014), ball(0.16, 0.72, 2.58, 0, 0xe3b163, 1, 0.34, 1, 'clay'),
  ],
  cogs: () => [...footing(0.9, 0.6, 0.12), ...[-0.35, 0.35].flatMap((x) => [plank(0.12, 0.86, 0.26, x, 0.52, -0.16, DARK), ...lash(0.11, x, 0.75, -0.16, 2)]), plank(0.86, 0.1, 0.14, 0, 0.75, -0.2, WOOD)],
  waterWheel: () => [
    ...footing(2.7, 1.9, 0.16), box(2.2, 0.06, 1, 0, 0.17, 0, WATER), ...[-1, 1].flatMap((s) => [...log([-1.04, 0.1, s * 0.84], [0.06, 1.86, s * 0.84], 0.1, DARK), ...log([1.04, 0.1, s * 0.84], [-0.06, 1.86, s * 0.84], 0.1, DARK), plank(1.2, 0.11, 0.1, 0, 0.75, s * 0.84, WOOD), ...lash(0.13, 0, 1.92, s * 0.84), ...bearing(0, 1.7, s * 0.84)]),
    // Badeente aus Ton
    ball(0.13, 0.78, 0.24, 0.3, GOLD, 1.35, 0.8, 1, 'clay'), ball(0.085, 0.92, 0.38, 0.3, GOLD, 1, 1, 1, 'clay'), cone(0.035, 0.1, 0, 0, 0, POT, 6).rotateZ(-Math.PI / 2).translate(1.03, 0.37, 0.3),
  ],
  polishStone: () => [...legs(0.45, 0.32, 0.58, 0.15), ...deck(1.2, 0.1, 0.9, 0, 0.61, 0, 4), plank(0.95, 0.08, 0.08, 0, 0.25, 0.32, WOOD), ball(0.42, -0.06, 0.74, 0, ROCK, 1.05, 0.42, 0.8), ball(0.33, -0.06, 0.85, 0, STONE, 1, 0.22, 0.75), pot(0.12, 0.47, -0.25, BLUE, 0.66), box(0.24, 0.05, 0.2, 0.42, 0.68, 0.25, WHITE).rotateY(0.1)],
  polishWheel: () => [...footing(1.8, 1.1, 0.16), ...trough(1.5, 0.3, 0.8, 0.22), box(1.4, 0.05, 0.72, 0, 0.42, 0, WATER), ...[-1, 1].flatMap((s) => [plank(0.2, 1.06, 0.16, 0, 0.66, s * 0.5, DARK), beam([0.5, 0.2, s * 0.5], [0, 0.85, s * 0.5], 0.09, WOOD), rollZ(0.15, 0.18, 0, 1.1, s * 0.5, BRONZE)]), ...[-0.62, -0.72].map((x, i) => ball(0.05, x, 0.5 + i * 0.05, 0.1, WHITE))],
  scribe: () => [
    ...legs(0.65, 0.34, 0.65, 0.13), ...deck(1.6, 0.1, 0.95, 0, 0.7, 0, 5), plank(1.2, 0.09, 0.09, 0, 0.3, 0, WOOD),
    // Angefangene Tafel, Griffel, Tintentopf und eine Eselsbrücke
    plank(0.5, 0.12, 0.4, -0.12, 0.81, 0.02, STONE, 'clay'), ...Array.from({ length: 9 }, (_, i) => cone(0.022, 0.09, 0, 0, 0, INK, 3, 'plain').rotateX(i % 2 ? Math.PI / 2 : 1.2).rotateY(i).translate(-0.28 + (i % 3) * 0.15, 0.875, -0.09 + Math.floor(i / 3) * 0.1)),
    pot(0.09, 0.58, -0.2, BLUE, 0.75), ...log([0.58, 0.85, -0.2], [0.68, 1.18, -0.28], 0.018, PALE), ...[0, 1, 2].map((i) => plank(0.34, 0.07, 0.26, -0.58, 0.79 + i * 0.075, -0.24, i % 2 ? STONE : BRICK, 'clay')), ...log([-0.3, 0.32, 0.75], [0.3, 0.32, 0.75], 0.17, PALE), ...eyes(0.48, 0.86, 0.25, 0.05, 0.075, -0.4),
  ],
  glazeKiln: () => [...kiln(1.2, 1.6, BLUE, -0.12), ...[0, 1, 2, 3, 4, 5, 6].flatMap((i) => { const a = 0.9 + i * 0.75; return star(0.16, 0, 0, 0).map((g) => g.translate(0, 1.02, 1.12).rotateY(a)); })],
  sealPress: () => [
    ...footing(1.8, 1.4, 0.3), ...[-0.78, 0.78].flatMap((x) => [plank(0.24, 1.9, 0.52, x, 1.2, 0, WOOD), box(0.28, 0.1, 0.56, x, 0.7, 0, BRONZE), box(0.28, 0.1, 0.56, x, 1.6, 0, BRONZE), rollX(0.17, 0.3, x, 1.15, 0, BRONZE)]),
    plank(1.94, 0.26, 0.74, 0, 2.18, 0, DARK), ...star(0.2, 0, 2.2, 0.38), ...deck(1.2, 0.16, 1.1, 0, 0.55, 0, 5), ...legs(0.5, 0.45, 0.5, 0.12), ...[-1, 1].flatMap((s) => [ball(0.13, s * 0.78, 2.4, 0, GOLD, 1, 1, 1, 'metal')]),
  ],
  coffer: () => [
    ...deck(1.06, 0.46, 0.66, 0, 0.29, 0, 5, [WOOD, DARK]), rollX(0.35, 1.08, 0, 0.55, 0, WOOD, 16), ...[-0.44, 0, 0.44].flatMap((x) => [rollX(0.37, 0.09, x, 0.55, 0, GOLD, 16), box(0.09, 0.5, 0.72, x, 0.29, 0, GOLD)]),
    ...[-1, 1].flatMap((x) => [-1, 1].map((z) => ball(0.08, x * 0.48, 0.05, z * 0.28, BRONZE))), box(0.24, 0.26, 0.08, 0, 0.5, 0.39, BRONZE), ball(0.035, 0, 0.53, 0.44, INK, 1, 1, 0.5), box(0.03, 0.09, 0.02, 0, 0.47, 0.435, INK), ...[[0.42, 0.36], [-0.3, 0.38]].map(([x, z]) => cyl(0.06, 0.06, 0.025, x, 0.02, z, GOLD, 10)),
  ],
  sieve: () => [...posts(0.6, 0.42, 0.62, 0.07), ...trough(1.4, 0.2, 1.06, 0.6), ...Array.from({ length: 6 }, (_, i) => rollX(0.013, 1.3, 0, 0.66, (i - 2.5) * 0.16, ROPE, 5)), ...Array.from({ length: 8 }, (_, i) => rollZ(0.013, 0.96, (i - 3.5) * 0.16, 0.66, 0, ROPE, 5)), pot(0.15, 0, 0.12, GOLD, 0.02), ...[0, 1, 2, 3].map((i) => ball(0.035, 0.24 + i * 0.05, 0.03, 0.2 - (i % 2) * 0.12, GOLD))],
  crucible: () => [
    ...course(1.0, 0.13, 13, 0.24, 0.32, BRICK), ...course(0.93, 0.36, 12, 0.22, 0.26, BRICK, 0.5), cyl(0.72, 0.78, 0.4, 0, 0.22, 0, INK, 14), ...[0, 1, 2, 3, 4, 5, 6].flatMap((i) => flame(0.13, 0.4, Math.cos(i * 0.9) * 0.76, 0.34, Math.sin(i * 0.9) * 0.76)),
    tint(new THREE.LatheGeometry([[0.01, 0], [0.45, 0.02], [0.66, 0.3], [0.7, 0.62], [0.78, 0.72], [0.74, 0.8], [0.62, 0.74], [0.6, 0.6]].map(([a, b]) => new THREE.Vector2(a, b)), 18).translate(0, 0.46, 0), 0x5a4a44, 'metal'), cyl(0.63, 0.63, 0.05, 0, 1.13, 0, GOLD, 18), ...[[0.2, 0.1, 0.12], [-0.24, 0.16, 0.09], [0, -0.26, 0.1]].map(([x, z, r]) => ball(r, x, 1.15, z, GOLD, 1, 0.6, 1)),
    ...eyes(0, 0.94, 0.68, 0.11, 0.2, 0.3), ...[-1, 1].map((s) => tint(new THREE.TorusGeometry(0.16, 0.045, 6, 12).translate(s * 0.86, 1.0, 0), BRONZE)),
  ],
  cradle: () => [
    ...trough(1.9, 0.4, 1, 0.55), ...[-0.7, 0.7].flatMap((x) => [tint(new THREE.TorusGeometry(0.6, 0.075, 6, 16, Math.PI).rotateY(Math.PI / 2).rotateX(Math.PI).translate(x, 0.67, 0), DARK), plank(0.12, 0.5, 0.9, x, 0.42, 0, WOOD)]),
    tint(new THREE.CylinderGeometry(0.48, 0.22, 0.42, 4).rotateY(Math.PI / 4).translate(-0.5, 1.24, 0), PALE), mud(0.32, -0.5, 1.45, 0, 0.4), ...log([0.8, 0.8, -0.42], [0.8, 1.55, -0.42], 0.04, PALE), pot(0.19, 1.13, 0.36, GOLD), ...eyes(0.25, 0.8, 0.54, 0.08, 0.15, -0.35),
  ],
  table: () => [
    ...legs(0.7, 0.45, 0.8, 0.14), ...deck(1.7, 0.1, 1.15, 0, 0.84, 0, 6), plank(1.5, 0.09, 0.09, 0, 0.35, 0, WOOD), box(1.05, 0.02, 0.8, -0.15, 0.905, 0, WHITE), ...[-1, 1].map((s) => rollZ(0.045, 0.82, -0.15 + s * 0.53, 0.93, 0, WHITE, 8)),
    // Modell des Turms, leicht schief
    ...[0, 1, 2, 3].map((i) => cyl(0.24 - i * 0.055, 0.26 - i * 0.055, 0.15, -0.15 + i * 0.012, 0.99 + i * 0.15, 0, i % 2 ? STONE : BRICK, 10, 'clay')), ...pennants([-0.12, 1.75, 0], [-0.02, 1.7, 0], 1), pot(0.07, 0.6, -0.3, BLUE, 0.89), ...log([0.45, 0.93, 0.35], [0.75, 0.93, -0.05], 0.025, PALE),
  ],
  chisel: () => [
    ...footing(1.3, 0.8, 0.26), plank(1.1, 0.24, 0.6, 0, 0.38, 0, ROCK), plank(0.72, 0.42, 0.5, -0.15, 0.72, 0, STONE), ...eyes(-0.15, 0.78, 0.26, 0.09, 0.15, -0.5), box(0.2, 0.04, 0.03, -0.15, 0.62, 0.255, INK, 'plain'),
    beam([0.3, 0.7, 0.08], [0.52, 1.08, 0.08], 0.06, BRONZE), ...log([0.42, 0.55, -0.2], [0.62, 0.55, 0.28], 0.035, PALE), rollX(0.1, 0.28, 0.62, 0.58, 0.28, DARK, 10), ...[0, 1, 2, 3].map((i) => box(0.09, 0.06, 0.08, 0.3 + hash(i) * 0.3, 0.52, 0.12 - i * 0.1, STONE)),
  ],
  lift: () => [
    ...footing(1.7, 1.7, 0.2), ...posts(0.68, 0.68, 4.2, 0.085, DARK, false), ...[1.3, 2.6, 3.9].flatMap((y) => [-1, 1].flatMap((s) => [plank(1.5, 0.1, 0.09, 0, y, s * 0.68, WOOD), plank(0.09, 0.1, 1.5, s * 0.68, y, 0, WOOD), ...lash(0.095, s * 0.69, y, 0.69, 2), ...lash(0.095, s * 0.69, y, -0.69, 2)])),
    ...[0.3, 1.6, 2.9].flatMap((y, i) => [-1, 1].map((s) => beam([(i % 2 ? 1 : -1) * 0.68, y, s * 0.68], [(i % 2 ? -1 : 1) * 0.68, y + 0.95, s * 0.68], 0.07, PALE))),
    ...deck(1.7, 0.13, 1.7, 0, 4.28, 0, 5), rollX(0.26, 0.16, 0, 4.62, 0, WOOD, 16), rollX(0.29, 0.05, 0.1, 4.62, 0, BRONZE, 16), rollX(0.29, 0.05, -0.1, 4.62, 0, BRONZE, 16), ...[-0.24, 0.24].map((x) => plank(0.1, 0.5, 0.2, x, 4.55, 0, DARK)),
    cord([0, 4.6, 0.26], [0, 0.95, 0.26], 0.03), cord([0, 4.6, -0.26], [0, 0.3, -0.26], 0.03), ...deck(1, 0.09, 1, 0, 0.42, 0, 4), ...[-0.44, 0.44].flatMap((x) => [cord([x, 0.44, 0.44], [0, 0.98, 0.26], 0.02), cord([x, 0.44, -0.44], [0, 0.98, 0.26], 0.02)]), ...pennants([-0.75, 4.2, 0.78], [0.75, 4.2, 0.78], 5),
  ],
  awning: () => [
    ...[-1.2, 1.2].flatMap((x) => [...log([x, 0, -1], [x, 2.45, -1], 0.065, DARK), ...log([x, 0, 1], [x, 2.1, 1], 0.065, DARK), ...lash(0.07, x, 1.95, 1), ...lash(0.07, x, 2.3, -1), ball(0.09, x, 2.52, -1, GOLD, 1, 1, 1, 'metal')]),
    // Durchhängende Stoffbahnen mit Zacken vorn
    ...[0, 1, 2, 3, 4].flatMap((i) => { const x = (i - 2) * 0.55, c = i % 2 ? WHITE : RED; return [...[0, 1, 2, 3].map((k) => { const y = [2.44, 2.24, 2.13, 2.11][k], next = [2.24, 2.13, 2.11, 2.1][k]; return tint(new THREE.BoxGeometry(0.55, 0.035, 0.62).rotateX(Math.atan2(y - next, 0.6)).translate(x, (y + next) / 2, -0.9 + k * 0.6), c, 'cloth'); }), tint(new THREE.CylinderGeometry(0.275, 0.275, 0.03, 12, 1, false, 0, Math.PI).rotateZ(-Math.PI / 2).rotateY(-Math.PI / 2).rotateZ(0).translate(x, 2.09, 1.2), c, 'cloth')]; }),
    // Liege mit Kissen, daneben ein kühler Krug
    ...deck(1.9, 0.1, 0.8, 0, 0.34, 0, 6), ...legs(0.82, 0.3, 0.32, 0.12), box(1.7, 0.1, 0.68, 0.05, 0.43, 0, WHITE), ball(0.24, -0.72, 0.56, 0, PURPLE, 0.8, 0.5, 1.2), pot(0.15, 1.0, 0.62, BLUE),
  ],
  hearth: () => [
    ...boulders(0.7, 0.2, 11, 0.13), cyl(0.62, 0.66, 0.12, 0, 0.06, 0, INK, 14), ...[0, 1, 2].flatMap((i) => log([Math.cos(i * 2.1) * 0.5, 0.18, Math.sin(i * 2.1) * 0.5], [-Math.cos(i * 2.1) * 0.35, 0.26, -Math.sin(i * 2.1) * 0.35], 0.075, DARK)), ...flame(0.2, 0.42, 0, 0.24, 0), ...flame(0.14, 0.32, 0.24, 0.22, 0.12), ...flame(0.14, 0.3, -0.22, 0.22, 0.14),
    ...[0.5, 2.6, 4.7].flatMap((a) => log([Math.cos(a) * 0.76, 0.05, Math.sin(a) * 0.76], [Math.cos(a) * -0.08, 1.78, Math.sin(a) * -0.08], 0.045, DARK)), ...lash(0.09, 0, 1.6, 0), cord([0, 1.6, 0], [0, 1.18, 0]),
    tint(new THREE.LatheGeometry([[0.01, 0], [0.26, 0.02], [0.41, 0.2], [0.36, 0.38], [0.43, 0.43], [0.4, 0.46], [0.33, 0.4]].map(([a, b]) => new THREE.Vector2(a, b)), 16).translate(0, 0.72, 0), 0x4a3c38, 'metal'), cyl(0.35, 0.35, 0.03, 0, 1.12, 0, POT, 16), ...[[0.12, 0.08], [-0.14, 0.05], [0.02, -0.16]].map(([x, z]) => ball(0.07, x, 1.15, z, 0xe9a24a, 1, 0.7, 1)), ...log([0.1, 1.05, 0.1], [0.42, 1.6, 0.25], 0.025, PALE),
  ],
  jar: () => [...boulders(0.34, 0.12, 8, 0.07), cyl(0.36, 0.4, 0.14, 0, 0.07, 0, ROCK, 12), pot(0.42, 0, 0, POT, 0.14), cyl(0.17, 0.17, 0.02, 0, 0.96, 0, WATER), ...[-1, 1].map((s) => tint(new THREE.TorusGeometry(0.12, 0.035, 6, 12).translate(s * 0.32, 0.78, 0), POT, 'clay')), ...log([0.05, 0.9, 0], [0.24, 1.3, 0.05], 0.022, PALE), ball(0.06, 0.02, 0.98, 0.02, PALE, 1, 0.6, 1)],
  drum: () => [
    tint(new THREE.LatheGeometry([[0.42, 0], [0.5, 0.1], [0.56, 0.45], [0.6, 0.86]].map(([a, b]) => new THREE.Vector2(a, b)), 20).translate(0, 0.06, 0), RED, 'cloth'), cyl(0.4, 0.44, 0.1, 0, 0.05, 0, DARK, 16), ring(0.6, 0.05, 0, 0.88, 0, ROPE), ring(0.47, 0.045, 0, 0.13, 0, ROPE), cyl(0.59, 0.59, 0.07, 0, 0.91, 0, WHITE, 20, 'fur'),
    ...Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2, b = ((i + (i % 2 ? 1 : -1)) / 16) * Math.PI * 2; return cord([Math.cos(a) * 0.62, 0.86, Math.sin(a) * 0.62], [Math.cos(b) * 0.5, 0.15, Math.sin(b) * 0.5], 0.017); }),
    ...log([-0.42, 1.0, -0.1], [0.24, 1.0, 0.2], 0.03, PALE), ball(0.085, 0.26, 1.0, 0.21, RED), ...log([-0.3, 1.05, 0.28], [0.3, 1.02, -0.22], 0.03, PALE), ball(0.085, 0.32, 1.02, -0.24, RED), ...eyes(0, 0.6, 0.54, 0.09, 0.16, 0.2),
  ],
  goat: () => [
    ball(0.36, 0, 0.72, 0, WHITE, 0.9, 0.9, 1.35, 'fur'), ball(0.2, 0, 0.92, -0.22, WHITE, 1.2, 0.8, 1.2, 'fur'), ...[-0.17, 0.17].flatMap((x) => [-0.3, 0.3].flatMap((z) => [cyl(0.075, 0.05, 0.4, x, 0.3, z, WHITE, 8, 'fur'), cyl(0.06, 0.07, 0.12, x, 0.06, z, INK, 8)])),
    cyl(0.15, 0.2, 0.36, 0, 0, 0, WHITE, 10, 'fur').rotateX(0.5).translate(0, 0.98, 0.42), ball(0.19, 0, 1.16, 0.55, WHITE, 0.9, 1, 1.2, 'fur'), ball(0.12, 0, 1.08, 0.76, PALE, 1.05, 0.8, 1, 'plain'), ...[-0.04, 0.04].map((x) => ball(0.018, x, 1.12, 0.87, INK)),
    // Schielt, kaut Stroh und trägt eine Glocke
    ...eyes(0, 1.25, 0.7, 0.075, 0.09, -0.35), ...[-0.1, 0.02].map((x) => tint(new THREE.CylinderGeometry(0.01, 0.01, 0.3, 5).rotateZ(1.2 + x).translate(0.16, 1.02 + x * 0.3, 0.84), GOLD, 'straw')),
    ...[-1, 1].flatMap((s) => [...[0, 1, 2, 3, 4].map((i) => { const at = (k: number): P3 => [s * (0.08 + k * 0.045), 1.3 + Math.sin(k * 0.62) * 0.2, 0.5 - k * 0.075]; return tint(beamRound(at(i), at(i + 1), 0.062 - i * 0.01), DARK); }), ball(0.09, s * 0.25, 1.17, 0.46, PALE, 1.5, 0.45, 0.8, 'fur')]),
    cone(0.075, 0.26, 0, 0, 0, WHITE, 8, 'fur').rotateX(Math.PI).translate(0, 0.88, 0.74), ring(0.2, 0.03, 0, 0.98, 0.42, RED, 'cloth'), ball(0.07, 0, 0.86, 0.6, GOLD, 1, 1.1, 1, 'metal'), ball(0.1, 0, 0.92, -0.5, WHITE, 0.8, 1.2, 1, 'fur'),
  ],
  horn: () => [
    ...footing(1.1, 1.1, 0.2), ...[-0.22, 0.22].flatMap((x) => [...log([x, 0.15, 0.1], [-x * 0.5, 1.28, 0.02], 0.065, DARK)]), ...lash(0.11, 0, 1.08, 0.04),
    ...Array.from({ length: 12 }, (_, i) => { const a = i * 0.21, r = 0.07 + i * 0.019; return tint(new THREE.CylinderGeometry(r + 0.01, r, 0.2, 12).rotateX(Math.PI / 2 - Math.cos(a) * 0.9).translate(0, 1.0 + Math.sin(a) * 0.62, -0.72 + i * 0.122), i % 4 === 3 ? GOLD : PALE, i % 4 === 3 ? 'metal' : 'plain'); }),
    tint(new THREE.CylinderGeometry(0.4, 0.26, 0.26, 16).rotateX(Math.PI / 2 + 0.62).translate(0, 1.4, 0.75), GOLD), tint(new THREE.TorusGeometry(0.4, 0.045, 6, 18).rotateX(0.62).translate(0, 1.325, 0.856), BRONZE), tint(new THREE.CircleGeometry(0.37, 18).rotateX(0.62).translate(0, 1.32, 0.865), INK), ...pennants([-0.02, 1.3, -0.5], [0.02, 1.42, 0.3], 3),
  ],
  flinger: () => [
    ...deck(1.5, 0.12, 1.5, 0, 0.18, 0, 5), ...legs(0.62, 0.62, 0.2, 0.2), ...log([0, 0.2, -0.5], [0, 0.86, -0.5], 0.17, WOOD), ...lash(0.18, 0, 0.7, -0.5),
    // Gebogener Palmstamm mit Korb, Zielscheibe inklusive
    ...[0, 1, 2, 3, 4].map((i) => { const y = [0.9, 0.86, 0.76, 0.62, 0.5, 0.42], z = -0.72 + i * 0.29; return beam([0, y[i], z], [0, y[i + 1], z + 0.31], 0.15 - i * 0.008, i % 2 ? WOOD : DARK); }), tint(new THREE.CylinderGeometry(0.42, 0.3, 0.2, 14, 1).translate(0, 0.5, 0.74), ROPE, 'straw'), ring(0.42, 0.045, 0, 0.6, 0.74, ROPE), ...[0.32, 0.2, 0.09].map((r, i) => cyl(r, r, 0.012, 0, 0.606 + i * 0.008, 0.74, i % 2 ? WHITE : RED, 16)),
    ...[-0.8, -0.3, 0.3, 0.8].map((a) => tint(new THREE.PlaneGeometry(0.24, 0.75).rotateX(-0.5).translate(0, 0.3, -0.12).rotateX(-0.5).rotateZ(a).translate(0, 0.86, -0.66), LEAF)), cord([-0.6, 0.24, 0.3], [0, 0.6, 0.4]), cord([0.6, 0.24, 0.3], [0, 0.6, 0.4]),
  ],
  catapult: () => [
    ...[-0.5, 0.5].map((x) => plank(0.2, 0.22, 2.4, x, 0.46, 0, WOOD)), ...[-0.95, 0, 0.95].map((z) => plank(1.2, 0.15, 0.2, 0, 0.46, z, DARK)),
    ...[-0.68, 0.68].flatMap((x) => [-0.8, 0.8].flatMap((z) => [rollX(0.38, 0.11, x, 0.38, z, WOOD, 16), tint(new THREE.TorusGeometry(0.36, 0.045, 6, 18).rotateY(Math.PI / 2).translate(x, 0.38, z), DARK), rollX(0.1, 0.17, x, 0.38, z, BRONZE), box(0.13, 0.64, 0.09, x, 0.38, z, PALE), box(0.13, 0.09, 0.64, x, 0.38, z, PALE)])),
    ...[-0.5, 0.5].flatMap((x) => [plank(0.17, 1.25, 0.24, x, 1.1, -0.2, DARK), beam([x, 0.55, 0.65], [x, 1.45, -0.12], 0.11, WOOD), ...nails([[x * 1.2, 1.5, -0.2], [x * 1.2, 0.7, -0.2]], 0.05)]), rollX(0.12, 1.24, 0, 1.68, -0.2, WOOD), ...[-0.18, -0.06, 0.06, 0.18].map((x) => rollX(0.17, 0.09, x, 1.68, -0.2, ROPE, 12)), ...[-0.3, -0.18, 0.18, 0.3].map((x) => rollX(0.13, 0.08, x, 0.75, -0.6, ROPE, 12)), ...eyes(0, 0.6, 1.1, 0.13, 0.26, 0.5),
  ],
  trebuchet: () => [
    ...[-0.95, 0, 0.95].map((z) => plank(2.4, 0.2, 0.26, 0, 0.12, z, WOOD)), ...[-0.8, 0.8].flatMap((x) => [plank(0.26, 0.22, 3, x, 0.18, 0, DARK), ...log([x, 0.2, -1.25], [x, 3.12, 0.06], 0.13, WOOD), ...log([x, 0.2, 1.25], [x, 3.12, -0.06], 0.13, WOOD), plank(0.12, 0.13, 1.35, x, 1.5, 0, DARK), beam([x * 1.35, 0.2, 0], [x, 1.5, 0], 0.11, PALE), ...lash(0.17, x, 3.0, 0, 4), rollX(0.16, 0.2, x, 3, 0, BRONZE)]),
    rollX(0.1, 1.9, 0, 3, 0, DARK, 10), ...pennants([-0.8, 2.75, 0.1], [0.8, 2.75, 0.1], 5), ...[0, 1, 2].map((i) => ball(0.19, -0.35 + i * 0.36, 0.38, -1.05, ROCK)), ball(0.19, -0.17, 0.66, -1.05, STONE),
  ],
  storks: () => [
    ...boulders(1.0, 0.2, 13, 0.12), cyl(0.95, 1.05, 0.16, 0, 0.08, 0, ROCK, 14), ...log([0, 0.1, 0], [0.04, 2.95, 0], 0.22, DARK), ...lash(0.21, 0.02, 1.9, 0, 5), ...[0.6, 2.7, 4.8].map((a) => beam([Math.cos(a) * 0.75, 0.15, Math.sin(a) * 0.75], [0, 1.2, 0], 0.11, WOOD)),
    ...Array.from({ length: 6 }, (_, i) => box(0.6, 0.06, 0.09, 0, 0.75 + i * 0.36, 0.2, PALE)), cyl(0.8, 0.5, 0.2, 0, 2.95, 0, WOOD, 16),
    // Unordentliches Nest
    ...[0, 1, 2].map((i) => ring(0.68 + i * 0.05, 0.11, 0, 3.04 + i * 0.12, 0, 0xcaa663, 'straw')), ...Array.from({ length: 14 }, (_, i) => { const a = i * 0.45; return beam([Math.cos(a) * 0.6, 3.05 + hash(i) * 0.2, Math.sin(a) * 0.6], [Math.cos(a + 0.7) * 0.98, 3.12 + hash(i, 2) * 0.3, Math.sin(a + 0.7) * 0.98], 0.035, i % 2 ? PALE : DARK); }),
    ...[-0.3, 0.32].flatMap((x, k) => { const y = 3.46 + k * 0.08; return [ball(0.22, x, y, 0, WHITE, 0.85, 0.85, 1.5, 'fur'), ball(0.16, x, y - 0.02, -0.26, INK, 0.9, 0.6, 1.3), cyl(0.045, 0.07, 0.42, x, y + 0.26, 0.24, WHITE, 8, 'fur'), ball(0.105, x, y + 0.5, 0.27, WHITE, 1, 1, 1.1, 'fur'), cone(0.045, 0.42, 0, 0, 0, FIRE, 7, 'plain').rotateX(Math.PI / 2 + 0.12).translate(x, y + 0.47, 0.56), ...eyes(x, y + 0.55, 0.33, 0.04, 0.06, k ? 0.4 : -0.4)]; }),
    ...[0, 1].map((i) => ball(0.1, -0.05 + i * 0.16, 3.28, 0.35, WHITE, 0.85, 1.15, 0.85, 'plain')),
  ],
};

/** Modell in seiner eigenen Größe, noch nicht auf das Raster angepasst. */
const raw = (kind: StationKind) => {
  // Von einem Monument ist anfangs nur der Grundriss zu sehen
  const { size: [w, d] } = GRID[kind];
  return merge((isMonument(kind) ? [box(w, 0.06, d, 0, 0.03, 0, ROCK), ...[-1, 1].flatMap((x) => [-1, 1].map((z) => box(0.4, 0.3, 0.4, x * (w / 2 - 0.2), 0.15, z * (d / 2 - 0.2), GOLD, 'stone')))] : MODELS[kind as keyof typeof MODELS]()));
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
    case 'mudWheel': return m(wheelParts(1.35, 0.9, 8, WOOD, true), [0, 1.5, 0], 'z', 1.2, 'on');
    case 'waterWheel': return m(wheelParts(1.6, 1.2, 12), [0, 1.7, 0], 'z', 0.9, 'always');
    case 'treadwheel': return m(wheelParts(1.45, 1.1, 16, PALE), [0, 1.6, 0], 'z', 2, 'on');
    case 'dredge': return m([rollZ(0.35, 0.9, 0, 0, 0, DARK), rollZ(0.12, 1.2, 0, 0, 0, BRONZE), ...[0, 1, 2, 3, 4, 5].flatMap((i) => [plank(0.36, 0.42, 0.8, 0, 0.62, 0, PALE).rotateZ(i * 1.05), ...[-0.28, 0, 0.28].map((z) => cone(0.08, 0.24, 0.12, 0.93, z, WHITE, 6, 'plain').rotateZ(i * 1.05))])], [1.1, 1.3, 0], 'z', 2.5, 'speed');
    case 'crank': return m([rollX(0.055, 0.9, 0.2, 0, 0, BRONZE), plank(0.09, 0.5, 0.1, 0.6, 0.2, 0, DARK), rollX(0.065, 0.32, 0.77, 0.4, 0, PALE), ball(0.075, 0.94, 0.4, 0, RED)], [0, 0.8, 0], 'x', 5, 'on');
    case 'cogs': return m([...gearParts(0.42, 12, 0.14, WOOD), ...gearParts(0.22, 8, 0.14, GOLD).map((g) => g.translate(0, 0, 0.2))], [0, 0.75, 0.05], 'z', 4, 'speed');
    case 'polishWheel': return m([rollZ(0.62, 0.3, 0, 0, 0, STONE, 24), rollZ(0.46, 0.33, 0, 0, 0, ROCK, 20), rollZ(0.1, 1.24, 0, 0, 0, DARK), rollZ(0.2, 0.4, 0, 0, 0, BRONZE), ...[0, 1, 2].map((i) => box(0.8, 0.09, 0.345, 0, 0, 0, WOOD).rotateZ(i * 1.047))], [0, 1.1, 0], 'z', 5, 'on');
    case 'sealPress': return m([rollX(0.36, 1.14, 0, 0, 0, TILE_BLUE, 20), ...[-0.5, 0.5].map((x) => rollX(0.4, 0.1, x, 0, 0, GOLD, 20)), ...Array.from({ length: 24 }, (_, i) => cone(0.06, 0.2, 0, 0, 0, WHITE, 3, 'plain').rotateZ(i % 2 ? Math.PI / 2 : 0.4).translate(((i % 4) - 1.5) * 0.23, 0.36, 0).rotateX(Math.floor(i / 4) * 1.05))], [0, 1.15, 0], 'x', 3, 'on');
    case 'loader': return m([plank(0.13, 0.13, 1.6, 0, 0, 0.5, WOOD), ...lash(0.1, 0, 0, 0), cord([0, 0, 1.2], [0, -0.22, 1.2]), tint(new THREE.CylinderGeometry(0.25, 0.18, 0.28, 12).translate(0, -0.36, 1.2), ROPE, 'straw'), ring(0.25, 0.03, 0, -0.22, 1.2, ROPE), plank(0.32, 0.32, 0.32, 0, 0, -0.35, ROCK), ...eyes(0, 0.1, 1.28, 0.07, 0.09, 0.2)], [0, 1.65, 0], 'y', 1.6, 'on', 1.2);
    case 'catapult': return m([beam([0, 0, 0.1], [0, 0.35, 1.7], 0.15, PALE), ...[0.5, 0.65, 0.8].map((z) => rollZ(0.115, 0.07, 0, z * 0.22, z, ROPE, 10)), tint(new THREE.LatheGeometry([[0.01, 0], [0.24, 0.03], [0.38, 0.24], [0.34, 0.26], [0.2, 0.09], [0.01, 0.07]].map(([a, b]) => new THREE.Vector2(a, b)), 14).translate(0, 0.35, 1.7), DARK), ball(0.2, 0, 0.55, 1.7, ROCK)], [0, 0.75, -0.6], 'x', 1.2, 'on', -0.45);
    case 'trebuchet': return m([beam([0, 0.6, -1.1], [0, -1.6, 2.9], 0.2, PALE), ...[0.1, 0.35, 0.6].map((k) => plank(0.25, 0.13, 0.25, 0, 0.6 - 2.2 * k, -1.1 + 4 * k, DARK)), ...deck(0.95, 0.85, 0.9, 0, 0.2, -1.4, 4, [WOOD, DARK]), box(1, 0.1, 0.95, 0, 0.45, -1.4, BRONZE), box(1, 0.1, 0.95, 0, 0, -1.4, BRONZE), ...[0, 1, 2, 3].map((i) => ball(0.21, (i % 2) * 0.4 - 0.2, 0.68, -1.6 + Math.floor(i / 2) * 0.4, ROCK)), ...eyes(0, 0.25, -0.93, 0.12, 0.2, 0.45), tint(new THREE.CylinderGeometry(0.42, 0.24, 0.24, 14).translate(0, -1.6, 2.9), ROPE, 'straw')], [0, 3, 0], 'x', 0.8, 'on', -0.35);
    case 'sieve': return m([box(1.2, 0.08, 0.9, 0, 0, 0, CLAY), ...[0, 1, 2, 3, 4].map((i) => ball(0.12, (i - 2) * 0.22, 0.04, (i % 2) * 0.3 - 0.15, i === 3 ? GOLD : CLAY, 1, 0.6, 1))], [0, 0.78, 0], 'z', 9, 'on', 0.08);
    case 'cradle': return m([box(1.75, 0.1, 0.85, 0, 0, 0, CLAY), ...[0, 1, 2, 3, 4, 5].map((i) => ball(0.13, (i - 2.5) * 0.28, 0.05, (i % 2) * 0.36 - 0.18, i % 3 ? CLAY : GOLD, 1, 0.55, 1))], [0, 0.85, 0], 'x', 5, 'on', 0.12);
    default: return null;
  }
}
