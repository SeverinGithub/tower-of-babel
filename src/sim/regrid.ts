// Version 10 → 11: Bis dahin stand alles frei auf dem Boden. Hier kommt es auf das Raster.
import { BELT, BENCH_SPOT, MOLD, TREADMILL_SPOT, blockValue, type MachineKind } from '../data/balance';
import { GRID } from '../data/grid';
import { beltEnd, beltHeight, beltLength, cellFree, pathPoint, type Point } from './belts';
import { canBuildAt, isFixed } from './commands';
import { cellOf, isMobile, portsOf, snap } from './grid';
import { capacityOf, isSink, isSource, isStore } from './logistics';
import { newMachine, type Belt, type Game, type Machine, type Station } from './state';
import { addBricks, kindValue, listKinds } from './stock';

/** Die neun Formen vom Anfang standen vor dem Raster hier. */
const OLD_MOLDS = [22, 24.5, 27].flatMap((z) => [-2.5, 0, 2.5].map((x) => ({ x, z })));
const NEW_MOLDS = MOLD.start.zs.flatMap((z) => MOLD.start.xs.map((x) => ({ x, z })));

/** Nächster freier Platz, in Ringen um die gewünschte Stelle. null, wenn weit und breit keiner ist. */
export function freeSpot(g: Game, kind: MachineKind, x: number, z: number, rot: number) {
  const fits = (dx: number, dz: number) => canBuildAt(g, kind, x + dx, z + dz, rot);
  for (let r = 0; r <= 90; r++) {
    let best: { x: number; z: number } | null = null, dist = Infinity;
    for (let i = -r; i <= r; i++) for (const [dx, dz] of [[i, -r], [i, r], [-r, i], [r, i]]) {
      const d = Math.hypot(dx, dz);
      if (d < dist && fits(dx, dz)) { best = { x: x + dx, z: z + dz }; dist = d; }
    }
    if (best) return snap(kind, best.x, best.z, rot);
  }
  return null;
}

/** Ziegel, für die kein Platz mehr ist: erst in ein Lager, der Rest wird zum Wert eines Blocks ausgezahlt. */
export function giveBack(g: Game, kinds: number[]) {
  for (const k of kinds) {
    const to = g.machines.find((m) => isStore(m) && m.bricks < capacityOf(m));
    if (to) addBricks(to as Station, k); else g.shekel += blockValue(g.tower.activeLayer) * kindValue(k);
  }
}

/** So nah am Bandende musste eine Maschine früher stehen. */
const wasNear = (m: Machine, p: Point) => Math.hypot(m.x - p.x, m.z - p.z) <= 2.5 + Math.max(0, Math.max(...GRID[m.kind].size) / 2 - 1);

/**
 * Sucht einen Weg von Zelle zu Zelle, der dicht am alten Band bleibt. Jeder Schritt kostet mehr, je weiter er
 * davon abweicht, und jede Kurve etwas extra.
 */
