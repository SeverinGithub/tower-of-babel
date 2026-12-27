// Antrieb: Quellen, Wellen und Maschinen, die nah genug beieinander stehen, bilden ein Netz.
import { POWER, STATIONS, isStationKind } from '../data/buildings';
import { crewGain } from './crew';
import { halfSpan } from './grid';
import type { Game, Station } from './state';

export interface Net { members: Station[]; rpm: number; load: number; capacity: number; speed: number }

/** Reichweite und Anschlüsse. Maschinen mit Antrieb haben genau einen Anschluss. */
function plug(m: Station) {
  const s = STATIONS[m.kind];
  if (s.link) return { link: s.link, ports: s.ports! };
  return s.stress ? { link: Math.max(1.6, halfSpan(m.kind) + 0.6), ports: 1 } : null;
}
const isCarrier = (m: Station) => !STATIONS[m.kind].stress;

export const powered = (g: Game) => g.machines.filter((m): m is Station => isStationKind(m.kind) && plug(m as Station) !== null);

/** Verbindungen als Paare. Die kürzesten zuerst, ohne Kreise. Maschinen hängen nur an Wellen, nie aneinander. */
export function powerLinks(nodes: Station[]): [Station, Station][] {
  const plugs = nodes.map((m) => plug(m)!), left = plugs.map((p) => p.ports), root = nodes.map((_, i) => i);
  const find = (i: number): number => (root[i] === i ? i : (root[i] = find(root[i])));
  const pairs: [number, number, number][] = [];
  for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
    if (!isCarrier(nodes[i]) && !isCarrier(nodes[j])) continue;
    const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].z - nodes[j].z);
    if (d <= plugs[i].link + plugs[j].link) pairs.push([d, i, j]);
  }
  const links: [Station, Station][] = [];
  for (const [, i, j] of pairs.sort((a, b) => a[0] - b[0])) {
    if (left[i] === 0 || left[j] === 0 || find(i) === find(j)) continue;
    left[i]--;
    left[j]--;
    root[find(i)] = find(j);
    links.push([nodes[i], nodes[j]]);
  }
  return links;
}

/** Rechnet alle Netze aus. `running` sagt, ob eine Quelle gerade läuft. */
export function powerNets(g: Game, running: (m: Station) => boolean): Net[] {
  const nodes = powered(g), net = new Map(nodes.map((m) => [m, [m]]));
  for (const [a, b] of powerLinks(nodes)) {
    const x = net.get(a)!, y = net.get(b)!;
    for (const m of y) { x.push(m); net.set(m, x); }
  }
  return [...new Set(net.values())].map((members) => {
    const sum = (f: (m: Station) => number) => members.reduce((n, m) => n + f(m), 0);
    const capacity = sum((m) => (STATIONS[m.kind].power && running(m) ? STATIONS[m.kind].power! * (1 + crewGain(g, m)) : 0));
    const rpm = Math.min(POWER.maxRpm, POWER.rpm + POWER.cogs * sum((m) => Number(m.kind === 'cogs')));
    const load = sum((m) => STATIONS[m.kind].stress ?? 0) * rpm;
    // Ein überlastetes Netz wird langsamer statt stehen zu bleiben
    const speed = capacity === 0 ? 0 : (rpm / POWER.rpm) * Math.min(1, capacity / Math.max(1, load));
    return { members, rpm, load, capacity, speed };
  });
}
