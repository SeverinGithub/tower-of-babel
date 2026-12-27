import { REST, STATIONS, isStationKind } from '../data/buildings';
import {
  BELT, blockValue, CLAY, HOPPER, PLAYER, PRICES, REFUND, STAR, TRAINING, TREADMILL, WORLD,
  type ItemKind, type MachineKind, type UpgradeKind,
} from '../data/balance';
import { hubSpot, joinBelts, removeCells } from './belt-edit';
import { beltCost, beltEnd, beltLength, joinAt, nearestPiece, planBelt, takeFromBelt } from './belts';
import { assign, crewOf, dismiss } from './crew';
import { covers, edgeDist, gapBetween, isMobile, sizeOf, snap } from './grid';
import { BLOCK_HEIGHT, towerDistance } from './blueprint';
import { newMachine, random, type Belt, type Game, type Machine, type Player, type Station } from './state';
import { capacityOf, isStore } from './logistics';
import { blessing, isMonument } from './monuments';
import { hire } from './stall';
import { addBricks, bestKind, kindValue, moveBricks, removeBricks } from './stock';
import { lift, newLift } from './training';
import { newRun, stride } from './treadmill';
import { dismount, improveCost, reachOf, storeBricks, swapBlock, useStation } from './use';

export type Command =
  | { type: 'scoop'; playerId: string }
  | { type: 'fillMold'; playerId: string; machineId: number }
  | { type: 'blow'; playerId: string; machineId: number | null }
  | { type: 'takeBricks'; playerId: string; machineId: number }
  | { type: 'placeBlock'; playerId: string; blockId: number }
  | { type: 'buyUpgrade'; playerId: string; kind: UpgradeKind }
  | { type: 'build'; playerId: string; kind: MachineKind; x: number; z: number; rot: number }
  | { type: 'layBelt'; playerId: string; from: number | null; points: number[] }
  /** Ein Feld herausnehmen oder mit `at: null` das ganze Band. */
  | { type: 'removeBelt'; playerId: string; machineId: number; at: number | null }
  /** Einen freien Schafti an die Maschine holen und wieder wegschicken. */
  | { type: 'assign' | 'dismiss'; playerId: string; machineId: number }
  /** Einen Schafti im Laden kaufen. */
  | { type: 'hire'; playerId: string; machineId: number; offerId: number }
  | { type: 'startTraining'; playerId: string; machineId: number }
  | { type: 'lift'; playerId: string; pos: number }
  | { type: 'stride'; playerId: string; speed: number }
  | { type: 'stopTraining'; playerId: string }
  /** Benutzen: nehmen, abgeben, trommeln, trinken, je nach Gebäude. */
  | { type: 'use'; playerId: string; machineId: number }
  /** Ziegel aus der Hand in ein Lager legen. */
  | { type: 'store'; playerId: string; machineId: number }
  | { type: 'improve'; playerId: string; machineId: number }
  | { type: 'swapBlock'; playerId: string; blockId: number }
  | { type: 'remove'; playerId: string; machineId: number };

/** Was ein Spieler ohne Karren trägt. */
export const baseCarry = (g: Game, p: Player) => PLAYER.carry + g.upgrades.strength + p.training.level
  + (g.time < p.boost.hearth ? REST.hearth.carry : 0) + Math.floor(blessing(g, 'ziggurat'));
export function carryLimit(g: Game, p: Player) {
  const m = p.ride === null ? undefined : g.machines.find((o) => o.id === p.ride);
  return baseCarry(g, p) + (m?.kind === 'cart' ? capacityOf(m) : 0);
}
/** Ab so vielen Blöcken am Turm gibt es das Gebäude zu kaufen. */
export const unlockAt = (kind: ItemKind) => (isStationKind(kind) ? STATIONS[kind].unlock : 0);
export const unlocked = (g: Game, kind: ItemKind) => !!g.unlockAll || g.tower.count >= unlockAt(kind);
export const clayLimit = (g: Game) => (g.upgrades.bowl ? CLAY.bigCapacity : CLAY.bowlCapacity);

export function owned(g: Game, kind: ItemKind) {
  if (kind in g.upgrades) return g.upgrades[kind as UpgradeKind];
  // Geschenkte Formen verteuern die nächste nicht
  return g.machines.filter((m) => m.kind === kind && m.paid > 0).length;
}

/** Schafti-Laden, Hantelbank und Laufband vom Start gehören zum Platz. Früher gekaufte lassen sich weiter abreißen. */
export const isFixed = (m: Machine) => (m.kind === 'bench' || m.kind === 'treadmill' || m.kind === 'stall') && m.paid === 0;
/** Ein angefangenes Monument reißt niemand aus Versehen ab. */
export const isPermanent = (m: Machine) => isFixed(m) || (isMonument(m.kind) && (m as { bricks: number }).bricks > 0);

