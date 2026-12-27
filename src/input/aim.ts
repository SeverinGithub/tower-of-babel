import { CLAY, CRATE, FOOTPRINT, PLAYER, REFUND, TRAINING, WORLD } from '../data/balance';
import { BLOCK_HEIGHT, towerDistance } from '../sim/blueprint';
import { carryLimit, clayLimit, type Command } from '../sim/commands';
import type { Game, Machine, Player } from '../sim/state';
import { t } from '../i18n/de';

type Vec = { x: number; y: number; z: number };

/** Was der Spieler ansieht und was ein Klick dort bewirkt. */
export interface Aim {
  machine: Machine | null;
  action: string | null;
  info: string | null;
  progress: number | null;
  command: Command | null;
  canBlow: boolean;
  placeId: number | null;
}

/** Schnitt des Blicks mit einer waagerechten Ebene. */
export function onPlane(eye: Vec, dir: Vec, y: number, max: number) {
  const d = dir.y === 0 ? -1 : (y - eye.y) / dir.y;
  return d > 0 && d <= max ? { x: eye.x + dir.x * d, z: eye.z + dir.z * d } : null;
}

function machineAt(g: Game, eye: Vec, dir: Vec): Machine | null {
  let best: Machine | null = null, bestT = PLAYER.reach;
  for (const m of g.machines) {
    const y = m.kind === 'golem' ? g.tower.surface(m.x, m.z) + 0.6 : m.kind === 'hopper' ? 1.4 : m.kind === 'fan' ? 1.2 : m.kind === 'bench' ? 0.7 : 0.35;
    const r = FOOTPRINT[m.kind] + (m.kind === 'golem' ? 0 : 0.15);
    const ox = m.x - eye.x, oy = y - eye.y, oz = m.z - eye.z;
    const along = ox * dir.x + oy * dir.y + oz * dir.z;
    if (along < 0 || along > bestT) continue;
    if (ox * ox + oy * oy + oz * oz - along * along < r * r) { best = m; bestT = along; }
  }
  return best;
}

export function computeAim(g: Game, p: Player, eye: Vec, dir: Vec): Aim {
  const aim: Aim = { machine: null, action: null, info: null, progress: null, command: null, canBlow: false, placeId: null };
  const { tower } = g;
  const playerId = p.id;

  const m = machineAt(g, eye, dir);
  // Mit Ziegeln in der Hand stören vorbeilaufende Lehmlinge nicht beim Bauen
  if (m && !(m.kind === 'golem' && p.bricks > 0)) {
    aim.machine = m;
    const full = p.bricks >= carryLimit(g, p);
    if (m.kind === 'mold') {
      if (m.bricks > 0) {
        if (full) aim.info = t.info.full;
        else { aim.action = t.actions.take; aim.command = { type: 'takeBricks', playerId, machineId: m.id }; }
      } else if (m.clay === CLAY.perMold) {
        aim.canBlow = true;
        aim.action = t.actions.blow;
        aim.info = t.info.drying(Math.floor(m.dry * 100));
        aim.progress = m.dry;
      } else {
        aim.info = t.info.clayNeeded(m.clay, CLAY.perMold);
        if (p.clay > 0) { aim.action = t.actions.fill; aim.command = { type: 'fillMold', playerId, machineId: m.id }; }
      }
    } else if (m.kind === 'crate') {
      aim.info = t.info.crate(m.bricks, CRATE.capacity);
      if (m.bricks > 0 && !full) { aim.action = t.actions.take; aim.command = { type: 'takeBricks', playerId, machineId: m.id }; }
    } else if (m.kind === 'fan') aim.info = t.info.fan;
    else if (m.kind === 'hopper') aim.info = t.info.hopper;
    else if (m.kind === 'bench') {
      const { level } = p.training;
      if (level >= TRAINING.maxLevel) aim.info = t.training.max;
      else {
        aim.info = t.training.info(level, TRAINING.maxLevel);
        aim.action = t.actions.train;
        aim.command = { type: 'startTraining', playerId, machineId: m.id };
      }
    }
    const refund = t.info.remove(Math.floor(m.paid * REFUND));
    aim.info = aim.info ? `${aim.info} · ${refund}` : refund;
    return aim;
  }

  if (p.bricks > 0 && !tower.finished) {
    const y = tower.activeLayer * BLOCK_HEIGHT;
    const flat = Math.hypot(dir.x, dir.z) || 1;
    const hit = onPlane(eye, dir, y + 0.1, 9);
    const goal = hit ?? { x: p.x + (dir.x / flat) * 3, z: p.z + (dir.z / flat) * 3 };
    // In Reichweite halten
    const dx = goal.x - p.x, dz = goal.z - p.z, d = Math.hypot(dx, dz);
    const k = d > PLAYER.reach - 0.6 ? (PLAYER.reach - 0.6) / d : 1;
    const x = p.x + dx * k, z = p.z + dz * k;
    const nearTower = towerDistance(tower.blueprint.params, x, z) < tower.blueprint.params.baseRadius + 1;
    if (Math.abs(y - p.y) <= PLAYER.reachUp) {
      const b = tower.nearestFree(x, z, 3.5);
      if (b && Math.hypot(b.x - p.x, b.z - p.z) <= PLAYER.reach) {
        aim.placeId = b.id;
        aim.action = t.actions.place;
        aim.command = { type: 'placeBlock', playerId, blockId: b.id };
        return aim;
      }
    } else if (nearTower && y > p.y) aim.info = t.info.tooLow;
  }

  const spot = onPlane(eye, dir, 0, PLAYER.reach + 1.5);
  if (spot && spot.z >= WORLD.bankZ) {
    if (p.bricks > 0) aim.info = t.info.handsFull;
    else if (p.clay >= clayLimit(g)) aim.info = t.info.bowlFull;
    else { aim.action = t.actions.scoop; aim.command = { type: 'scoop', playerId }; }
  }
  return aim;
}
