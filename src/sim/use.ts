// Was passiert, wenn ein Spieler ein Gebäude benutzt, ausbaut oder einen Block austauscht.
import { PLAYER, UPGRADE } from '../data/balance';
import { FLIGHT, LEVEL, PEP, REST, STATIONS, TRADE } from '../data/buildings';
import { rampPoint, TOWER } from './blueprint';
import { baseCarry, carryLimit, clayLimit } from './commands';
import { accepts, capacityOf, isHub, isRefiner, isStore, isThrower } from './logistics';
import { isMonument, monumentCells } from './monuments';
import { stairGoal } from './stairs';
import { clayRoom, goldLimit } from './stations';
import type { Crate, Game, Player, Station } from './state';
import { addBricks, bestKind, kindPoints, kindValue, moveBricks } from './stock';

export const reachOf = (g: Game) => PLAYER.reach + g.upgrades.arms * UPGRADE.arms;

export const improveCost = (m: Station) =>
  STATIONS[m.kind].levels && (m.level ?? 0) < LEVEL.max ? Math.round(STATIONS[m.kind].base * LEVEL.cost * LEVEL.growth ** (m.level ?? 0)) : null;

/** Angebot des Rundboots. null, wenn es gerade unterwegs ist. */
export function tradeOffer(g: Game, m: Station) {
  const n = Math.floor(g.time / TRADE.cycle), phase = g.time % TRADE.cycle;
  if (phase > TRADE.stay) return { wait: TRADE.cycle - phase, offer: null };
  if (m.note === n + 1) return { wait: TRADE.cycle - phase, offer: null };
  // Das Angebot folgt nur aus der Fahrt, damit alle Spieler dasselbe sehen
  const offer = TRADE.offers[(n * 7 + 3) % TRADE.offers.length];
  const scale = 1 + g.tower.count / 4000;
  return { wait: TRADE.stay - phase, offer: { ...offer, cost: Math.round(offer.cost * (offer.give === 'shekel' ? scale : 1)), amount: Math.round(offer.amount * (offer.get === 'pep' ? 1 : scale)) } };
}

export function canUse(g: Game, p: Player, m: Station): 'clayIn' | 'clayOut' | 'bricksIn' | 'bricksOut' | 'use' | null {
  const full = p.bricks >= carryLimit(g, p);
  if (p.clay > 0 && clayRoom(m) > 0) return 'clayIn';
  if (m.kind === 'clayPile') return m.clay > 0 && p.bricks === 0 && p.clay < clayLimit(g) ? 'clayOut' : null;
  if (isMonument(m.kind) || isThrower(m)) return bestKind(p, (k) => accepts(m, k)) >= 0 ? 'bricksIn' : null;
  if (isRefiner(m)) {
    if (bestKind(p, (k) => accepts(m, k)) >= 0) return 'bricksIn';
    return m.out.bricks > 0 && !full ? 'bricksOut' : null;
  }
  if (m.kind === 'press' || m.kind === 'rack') return m.out.bricks > 0 && !full ? 'bricksOut' : null;
  if (m.kind === 'store') return m.bricks > 0 && !full ? 'bricksOut' : null;
  if (isHub(m)) return m.kind === 'sorter' ? 'use' : null;
  switch (m.kind) {
    case 'cart': case 'litter': return Object.values(g.players).some((o) => o.ride === m.id && o !== p) ? null : 'use';
    case 'drum': case 'gong': case 'horn': return m.note <= g.time ? 'use' : null;
    case 'tea': case 'jar': case 'lounger': case 'wardrobe': case 'flinger': return 'use';
    case 'hearth': return g.shekel >= REST.hearth.cost ? 'use' : null;
    case 'quay': {
      const { offer } = tradeOffer(g, m);
      return offer && (offer.give === 'gold' ? g.gold : g.shekel) >= offer.cost ? 'use' : null;
    }
    default: return null;
  }
}

/** Legt die Ladung ab, die nur im Karren Platz hat, und lässt ihn stehen. */
export function dismount(g: Game, p: Player) {
  const m = g.machines.find((o) => o.id === p.ride);
  p.ride = null;
  if (m?.kind === 'cart') moveBricks(p, m, Math.max(0, p.bricks - baseCarry(g, p)));
}

export function launch(g: Game, p: Player) {
  const { tower } = g;
  const { x, z } = rampPoint(TOWER, tower.activeLayer === 0 ? 0 : stairGoal(TOWER, tower.activeLayer));
  if (p.ride !== null) dismount(g, p);
  p.fly = { from: [p.x, p.y, p.z], to: [x, tower.surface(x, z), z], t: 0 };
}