export function price(g: Game, kind: ItemKind): number | null {
  const p = PRICES[kind];
  const n = owned(g, kind);
  if (p.max !== undefined && n >= p.max) return null;
  return Math.round(p.base * p.growth ** n);
}

const near = (p: Player, x: number, z: number, dist: number) =>
  Math.hypot(p.x - x, p.z - z) <= dist;

/** Bänder sind lang, da zählt die nächste Stelle. */
const machineNear = (g: Game, p: Player, m: Machine) => m.kind === 'belt'
  ? nearestPiece(m, p.x, p.y, p.z).dist <= reachOf(g) + 1 : edgeDist(m, p.x, p.z) <= reachOf(g) + 0.5;

/** Hier kann ein Spieler von Hand mitarbeiten. */
export const canWork = (m: Machine) => isStationKind(m.kind)
  && STATIONS[m.kind].drive === 'hand';

export const atClay = (z: number) => z >= WORLD.bankZ;

/** Ist auf dem Raster Platz? `margin` verlangt so viele freie Zellen zu den Nachbarn. */
export function canBuildAt(g: Game, kind: MachineKind, atX: number, atZ: number, turn = 0, margin = 0) {
  if (kind === 'golem') return false; // gibt es nur im Laden
  if (kind === 'belt') return false; // hat mit layBelt einen eigenen Befehl
  const at = { kind, ...snap(kind, atX, atZ, turn) }, { x, z } = at, [w, d] = sizeOf(at);
  const { params } = g.tower.blueprint;
  // Die Ecke oder Kante, die dem Turm am nächsten liegt
  const nearX = Math.max(0, Math.abs(x) - w / 2), nearZ = params.z + Math.max(0, Math.abs(z - params.z) - d / 2);
  if (towerDistance(params, nearX, nearZ) < params.baseRadius + WORLD.towerMargin) return false;
  if (z + d / 2 > WORLD.waterZ - 1 || z - d / 2 < WORLD.minZ || Math.abs(x) + w / 2 > WORLD.halfWidth) return false;
  if (kind === 'hopper' && z < HOPPER.minZ) return false;
  if (isStationKind(kind) && STATIONS[kind].river && z < HOPPER.minZ + 3) return false;
  return g.machines.every((m) => {
    if (isMobile(m.kind)) return true;
    if (m.kind !== 'belt') return gapBetween(m, at) >= margin;
    for (let i = 0; i < m.path.length; i += 3) if (m.path[i + 1] < 1.5 && covers(at, m.path[i], m.path[i + 2])) return false;
    return true;
  });
}

/** Wohin ein Gebäude beim Bauen kommt. Ein Knoten auf einem Band ersetzt es dort und dreht sich passend. */
export function placement(g: Game, kind: MachineKind, x: number, z: number, rot: number) {
  const at = snap(kind, x, z, rot), swap = hubSpot(g, kind, at.x, at.z);
  return { ...at, rot: swap?.rot ?? at.rot, swap, ok: swap !== null || canBuildAt(g, kind, at.x, at.z, at.rot) };
}

