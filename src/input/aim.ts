import { BELT, CLAY, CRATE, MOLD, PLAYER, REFUND, TRAINING, TREADMILL, WORLD } from '../data/balance';
import { beltLength, bricksBetween, jamStart, nearestPiece } from '../sim/belts';
import { halfSpan, isMobile, sizeOf, type Pose } from '../sim/grid';
import { BLOCK_HEIGHT, towerDistance } from '../sim/blueprint';
import { carryLimit, clayLimit, isFixed, type Command } from '../sim/commands';
import type { Game, Machine, Player, Station } from '../sim/state';
import { STATIONS, isStationKind } from '../data/buildings';
import { isWorking } from '../sim/crew';
import { reachOf } from '../sim/use';
import { st, t } from '../i18n/de';
import { crewLine, taskLine } from './aim-crew';
import { aimStall } from './aim-stall';
import { aimStation, swapTarget } from './aim-station';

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
  /** Angesehenes Stück, wenn `machine` ein Band ist. */
  piece: number;
  /** Mit U ausbauen möglich? */
  improve: boolean;
}

/** Schnitt des Blicks mit einer waagerechten Ebene. */
export function onPlane(eye: Vec, dir: Vec, y: number, max: number) {
  const d = dir.y === 0 ? -1 : (y - eye.y) / dir.y;
  return d > 0 && d <= max ? { x: eye.x + dir.x * d, z: eye.z + dir.z * d } : null;
}

/** Wo der Blick eine stehende Säule mit Radius `r` und Höhe `h` trifft. null, wenn er vorbeigeht. */
function columnHit(eye: Vec, dir: Vec, at: { x: number; z: number }, r: number, h: number) {
  const ox = eye.x - at.x, oz = eye.z - at.z;
  const a = dir.x * dir.x + dir.z * dir.z, b = ox * dir.x + oz * dir.z, c = ox * ox + oz * oz - r * r, q = b * b - a * c;
  if (a < 1e-6) return c <= 0 && dir.y < 0 && eye.y > 0 ? eye.y - Math.min(h, eye.y) : null;
  if (q < 0) return null;
  const from = Math.max(0, (-b - Math.sqrt(q)) / a), to = (-b + Math.sqrt(q)) / a;
  if (to < 0) return null;
  // Erst die Stelle, an der der Strahl in der Säule und zugleich auf ihrer Höhe ist
  let enter = from, leave = to;
  if (Math.abs(dir.y) > 1e-6) {
    const y0 = -eye.y / dir.y, y1 = (h - eye.y) / dir.y;
    enter = Math.max(enter, Math.min(y0, y1));
    leave = Math.min(leave, Math.max(y0, y1));
  } else if (eye.y > h) return null;
  return enter <= leave ? enter : null;
}

/** Wo der Blick den Quader über den Zellen einer Maschine trifft. null, wenn er vorbeigeht. */
function boxHit(eye: Vec, dir: Vec, m: Pose, h: number) {
  const [w, d] = sizeOf(m);
  let enter = 0, leave = Infinity;
  for (const [o, v, lo, hi] of [[eye.x, dir.x, m.x - w / 2, m.x + w / 2], [eye.y, dir.y, 0, h], [eye.z, dir.z, m.z - d / 2, m.z + d / 2]]) {
    if (Math.abs(v) < 1e-6) { if (o < lo || o > hi) return null; continue; }
    const a = (lo - o) / v, b = (hi - o) / v;
    enter = Math.max(enter, Math.min(a, b));
    leave = Math.min(leave, Math.max(a, b));
  }
  return enter <= leave ? enter : null;
}
/** Höhe der Maschinen, die nicht in STATIONS stehen. */
const TALL: Partial<Record<Machine['kind'], number>> = { crate: 1.1, hopper: 3.1, fan: 2.3, bench: 1.5, treadmill: 1.5, stall: 3 };

function machineAt(g: Game, p: Player, eye: Vec, dir: Vec): { m: Machine; piece: number } | null {
  let best: { m: Machine; piece: number } | null = null, bestT = reachOf(g);
  for (const m of g.machines) {
    if (m.kind === 'belt') {
      for (let i = 0; i < m.path.length; i += 3) {
        const ox = m.path[i] - eye.x, oy = m.path[i + 1] + 0.35 - eye.y, oz = m.path[i + 2] - eye.z;
        const along = ox * dir.x + oy * dir.y + oz * dir.z;
        if (along < 0 || along > bestT) continue;
        if (ox * ox + oy * oy + oz * oz - along * along < 0.3) { best = { m, piece: i / 3 }; bestT = along; }
      }
      continue;
    }
    // Wer an einer Maschine arbeitet, steht genau vor ihr: Gemeint ist dann sie
    if (m.id === p.ride || (m.kind === 'golem' && isWorking(m))) continue;
    if (m.kind === 'mold') {
      // Formen stehen dicht an dicht: Es zählt der Rahmen, auf den man wirklich schaut
      const hit = onPlane(eye, dir, 0.3, bestT);
      if (!hit) continue;
      const dx = hit.x - m.x, dz = hit.z - m.z, c = Math.cos(m.rot), s = Math.sin(m.rot);
      if (Math.abs(dx * c - dz * s) > MOLD.width / 2 + 0.15 || Math.abs(dx * s + dz * c) > MOLD.depth / 2 + 0.15) continue;
      best = { m, piece: 0 };
      bestT = (0.3 - eye.y) / dir.y;
      continue;
    }
    if (isStationKind(m.kind)) {
      const h = STATIONS[m.kind].eye! + 0.7, hit = isMobile(m.kind) ? columnHit(eye, dir, m, halfSpan(m.kind), h) : boxHit(eye, dir, m, h);
      if (hit !== null && hit < bestT) { best = { m, piece: 0 }; bestT = hit; }
      continue;
    }
    if (m.kind !== 'golem') {
      const hit = boxHit(eye, dir, m, TALL[m.kind]!);
      if (hit !== null && hit < bestT) { best = { m, piece: 0 }; bestT = hit; }
      continue;
    }
    const y = g.tower.surface(m.x, m.z) + 0.6, r = halfSpan('golem');
    const ox = m.x - eye.x, oy = y - eye.y, oz = m.z - eye.z;
    const along = ox * dir.x + oy * dir.y + oz * dir.z;
    if (along < 0 || along > bestT) continue;
    if (ox * ox + oy * oy + oz * oz - along * along < r * r) { best = { m, piece: 0 }; bestT = along; }
  }
  return best;
}

