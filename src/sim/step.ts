import { CLAY, CRATE, FAN, HOPPER, MOLD } from '../data/balance';
import { updateBelt } from './belts';
import { updateGolem } from './golems';
import type { Fan, Game, Mold } from './state';

export const TICK = 1 / 30;

const dist = (a: { x: number; z: number }, b: { x: number; z: number }) =>
  Math.hypot(a.x - b.x, a.z - b.z);

/** Trockentempo einer Form: 1 = normal. */
export function drySpeed(g: Game, m: Mold) {
  let speed = 1;
  for (const f of g.machines) {
    if (f.kind === 'fan' && dist(f as Fan, m) <= FAN.radius) speed += FAN.bonus;
  }
  if (Object.values(g.players).some((p) => p.blowing === m.id)) speed *= MOLD.blowFactor;
  return speed;
}

/** Ein fester Zeitschritt der ganzen Simulation. */
export function step(g: Game, dt = TICK) {
  g.time += dt;
  if (g.star && g.time > g.star.until) g.star = null;
  while (g.recent.length && g.recent[0] < g.time - 60) g.recent.shift();

  const molds = g.machines.filter((m): m is Mold => m.kind === 'mold');
  for (const m of molds) {
    if (m.clay < CLAY.perMold) continue;
    m.dry += (dt * drySpeed(g, m)) / MOLD.dryTime;
    if (m.dry < 1) continue;
    m.clay = 0;
    m.dry = 0;
    m.bricks = MOLD.bricks;
    for (const p of Object.values(g.players)) {
      if (p.blowing === m.id) { p.blowing = null; g.stats.blown++; }
    }
    g.events.push({ type: 'moldReady', x: m.x, z: m.z });
  }

  const reserved = new Set<number>();
  for (const m of g.machines) if (m.kind === 'golem' && m.target !== null) reserved.add(m.target);

  for (const m of g.machines) {
    if (m.kind === 'hopper') {
      m.timer += dt;
      if (m.timer < HOPPER.interval) continue;
      m.timer = 0;
      const mold = molds.find((o) => o.bricks === 0 && o.clay < CLAY.perMold && dist(m, o) <= HOPPER.radius);
      if (mold) mold.clay = CLAY.perMold;
    } else if (m.kind === 'crate') {
      m.timer += dt;
      if (m.timer < CRATE.interval) continue;
      m.timer = 0;
      const mold = molds.find((o) => o.bricks > 0 && dist(m, o) <= CRATE.radius);
      if (mold && m.bricks < CRATE.capacity) { mold.bricks--; m.bricks++; }
    } else if (m.kind === 'belt') {
      updateBelt(g, m, dt);
    } else if (m.kind === 'golem') {
      updateGolem(g, m, reserved, dt);
    }
  }
}
