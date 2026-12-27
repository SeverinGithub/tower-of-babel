import {
  blockValue, CLAY, FOOTPRINT, HOPPER, PLAYER, PRICES, REFUND, STAR, TRAINING, WORLD,
  type ItemKind, type MachineKind, type UpgradeKind,
} from '../data/balance';
import { BLOCK_HEIGHT, towerDistance } from './blueprint';
import { newMachine, random, type Game, type Player } from './state';
import { lift, newLift } from './training';

export type Command =
  | { type: 'scoop'; playerId: string }
  | { type: 'fillMold'; playerId: string; machineId: number }
  | { type: 'blow'; playerId: string; machineId: number | null }
  | { type: 'takeBricks'; playerId: string; machineId: number }
  | { type: 'placeBlock'; playerId: string; blockId: number }
  | { type: 'buyUpgrade'; playerId: string; kind: UpgradeKind }
  | { type: 'build'; playerId: string; kind: MachineKind; x: number; z: number; rot: number }
  | { type: 'startTraining'; playerId: string; machineId: number }
  | { type: 'lift'; playerId: string; pos: number }
  | { type: 'stopTraining'; playerId: string }
  | { type: 'remove'; playerId: string; machineId: number };

export const carryLimit = (g: Game, p: Player) => PLAYER.carry + g.upgrades.strength + p.training.level;
export const clayLimit = (g: Game) => (g.upgrades.bowl ? CLAY.bigCapacity : CLAY.bowlCapacity);

export function owned(g: Game, kind: ItemKind) {
  if (kind in g.upgrades) return g.upgrades[kind as UpgradeKind];
  // Geschenkte Formen verteuern die nächste nicht
  return g.machines.filter((m) => m.kind === kind && m.paid > 0).length;
}

export function price(g: Game, kind: ItemKind): number | null {
  const p = PRICES[kind];
  const n = owned(g, kind);
  if (p.max !== undefined && n >= p.max) return null;
  return Math.round(p.base * p.growth ** n);
}

const near = (p: Player, x: number, z: number, dist: number) =>
  Math.hypot(p.x - x, p.z - z) <= dist;

export const atClay = (z: number) => z >= WORLD.bankZ;

export function canBuildAt(g: Game, kind: MachineKind, x: number, z: number) {
  const r = FOOTPRINT[kind];
  const { params } = g.tower.blueprint;
  if (towerDistance(params, x, z) < params.baseRadius + WORLD.towerMargin + r) return false;
  if (z > WORLD.waterZ - 1 - r || z < WORLD.minZ || Math.abs(x) > WORLD.halfWidth) return false;
  if (kind === 'hopper' && z < HOPPER.minZ) return false;
  return g.machines.every(
    (m) => m.kind === 'golem' || Math.hypot(m.x - x, m.z - z) >= FOOTPRINT[m.kind] + r,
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
  if (machine && !near(p, machine.x, machine.z, PLAYER.reach + 1)) return false;

  switch (c.type) {
    case 'scoop': {
      if (!atClay(p.z + PLAYER.reach) || p.bricks > 0 || p.clay >= clayLimit(g)) return false;
      p.clay = Math.min(clayLimit(g), p.clay + (g.upgrades.bowl ? CLAY.bigScoop : 1));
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
    case 'startTraining': {
      if (machine?.kind !== 'bench' || p.lift || p.training.level >= TRAINING.maxLevel) return false;
      if (Object.values(g.players).some((o) => o.lift?.machineId === machine.id)) return false;
      p.blowing = null;
      p.lift = newLift(machine.id);
      return true;
    }
    case 'lift': return lift(g, p, c.pos);
    case 'stopTraining': {
      if (!p.lift) return false;
      p.lift = null;
      return true;
    }
    case 'remove': {
      if (!machine) return false;
      for (const o of Object.values(g.players)) if (o.lift?.machineId === machine.id) o.lift = null;
      g.shekel += Math.floor(machine.paid * REFUND);
      g.machines = g.machines.filter((m) => m !== machine);
      g.events.push({ type: 'remove', x: machine.x, z: machine.z });
      return true;
    }
  }
}
