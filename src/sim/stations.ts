// Was die Gebäude in jedem Zeitschritt tun. Bedienen durch Spieler steht in use.ts.
import { CLAY, FAN, GOLEM, MOLD, UPGRADE } from '../data/balance';
import { CREW, FLIGHT, GOLD, REST, STATIONS, isStationKind, type StationKind } from '../data/buildings';
import { BLOCK_HEIGHT } from './blueprint';
import { placeBlock } from './commands';
import { sendToPost } from './golems';
import { gapBetween } from './grid';
import { accepts, capacityOf, insert, isHub, isRefiner, isStore, isThrower, levelFactor, product } from './logistics';
import { blessing } from './monuments';
import { powerNets } from './power';
import type { Game, Golem, Machine, Mold, Station } from './state';
import { addBricks, baseKind, bestKind, removeBricks } from './stock';

const dist = (a: { x: number; z: number }, b: { x: number; z: number }) => Math.hypot(a.x - b.x, a.z - b.z);
const count = (g: Game, kind: Machine['kind']) => g.machines.reduce((n, m) => n + Number(m.kind === kind), 0);
export const isStation = (m: Machine): m is Station => isStationKind(m.kind);
const rangeOf = (m: Station) => STATIONS[m.kind].range ?? 0;

export const goldLimit = (g: Game) => GOLD.base + count(g, 'coffer') * STATIONS.coffer.capacity!;

export function golemSpeed(g: Game) {
  const calm = 1 + Math.min(REST.awnings, count(g, 'awning')) * REST.awning + count(g, 'goat') * REST.goat + g.upgrades.spells * UPGRADE.spells;
  return GOLEM.speed * calm * (1 + blessing(g, 'procession')) * (g.time < g.pep.until ? g.pep.factor : 1);
}

/** Zuschlag auf das Trocknen durch Fächer, Öfen und alles andere im Umkreis. */
export function drySpeed(g: Game, m: Mold | Station) {
  let speed = 1;
  for (const f of g.machines) {
    if (f.kind === 'fan') { if (dist(f, m) <= FAN.radius) speed += FAN.bonus; continue; }
    if (!isStation(f)) continue;
    const { dry, range, drive } = STATIONS[f.kind];
    if (dry && dist(f, m) <= range!) speed += dry * levelFactor(f) * (drive === 'shaft' ? Math.min(2, f.speed) : 1);
  }
  speed *= (1 + blessing(g, 'gate')) * (1 + g.upgrades.lore * UPGRADE.lore);
  if (Object.values(g.players).some((p) => p.blowing === m.id)) speed *= MOLD.blowFactor + g.upgrades.breath * UPGRADE.breath;
  return speed;
}

/** Wie stark gerade jemand von Hand an der Maschine arbeitet: Spieler, Posten oder Affe. */
function handWork(g: Game, m: Station) {
  if (Object.values(g.players).some((p) => p.blowing === m.id)) return 1;
  let best = 0;
  for (const c of g.machines) {
    if (c.kind === 'workPost' && c.on && dist(c, m) <= rangeOf(c)) best = Math.max(best, CREW.post * levelFactor(c));
    if (c.kind === 'ape' && dist(c, m) <= rangeOf(c)) best = Math.max(best, CREW.ape);
  }
  return best;
}

/** Arbeitstempo: 0 steht, 1 ist normal. */
export function workRate(g: Game, m: Station) {
  const { drive, cat } = STATIONS[m.kind];
  const base = drive === 'hand' ? handWork(g, m) : drive === 'shaft' ? m.speed : drive === 'boost' ? 1 + m.speed * 0.75 : 1;
  return base * levelFactor(m) * (cat === 'refine' || cat === 'gold' ? 1 + blessing(g, 'gardens') : 1);
}

/** Wohin Lehm gegossen werden kann, und wie viel dort noch hineinpasst. */
export function clayRoom(m: Machine) {
  if (m.kind === 'mold') return m.bricks > 0 ? 0 : CLAY.perMold - m.clay;
  if (!isStation(m)) return 0;
  if (m.kind === 'rack' && m.out.bricks > 0) return 0;
  const room = STATIONS[m.kind].clay ?? 0;
  return Math.max(0, Math.round(room * (m.kind === 'clayPile' ? levelFactor(m) : 1)) - m.clay);
}

/** Arbeitsschritte, die in dieser Zeit fertig werden. */
function ticks(m: Station, dt: number, rate: number) {
  m.timer += dt * rate;
  const { interval } = STATIONS[m.kind];
  if (m.timer < interval!) return false;
  m.timer = Math.min(interval!, m.timer - interval!);
  return true;
}

function pourClay(g: Game, m: Station) {
  // Haufen zuletzt, damit erst die Maschinen versorgt sind
  const near = g.machines.filter((o) => o !== m && dist(o, m) <= rangeOf(m) && clayRoom(o) > 0);
  const to = near.find((o) => o.kind !== 'clayPile') ?? near[0];
  if (to) (to as Mold | Station).clay += Math.min(CLAY.perMold, clayRoom(to));
  return !!to;
}

