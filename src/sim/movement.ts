import { PLAYER, TREADMILL, WORLD } from '../data/balance';
import { FLIGHT, LITTER, CART, REST, STATIONS, WALKWAY, isStationKind } from '../data/buildings';
import { GRID } from '../data/grid';
import { BLOCK_HEIGHT } from './blueprint';
import { blessing } from './monuments';
import { edgeDist, isMobile, halfSpan, sizeOf } from './grid';
import type { Game, Machine, Player } from './state';

export interface MoveInput { forward: number; right: number; run: boolean; jump: boolean }

const RING = Array.from({ length: 8 }, (_, i) => {
  const a = (i / 8) * Math.PI * 2;
  return [Math.cos(a) * PLAYER.radius, Math.sin(a) * PLAYER.radius] as const;
});

function collides(g: Game, x: number, z: number, y: number) {
  const from = y + PLAYER.stepUp, to = y + PLAYER.height;
  return RING.some(([ox, oz]) => g.tower.blocked(x + ox, z + oz, from, to));
}

/** Höhe einer Rampe oder eines Gerüsts an dieser Stelle, sonst 0. */
export function deckAt(m: Machine, x: number, z: number) {
  if (m.kind !== 'ramp' && m.kind !== 'scaffold' && m.kind !== 'wideScaffold') return 0;
  const dx = x - m.x, dz = z - m.z, sin = Math.sin(m.rot), cos = Math.cos(m.rot);
  const side = dx * cos - dz * sin, along = dx * sin + dz * cos, [w, d] = GRID[m.kind].size;
  if (Math.abs(side) > w / 2 + 1e-6 || Math.abs(along) > d / 2 + 1e-6) return 0;
  return m.kind === 'ramp' ? (along / d + 0.5) * BLOCK_HEIGHT : BLOCK_HEIGHT;
}

/** Lauftempo eines Spielers als Vielfaches des normalen. */
export function paceOf(g: Game, p: Player) {
  const ride = p.ride === null ? undefined : g.machines.find((m) => m.id === p.ride)?.kind;
  const walkway = p.y < 0.5 && g.machines.some((m) => m.kind === 'walkway' && edgeDist(m, p.x, p.z) === 0);
  return (1 + PLAYER.speedPerLevel * g.upgrades.speed + TREADMILL.speedPerLevel * p.tempo.level
    + (g.time < p.boost.tea ? REST.tea.speed : 0) + (g.time < p.boost.jar ? REST.jar.speed : 0))
    * (1 + blessing(g, 'procession')) * (walkway ? WALKWAY.speed : 1) * (ride === 'litter' ? LITTER.speed : ride === 'cart' ? CART.speed : 1);
}

function flyPlayer(p: Player, dt: number) {
  const f = p.fly!;
  f.t = Math.min(1, f.t + dt / FLIGHT.player);
  const [x, y, z] = f.from.map((v, i) => v + (f.to[i] - v) * f.t);
  Object.assign(p, { x, y: y + Math.sin(f.t * Math.PI) * 24, z, vy: 0, grounded: false });
  if (f.t === 1) { p.fly = null; p.y = f.to[1] + 0.05; }
}

function groundAt(g: Game, x: number, z: number, y: number) {
  let h = g.tower.ground(x, z, y, PLAYER.stepUp);
  if (y < BLOCK_HEIGHT + 1) for (const m of g.machines) {
    const top = deckAt(m, x, z);
    if (top > h && top <= y + PLAYER.stepUp) h = top;
  }
  for (const [ox, oz] of RING) h = Math.max(h, g.tower.ground(x + ox, z + oz, y, PLAYER.stepUp));
  return h;
}

/** Schiebt einen Spieler aus den Zellen einer Maschine, auf dem kürzesten Weg nach draußen. */
function pushOut(m: Machine, x: number, z: number): [number, number] {
  const dx = x - m.x, dz = z - m.z;
  if (isMobile(m.kind)) {
    const min = halfSpan(m.kind) + PLAYER.radius, d = Math.hypot(dx, dz);
    return d < min && d > 1e-4 ? [m.x + (dx / d) * min, m.z + (dz / d) * min] : [x, z];
  }
  const [w, d] = sizeOf(m), ox = Math.abs(dx) - w / 2, oz = Math.abs(dz) - d / 2;
  if (ox >= PLAYER.radius || oz >= PLAYER.radius) return [x, z];
  if (ox > 0 && oz > 0) {
    // An der Ecke rund herum
    const c = Math.hypot(ox, oz), k = PLAYER.radius / c;
    return c < PLAYER.radius ? [m.x + Math.sign(dx) * (w / 2 + ox * k), m.z + Math.sign(dz) * (d / 2 + oz * k)] : [x, z];
  }
  return ox > oz ? [m.x + (Math.sign(dx) || 1) * (w / 2 + PLAYER.radius), z] : [x, m.z + (Math.sign(dz) || 1) * (d / 2 + PLAYER.radius)];
}

export function movePlayer(g: Game, p: Player, input: MoveInput, dt: number) {
  if (p.fly) { flyPlayer(p, dt); return; }
  const speed = (input.run ? PLAYER.run : PLAYER.walk) * paceOf(g, p);
  const len = Math.hypot(input.forward, input.right) || 1;
  const f = (input.forward / len) * speed * dt, r = (input.right / len) * speed * dt;
  const sin = Math.sin(p.yaw), cos = Math.cos(p.yaw);
  let nx = p.x - sin * f + cos * r;
  let nz = p.z - cos * f - sin * r;

  nx = Math.max(-WORLD.halfWidth, Math.min(WORLD.halfWidth, nx));
  nz = Math.max(WORLD.minZ, Math.min(WORLD.waterZ + 0.8, nz));
  if (p.y < 1) {
    for (const m of g.machines) {
      if (m.kind === 'golem' || m.kind === 'belt' || m.id === p.ride || (isStationKind(m.kind) && STATIONS[m.kind].flat)) continue;
      [nx, nz] = pushOut(m, nx, nz);
    }
  }
  // Achsen einzeln prüfen, damit man an Wänden entlanggleitet
  if (!collides(g, nx, p.z, p.y)) p.x = nx;
  if (!collides(g, p.x, nz, p.y)) p.z = nz;

  // Ein Block wurde dort gesetzt, wo der Spieler steht: nach oben schieben
  if (collides(g, p.x, p.z, p.y)) {
    p.y = Math.max(...RING.map(([ox, oz]) => g.tower.surface(p.x + ox, p.z + oz)));
    p.vy = 0;
  }

  const ground = groundAt(g, p.x, p.z, p.y);
  if (input.jump && p.grounded) { p.vy = PLAYER.jump; p.grounded = false; }
  p.vy -= PLAYER.gravity * dt;
  p.y += p.vy * dt;
  if (p.y <= ground || (p.grounded && p.y - ground < PLAYER.stepUp)) {
    p.y = ground;
    p.vy = 0;
    p.grounded = true;
  } else {
    p.grounded = false;
  }
}
