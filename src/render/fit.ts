// Passt Modelle auf ihre Zellen im Bauraster an.
import * as THREE from 'three';
import type { MachineKind } from '../data/balance';
import { GRID, LEFT, type Port } from '../data/grid';
import { box, hash, merge } from './shapes';

/** Farben der Anschlüsse: blau hinein, orange hinaus, braun für Lehm. */
export const PORT_COLOR = { in: 0x2f8fe0, out: 0xf59a1f, clay: 0x7d4a2e };
export const portColor = (p: Port) => (p.ware === 'clay' ? PORT_COLOR.clay : PORT_COLOR[p.io]);

const PLATE = 0xb9a27c, RIM = 0x8f7a58;
/** Begehbares und Bewegliches steht ohne Bodenplatte da. */
const BARE = new Set<MachineKind>(['golem', 'stall', 'cart', 'belt', 'mold', 'walkway', 'gate', 'procession', 'gardens', 'lion', 'ziggurat']);
/** Diese werden in jede Richtung einzeln gestreckt, damit sie nahtlos aneinanderpassen. */
const STRETCH = new Set<MachineKind>(['walkway']);
/** Haben eigene bewegliche Teile oder feste Plätze für Spieler und behalten ihre Größe. */
const KEEP = new Set<MachineKind>(['golem', 'stall', 'belt', 'mold', 'fan', 'bench', 'treadmill', 'cart', 'gate', 'procession', 'gardens', 'lion', 'ziggurat']);

export interface Fit { sx: number; sy: number; sz: number; x: number; z: number }
const SAME: Fit = { sx: 1, sy: 1, sz: 1, x: 0, z: 0 };

/** Maßstab und Verschiebung, mit denen `bounds` genau in die Zellen zwischen den Ablagen passt. */
export function fitFor(kind: MachineKind, bounds: THREE.Box3): Fit {
  if (KEEP.has(kind)) return SAME;
  const { size: [w, d], trays: [l, r] = [0, 0] } = GRID[kind], edge = STRETCH.has(kind) ? 0 : 0.08;
  const size = bounds.getSize(new THREE.Vector3()), mid = bounds.getCenter(new THREE.Vector3());
  const fx = (w - l - r - edge) / size.x, fz = (d - edge) / size.z, same = Math.min(fx, fz, 1.35);
  const [sx, sy, sz] = STRETCH.has(kind) ? [fx, 1, fz] : [same, same, same];
  return { sx, sy, sz, x: (l - r) / 2 - mid.x * sx, z: -mid.z * sz };
}
export const applyFit = (geo: THREE.BufferGeometry, f: Fit) => geo.scale(f.sx, f.sy, f.sz).translate(f.x, 0, f.z);

/** Bodenplatte über alle belegten Zellen und die Ablagen an den Anschlüssen. */
export function plate(kind: MachineKind): THREE.BufferGeometry[] {
  if (BARE.has(kind)) return [];
  const { size: [w, d], ports = [], trays = [0, 0] } = GRID[kind], out = [box(w - 0.02, 0.04, d - 0.02, 0, 0.02, 0, RIM)];
  // Eine Steinfliese pro Zelle, jede in etwas anderem Ton
  for (let x = 0; x < w; x++) for (let z = 0; z < d; z++) {
    const tone = new THREE.Color(PLATE).multiplyScalar(0.88 + hash(x, z, w) * 0.24).getHex();
    out.push(box(0.93, 0.05, 0.93, x - (w - 1) / 2, 0.041, z - (d - 1) / 2, tone, 'stone'));
  }
  for (const p of ports) {
    if (!trays[p.side === LEFT ? 0 : 1]) continue;
    const x = p.x - (w - 1) / 2, z = p.z - (d - 1) / 2;
    out.push(box(0.9, 0.1, 0.9, x, 0.09, z, 0x9a6a3c), box(0.78, 0.03, 0.78, x, 0.145, z, portColor(p), 'cloth'));
    for (const i of [-0.41, 0.41]) for (const k of [-0.41, 0.41]) out.push(box(0.1, 0.13, 0.1, x + i, 0.11, z + k, 0x6f4826));
  }
  return out;
}

export function fitted(kind: MachineKind, geo: THREE.BufferGeometry) {
  geo.computeBoundingBox();
  return merge([applyFit(geo, fitFor(kind, geo.boundingBox!)), ...plate(kind)]);
}
