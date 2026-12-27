import { CLAY, CRATE, HOPPER, MOLD } from '../data/balance';
import { CART } from '../data/buildings';
import { updateBelt } from './belts';
import { updateGolem } from './golems';
import { clayRoom, drySpeed, isStation, staffPosts, updatePower, updateStation } from './stations';
import type { Game, Mold, Station } from './state';
import { addBricks, bestKind, removeBricks } from './stock';

export { drySpeed };

export const TICK = 1 / 30;

const dist = (a: { x: number; z: number }, b: { x: number; z: number }) =>
  Math.hypot(a.x - b.x, a.z - b.z);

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
  for (const m of g.machines) {
    if (m.kind === 'golem' && m.target !== null) reserved.add(m.target);
    if (isStation(m)) for (const a of m.air) reserved.add(a.block);
  }

  // Was ein Spieler schiebt, bleibt vor ihm
  for (const p of Object.values(g.players)) {
    if (p.ride === null) continue;
    const m = g.machines.find((o) => o.id === p.ride);
    if (!m) { p.ride = null; continue; }
    const away = m.kind === 'litter' ? 0 : CART.reach;
    Object.assign(m, { x: p.x - Math.sin(p.yaw) * away, z: p.z - Math.cos(p.yaw) * away, rot: p.yaw });
  }
  if (Math.round(g.time / TICK) % 10 === 0) updatePower(g);
  const posted = staffPosts(g, dt);

  for (const m of g.machines) {
    if (m.kind === 'hopper') {
      m.timer += dt;
      if (m.timer < HOPPER.interval) continue;
      m.timer = 0;
      const to = g.machines.find((o): o is Mold | Station => dist(m, o) <= HOPPER.radius && o.kind !== 'clayPile' && clayRoom(o) > 0);
      if (to) to.clay += Math.min(CLAY.perMold, clayRoom(to));
    } else if (m.kind === 'crate') {
      m.timer += dt;
      if (m.timer < CRATE.interval) continue;
      m.timer = 0;
      if (m.bricks >= CRATE.capacity) continue;
      for (const o of g.machines) {
        const goods = o.kind === 'mold' ? o : o.kind === 'rack' || o.kind === 'press' ? o.out : null;
        if (!goods || goods.bricks === 0 || dist(m, o) > CRATE.radius) continue;
        removeBricks(goods, bestKind(goods));
        addBricks(m, 0);
        break;
      }
    } else if (m.kind === 'belt') {
      updateBelt(g, m, dt);
    } else if (m.kind === 'golem') {
      if (!posted.has(m)) updateGolem(g, m, reserved, dt);
    } else if (isStation(m)) {
      updateStation(g, m, dt, reserved);
    }
  }
}
