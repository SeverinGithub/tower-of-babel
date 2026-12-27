import { GOLEM } from '../data/balance';
import { rampPoint } from './blueprint';
import { placeBlock } from './commands';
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
  const clear = g.tower.blueprint.params.baseRadius + 0.8;
  const r = Math.hypot(m.x, m.z);
  const dx = x - m.x, dz = z - m.z;
  const t = Math.max(0, Math.min(1, -(m.x * dx + m.z * dz) / (dx * dx + dz * dz || 1)));
  if (Math.hypot(m.x + dx * t, m.z + dz * t) >= clear - 0.3) return walk(m, x, z, dt);
  if (r < clear) { walk(m, (m.x / (r || 1)) * (clear + 0.1), (m.z / (r || 1)) * (clear + 0.1), dt); return false; }
  const side = Math.sign(m.x * z - m.z * x) || 1;
  const a = Math.atan2(m.z, m.x) + side * 0.15;
  walk(m, Math.cos(a) * (clear + 0.1), Math.sin(a) * (clear + 0.1), dt);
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
  const rampGoal = tower.activeLayer / params.layersPerTurn;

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
      m.ramp = 0;
      m.phase = 'approach';
      return;
    }
    case 'approach': {
      if (rampGoal === 0) { m.phase = 'search'; return; }
      const start = rampPoint(params, 0);
      const outside = params.baseRadius + 1;
      const atGate = Math.abs(m.x) < 0.6 && m.z > 0 && m.z <= outside + 0.1;
      if (!atGate && Math.hypot(m.x, m.z) >= params.baseRadius) {
        walkAround(g, m, 0, outside, dt);
        return;
      }
      if (walk(m, start.x, start.z, dt)) m.phase = 'climb';
      return;
    }
    case 'climb': {
      if (m.ramp >= rampGoal) { m.phase = 'search'; return; }
      const r = Math.max(0.6, params.baseRadius - params.terraceWidth * (m.ramp + 0.5));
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
      if (m.ramp < rampGoal && tower.surface(m.x, m.z) < tower.activeLayer * 0.6 - 1) {
        const p = rampPoint(params, m.ramp);
        if (m.ramp === 0) { m.phase = 'approach'; return; }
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
      const r = Math.hypot(m.x, m.z);
      const edge = params.baseRadius + 1;
      if (r < edge) {
        // Richtung Fluss springen, dort steht die Fabrik
        const a = Math.atan2(m.z + 0.5, m.x);
        walk(m, Math.cos(a) * (edge + 0.1), Math.sin(a) * (edge + 0.1), dt, GOLEM.speed * 1.3);
        return;
      }
      m.phase = m.bricks > 0 ? 'approach' : 'fetch';
      m.ramp = 0;
      return;
    }
  }
}

function release(m: Golem, reserved: Set<number>) {
  if (m.target !== null) reserved.delete(m.target);
  m.target = null;
}