/** Setzt einen Block und verbucht Geld, Sternziegel und Schichtwechsel. */
export function placeBlock(g: Game, blockId: number, by: string, kind = 0) {
  const { tower } = g;
  if (!tower.canPlace(blockId)) return false;
  const star = g.star?.blockId === blockId;
  const value = Math.round(blockValue(tower.activeLayer) * kindValue(kind) * (star ? STAR.factor : 1)
    * (1 + blessing(g, 'lion')));
  if (star) { g.star = null; g.stats.stars++; }
  const layer = tower.activeLayer;
  const layerDone = tower.place(blockId, kind);
  g.shekel += value;
  g.stats.earned += value;
  g.recent.push(g.time);
  g.events.push({ type: 'place', blockId, value, star, by, kind });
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
  if (machine && !machineNear(g, p, machine)) return false;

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
      const ok = (machine?.kind === 'mold' && machine.clay === CLAY.perMold) || (machine !== undefined && canWork(machine));
      p.blowing = ok ? machine.id : null;
      return ok;
    }
    case 'takeBricks': {
      if (machine?.kind === 'belt') {
        const { at } = nearestPiece(machine, p.x, p.y, p.z);
        const n = takeFromBelt(machine, at - BELT.playerPickup, at + BELT.playerPickup, carryLimit(g, p) - p.bricks, p);
        if (n <= 0) return false;
        p.clay = 0;
        g.stats.taken += n;
        g.events.push({ type: 'take', x: p.x, z: p.z, by: p.id });
        return true;
      }
      if (machine?.kind !== 'mold' && machine?.kind !== 'crate') return false;
      const amount = Math.min(machine.bricks, carryLimit(g, p) - p.bricks);
      if (amount <= 0) return false;
      p.clay = 0; // Lehm gibt es genug, die Hände müssen frei sein
      moveBricks(machine, p, amount);
      g.stats.taken += amount;
      g.events.push({ type: 'take', x: machine.x, z: machine.z, by: p.id });
      return true;
    }
    case 'placeBlock': {
      const b = g.tower.blueprint.blocks[c.blockId];
      if (!b || p.bricks <= 0 || !near(p, b.x, b.z, reachOf(g))) return false;
      if (Math.abs(b.layer * BLOCK_HEIGHT - p.y) > PLAYER.reachUp) return false;
      const kind = bestKind(p);
      if (!placeBlock(g, c.blockId, p.id, kind)) return false;
      removeBricks(p, kind);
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
      if (cost === null || g.shekel < cost || !unlocked(g, c.kind)) return false;
      const at = placement(g, c.kind, c.x, c.z, c.rot);
      if (!at.ok) return false;
      g.shekel -= cost;
      const built = newMachine(g.nextId++, c.kind, at.x, at.z, at.rot, cost);
      if (at.swap) {
        const { refund, loose } = removeCells(g, at.swap.belt, at.swap.at, at.swap.at);
        g.shekel += refund;
        for (const k of loose) addBricks(built as Station, k);
      }
      g.machines.push(built);
      g.stats.bought++;
      g.stats.built++;
      const { x, z } = g.machines.at(-1)!;
      g.events.push({ type: 'buy', x, z });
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
      const end = beltEnd(belt), next = joinAt(g, end.x, end.y, end.z, belt);
      if (next) joinBelts(g, belt, next);
      belt.rev++;
      belt.pathRev++;
      belt.paid += cost;
      g.shekel -= cost;
      g.stats.bought++;
      g.events.push({ type: 'buy', x: path[n - 3], z: path[n - 1] });
      return true;
    }
    case 'removeBelt': {
      if (machine?.kind !== 'belt') return false;
      const last = beltLength(machine), { at } = c;
      if (at !== null && (!Number.isInteger(at) || at < 0 || at > last)) return false;
      const i = (at ?? nearestPiece(machine, p.x, p.y, p.z).at) * 3, x = machine.path[i], z = machine.path[i + 2];
      if (!near(p, x, z, reachOf(g) + 2)) return false;
      const { refund, loose } = removeCells(g, machine, at ?? 0, at ?? last);
      g.shekel += refund;
      // Was dort lag, landet in den Händen, soweit Platz ist
      if (p.clay === 0) for (const k of loose.slice(0, Math.max(0, carryLimit(g, p) - p.bricks))) addBricks(p, k);
      g.events.push({ type: 'remove', x, z });
      return true;
    }
    case 'assign': return !!machine && assign(g, machine);
    case 'dismiss': return !!machine && dismiss(g, machine);
    case 'hire': return machine?.kind === 'stall' && hire(g, p, machine, c.offerId);
    case 'startTraining': {
      if (!machine || (machine.kind !== 'bench' && machine.kind !== 'treadmill') || p.lift || p.run) return false;
      if (machine.kind === 'bench' ? p.training.level >= TRAINING.maxLevel : p.tempo.level >= TREADMILL.maxLevel) return false;
      if (Object.values(g.players).some((o) => (o.lift ?? o.run)?.machineId === machine.id)) return false;
      p.blowing = null;
      if (p.ride !== null) dismount(g, p);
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
    case 'use': return !!machine && isStationKind(machine.kind) && useStation(g, p, machine as Station);
    case 'store': return !!machine && isStore(machine) && storeBricks(g, p, machine);
    case 'improve': {
      if (!machine || !isStationKind(machine.kind)) return false;
      const cost = improveCost(machine as Station);
      if (cost === null || g.shekel < cost) return false;
      g.shekel -= cost;
      machine.paid += cost;
      machine.level = (machine.level ?? 0) + 1;
      g.events.push({ type: 'buy', x: machine.x, z: machine.z });
      return true;
    }
    case 'swapBlock': {
      const b = g.tower.blueprint.blocks[c.blockId];
      if (!b || !near(p, b.x, b.z, reachOf(g) + 1.5) || Math.abs((b.layer + 0.5) * BLOCK_HEIGHT - p.y) > 5) return false;
      return swapBlock(g, p, c.blockId);
    }
    case 'remove': {
      if (!machine || machine.kind === 'belt' || isPermanent(machine)) return false;
      for (const o of Object.values(g.players)) if (o.ride === machine.id) dismount(g, o);
      for (const o of Object.values(g.players)) {
        if (o.lift?.machineId === machine.id) o.lift = null;
        if (o.run?.machineId === machine.id) o.run = null;
      }
      for (const o of crewOf(g, machine)) Object.assign(o, { job: null, timer: 0 });
      g.shekel += Math.floor(machine.paid * REFUND);
      g.machines = g.machines.filter((m) => m !== machine);
      g.events.push({ type: 'remove', x: machine.x, z: machine.z });
      return true;
    }
  }
}
