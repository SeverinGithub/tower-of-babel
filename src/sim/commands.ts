import {
  BELT, blockValue, CLAY, FOOTPRINT, HOPPER, PLAYER, PRICES, REFUND, STAR, TRAINING, TREADMILL, WORLD,
  type ItemKind, type MachineKind, type UpgradeKind,
} from '../data/balance';
import { beltCost, cutBelt, nearestPiece, planBelt, takeFromBelt } from './belts';
import { BLOCK_HEIGHT, towerDistance } from './blueprint';
import { newMachine, random, type Belt, type Game, type Machine, type Player } from './state';
import { lift, newLift } from './training';
import { newRun, stride } from './treadmill';

export type Command =
  | { type: 'scoop'; playerId: string }
  | { type: 'fillMold'; playerId: string; machineId: number }
  | { type: 'blow'; playerId: string; machineId: number | null }
  | { type: 'takeBricks'; playerId: string; machineId: number }
  | { type: 'placeBlock'; playerId: string; blockId: number }
  | { type: 'buyUpgrade'; playerId: string; kind: UpgradeKind }
  | { type: 'build'; playerId: string; kind: MachineKind; x: number; z: number; rot: number }
  | { type: 'layBelt'; playerId: string; from: number | null; points: number[] }
  | { type: 'cutBelt'; playerId: string; machineId: number; at: number }
  | { type: 'startTraining'; playerId: string; machineId: number }
  | { type: 'lift'; playerId: string; pos: number }
  | { type: 'stride'; playerId: string; speed: number }
  | { type: 'stopTraining'; playerId: string }
  | { type: 'remove'; playerId: string; machineId: number };

export const carryLimit = (g: Game, p: Player) => PLAYER.carry + g.upgrades.strength + p.training.level;
export const clayLimit = (g: Game) => (g.upgrades.bowl ? CLAY.bigCapacity : CLAY.bowlCapacity);

export function owned(g: Game, kind: ItemKind) {
  if (kind in g.upgrades) return g.upgrades[kind as UpgradeKind];
  // Geschenkte Formen verteuern die nächste nicht
  return g.machines.filter((m) => m.kind === kind && m.paid > 0).length;
}

/** Hantelbank und Laufband vom Start gehören zum Platz. Früher gekaufte Bänke lassen sich weiter abreißen. */
export const isFixed = (m: Machine) => (m.kind === 'bench' || m.kind === 'treadmill') && m.paid === 0;

export function price(g: Game, kind: ItemKind): number | null {
  const p = PRICES[kind];
  const n = owned(g, kind);
  if (p.max !== undefined && n >= p.max) return null;
  return Math.round(p.base * p.growth ** n);
}

const near = (p: Player, x: number, z: number, dist: number) =>
  Math.hypot(p.x - x, p.z - z) <= dist;

/** Bänder sind lang, da zählt die nächste Stelle. */
const machineNear = (p: Player, m: Machine) => m.kind === 'belt'
  ? nearestPiece(m, p.x, p.y, p.z).dist <= PLAYER.reach + 1 : near(p, m.x, m.z, PLAYER.reach + 1);

export const atClay = (z: number) => z >= WORLD.bankZ;

export function canBuildAt(g: Game, kind: MachineKind, x: number, z: number) {
  if (kind === 'belt') return false; // hat mit layBelt einen eigenen Befehl
  const r = FOOTPRINT[kind];
  const { params } = g.tower.blueprint;
  if (towerDistance(params, x, z) < params.baseRadius + WORLD.towerMargin + r) return false;
  if (z > WORLD.waterZ - 1 - r || z < WORLD.minZ || Math.abs(x) > WORLD.halfWidth) return false;
  if (kind === 'hopper' && z < HOPPER.minZ) return false;
  return g.machines.every(
    (m) => m.kind === 'golem' || (m.kind === 'belt'
      ? nearestPiece(m, x, 0, z).dist >= BELT.width / 2 + r
      : Math.hypot(m.x - x, m.z - z) >= FOOTPRINT[m.kind] + r),
  );
}