function route(g: Game, starts: Point[], goals: Point[], old: number[]) {
  interface Spot extends Point { cost: number; from: Spot | null; dx: number; dz: number; done?: true }
  const spots = new Map<string, Spot>(), key = (p: Point) => `${p.x},${p.z},${Math.round(p.y / 3)}`;
  // Stellen des alten Bandes nach Zellen, damit die Entfernung schnell zu finden ist
  const near = new Map<string, number>(), WIDE = 6;
  for (let i = 0; i < old.length; i += 3) {
    const cx = cellOf(old[i]), cz = cellOf(old[i + 2]), level = Math.round(old[i + 1] / 3);
    for (let a = -WIDE; a <= WIDE; a++) for (let b = -WIDE; b <= WIDE; b++) for (let l = -1; l <= 1; l++) {
      const k = `${cx + a},${cz + b},${level + l}`, d = Math.hypot(a, b) + Math.abs(l) * 0.1;
      if (d < (near.get(k) ?? Infinity)) near.set(k, d);
    }
  }
  // Stapel nach Kosten in Zehntelschritten: schneller als eine sortierte Liste
  const queue: Spot[][] = [];
  const offer = (p: Point, cost: number, from: Spot | null, dx: number, dz: number) => {
    const k = key(p), known = spots.get(k);
    if (known && known.cost <= cost) return;
    const s: Spot = { ...p, cost, from, dx, dz };
    spots.set(k, s);
    (queue[Math.floor(cost * 10)] ??= []).push(s);
  };
  for (const s of starts) offer(s, 0, null, 0, 0);
  const ends = new Set(goals.map(key));
  for (let c = 0; c < queue.length; c++) for (const s of queue[c] ?? []) {
    if (spots.get(key(s)) !== s) continue;
    if (s.from && ends.has(key(s))) {
      const path: number[] = [];
      for (let q: Spot | null = s; q; q = q.from) path.unshift(q.x, q.y, q.z);
      return path;
    }
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const x = s.x + dx, z = s.z + dz, y = beltHeight(g, x, z, s.y);
      if (y === null) continue;
      const off = near.get(key({ x, y, z }));
      if (off === undefined || !cellFree(g, x, y, z, [])) continue;
      offer({ x, y, z }, s.cost + 1 + off * 0.3 + (s.from && (s.dx !== dx || s.dz !== dz) ? 0.2 : 0), s, dx, dz);
    }
  }
  return null;
}

/** Drehung, bei der die Anschlüsse am nächsten an den Bändern liegen, die hier schon beginnen oder enden. */
function facing(m: Machine, links: { io: 'in' | 'out'; at: Point }[]) {
  let best = m.rot, score = Infinity;
  for (let q = 0; links.length && q < 4; q++) {
    const rot = m.rot + q * (Math.PI / 2), doors = portsOf({ kind: m.kind, ...snap(m.kind, m.x, m.z, rot) });
    const sum = links.reduce((n, l) => n + Math.min(...doors.filter((d) => d.port.io === l.io).map((d) => Math.hypot(d.outX - l.at.x, d.outZ - l.at.z))), 0);
    if (sum < score - 0.01) { score = sum; best = rot; }
  }
  return best;
}

/** Legt ein altes Band neu. Was es verbunden hat, verbindet es wieder. false, wenn kein Weg mehr frei ist. */
function relay(g: Game, b: Belt, sources: Machine[], sinks: Machine[]) {
  const a = pathPoint(b.path, 0), e = beltEnd(b), length = beltLength(b);
  const doors = (ms: Machine[], io: 'in' | 'out') => ms.flatMap(portsOf).filter((p) => p.port.io === io && p.port.ware === 'brick')
    .map((p) => ({ x: p.outX, y: 0, z: p.outZ })).filter((p) => beltHeight(g, p.x, p.z, 0) !== null && cellFree(g, p.x, 0, p.z, []));
  const around = (p: Point) => {
    const cells: Point[] = [];
    for (let r = 0; r <= 2 && !cells.length; r++) for (let i = -r; i <= r; i++) for (let k = -r; k <= r; k++) {
      const x = cellOf(p.x) + i, z = cellOf(p.z) + k, y = beltHeight(g, x, z, p.y + 0.2);
      if (y !== null && Math.abs(y - p.y) < 1.2 && cellFree(g, x, y, z, [])) cells.push({ x, y, z });
    }
    return cells;
  };
  const from = doors(sources, 'out'), into = doors(sinks, 'in');
  // Die neuen Anschlüsse können weiter weg liegen, deshalb zählen auch sie zur Strecke
  const guide = [...from.flatMap((p) => [p.x, p.y, p.z]), ...b.path, ...into.flatMap((p) => [p.x, p.y, p.z])];
  const path = route(g, from.length ? from : around(a), into.length ? into : around(e), guide);
  if (!path || path.length < 6) return false;
  const now = path.length / 3 - 1, items: number[] = [], wares: number[] = [], rest: number[] = [];
  let limit = now;
  b.items.forEach((d, i) => {
    const at = Math.min(limit, (d / length) * now);
    if (at < 0) { rest.push(b.wares[i] ?? 0); return; }
    items.push(at);
    wares.push(b.wares[i] ?? 0);
    limit = at - BELT.gap;
  });
  Object.assign(b, { path, items, wares, x: path[0], z: path[2], rev: b.rev + 1, pathRev: b.pathRev + 1 });
  giveBack(g, rest);
  return true;
}