/** Was der Blick trifft, dazu bei jeder Maschine dieselben Zeilen über Aufgabe und Schaftis. */
export function computeAim(g: Game, p: Player, eye: Vec, dir: Vec): Aim {
  const aim = lookAt(g, p, eye, dir), m = aim.machine;
  if (m && aim.placeId === null && m.kind !== 'mold' && !isFixed(m)) aim.info = [taskLine(m), aim.info, crewLine(g, m)].filter(Boolean).join('\n');
  return aim;
}

function lookAt(g: Game, p: Player, eye: Vec, dir: Vec): Aim {
  const aim: Aim = { machine: null, action: null, info: null, progress: null, command: null, canBlow: false, placeId: null, piece: 0, improve: false };
  const { tower } = g;
  const playerId = p.id;

  const seen = machineAt(g, p, eye, dir), m = seen?.m;
  // Mit Ziegeln in der Hand stören vorbeilaufende Schaftis nicht beim Bauen
  // und ein Band auch nicht, sobald die Hände voll sind. Abreißen geht trotzdem.
  const full = p.bricks >= carryLimit(g, p);
  if (m?.kind === 'belt') {
    aim.machine = m;
    aim.piece = seen!.piece;
    const length = beltLength(m), { at } = nearestPiece(m, p.x, p.y, p.z);
    if (!full && bricksBetween(m, at - BELT.playerPickup, at + BELT.playerPickup) > 0) {
      aim.action = t.actions.take;
      aim.command = { type: 'takeBricks', playerId, machineId: m.id };
    }
    aim.info = `${t.info.belt(m.items.length, length - jamStart(m) > 5)} · ${t.info.beltRemove(Math.floor(m.paid * REFUND))}`;
    if (!full) return aim;
  }
  if (m && isStationKind(m.kind)) {
    aimStation(g, p, m as Station, aim, t.info.remove(Math.floor(m.paid * REFUND)));
    return aim;
  }
  if (m && m.kind !== 'belt' && !(m.kind === 'golem' && p.bricks > 0)) {
    aim.machine = m;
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
      if (p.bricks > 0) aim.info += ` · ${st.store}`;
    } else if (m.kind === 'fan') aim.info = t.info.fan;
    else if (m.kind === 'hopper') aim.info = t.info.hopper;
    else if (m.kind === 'stall') aimStall(g, p, m, eye, dir, aim);
    else if (m.kind === 'bench') {
      const { level } = p.training;
      if (level >= TRAINING.maxLevel) aim.info = t.training.max;
      else {
        aim.info = t.training.info(level, TRAINING.maxLevel);
        aim.action = t.actions.train;
        aim.command = { type: 'startTraining', playerId, machineId: m.id };
      }
    }
    else if (m.kind === 'treadmill') {
      const { level } = p.tempo;
      if (level >= TREADMILL.maxLevel) aim.info = t.treadmill.max;
      else {
        aim.info = t.treadmill.info(level, TREADMILL.maxLevel);
        aim.action = t.actions.run;
        aim.command = { type: 'startTraining', playerId, machineId: m.id };
      }
    }
    if (isFixed(m)) return aim;
    const refund = t.info.remove(Math.floor(m.paid * REFUND));
    aim.info = aim.info ? `${aim.info} · ${refund}` : refund;
    return aim;
  }

  const reach = reachOf(g), swap = swapTarget(g, p, eye, dir, reach);
  if (swap) {
    aim.placeId = swap.id;
    aim.action = st.swap;
    aim.command = { type: 'swapBlock', playerId, blockId: swap.id };
    return aim;
  }
  if (p.bricks > 0 && !tower.finished) {
    const y = tower.activeLayer * BLOCK_HEIGHT;
    const flat = Math.hypot(dir.x, dir.z) || 1;
    const hit = onPlane(eye, dir, y + 0.1, 9);
    const goal = hit ?? { x: p.x + (dir.x / flat) * 3, z: p.z + (dir.z / flat) * 3 };
    // In Reichweite halten
    const dx = goal.x - p.x, dz = goal.z - p.z, d = Math.hypot(dx, dz);
    const k = d > reach - 0.6 ? (reach - 0.6) / d : 1;
    const x = p.x + dx * k, z = p.z + dz * k;
    const nearTower = towerDistance(tower.blueprint.params, x, z) < tower.blueprint.params.baseRadius + 1;
    if (Math.abs(y - p.y) <= PLAYER.reachUp) {
      const b = tower.nearestFree(x, z, 3.5);
      if (b && Math.hypot(b.x - p.x, b.z - p.z) <= reach) {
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
