// Fertige Bänder ändern: Felder herausnehmen, einen Knoten einsetzen, zwei Bänder verbinden.
import { REFUND } from '../data/balance';
import { beltLength, beltSources, beltTargets, pathPoint } from './belts';
import { isHubKind } from './logistics';
import { newMachine, type Belt, type Game } from './state';

/**
 * Nimmt die Felder `from` bis `to` heraus. Davor und dahinter bleibt je ein eigenes Band stehen.
 * Gibt die Erstattung zurück und die Ziegel, die dort lagen.
 */
export function removeCells(g: Game, b: Belt, from: number, to: number) {
  const { path, items, wares, paid } = b, last = beltLength(b), perMeter = paid / Math.max(1, last);
  const loose = wares.filter((_, i) => items[i] > from - 1 && items[i] < to + 1);
  const part = (a: number, z: number) => {
    const keep = items.map((_, i) => i).filter((i) => items[i] >= a && items[i] <= z);
    return { path: path.slice(a * 3, (z + 1) * 3), items: keep.map((i) => items[i] - a), wares: keep.map((i) => wares[i] ?? 0), paid: Math.floor(perMeter * (z - a)) };
  };
  const front = from > 0 ? part(0, from - 1) : null, back = to < last ? part(to + 1, last) : null;
  if (back) {
    const m = newMachine(g.nextId++, 'belt', back.path[0], back.path[2], 0, 0) as Belt;
    g.machines.push(Object.assign(m, back, { rev: 1, pathRev: 1 }));
  }
  if (front) Object.assign(b, front, { rev: b.rev + 1, pathRev: b.pathRev + 1 });
  else g.machines = g.machines.filter((m) => m !== b);
  return { refund: Math.floor((paid - (front?.paid ?? 0) - (back?.paid ?? 0)) * REFUND), loose };
}

/** Band, das ein Knoten an dieser Stelle ersetzen würde, und wie er sich dafür dreht. null, wenn es nicht passt. */
export function hubSpot(g: Game, kind: string, x: number, z: number): { belt: Belt; at: number; rot: number } | null {
  if (!isHubKind(kind)) return null;
  for (const belt of g.machines) {
    if (belt.kind !== 'belt') continue;
    const last = beltLength(belt);
    for (let at = 0; at <= last; at++) {
      const p = pathPoint(belt.path, at);
      if (p.x !== x || p.z !== z || p.y > 0.1) continue;
      const a = at > 0 ? pathPoint(belt.path, at - 1) : null, b = at < last ? pathPoint(belt.path, at + 1) : null;
      // Direkt an einer Maschine muss ein Stück Band bleiben, sonst kommt dort nichts mehr an
      if ((!a && !b) || (!a && beltSources(g, belt.path).length) || (!b && beltTargets(g, belt).length)) return null;
      if ((a?.y ?? 0) > 0.9 || (b?.y ?? 0) > 0.9) return null;
      const into = a && Math.atan2(p.x - a.x, p.z - a.z), out = b && Math.atan2(b.x - p.x, b.z - p.z);
      if (kind === 'stacker' && into !== null && out !== null && into !== out) return null; // kann nicht um die Ecke
      return { belt, at, rot: (kind === 'merger' ? out ?? into : into ?? out)! };
    }
  }
  return null;
}

/** Hängt `next` an das Ende von `b`, dessen letztes Feld das erste von `next` ist. */
export function joinBelts(g: Game, b: Belt, next: Belt) {
  const offset = beltLength(b);
  b.path.push(...next.path.slice(3));
  b.items = [...next.items.map((d) => d + offset), ...b.items];
  b.wares = [...next.wares, ...b.wares];
  b.paid += next.paid;
  g.machines = g.machines.filter((m) => m !== next);
}