/** Stellt alles auf das Raster. Wo es eng wird, rückt eine Maschine weiter. Was gar nicht mehr passt, wird erstattet. */
export function regrid(g: Game) {
  const all = g.machines, belts = all.filter((m): m is Belt => m.kind === 'belt');
  const ends = belts.map((b) => {
    const a = pathPoint(b.path, 0), e = beltEnd(b), long = beltLength(b) >= 1;
    return {
      sources: a.y < 1 ? all.filter((m) => isSource(m) && wasNear(m, a)) : [],
      sinks: long && e.y < 1 ? all.filter((m) => isSink(m) && wasNear(m, e) && !wasNear(m, a)) : [],
    };
  });
  const linksOf = (m: Machine) => belts.flatMap((b, i) => [
    ...(ends[i].sources.includes(m) ? [{ io: 'out' as const, at: pathPoint(b.path, 0) }] : []),
    ...(ends[i].sinks.includes(m) ? [{ io: 'in' as const, at: beltEnd(b) }] : []),
  ]);
  // Erst was seinen festen Platz hat, dann alles mit Band, dann das Größte
  const area = (m: Machine) => GRID[m.kind].size[0] * GRID[m.kind].size[1];
  const rank = (m: Machine) => (isFixed(m) ? 1000 : area(m) + (linksOf(m).length ? 500 : 0));
  const kept = new Set<Machine>(all.filter((m) => isMobile(m.kind)));
  const keepFree = Object.assign(newMachine(-1, 'belt', 0, 0, 0, 0) as Belt, { path: [] });
  g.machines = [...kept, keepFree];
  const extra: number[] = [];
  for (const m of all.filter((o) => o.kind !== 'belt' && !isMobile(o.kind)).sort((p, q) => rank(q) - rank(p) || p.id - q.id)) {
    const first = m.kind === 'mold' && m.paid === 0 ? OLD_MOLDS.findIndex((o) => Math.hypot(o.x - m.x, o.z - m.z) < 0.1) : -1;
    const wish = first >= 0 ? NEW_MOLDS[first] : isFixed(m) ? (m.kind === 'bench' ? BENCH_SPOT : TREADMILL_SPOT) : m;
    const links = linksOf(m);
    const at = freeSpot(g, m.kind, wish.x, wish.z, isFixed(m) ? BENCH_SPOT.rot : facing(m, links));
    if (at) {
      Object.assign(m, at);
      g.machines.push(m);
      kept.add(m);
      // Vor diesen Anschlüssen darf sich nichts anderes hinstellen, sonst käme das Band nicht mehr heran
      for (const p of portsOf(m)) if (links.some((l) => l.io === p.port.io)) keepFree.path.push(p.outX, 0, p.outZ);
      continue;
    }
    g.shekel += m.paid;
    if ('bricks' in m) extra.push(...listKinds(m, m.bricks));
    if ('out' in m) extra.push(...listKinds(m.out, m.out.bricks));
  }
  g.machines = g.machines.filter((m) => m !== keepFree);
  belts.forEach((b, i) => {
    const linked = (ms: Machine[]) => ms.filter((m) => kept.has(m));
    if (relay(g, b, linked(ends[i].sources), linked(ends[i].sinks))) { g.machines.push(b); kept.add(b); return; }
    g.shekel += b.paid;
    extra.push(...b.items.map((_, k) => b.wares[k] ?? 0));
  });
  g.machines = all.filter((m) => kept.has(m));
  giveBack(g, extra);
}
