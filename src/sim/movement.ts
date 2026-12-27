import { FOOTPRINT, PLAYER, TREADMILL, WORLD } from '../data/balance';
import type { Game, Player } from './state';

export interface MoveInput { forward: number; right: number; run: boolean; jump: boolean }

const RING = Array.from({ length: 8 }, (_, i) => {
  const a = (i / 8) * Math.PI * 2;
  return [Math.cos(a) * PLAYER.radius, Math.sin(a) * PLAYER.radius] as const;
});

function collides(g: Game, x: number, z: number, y: number) {
  const from = y + PLAYER.stepUp, to = y + PLAYER.height;
  return RING.some(([ox, oz]) => g.tower.blocked(x + ox, z + oz, from, to));
}

function groundAt(g: Game, x: number, z: number, y: number) {
  let h = g.tower.ground(x, z, y, PLAYER.stepUp);
  for (const [ox, oz] of RING) h = Math.max(h, g.tower.ground(x + ox, z + oz, y, PLAYER.stepUp));
  return h;
}

export function movePlayer(g: Game, p: Player, input: MoveInput, dt: number) {
  const speed = (input.run ? PLAYER.run : PLAYER.walk) * (1 + PLAYER.speedPerLevel * g.upgrades.speed + TREADMILL.speedPerLevel * p.tempo.level);
  const len = Math.hypot(input.forward, input.right) || 1;
  const f = (input.forward / len) * speed * dt, r = (input.right / len) * speed * dt;
  const sin = Math.sin(p.yaw), cos = Math.cos(p.yaw);
  let nx = p.x - sin * f + cos * r;
  let nz = p.z - cos * f - sin * r;

  nx = Math.max(-WORLD.halfWidth, Math.min(WORLD.halfWidth, nx));
  nz = Math.max(WORLD.minZ, Math.min(WORLD.waterZ + 0.8, nz));
  if (p.y < 1) {
    for (const m of g.machines) {
      if (m.kind === 'golem' || m.kind === 'belt') continue;
      const min = FOOTPRINT[m.kind] + PLAYER.radius;
      const dx = nx - m.x, dz = nz - m.z, d = Math.hypot(dx, dz);
      if (d < min && d > 1e-4) { nx = m.x + (dx / d) * min; nz = m.z + (dz / d) * min; }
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