/** Setzt einen Block und verbucht Geld, Sternziegel und Schichtwechsel. */
export function placeBlock(g: Game, blockId: number, by: string) {
  const { tower } = g;
  if (!tower.canPlace(blockId)) return false;
  const star = g.star?.blockId === blockId;
  const value = blockValue(tower.activeLayer) * (star ? STAR.factor : 1);
  if (star) { g.star = null; g.stats.stars++; }
  const layer = tower.activeLayer;
  const layerDone = tower.place(blockId);
  g.shekel += value;
  g.stats.earned += value;
  g.recent.push(g.time);
  g.events.push({ type: 'place', blockId, value, star, by });
  if (layerDone) g.events.push({ type: 'layer', layer });
  if (tower.finished) {
    g.finishedAt = g.time;
    g.events.push({ type: 'finished' });
  } else if (tower.count % STAR.every === 0) {
    const from = tower.blueprint.layerStart[tower.activeLayer];
    const free: number[] = [];
    for (let i = 0; i < tower.layerSize(tower.activeLayer); i++) {
      if (!tower.placed[from + i]) free.push(from + i);
    }
    const id = free[Math.floor(random(g) * free.length)];
    g.star = { blockId: id, until: g.time + STAR.duration };
    g.events.push({ type: 'star', blockId: id });
  }
  return true;
}

