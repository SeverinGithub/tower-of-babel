// Ziegel nach Art. `bricks` ist die Gesamtzahl, `fine` zählt alles, was besser ist als ein einfacher Ziegel.
// Arten: 0 einfach, 1 poliert, 2 glasiert, 3 golden. Beschriftete zählen 4 dazu.
import { BRICK } from '../data/buildings';

export interface Stock { bricks: number; fine?: number[] }

export const baseKind = (k: number) => k % 4;
export const isCarved = (k: number) => k >= 4;
export const kindValue = (k: number) => BRICK.value[baseKind(k)] * (isCarved(k) ? BRICK.carved : 1);
export const kindPoints = (k: number) => BRICK.points[baseKind(k)] + (isCarved(k) ? BRICK.carvedPoints : 0);
/** Arten vom geringsten zum höchsten Wert. */
export const BY_VALUE = Array.from({ length: BRICK.kinds }, (_, k) => k).sort((a, b) => kindValue(a) - kindValue(b));

const fineSum = (s: Stock) => (s.fine ? s.fine.reduce((a, b) => a + b, 0) : 0);

export function countOf(s: Stock, k: number) {
  if (s.fine && fineSum(s) > s.bricks) delete s.fine;
  return k === 0 ? s.bricks - fineSum(s) : s.fine?.[k - 1] ?? 0;
}

export function addBricks(s: Stock, k: number, n = 1) {
  if (s.fine && fineSum(s) > s.bricks) delete s.fine;
  s.bricks += n;
  if (k > 0) (s.fine ??= new Array<number>(BRICK.kinds - 1).fill(0))[k - 1] += n;
}

export function removeBricks(s: Stock, k: number, n = 1) {
  if (k > 0 && s.fine) s.fine[k - 1] -= n;
  s.bricks -= n;
  if (s.fine && fineSum(s) === 0) delete s.fine;
}

/** Wertvollste Art im Vorrat, die `ok` erlaubt. -1, wenn es keine gibt. */
export function bestKind(s: Stock, ok: (k: number) => boolean = () => true) {
  for (let i = BY_VALUE.length - 1; i >= 0; i--) if (countOf(s, BY_VALUE[i]) > 0 && ok(BY_VALUE[i])) return BY_VALUE[i];
  return -1;
}

/** Schiebt bis zu `n` Ziegel um, die wertvollsten zuerst. */
export function moveBricks(from: Stock, to: Stock, n: number, ok?: (k: number) => boolean) {
  let moved = 0;
  while (moved < n) {
    const k = bestKind(from, ok);
    if (k < 0) break;
    const amount = Math.min(n - moved, countOf(from, k));
    removeBricks(from, k, amount);
    addBricks(to, k, amount);
    moved += amount;
  }
  return moved;
}

/** Alle Arten der Reihe nach, einfache zuerst, höchstens `max`. Für die Anzeige von Stapeln. */
export function listKinds(s: Stock, max: number) {
  const out: number[] = [];
  for (const k of BY_VALUE) for (let i = countOf(s, k); i > 0 && out.length < max; i--) out.push(k);
  return out;
}
