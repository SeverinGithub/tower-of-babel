// Was an jeder Maschine gleich angezeigt wird: ihre Aufgabe und ihre Schaftis.
import { CREW } from '../data/crew';
import { TASKS } from '../data/tasks';
import { STATIONS, isStationKind } from '../data/buildings';
import { crew, flows, items, tasks } from '../i18n/de';
import { crewGain, crewHands, crewOf } from '../sim/crew';
import type { Game, Machine } from '../sim/state';

export const taskLine = (m: Machine) => [`${items[m.kind].name}: ${tasks[TASKS[m.kind]]}`, flows[m.kind]].filter(Boolean).join(' · ');

/** Besetzung und Wirkung in einer Zeile. null, wo keine Schaftis arbeiten. */
export function crewLine(g: Game, m: Machine) {
  if (m.kind === 'golem') {
    const at = m.job === null ? undefined : g.machines.find((o) => o.id === m.job);
    return `${m.name} · ${crew.stats(m.stats)}\n${at ? crew.worksAt(items[at.kind].name) : crew.carries}`;
  }
  const spec = CREW[m.kind];
  if (!spec) return null;
  const team = crewOf(g, m), n = team.length, hand = isStationKind(m.kind) && STATIONS[m.kind].drive === 'hand', bonus = hand ? crewHands(g, m) : crewGain(g, m);
  const free = g.machines.some((o) => o.kind === 'golem' && o.job === null);
  const keys = [n < spec.slots ? (free ? crew.call : crew.none) : null, n > 0 ? crew.send : null];
  return [crew.state(n, spec.slots, spec.stat, team.map((o) => o.stats[spec.stat])), bonus > 0 ? (hand ? crew.hands(bonus) : crew.gain(bonus)) : null, ...keys].filter(Boolean).join(' · ');
}
