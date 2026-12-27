// Schafftis an Maschinen: wer wo arbeitet und was das bringt. Das Tragen zum Turm steht in golems.ts.
import { GOLEM } from '../data/balance';
import { CREW, SCHAFFTI, STATS, type Stats3 } from '../data/crew';
import { GRID } from '../data/grid';
import { random, type Game, type Golem, type Machine } from './state';

/** Würfelt die Werte eines neuen Schafftis aus dem gespeicherten Seed. */
export const rollStats = (g: Game) => Object.fromEntries(STATS.map((s) =>
  [s, SCHAFFTI.min + Math.floor(random(g) * (SCHAFFTI.max - SCHAFFTI.min + 1))])) as Stats3;

const above = (points: number) => points - SCHAFFTI.average;
export const carryOf = (m: Golem) => GOLEM.carry + above(m.stats.strength) * SCHAFFTI.carryPerPoint;
export const speedOf = (m: Golem) => 1 + above(m.stats.speed) * SCHAFFTI.speedPerPoint;
export const placeTimeOf = (m: Golem) => GOLEM.placeTime / (1 + above(m.stats.skill) * SCHAFFTI.placePerPoint);

export const slotsOf = (m: Machine) => CREW[m.kind]?.slots ?? 0;
/** Alle, die zu dieser Maschine gehören, auch wer noch unterwegs ist. */
export const crewOf = (g: Game, m: Machine) => (CREW[m.kind] ? g.machines.filter((o): o is Golem => o.kind === 'golem' && o.job === m.id) : []);
export const isWorking = (m: Golem) => m.job !== null && m.phase === 'fetch' && m.timer >= 1;

const sum = (g: Game, m: Machine, f: (points: number) => number) =>
  crewOf(g, m).reduce((n, o) => n + (isWorking(o) ? f(o.stats[CREW[m.kind]!.stat]) : 0), 0);
/** Um diesen Anteil schneller arbeitet die Maschine durch ihre Schafftis. */
export const crewGain = (g: Game, m: Machine) => sum(g, m, (n) => n * SCHAFFTI.gain);
/** Handarbeit der Schafftis. 1 ist so schnell wie ein Spieler. */
export const crewHands = (g: Game, m: Machine) => sum(g, m, (n) => SCHAFFTI.hand + n * SCHAFFTI.handPerPoint);

/** Platz Nummer `i` vor der Maschine. Vorn liegen nie Anschlüsse für Bänder. */
export function slotSpot(m: Machine, i: number) {
  const side = (i - (slotsOf(m) - 1) / 2) * 0.9, front = GRID[m.kind].size[1] / 2 + 0.45, sin = Math.sin(m.rot), cos = Math.cos(m.rot);
  return { x: m.x + side * cos + front * sin, z: m.z - side * sin + front * cos };
}

/** Holt den freien Schaffti, der hier am meisten bringt. Bei Gleichstand kommt der nächste. */
export function assign(g: Game, m: Machine) {
  const crew = CREW[m.kind];
  if (!crew || crewOf(g, m).length >= crew.slots) return false;
  const free = g.machines.filter((o): o is Golem => o.kind === 'golem' && o.job === null);
  const far = (o: Golem) => Math.hypot(o.x - m.x, o.z - m.z);
  const best = free.sort((a, b) => b.stats[crew.stat] - a.stats[crew.stat] || far(a) - far(b))[0];
  if (!best) return false;
  Object.assign(best, { job: m.id, timer: 0 });
  return true;
}

/** Schickt den zuletzt geholten zurück zum Tragen. */
export function dismiss(g: Game, m: Machine) {
  const last = crewOf(g, m).at(-1);
  if (last) Object.assign(last, { job: null, timer: 0 });
  return !!last;
}
