// Förderbänder. Ein Band läuft auf dem Raster von Zelle zu Zelle, seine Punkte sind deren Mitten. Ein Ziegel
// darauf ist nur eine Zahl: sein Weg vom Anfang in Metern. Der vorderste steht zuerst in der Liste.
import { BELT, PRICES, WORLD } from '../data/balance';
import { cellOf, covers, isMobile, nearestPort, portAt } from './grid';
import { rampAt } from './stairs';
import { addBricks, type Stock } from './stock';
import { accepts, extract, insert, isSink, isSource, offered } from './logistics';
import type { Belt, Game } from './state';

export interface Point { x: number; y: number; z: number }

export const beltLength = (b: { path: number[] }) => b.path.length / 3 - 1;
export const pathPoint = (path: number[], i: number): Point => ({ x: path[i * 3], y: path[i * 3 + 1], z: path[i * 3 + 2] });
export const beltEnd = (b: { path: number[] }) => pathPoint(b.path, beltLength(b));

/** Nächster Punkt des Bandes, als Nummer. `y` hält übereinander liegende Umrundungen auseinander. */
export function nearestPiece(b: { path: number[] }, x: number, y: number, z: number) {
  let at = 0, dist = Infinity;
  for (let i = 0; i < b.path.length; i += 3) {
    const d = Math.hypot(b.path[i] - x, b.path[i + 1] - y, b.path[i + 2] - z);
    if (d < dist) { dist = d; at = i / 3; }
  }
  return { at, dist };
}

/** Höhe, auf der ein Band hier liegen kann. null, wo der Turm im Weg ist oder nichts trägt. */
export function beltHeight(g: Game, x: number, z: number, near: number): number | null {
  const { tower } = g, { params } = tower.blueprint;
  if (z > WORLD.waterZ - 1.4 || z < WORLD.minZ || Math.abs(x) > WORLD.halfWidth) return null;
  const ramp = rampAt(params, tower.activeLayer, x, z, near + BELT.maxStep);
  const y = ramp ? ramp.y : tower.footprint(x, z, 0.4) ? null : 0;
  if (y === null || Math.abs(y - near) > BELT.maxStep || tower.blocked(x, z, y + 0.3, y + 1)) return null;
  return y;
}

/** Ist diese Zelle frei? `path` ist das Stück, das gerade verlegt wird. */
export function cellFree(g: Game, x: number, y: number, z: number, path: number[]) {
  const hits = (p: number[]) => {
    for (let i = 0; i < p.length; i += 3) if (Math.abs(p[i + 1] - y) < 1.5 && Math.abs(p[i] - x) < 0.5 && Math.abs(p[i + 2] - z) < 0.5) return true;
    return false;
  };
  if (hits(path)) return false;
  return g.machines.every((m) => (m.kind === 'belt' ? !hits(m.path) : isMobile(m.kind) || y > 1 || !covers(m, x, z)));
}

/** Band, das genau hier beginnt und an das sich ein anderes anschließen darf. An einem Ausgang bleibt der Anfang frei. */
export const joinAt = (g: Game, x: number, y: number, z: number, not: Belt | null = null) => g.machines.find((m): m is Belt =>
  m.kind === 'belt' && m !== not && m.path[0] === x && m.path[2] === z && Math.abs(m.path[1] - y) < 0.5 && !beltSources(g, m.path).length);

/** Anfang für ein neues Band. Nah an einem Bandende wird dieses verlängert, nah an einem Ausgang beginnt es dort. */
export function beltStart(g: Game, at: Point): { from: Belt | null; path: number[] } | null {
  let from: Belt | null = null, dist: number = BELT.snap;
  for (const m of g.machines) {
    if (m.kind !== 'belt') continue;
    const e = beltEnd(m), d = Math.hypot(e.x - at.x, e.y - at.y, e.z - at.z);
    if (d < dist) { from = m; dist = d; }
  }
  const out = at.y < 1 ? nearestPort(g, 'out', at.x, at.z, dist) : null;
  if (out && cellFree(g, out.port.outX, 0, out.port.outZ, [])) return { from: null, path: [out.port.outX, 0, out.port.outZ] };
  if (from) { const e = beltEnd(from); return { from, path: [e.x, e.y, e.z] }; }
  const x = cellOf(at.x), z = cellOf(at.z), y = beltHeight(g, x, z, at.y);
  return y !== null && cellFree(g, x, y, z, []) ? { from: null, path: [x, y, z] } : null;
}

/** Zelle, auf die ein Band zuläuft. In der Nähe eines Eingangs ist es die Zelle davor. */
export function beltGoal(g: Game, at: Point) {
  const into = at.y < 1 ? nearestPort(g, 'in', at.x, at.z, BELT.snap) : null;
  return into ? { x: into.port.outX, z: into.port.outZ } : { x: cellOf(at.x), z: cellOf(at.z) };
}

/**
 * Zieht das angefangene Band Zelle für Zelle auf `to` zu, erst geradeaus und dann um die Ecke. Zeigt man auf
 * eine Zelle des Bandes, wird es bis dorthin kürzer. Gibt false zurück, wenn etwas im Weg ist.
 */