function refine(g: Game, m: Station, dt: number, rate: number) {
  const gilding = m.kind === 'crucible';
  if (gilding) heatUp(g, m, dt);
  const cost = (k: number) => (m.heat >= GOLD.hot ? GOLD.hotCost : GOLD.cost)[baseKind(k)];
  const kind = m.out.bricks >= capacityOf(m) ? -1 : bestKind(m, gilding ? (k) => g.gold >= cost(k) : undefined);
  // Der Tiegel arbeitet, solange er heiß ist
  const speed = gilding ? Math.min(1, m.heat / 50) * levelFactor(m) * (1 + blessing(g, 'gardens')) : rate;
  m.on = kind >= 0 && speed > 0;
  if (!m.on || !ticks(m, dt, speed)) return;
  if (gilding) g.gold -= cost(kind);
  removeBricks(m, kind);
  addBricks(m.out, product(m.kind, kind));
}

function heatUp(g: Game, m: Station, dt: number) {
  const hand = handWork(g, m);
  const air = g.machines.some((b) => b.kind === 'bellows' && b.speed > 0 && dist(b, m) <= rangeOf(b));
  if (air) m.heat = Math.min(100, m.heat + GOLD.bellows * dt);
  else if (hand > 0 && m.heat < GOLD.handMax) m.heat = Math.min(GOLD.handMax, m.heat + GOLD.hand * hand * dt);
  else m.heat = Math.max(0, m.heat - GOLD.loss * dt);
}

/** Verlader und Greifarm bringen Ziegel dorthin, wo sie gebraucht werden, und Fertiges ins Lager. */
function haul(g: Game, m: Station) {
  const near = g.machines.filter((o) => dist(o, m) <= rangeOf(m));
  const stores = near.filter(isStore), works = near.filter((o): o is Station => isRefiner(o) || isThrower(o));
  let left = STATIONS[m.kind].batch!;
  const goodsOf = (o: Machine) => (isStation(o) && (isRefiner(o) || o.kind === 'press' || o.kind === 'rack') ? o.out : null);
  for (const o of near) {
    const goods = o.kind === 'mold' ? o : goodsOf(o);
    while (left > 0 && goods && goods.bricks > 0) {
      const k = bestKind(goods), to = works.find((w) => w !== o && !isThrower(w) && accepts(w, k)) ?? stores.find((s) => accepts(s, k));
      if (!to) break;
      removeBricks(goods, k);
      insert(to, k);
      left--;
    }
  }
  for (const w of works) while (left > 0) {
    // Immer nur einen kleinen Vorrat, sonst wandert das ganze Lager in die erste Maschine
    if (w.bricks >= Math.min(12, capacityOf(w))) break;
    const from = stores.find((s) => bestKind(s, (k) => accepts(w, k)) >= 0);
    if (!from) break;
    const k = bestKind(from, (q) => accepts(w, q));
    removeBricks(from, k);
    insert(w, k);
    left--;
  }
  return left < STATIONS[m.kind].batch!;
}

const STYLE = { storks: 'stork', lift: 'lift', catapult: 'arc', trebuchet: 'arc' } as const;
const flightTime = (kind: StationKind) => (kind === 'storks' ? FLIGHT.storks : kind === 'lift' ? FLIGHT.lift : FLIGHT.throw);

function shoot(g: Game, m: Station, dt: number, reserved: Set<number>) {
  const { tower } = g;
  for (const a of m.air) a.t -= dt;
  for (const a of m.air.filter((q) => q.t <= 0)) {
    m.air.splice(m.air.indexOf(a), 1);
    reserved.delete(a.block);
    // War jemand schneller, kommt der Ziegel zurück
    if (placeBlock(g, a.block, 'machine', a.kind)) g.stats.placedByMachines++; else addBricks(m, a.kind);
  }
  // Aus einem Lager direkt daneben lädt die Maschine selbst nach
  if (m.bricks < STATIONS[m.kind].batch! * 2) for (const s of g.machines) {
    if (!isStore(s) || s.bricks === 0 || gapBetween(s, m) > FLIGHT.reload) continue;
    const k = bestKind(s);
    removeBricks(s, k);
    addBricks(m, k);
    break;
  }
  const ready = m.bricks > 0 && !tower.finished && !(m.kind === 'lift' && tower.activeLayer >= FLIGHT.liftLayer);
  m.on = ready;
  if (!ready) { m.timer = Math.min(m.timer, STATIONS[m.kind].interval!); return; }
  if (!ticks(m, dt, levelFactor(m))) return;
  for (let i = 0; i < STATIONS[m.kind].batch! && m.bricks > 0; i++) {
    const spot = tower.nearestFree(m.x, m.z, rangeOf(m), (id) => reserved.has(id) || id === g.star?.blockId);
    if (!spot) { m.on = i > 0; return; }
    const kind = bestKind(m);
    removeBricks(m, kind);
    reserved.add(spot.id);
    m.air.push({ block: spot.id, t: flightTime(m.kind) + i * 0.08, kind });
    g.events.push({ type: 'throw', x: m.x, z: m.z, blockId: spot.id, kind, style: STYLE[m.kind as keyof typeof STYLE] });
  }
}

