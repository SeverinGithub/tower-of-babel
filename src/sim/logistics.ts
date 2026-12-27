// Wer Ziegel annimmt und wer welche abgibt. Bänder, Verlader und Spieler benutzen dieselben Regeln.
import { BELT, CRATE } from '../data/balance';
import { LEVEL, STATIONS, isStationKind } from '../data/buildings';
import { isMonument, monumentCells, type MonumentKind } from './monuments';
import { pathPoint } from './belts';
import type { Belt, Crate, Game, Machine, Station } from './state';
import { addBricks, baseKind, bestKind, countOf, isCarved, removeBricks } from './stock';

export const levelFactor = (m: { level?: number }) => 1 + (m.level ?? 0) * LEVEL.gain;
export const capacityOf = (m: Crate | Station) =>
  m.kind === 'crate' ? CRATE.capacity
    : isMonument(m.kind) ? monumentCells(m.kind).length
      : Math.round((STATIONS[m.kind].capacity ?? 0) * (m.kind === 'store' || m.kind === 'cart' ? levelFactor(m) : 1));

type Of<K extends Station['kind']> = Station & { kind: K };
export type Hub = Of<'merger' | 'splitter' | 'sorter' | 'stacker'>;
export type Thrower = Of<'lift' | 'catapult' | 'trebuchet' | 'storks'>;
export type Refiner = Of<'polishStone' | 'polishWheel' | 'glazeKiln' | 'scribe' | 'sealPress' | 'crucible'>;
export type Store = Crate | Of<'store'>;

export const isHub = (m: Machine): m is Hub => m.kind === 'merger' || m.kind === 'splitter' || m.kind === 'sorter' || m.kind === 'stacker';
export const isThrower = (m: Machine): m is Thrower => m.kind === 'lift' || m.kind === 'catapult' || m.kind === 'trebuchet' || m.kind === 'storks';
/** Lager, aus denen alles entnommen werden darf. */
export const isStore = (m: Machine): m is Store => m.kind === 'crate' || m.kind === 'store';

/** Welche Ziegelart diese Station verarbeiten kann. */
const RECIPES: Partial<Record<Station['kind'], (k: number) => boolean>> = {
  polishStone: (k) => baseKind(k) === 0, polishWheel: (k) => baseKind(k) === 0,
  glazeKiln: (k) => baseKind(k) === 1,
  scribe: (k) => !isCarved(k), sealPress: (k) => !isCarved(k),
  crucible: (k) => baseKind(k) < 3,
};
/** Was dabei herauskommt. */
export function product(kind: Station['kind'], k: number) {
  switch (kind) {
    case 'polishStone': case 'polishWheel': case 'glazeKiln': return k + 1;
    case 'scribe': case 'sealPress': return k + 4;
    case 'crucible': return isCarved(k) ? 7 : 3;
    default: return k;
  }
}
export const isRefiner = (m: Machine): m is Refiner => m.kind in RECIPES;

export const isSink = (m: Machine): m is Store | Hub | Refiner | Thrower | Of<MonumentKind> =>
  isStore(m) || isHub(m) || isRefiner(m) || isThrower(m) || (isStationKind(m.kind) && isMonument(m.kind));
export const isSource = (m: Machine): m is Store | Hub | Refiner | Of<'press' | 'rack'> =>
  isStore(m) || isHub(m) || isRefiner(m) || m.kind === 'press' || m.kind === 'rack';

export function accepts(m: Crate | Station, k: number) {
  const recipe = m.kind === 'crate' ? undefined : RECIPES[m.kind];
  if (recipe && !recipe(k)) return false;
  // Beim Sortierer hat jede Art ihren eigenen Platz, damit ein voller Ausgang die anderen nicht aufhält
  if (m.kind === 'sorter') return countOf(m, k) < STATIONS.sorter.capacity!;
  return m.bricks < capacityOf(m);
}

export function insert(m: Crate | Station, k: number) {
  addBricks(m, k);
  if (m.kind === 'stacker') m.heat = 0;
}

/** Bänder, die an diesem Knoten beginnen, in fester Reihenfolge. */
const exits = (g: Game, m: Station) => g.machines.filter((b): b is Belt => {
  if (b.kind !== 'belt') return false;
  const p = pathPoint(b.path, 0);
  return p.y < 1 && Math.hypot(p.x - m.x, p.z - m.z) <= BELT.crateReach;
});

/** Ziegelart, die `m` diesem Band gerade geben würde. -1, wenn keine. */
export function offered(g: Game, m: Crate | Station, belt: Belt | null): number {
  if (isStore(m) || m.kind === 'merger') return bestKind(m);
  if (m.kind === 'splitter') {
    if (belt && m.note === belt.id && m.timer < 0.4 && exits(g, m).length > 1) return -1;
    return bestKind(m);
  }
  if (m.kind === 'sorter') {
    if (!belt) return -1;
    // Das zuerst gelegte Band bekommt die eingestellte Art, alle anderen den Rest
    const first = exits(g, m)[0] === belt;
    return bestKind(m, (k) => (baseKind(k) === m.note) === first);
  }
  if (m.kind === 'stacker') return m.on ? bestKind(m) : -1;
  return bestKind((m as Station).out);
}

export function extract(m: Crate | Station, k: number, belt: Belt | null) {
  if (isStore(m) || isHub(m)) removeBricks(m, k); else removeBricks((m as Station).out, k);
  if (m.kind === 'splitter') { m.timer = 0; m.note = belt?.id ?? 0; }
}
