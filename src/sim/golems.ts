import { BELT, GOLEM } from '../data/balance';
import { beltEnd, beltLength, bricksBetween, endsInCrate, takeFromBelt } from './belts';
import { BLOCK_HEIGHT, rampPoint, rampRadius, towerDistance, turnToAngle } from './blueprint';
import { placeBlock } from './commands';
import { carryOf, crewOf, placeTimeOf, slotSpot, speedOf } from './crew';
import { halfSpan } from './grid';
import { rampAt, stairGoal, stairStart } from './stairs';
import type { Belt, Crate, Game, Golem, Station } from './state';
import { golemSpeed } from './stations';
import { bestKind, moveBricks, removeBricks } from './stock';

/** Bewegt den Lehmling auf den Punkt zu. True, sobald er dort ist. */
let pace: number = GOLEM.speed;
function walk(m: Golem, x: number, z: number, dt: number, speed = pace) {
  const dx = x - m.x, dz = z - m.z;
  const d = Math.hypot(dx, dz);
  const step = speed * dt;
  if (d <= step) { m.x = x; m.z = z; return true; }
  m.x += (dx / d) * step;
  m.z += (dz / d) * step;
  m.rot = Math.atan2(dx, dz);
  return false;
}

/** Wie walk, geht aber um den Turm herum statt durch ihn hindurch. */
function walkAround(g: Game, m: Golem, x: number, z: number, dt: number) {
  const { params } = g.tower.blueprint;
  const clear = params.baseRadius + 0.8;
  // Relativ zur Turmmitte gerechnet
  const mz = m.z - params.z, tz = z - params.z;
  const r = Math.hypot(m.x, mz);
  const dx = x - m.x, dz = z - m.z;
  const t = Math.max(0, Math.min(1, -(m.x * dx + mz * dz) / (dx * dx + dz * dz || 1)));
  if (Math.hypot(m.x + dx * t, mz + dz * t) >= clear - 0.3) return walk(m, x, z, dt);
  if (r < clear) { walk(m, (m.x / (r || 1)) * (clear + 0.1), (mz / (r || 1)) * (clear + 0.1) + params.z, dt); return false; }
  const side = Math.sign(m.x * tz - mz * x) || 1;
  const a = Math.atan2(mz, m.x) + side * 0.15;
  walk(m, Math.cos(a) * (clear + 0.1), Math.sin(a) * (clear + 0.1) + params.z, dt);
  return false;
}

/** Wo es Ziegel gibt: eine Kiste oder ein offenes Bandende. `ramp` ist die Stelle auf der Treppe. */
interface Source { from: Crate | Belt | Station; x: number; z: number; ramp: number | null; bricks: number }

const onTower = (g: Game, m: Golem) => towerDistance(g.tower.blueprint.params, m.x, m.z) < g.tower.blueprint.params.baseRadius;

function pickSource(g: Game, m: Golem): Source | null {
  const { params } = g.tower.blueprint, up = onTower(g, m);
  let best: Source | null = null;
  let bestScore = Infinity;
  const offer = (s: Source, soon: number) => {
    // Wer oben ist, bleibt oben, solange dort etwas ankommt
    const change = up === (s.ramp !== null) ? 0 : 200;
    const score = Math.hypot(s.x - m.x, s.z - m.z) + change + (soon > 0 ? 0 : 1000);
    if (score < bestScore) { bestScore = score; best = s; }
  };
  for (const c of g.machines) {
    if (c.kind === 'crate' || c.kind === 'store') offer({ from: c, x: c.x, z: c.z, ramp: null, bricks: c.bricks }, c.bricks);
    else if (c.kind === 'belt' && !endsInCrate(g, c)) {
      const e = beltEnd(c), length = beltLength(c);
      const ramp = e.y > 0.1 ? rampAt(params, g.tower.activeLayer, e.x, e.z, e.y + 0.3)?.s ?? null : null;
      offer({ from: c, x: e.x, z: e.z, ramp, bricks: bricksBetween(c, length - BELT.pickup, length) },
        bricksBetween(c, length - BELT.lookAhead, length));
    }
  }
  return best;
}

function takeFrom(s: Source, m: Golem) {
  const n = Math.min(carryOf(m), s.bricks);
  if (s.from.kind !== 'belt') { moveBricks(s.from, m, n); return; }
  const length = beltLength(s.from);
  takeFromBelt(s.from, length - BELT.pickup, length, n, m);
}

/**
 * Bringt einen Schaffti an seine Maschine und lässt ihn dort arbeiten. false, solange er noch Ziegel verbaut
 * oder vom Turm herunterkommt, dann ist updateGolem dran.
 */
export function workJob(g: Game, m: Golem, dt: number) {
  if (m.job === null) return false;
  const at = g.machines.find((o) => o.id === m.job);
  if (!at) { m.job = null; m.timer = 0; return false; }
  if (m.bricks > 0 && !g.tower.finished) return false;
  m.target = null;
  if (onTower(g, m)) { m.phase = 'return'; return false; }
  if (m.phase !== 'fetch') { m.phase = 'fetch'; m.timer = 0; }
  pace = golemSpeed(g) * speedOf(m);
  const spot = slotSpot(at, crewOf(g, at).indexOf(m));
  if (Math.hypot(m.x - spot.x, m.z - spot.z) > 0.01 && !walkAround(g, m, spot.x, spot.z, dt)) { m.timer = 0; return true; }
  m.rot = at.rot + Math.PI;
  m.timer = 1;
  return true;
}

