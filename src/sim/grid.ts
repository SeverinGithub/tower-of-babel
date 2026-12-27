// Rechnen auf dem Bauraster: einrasten, Platz prüfen, Anschlüsse finden.
import type { MachineKind } from '../data/balance';
import { GRID, MOBILE, type Port } from '../data/grid';
import type { Game, Machine } from './state';

export interface Pose { kind: MachineKind; x: number; z: number; rot: number }

/** Vierteldrehungen, 0 bis 3. */
export const quarter = (rot: number) => ((Math.round(rot / (Math.PI / 2)) % 4) + 4) % 4;
export const snapRot = (rot: number) => quarter(rot) * (Math.PI / 2);
// „+ 0“ macht aus -0 eine gewöhnliche Null
export const cellOf = (v: number) => Math.round(v) + 0;
/** Mitte einer Strecke aus `n` Zellen: bei gerader Zahl zwischen zwei Zellen. */
const center = (v: number, n: number) => (n % 2 ? cellOf(v) : Math.round(v - 0.5) + 0.5);

export const isMobile = (kind: MachineKind) => kind in MOBILE;
/** Breite und Tiefe in Zellen, wie sie gedreht auf dem Boden liegen. */
export function sizeOf({ kind, rot }: { kind: MachineKind; rot: number }): readonly [number, number] {
  const { size } = GRID[kind];
  return quarter(rot) % 2 ? [size[1], size[0]] : size;
}
/** Halbe längste Seite, für alles, was mit einem Umkreis rechnet. */
export const halfSpan = (kind: MachineKind) => MOBILE[kind] ?? Math.max(...GRID[kind].size) / 2;

/** Nächste Stelle, an der die Maschine genau auf dem Raster liegt. */
export function snap(kind: MachineKind, x: number, z: number, rot: number) {
  const r = snapRot(rot), [w, d] = sizeOf({ kind, rot: r });
  return { x: center(x, w), z: center(z, d), rot: r };
}

/** Abstand eines Punkts vom Rand der belegten Zellen. 0, wenn er darin liegt. */
export function edgeDist(m: Pose, x: number, z: number) {
  if (isMobile(m.kind)) return Math.max(0, Math.hypot(m.x - x, m.z - z) - MOBILE[m.kind]!);
  const [w, d] = sizeOf(m);
  return Math.hypot(Math.max(0, Math.abs(x - m.x) - w / 2), Math.max(0, Math.abs(z - m.z) - d / 2));
}
/** Liegt die Mitte einer Zelle in der Maschine? */
export const covers = (m: Pose, x: number, z: number) => edgeDist(m, x, z) < 0.01;

/** Freier Platz zwischen zwei Maschinen in Zellen. Negativ, wenn sie sich überschneiden, 0 bei Wand an Wand. */
export function gapBetween(a: Pose, b: Pose) {
  const [aw, ad] = sizeOf(a), [bw, bd] = sizeOf(b);
  return Math.max(Math.abs(a.x - b.x) - (aw + bw) / 2, Math.abs(a.z - b.z) - (ad + bd) / 2);
}

export interface WorldPort {
  port: Port;
  /** Zelle in der Maschine und die Zelle davor, in der ein Band beginnt oder endet. */
  x: number; z: number; outX: number; outZ: number;
  /** Richtung nach außen als Drehung um die Hochachse. */
  angle: number;
}

export function portsOf(m: Pose): WorldPort[] {
  const { ports, size: [w, d] } = GRID[m.kind];
  if (!ports) return [];
  const q = quarter(m.rot), sin = [0, 1, 0, -1][q], cos = [1, 0, -1, 0][q];
  return ports.map((port) => {
    const dx = port.x - (w - 1) / 2, dz = port.z - (d - 1) / 2, s = (port.side + q) % 4;
    const x = m.x + dx * cos + dz * sin + 0, z = m.z - dx * sin + dz * cos + 0;
    return { port, x, z, outX: x + [0, 1, 0, -1][s], outZ: z + [1, 0, -1, 0][s], angle: s * (Math.PI / 2) };
  });
}

/** Ziegel-Anschluss von `m`, vor dem diese Zelle liegt. */
export function portAt(m: Pose, io: Port['io'], x: number, z: number): WorldPort | null {
  if (!GRID[m.kind].ports || edgeDist(m, x, z) > 0.6) return null;
  return portsOf(m).find((p) => p.port.io === io && p.port.ware === 'brick' && Math.abs(p.outX - x) < 0.1 && Math.abs(p.outZ - z) < 0.1) ?? null;
}

/** Nächste Zelle vor einem Ziegel-Anschluss auf dem Boden, höchstens `max` Meter entfernt. */
export function nearestPort(g: Game, io: Port['io'], x: number, z: number, max: number) {
  let best: { m: Machine; port: WorldPort } | null = null, dist = max;
  for (const m of g.machines) {
    if (!GRID[m.kind].ports || edgeDist(m, x, z) > max + 1) continue;
    for (const p of portsOf(m)) {
      // Auch wer auf die Maschine selbst schaut, meint den Anschluss
      const d = Math.min(Math.hypot(p.outX - x, p.outZ - z), Math.hypot(p.x - x, p.z - z));
      if (p.port.io === io && p.port.ware === 'brick' && d < dist) { dist = d; best = { m, port: p }; }
    }
  }
  return best;
}
