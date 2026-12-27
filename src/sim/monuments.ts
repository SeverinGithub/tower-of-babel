// Blaupausen und Segen der fünf Monumente. Jedes besteht aus kleinen Blöcken in einem Raster.
import { BLESSING } from '../data/buildings';
import type { Game, Station } from './state';
import { BY_VALUE, countOf, kindValue } from './stock';

export type MonumentKind = 'gate' | 'procession' | 'gardens' | 'lion' | 'ziggurat';
export const MONUMENTS: MonumentKind[] = ['gate', 'procession', 'gardens', 'lion', 'ziggurat'];
export const isMonument = (k: string): k is MonumentKind => (MONUMENTS as string[]).includes(k);
/** Ein kleiner Block füllt genau eine Zelle des Baurasters. */
export const CELL = 1;
export type Cell = readonly [x: number, y: number, z: number];

/** Quader aus Zellen, in x und z mittig um den Punkt. */
function block(w: number, h: number, d: number, x = 0, y = 0, z = 0, keep: (x: number, y: number, z: number) => boolean = () => true) {
  const out: Cell[] = [];
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) for (let k = 0; k < d; k++) {
    const c = [x + i - (w - 1) / 2, y + j, z + k - (d - 1) / 2] as const;
    if (keep(...c)) out.push(c);
  }
  return out;
}

const SHAPES: Record<MonumentKind, () => Cell[]> = {
  // Torbau mit Bogen, zwei Türmen und Zinnen
  gate: () => [
    ...block(5, 8, 2, 0, 0, 0, (x, y) => !(Math.abs(x) <= (y > 4 ? 0 : 1) && y < 6)),
    ...block(3, 10, 4, -4), ...block(3, 10, 4, 4),
    ...[-4, 4].flatMap((x) => block(3, 1, 4, x, 10, 0, (cx, _y, cz) => Math.abs(cx - x) === 1 && Math.abs(cz) > 1)),
    ...block(5, 1, 2, 0, 8, 0, (x) => x % 2 === 0),
  ],
  // Gepflasterte Straße zwischen zwei Mauern
  procession: () => [
    ...block(7, 1, 15), ...[-3, 3].flatMap((x) => [...block(1, 3, 15, x, 1), ...block(1, 1, 15, x, 4, 0, (_x, _y, z) => z % 2 === 0)]),
  ],
  // Terrassen, auf denen später Pflanzen stehen
  gardens: () => [...block(12, 2, 9), ...block(9, 2, 7, 0, 2, -1), ...block(6, 2, 5, 0, 4, -2), ...block(3, 1, 3, 0, 6, -3)],
  // Schreitender Löwe auf einem Sockel
  lion: () => [
    ...block(5, 2, 11), ...[-1, 1].flatMap((x) => [...block(1, 3, 1, x, 2, -3), ...block(1, 3, 1, x, 2, 2)]),
    ...block(3, 3, 8, 0, 5, -0.5), ...block(5, 5, 2, 0, 5, 3.5), ...block(3, 3, 2, 0, 6, 5.5),
    ...block(1, 1, 3, 0, 7, -6), ...block(1, 2, 1, 0, 8, -7),
  ],
  // Stufenturm
  ziggurat: () => [13, 11, 9, 7, 5, 3].flatMap((n, y) => block(n, y === 5 ? 2 : 1, n, 0, y)),
};

const cache = new Map<MonumentKind, Cell[]>();
/** Zellen in der Reihenfolge, in der sie gefüllt werden: von unten nach oben. */
export function monumentCells(kind: MonumentKind) {
  let cells = cache.get(kind);
  // Wo sich Quader überschneiden, zählt eine Zelle nur einmal
  if (!cells) cache.set(kind, cells = [...new Map(SHAPES[kind]().map((c) => [c.join(), c])).values()].sort((a, b) => a[1] - b[1]));
  return cells;
}

/** 0, solange das Monument nicht ganz steht, sonst der Faktor aus der Güte der Ziegel. */
export function monumentFactor(m: Station) {
  if (!isMonument(m.kind) || m.bricks < monumentCells(m.kind).length) return 0;
  const quality = BY_VALUE.reduce((sum, k) => sum + kindValue(k) * countOf(m, k), 0) / m.bricks;
  return Math.max(1, Math.min(BLESSING.maxFactor, 1 + (quality - 1) * BLESSING.gain));
}

/** Zuschlag durch den Segen. Ohne fertiges Monument 0. */
export function blessing(g: Game, kind: MonumentKind) {
  for (const m of g.machines) if (m.kind === kind) return BLESSING[kind] * monumentFactor(m);
  return 0;
}