export function updateGolem(g: Game, m: Golem, reserved: Set<number>, dt: number) {
  const { tower } = g;
  pace = golemSpeed(g) * speedOf(m);
  const { params } = tower.blueprint;
  const rampStart = stairStart(params);
  const rampGoal = stairGoal(params, tower.activeLayer);

  switch (m.phase) {
    case 'fetch': {
      if (tower.finished) return;
      const source = pickSource(g, m);
      if (!source) return;
      const up = onTower(g, m);
      // Zwischen Boden und Turm wechseln: hinunterspringen oder die Treppe nehmen
      if (up && source.ramp === null) { m.phase = 'return'; return; }
      if (!up && source.ramp !== null) { m.ramp = rampStart; m.phase = 'approach'; return; }
      // Kurz vor der Kiste anhalten, jeder an seiner eigenen Stelle
      const a = m.id * 2.4;
      const away = source.from.kind === 'belt' ? 1.3 : halfSpan(source.from.kind) + 0.4;
      const x = source.x + Math.cos(a) * away, z = source.z + Math.sin(a) * away;
      if (!(up ? walk(m, x, z, dt) : walkAround(g, m, x, z, dt))) return;
      m.timer += dt;
      const enough = source.bricks >= carryOf(m) || (source.bricks > 0 && m.timer > GOLEM.patience);
      if (!enough) return;
      takeFrom(source, m);
      m.timer = 0;
      m.ramp = source.ramp ?? rampStart;
      // „search“ läuft von dort die Treppe weiter hinauf, falls der Turm schon höher ist
      m.phase = source.ramp === null ? 'approach' : 'search';
      return;
    }
    case 'approach': {
      if (tower.activeLayer === 0) { m.phase = 'search'; return; }
      const start = rampPoint(params, rampStart);
      const a = turnToAngle(rampStart), outside = params.baseRadius + 1;
      const gate = { x: Math.cos(a) * outside, z: Math.sin(a) * outside + params.z };
      if (Math.hypot(m.x - gate.x, m.z - gate.z) > 1.5 && towerDistance(params, m.x, m.z) >= params.baseRadius) {
        walkAround(g, m, gate.x, gate.z, dt);
        return;
      }
      if (walk(m, start.x, start.z, dt)) m.phase = 'climb';
      return;
    }
    case 'climb': {
      // Mit leeren Händen geht es nur bis zum Bandende
      const goal = m.bricks > 0 ? rampGoal : pickSource(g, m)?.ramp ?? -Infinity;
      if (m.ramp >= goal) { m.phase = m.bricks > 0 ? 'search' : 'fetch'; return; }
      const r = Math.max(0.6, rampRadius(params, m.ramp));
      m.ramp = Math.min(goal, m.ramp + (pace * dt) / (Math.PI * 2 * r));
      const p = rampPoint(params, m.ramp);
      m.rot = Math.atan2(p.x - m.x, p.z - m.z);
      m.x = p.x;
      m.z = p.z;
      return;
    }
    case 'search': {
      if (tower.finished || m.bricks === 0) { m.phase = 'return'; return; }
      // Die Schicht ist gewechselt: ein Stück weiter die Rampe hinauf
      if (m.ramp < rampGoal && tower.surface(m.x, m.z) < tower.activeLayer * BLOCK_HEIGHT - 1) {
        const p = rampPoint(params, m.ramp);
        if (m.ramp <= rampStart) { m.phase = 'approach'; return; }
        if (walk(m, p.x, p.z, dt)) m.phase = 'climb';
        return;
      }
      const starId = g.star?.blockId;
      const spot =
        tower.nearestFree(m.x, m.z, Infinity, (id) => reserved.has(id) || id === starId) ??
        tower.nearestFree(m.x, m.z, Infinity, (id) => reserved.has(id));
      if (!spot) return;
      m.target = spot.id;
      reserved.add(spot.id);
      m.phase = 'deliver';
      return;
    }
    case 'deliver': {
      if (m.target === null || !tower.canPlace(m.target)) { release(m, reserved); m.phase = 'search'; return; }
      const b = tower.blueprint.blocks[m.target];
      if (Math.hypot(b.x - m.x, b.z - m.z) > 1) { walk(m, b.x, b.z, dt); return; }
      m.timer = 0;
      m.phase = 'place';
      return;
    }
    case 'place': {
      m.timer += dt;
      if (m.timer < placeTimeOf(m)) return;
      m.timer = 0;
      const kind = bestKind(m);
      if (m.target !== null && placeBlock(g, m.target, 'golem', kind)) {
        removeBricks(m, kind);
        g.stats.placedByGolems++;
      }
      release(m, reserved);
      m.phase = m.bricks > 0 ? 'search' : 'return';
      return;
    }
    case 'return': {
      // Abkürzung nach unten: von Terrasse zu Terrasse hüpfen
      const r = towerDistance(params, m.x, m.z);
      const edge = params.baseRadius + 1;
      if (r < edge && m.job === null && m.bricks === 0 && !tower.finished && (pickSource(g, m)?.ramp ?? null) !== null) { m.timer = 0; m.phase = 'fetch'; return; }
      if (r < edge) {
        // Richtung Fluss springen, dort steht die Fabrik
        const a = Math.atan2(m.z - params.z + 0.5, m.x);
        walk(m, Math.cos(a) * (edge + 0.1), Math.sin(a) * (edge + 0.1) + params.z, dt, pace * 1.3);
        return;
      }
      m.phase = m.bricks > 0 ? 'approach' : 'fetch';
      m.ramp = rampStart;
      return;
    }
  }
}

function release(m: Golem, reserved: Set<number>) {
  if (m.target !== null) reserved.delete(m.target);
  m.target = null;
}
