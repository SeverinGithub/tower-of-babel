// Beschriftet die Anschlüsse einer Maschine.
import type { MachineKind } from '../data/balance';
import { FRONT, GRID, type Port } from '../data/grid';
import { CREW } from '../data/crew';
import { crew, ports } from '../i18n/de';

export function portLabel(kind: MachineKind, p: Port) {
  if (p.ware === 'clay') return ports.clay;
  if (kind === 'sorter' && p.io === 'out') return p.side === FRONT ? ports.sorted : ports.rest;
  return p.io === 'in' ? ports.into(ports.takes[kind]) : ports.from(ports.gives[kind]);
}

/** Größe und Anschlüsse in einer Zeile, für die Bauvorschau. */
export function portInfo(kind: MachineKind) {
  const { size: [w, d], ports: list = [] } = GRID[kind], slots = CREW[kind];
  return [ports.size(w, d), ...new Set(list.map((p) => `${ports.color[p.ware === 'clay' ? 'clay' : p.io]}: ${portLabel(kind, p)}`)), ...(slots ? [crew.slots(slots.slots, slots.stat)] : [])].join(' · ');
}
