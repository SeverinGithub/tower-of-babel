import { GOLEM } from '../data/balance';
import { BLOCK_HEIGHT, rampPoint, rampRadius, towerDistance, turnToAngle } from './blueprint';
import { placeBlock } from './commands';
import { stairGoal, stairStart } from './stairs';
import type { Crate, Game, Golem } from './state';

/** Bewegt den Lehmling auf den Punkt zu. True, sobald er dort ist. */
function walk(m: Golem, x: number, z: number, dt: number, speed = GOLEM.speed) {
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

function pickCrate(g: Game, m: Golem): Crate | null {
  let best: Crate | null = null;
  let bestScore = Infinity;
  for (const c of g.machines) {
    if (c.kind !== 'crate') continue;
    const score = Math.hypot(c.x - m.x, c.z - m.z) + (c.bricks > 0 ? 0 : 1000);
    if (score < bestScore) { bestScore = score; best = c; }
  }
  return best;
}

export function updateGolem(g: Game, m: Golem, reserved: Set<number>, dt: number) {
  const { tower } = g;
  const { params } = tower.blueprint;
  const rampStart = stairStart(params);
  const rampGoal = stairGoal(params, tower.activeLayer);

  switch (m.phase) {
    case 'fetch': {
      if (tower.finished) return;
      const crate = pickCrate(g, m);
      if (!crate) return;
      // Kurz vor der Kiste anhalten, jeder an seiner eigenen Stelle
      const a = m.id * 2.4;
      if (!walkAround(g, m, crate.x + Math.cos(a) * 1.3, crate.z + Math.sin(a) * 1.3, dt)) return;
      m.timer += dt;
      const enough = crate.bricks >= GOLEM.carry || (crate.bricks > 0 && m.timer > GOLEM.patience);
      if (!enough) return;
      m.bricks = Math.min(GOLEM.carry, crate.bricks);
      crate.bricks -= m.bricks;
      m.timer = 0;
      m.ramp = rampStart;
      m.phase = 'approach';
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
      if (m.ramp >= rampGoal) { m.phase = 'search'; return; }
      const r = Math.max(0.6, rampRadius(params, m.ramp));
      m.ramp = Math.min(rampGoal, m.ramp + (GOLEM.speed * dt) / (Math.PI * 2 * r));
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
      if (m.timer < GOLEM.placeTime) return;
      m.timer = 0;
      if (m.target !== null && placeBlock(g, m.target, 'golem')) {
        m.bricks--;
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
      if (r < edge) {
        // Richtung Fluss springen, dort steht die Fabrik
        const a = Math.atan2(m.z - params.z + 0.5, m.x);
        walk(m, Math.cos(a) * (edge + 0.1), Math.sin(a) * (edge + 0.1) + params.z, dt, GOLEM.speed * 1.3);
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