export function useStation(g: Game, p: Player, m: Station): boolean {
  const how = canUse(g, p, m);
  if (!how) return false;
  const done = () => { g.events.push({ type: 'use', kind: m.kind, x: m.x, z: m.z, by: p.id }); return true; };
  switch (how) {
    case 'clayIn': {
      const n = Math.min(p.clay, clayRoom(m));
      p.clay -= n;
      m.clay += n;
      g.events.push({ type: 'fill', x: m.x, z: m.z, by: p.id });
      return true;
    }
    case 'clayOut': {
      const n = Math.min(m.clay, clayLimit(g) - p.clay);
      p.clay += n;
      m.clay -= n;
      g.events.push({ type: 'scoop', x: m.x, z: m.z, by: p.id });
      return true;
    }
    case 'bricksIn': {
      const was = m.bricks;
      moveBricks(p, m, capacityOf(m) - m.bricks, (k) => accepts(m, k));
      if (isMonument(m.kind) && was < m.bricks && m.bricks === monumentCells(m.kind).length) g.events.push({ type: 'monument', kind: m.kind });
      g.events.push({ type: 'take', x: m.x, z: m.z, by: p.id });
      return true;
    }
    case 'bricksOut': {
      const from = m.kind === 'store' ? m : m.out;
      p.clay = 0;
      g.stats.taken += moveBricks(from, p, carryLimit(g, p) - p.bricks);
      g.events.push({ type: 'take', x: m.x, z: m.z, by: p.id });
      return true;
    }
    case 'use':
  }
  switch (m.kind) {
    case 'sorter': m.note = (m.note + 1) % 4; return done();
    case 'cart': case 'litter':
      if (p.ride === m.id) { dismount(g, p); return done(); }
      if (p.ride !== null) dismount(g, p);
      p.ride = m.id;
      if (m.kind === 'cart') moveBricks(m, p, m.bricks);
      if (p.bricks > 0) p.clay = 0;
      return done();
    case 'drum': case 'gong': case 'horn': {
      const e = PEP[m.kind];
      // Ein schwächerer Ruf unterbricht keinen stärkeren
      const running = g.time < g.pep.until ? g.pep.factor : 1;
      g.pep = { until: Math.max(g.pep.until, g.time + e.time), factor: Math.max(running, e.factor) };
      m.note = g.time + e.wait;
      return done();
    }
    case 'tea': case 'jar': case 'lounger': p.boost[m.kind] = g.time + REST[m.kind].time; return done();
    case 'hearth':
      g.shekel -= REST.hearth.cost;
      p.boost.hearth = g.time + REST.hearth.time;
      return done();
    case 'wardrobe': p.outfit = (p.outfit + 1) % 9; return done();
    case 'flinger': launch(g, p); return done();
    case 'quay': return trade(g, p, m) && done();
    default: return false;
  }
}

function trade(g: Game, p: Player, m: Station) {
  const { offer } = tradeOffer(g, m);
  if (!offer) return false;
  if (offer.get === 'gold' && g.gold >= goldLimit(g)) return false;
  if (offer.get === 'polished' || offer.get === 'glazed') {
    // Ware kommt ins größte Lager. Ohne Platz kein Handel.
    const store = g.machines.filter((s): s is Crate | Station => isStore(s) && capacityOf(s) - s.bricks >= offer.amount)[0];
    if (!store) return false;
    addBricks(store, offer.get === 'polished' ? 1 : 2, offer.amount);
  }
  if (offer.give === 'gold') g.gold -= offer.cost; else g.shekel -= offer.cost;
  if (offer.get === 'gold') g.gold = Math.min(goldLimit(g), g.gold + offer.amount);
  if (offer.get === 'shekel') g.shekel += offer.amount;
  if (offer.get === 'pep') g.pep = { until: g.time + offer.amount, factor: Math.max(1.4, g.time < g.pep.until ? g.pep.factor : 1) };
  m.note = Math.floor(g.time / TRADE.cycle) + 1;
  void p;
  return true;
}

/** Legt Ziegel aus der Hand in ein Lager. */
export function storeBricks(g: Game, p: Player, m: Crate | Station) {
  const n = moveBricks(p, m, capacityOf(m) - m.bricks);
  if (n > 0) g.events.push({ type: 'take', x: m.x, z: m.z, by: p.id });
  return n > 0;
}

/** Tauscht mit dem Meißel einen gesetzten Block gegen einen besseren aus der Hand. Zahlt nichts, zählt aber für die Wertung. */
export function swapBlock(g: Game, p: Player, blockId: number) {
  const b = g.tower.blueprint.blocks[blockId], kind = bestKind(p);
  if (!b || !g.tower.placed[blockId] || kind < 0 || !g.machines.some((m) => m.kind === 'chisel')) return false;
  if (kindValue(kind) <= kindValue(g.tower.kinds[blockId])) return false;
  p.bricks--;
  if (kind > 0) { p.fine![kind - 1]--; }
  g.tower.swap(blockId, kind);
  g.events.push({ type: 'swap', blockId, kind, by: p.id });
  return true;
}

/** Wertung am Architektentisch: Punkte aller Blöcke, dazu ein Bonus für Handarbeit. */
export function score(g: Game) {
  const { tally, count } = g.tower;
  const points = tally.reduce((sum, n, k) => sum + n * kindPoints(k), 0);
  const hand = count ? g.stats.placedByHand / count : 0;
  const golden = count ? (tally[3] + tally[7]) / count : 0;
  return { points, hand, golden, total: Math.round(points * (1 + golden) * (hand >= 0.9 ? 1.15 : 1)) };
}
export const flightTime = FLIGHT.player;