export function drawBelt(g: Game, path: number[], to: { x: number; z: number }, maxPieces: number, from: Belt | null = null) {
  const tx = cellOf(to.x), tz = cellOf(to.z);
  for (let guard = 0; guard < 40; guard++) {
    const n = path.length, x = path[n - 3], y = path[n - 2], z = path[n - 1], dx = tx - x, dz = tz - z;
    if (dx === 0 && dz === 0) return true;
    for (let i = n - 6; i >= 0 && i > n - 60; i -= 3) if (path[i] === tx && path[i + 2] === tz) { path.length = i + 3; return true; }
    // Wo es in ein anderes Band mündet, ist Schluss
    if (n / 3 > maxPieces || (n > 3 && joinAt(g, x, y, z, from))) return false;
    const alongX = dx !== 0 && (dz === 0 || (n >= 6 ? path[n - 6] !== x : Math.abs(dx) >= Math.abs(dz)));
    const step = (sx: number, sz: number) => {
      if (sx === 0 && sz === 0) return false;
      const h = beltHeight(g, x + sx, z + sz, y);
      if (h === null) return false;
      const joins = x + sx === tx && z + sz === tz && joinAt(g, tx, h, tz, from);
      if (!joins && !cellFree(g, x + sx, h, z + sz, path)) return false;
      path.push(x + sx, h, z + sz);
      return true;
    };
    const ways: [number, number][] = [[Math.sign(dx), 0], [0, Math.sign(dz)]];
    if (!alongX) ways.reverse();
    if (!ways.some(([sx, sz]) => step(sx, sz))) return false;
  }
  return true;
}

/** Prüft ein fertig gezogenes Band und rechnet die Höhen selbst aus. `points` sind x und z im Wechsel. */
export function planBelt(g: Game, from: Belt | null, points: number[]): number[] | null {
  const pieces = points.length / 2 - 1;
  if (!Number.isInteger(pieces) || pieces < 1 || pieces > BELT.maxPieces || !points.every(Number.isInteger)) return null;
  const end = from && beltEnd(from);
  if (end && (end.x !== points[0] || end.z !== points[1])) return null;
  const path: number[] = [];
  for (let i = 0; i < points.length; i += 2) {
    const x = points[i], z = points[i + 1], n = path.length;
    if (n === 0 && end) { path.push(end.x, end.y, end.z); continue; }
    if (n > 0 && Math.abs(x - path[n - 3]) + Math.abs(z - path[n - 1]) !== 1) return null;
    // Den Anfang sucht die Höhe selbst: erst der Boden, sonst die Treppe von oben her
    const y = beltHeight(g, x, z, n > 0 ? path[n - 2] : g.tower.surface(x, z));
    if (y === null || !(cellFree(g, x, y, z, path) || (n > 0 && i === points.length - 2 && joinAt(g, x, y, z, from)))) return null;
    path.push(x, y, z);
  }
  return path;
}

export const beltCost = (path: number[]) => (path.length / 3 - 1) * PRICES.belt.base;

/** Maschinen, vor deren Ausgang das Band beginnt. */
export const beltSources = (g: Game, path: number[]) => {
  const p = pathPoint(path, 0);
  return p.y < 1 ? g.machines.filter(isSource).filter((m) => portAt(m, 'out', p.x, p.z)) : [];
};
/** Maschinen, vor deren Eingang das Band endet. */
export const beltTargets = (g: Game, b: { path: number[] }) => {
  const p = beltEnd(b);
  return p.y < 1 ? g.machines.filter(isSink).filter((m) => portAt(m, 'in', p.x, p.z)) : [];
};
/** Endet das Band in einer Kiste oder Maschine, holt dort niemand Ziegel vom Band. */
export const endsInCrate = (g: Game, b: Belt) => beltTargets(g, b).length > 0;

/** Schiebt die Ziegel weiter. Gäste rufen das selbst auf, damit zwischen zwei Nachrichten nichts stockt. */
export function moveBelt(b: Belt, dt: number) {
  let limit = beltLength(b);
  const { items } = b, way = BELT.speed * dt;
  for (let i = 0; i < items.length; i++) {
    items[i] = Math.max(items[i], Math.min(limit, items[i] + way));
    limit = items[i] - BELT.gap;
  }
}

export function updateBelt(g: Game, b: Belt, dt: number) {
  moveBelt(b, dt);
  const { items, wares } = b;
  if (items.length && items[0] >= beltLength(b)) {
    const kind = wares[0] ?? 0, to = beltTargets(g, b).find((m) => accepts(m, kind));
    if (to) { items.shift(); wares.shift(); insert(to, kind); b.rev++; }
  }
  if (items.length && items[items.length - 1] < BELT.gap) return;
  // Ein einzelnes Feld hat keine Länge, soll aber nicht schneller sein als jedes andere Band
  const beat = BELT.gap / BELT.speed;
  if (b.path.length === 3 && Math.floor(g.time / beat) === Math.floor((g.time - dt) / beat)) return;
  for (const from of beltSources(g, b.path)) {
    const kind = offered(g, from, b);
    if (kind < 0) continue;
    extract(from, kind, b);
    items.push(0);
    wares.push(kind);
    b.rev++;
    return;
  }
}

/** Ziegel zwischen zwei Stellen des Bandes. */
export const bricksBetween = (b: Belt, from: number, to: number) => b.items.reduce((n, d) => n + Number(d >= from && d <= to), 0);

/** Nimmt höchstens `max` Ziegel aus diesem Abschnitt, die vordersten zuerst, und legt sie in `into`. */
export function takeFromBelt(b: Belt, from: number, to: number, max: number, into: Stock) {
  const first = b.items.findIndex((d) => d <= to);
  if (first < 0) return 0;
  let n = 0;
  while (n < max && first + n < b.items.length && b.items[first + n] >= from) n++;
  if (n > 0) {
    b.items.splice(first, n);
    for (const k of b.wares.splice(first, n)) addBricks(into, k);
    b.rev++;
  }
  return n;
}

/** Anfang des Staus in Metern. Ohne Stau die Länge des Bandes. */
export function jamStart(b: Belt) {
  const length = beltLength(b);
  let limit = length, start = length;
  for (const d of b.items) {
    if (d < limit - 0.02) break;
    start = d;
    limit = d - BELT.gap;
  }
  return start;
}
