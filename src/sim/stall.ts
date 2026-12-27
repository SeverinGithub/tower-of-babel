// Schafti-Laden: füllt die Theke, rechnet Preise und verkauft.
import { SCHAFFTI, STATS, type Stats3 } from '../data/crew';
import { NAMES, SORT, SORTS, STALL, type Sort } from '../data/stall';
import { GRID } from '../data/grid';
import { price } from './commands';
import { newMachine, random, type Game, type Golem, type Offer, type Player, type Stall } from './state';

/** Würfelt einen Schafti aus dem gespeicherten Seed. Namen aus `taken` kommen nicht noch einmal. */
export function rollOffer(g: Game, taken: string[] = []): Offer {
  let pick = random(g) * SORTS.reduce((n, s) => n + SORT[s].weight, 0);
  const sort: Sort = SORTS.find((s) => (pick -= SORT[s].weight) < 0) ?? 'blue', { min, max } = SORT[sort];
  const stats = Object.fromEntries(STATS.map((s) => [s, min + Math.floor(random(g) * (max - min + 1))])) as Stats3;
  const free = NAMES.filter((n) => !taken.includes(n));
  return { id: g.nextId++, sort, name: free[Math.floor(random(g) * free.length)], stats };
}

/** Räumt die Theke und stellt neue Schaftis hin, sobald die Zeit um ist. */
export function updateStall(g: Game, m: Stall) {
  if (g.time < m.next) return;
  const offers: Offer[] = [];
  while (offers.length < STALL.places) offers.push(rollOffer(g, offers.map((o) => o.name)));
  m.offers = offers;
  m.next = g.time + STALL.interval;
}

/** Jeder weitere kostet mehr. Lauter Dreien kosten den Grundpreis, bessere Werte entsprechend mehr. */
export const offerPrice = (g: Game, { stats }: Offer) =>
  Math.round(price(g, 'golem')! * (stats.strength + stats.speed + stats.skill) / (3 * SCHAFFTI.average));

/** Platz Nummer `i` auf der Theke, `out` Meter weiter vorn. */
export function offerSpot(m: Stall, i: number, out = 0) {
  const side = (i - (STALL.places - 1) / 2) * STALL.gap, front = STALL.front + out, sin = Math.sin(m.rot), cos = Math.cos(m.rot);
  return { x: m.x + side * cos + front * sin, z: m.z - side * sin + front * cos };
}

/** Kauft genau diesen Schafti. false, wenn ihn schon jemand hat oder das Geld nicht reicht. */
export function hire(g: Game, p: Player, m: Stall, offerId: number) {
  const i = m.offers.findIndex((o) => o?.id === offerId), offer = m.offers[i];
  if (!offer) return false;
  const cost = offerPrice(g, offer);
  if (g.shekel < cost) return false;
  g.shekel -= cost;
  m.offers[i] = null;
  // Er springt vor die Theke und läuft von dort los
  const { x, z } = offerSpot(m, i, GRID.stall.size[1] / 2 - STALL.front + 0.6);
  const golem = newMachine(offer.id, 'golem', 0, 0, m.rot, cost) as Golem;
  g.machines.push(Object.assign(golem, { x, z, stats: offer.stats, sort: offer.sort, name: offer.name }));
  g.stats.bought++;
  g.events.push({ type: 'buy', x, z }, { type: 'hire', name: offer.name, by: p.id });
  return true;
}