/** Steht der Turm für diese Maschine zu hoch oder zu weit weg? */
export const outOfReach = (g: Game, m: Station) =>
  !g.tower.finished && ((m.kind === 'lift' && g.tower.activeLayer >= FLIGHT.liftLayer) || !g.tower.nearestFree(m.x, m.z, rangeOf(m)));
export const liftHeight = FLIGHT.liftLayer * BLOCK_HEIGHT;

/** Verteilt Lehmlinge auf Posten. Gibt die zurück, die gerade dort arbeiten. */
export function staffPosts(g: Game, dt: number): Set<Golem> {
  const posts = g.machines.filter((m): m is Station => m.kind === 'workPost'), busy = new Set<Golem>();
  if (posts.length === 0) return busy;
  const golems = g.machines.filter((m): m is Golem => m.kind === 'golem');
  posts.forEach((post, i) => {
    const m = golems[i];
    post.on = !!m && dist(m, post) < 1.8 && m.bricks === 0;
    if (m && sendToPost(g, m, post, dt)) busy.add(m);
  });
  return busy;
}

/** Netze ändern sich selten, einmal in der drittel Sekunde genügt. */
export function updatePower(g: Game) {
  const running = (m: Station) => STATIONS[m.kind].drive === 'self' || handWork(g, m) > 0;
  for (const net of powerNets(g, running)) for (const m of net.members) {
    m.speed = net.speed;
    if (STATIONS[m.kind].power) m.on = running(m);
  }
}

export function updateStation(g: Game, m: Station, dt: number, reserved: Set<number>) {
  if (isThrower(m)) { shoot(g, m, dt, reserved); return; }
  if (isRefiner(m)) { refine(g, m, dt, m.kind === 'crucible' ? 1 : workRate(g, m)); return; }
  if (isHub(m)) {
    m.timer += dt;
    if (m.kind !== 'stacker') return;
    // Volle Stapel auf einmal losschicken. Ein Rest wartet höchstens ein paar Sekunden.
    m.heat += dt;
    if (m.bricks >= STATIONS.stacker.batch! || (m.bricks > 0 && m.heat > 8)) m.on = true;
    if (m.bricks === 0) m.on = false;
    return;
  }
  switch (m.kind) {
    case 'rack': {
      if (m.clay < STATIONS.rack.clay!) return;
      m.heat += (dt * drySpeed(g, m)) / MOLD.dryTime;
      if (m.heat < 1) return;
      addBricks(m.out, 0, Math.floor(m.clay / CLAY.perMold));
      m.clay = m.heat = 0;
      for (const p of Object.values(g.players)) if (p.blowing === m.id) p.blowing = null;
      g.events.push({ type: 'moldReady', x: m.x, z: m.z });
      return;
    }
    case 'press':
      m.on = m.clay >= CLAY.perMold && m.out.bricks < capacityOf(m);
      if (m.on && ticks(m, dt, workRate(g, m))) { m.clay -= CLAY.perMold; addBricks(m.out, 0); }
      return;
    case 'mudWheel': case 'dredge': {
      const rate = workRate(g, m);
      if (rate > 0 && ticks(m, dt, rate)) m.on = pourClay(g, m);
      else if (rate === 0) m.on = false;
      return;
    }
    case 'sieve': case 'cradle': {
      const rate = workRate(g, m);
      m.on = m.clay >= CLAY.perMold && rate > 0 && g.gold < goldLimit(g);
      if (!m.on || !ticks(m, dt, rate)) return;
      m.clay -= CLAY.perMold;
      g.gold = Math.min(goldLimit(g), g.gold + STATIONS[m.kind].batch!);
      return;
    }
    case 'loader': case 'arm': {
      const rate = workRate(g, m);
      if (rate > 0 && ticks(m, dt, rate)) m.on = haul(g, m);
      else if (rate === 0) m.on = false;
      return;
    }
    case 'store': {
      if (!ticks(m, dt, 1) || m.bricks >= capacityOf(m)) return;
      for (const o of g.machines) {
        const goods = o.kind === 'mold' ? o : o.kind === 'rack' || o.kind === 'press' ? o.out : null;
        if (!goods || goods.bricks === 0 || dist(o, m) > rangeOf(m)) continue;
        removeBricks(goods, 0);
        addBricks(m, 0);
        return;
      }
      return;
    }
    default: return;
  }
}