/** Führt einen Befehl aus. Gibt false zurück, wenn er gerade nicht erlaubt ist. */
export function execute(g: Game, c: Command): boolean {
  const p = g.players[c.playerId];
  if (!p) return false;
  const machine = 'machineId' in c ? g.machines.find((m) => m.id === c.machineId) : undefined;
  if (machine && !machineNear(p, machine)) return false;

  switch (c.type) {
    case 'scoop': {
      if (!atClay(p.z + PLAYER.reach) || p.bricks > 0 || p.clay >= clayLimit(g)) return false;
      p.clay = Math.min(clayLimit(g), p.clay + (g.upgrades.bowl ? CLAY.bigScoop : CLAY.scoop));
      g.stats.scoops++;
      g.events.push({ type: 'scoop', x: p.x - Math.sin(p.yaw), z: p.z - Math.cos(p.yaw) * 1.2, by: p.id });
      return true;
    }
    case 'fillMold': {
      if (machine?.kind !== 'mold' || machine.bricks > 0 || p.clay === 0) return false;
      const amount = Math.min(p.clay, CLAY.perMold - machine.clay);
      if (amount <= 0) return false;
      p.clay -= amount;
      machine.clay += amount;
      if (machine.clay === CLAY.perMold) g.stats.filled++;
      g.events.push({ type: 'fill', x: machine.x, z: machine.z, by: p.id });
      return true;
    }
    case 'blow': {
      const ok = machine?.kind === 'mold' && machine.clay === CLAY.perMold;
      p.blowing = ok ? machine.id : null;
      return ok;
    }
    case 'takeBricks': {
      if (machine?.kind === 'belt') {
        const { at } = nearestPiece(machine, p.x, p.y, p.z);
        const n = takeFromBelt(machine, at - BELT.playerPickup, at + BELT.playerPickup, carryLimit(g, p) - p.bricks);
        if (n <= 0) return false;
        p.clay = 0;
        p.bricks += n;
        g.stats.taken += n;
        g.events.push({ type: 'take', x: p.x, z: p.z, by: p.id });
        return true;
      }
      if (machine?.kind !== 'mold' && machine?.kind !== 'crate') return false;
      const amount = Math.min(machine.bricks, carryLimit(g, p) - p.bricks);
      if (amount <= 0) return false;
      p.clay = 0; // Lehm gibt es genug, die Hände müssen frei sein
      machine.bricks -= amount;
      p.bricks += amount;
      g.stats.taken += amount;
      g.events.push({ type: 'take', x: machine.x, z: machine.z, by: p.id });
      return true;
    }
    case 'placeBlock': {
      const b = g.tower.blueprint.blocks[c.blockId];
      if (!b || p.bricks <= 0 || !near(p, b.x, b.z, PLAYER.reach)) return false;
      if (Math.abs(b.layer * BLOCK_HEIGHT - p.y) > PLAYER.reachUp) return false;
      if (!placeBlock(g, c.blockId, p.id)) return false;
      p.bricks--;
      g.stats.placedByHand++;
      return true;
    }
    case 'buyUpgrade': {
      const cost = price(g, c.kind);
      if (cost === null || g.shekel < cost) return false;
      g.shekel -= cost;
      g.upgrades[c.kind]++;
      g.stats.bought++;
      g.events.push({ type: 'buy', x: p.x, z: p.z });
      return true;
    }
    case 'build': {
      const cost = price(g, c.kind);
      if (cost === null || g.shekel < cost || !canBuildAt(g, c.kind, c.x, c.z)) return false;
      g.shekel -= cost;
      g.machines.push(newMachine(g.nextId++, c.kind, c.x, c.z, c.rot, cost));
      g.stats.bought++;
      g.stats.built++;
      g.events.push({ type: 'buy', x: c.x, z: c.z });
      return true;
    }
    case 'layBelt': {
      const from = c.from === null ? null : g.machines.find((m): m is Belt => m.id === c.from && m.kind === 'belt');
      const path = from === undefined ? null : planBelt(g, from, c.points);
      if (!path) return false;
      const n = path.length, cost = beltCost(path);
      if (g.shekel < cost || !near(p, path[n - 3], path[n - 1], 14)) return false;
      let belt = from;
      if (belt) belt.path.push(...path.slice(3));
      else {
        belt = newMachine(g.nextId++, 'belt', path[0], path[2], 0, 0) as Belt;
        belt.path = path;
        g.machines.push(belt);
        g.stats.built++;
      }
      belt.rev++;
      belt.pathRev++;
      belt.paid += cost;
      g.shekel -= cost;
      g.stats.bought++;
      g.events.push({ type: 'buy', x: path[n - 3], z: path[n - 1] });
      return true;
    }
    case 'cutBelt': {
      if (machine?.kind !== 'belt' || !Number.isInteger(c.at) || c.at < 0 || c.at * 3 >= machine.path.length) return false;
      const { path } = machine, x = path[c.at * 3], z = path[c.at * 3 + 2];
      if (!near(p, x, z, PLAYER.reach + 2)) return false;
      const paid = cutBelt(machine, c.at < 2 ? 0 : c.at) * PRICES.belt.base;
      machine.paid -= paid;
      g.shekel += Math.floor(paid * REFUND);
      if (c.at < 2) g.machines = g.machines.filter((m) => m !== machine);
      g.events.push({ type: 'remove', x, z });
      return true;
    }
    case 'startTraining': {
      if ((machine?.kind !== 'bench' && machine?.kind !== 'treadmill') || p.lift || p.run) return false;
      if (machine.kind === 'bench' ? p.training.level >= TRAINING.maxLevel : p.tempo.level >= TREADMILL.maxLevel) return false;
      if (Object.values(g.players).some((o) => (o.lift ?? o.run)?.machineId === machine.id)) return false;
      p.blowing = null;
      if (machine.kind === 'bench') p.lift = newLift(machine.id); else p.run = newRun(machine.id);
      return true;
    }
    case 'lift': return lift(g, p, c.pos);
    case 'stride': return stride(g, p, c.speed);
    case 'stopTraining': {
      if (!p.lift && !p.run) return false;
      p.lift = p.run = null;
      return true;
    }
    case 'remove': {
      if (!machine || machine.kind === 'belt' || isFixed(machine)) return false;
      for (const o of Object.values(g.players)) if (o.lift?.machineId === machine.id) o.lift = null;
      g.shekel += Math.floor(machine.paid * REFUND);
      g.machines = g.machines.filter((m) => m !== machine);
      g.events.push({ type: 'remove', x: machine.x, z: machine.z });
      return true;
    }
  }
}
