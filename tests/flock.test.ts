import { describe, expect, it } from 'vitest';
import { BIRD_AREA, Flocks, type Threat } from '../src/render/flock';

function seeded(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
const DT = 1 / 60;
const obstacles = [{ x: 0, z: 12, r: 1 }, { x: 8, z: 15, r: 0.8 }];
const grounded = (s: string) => s === 'idle' || s === 'peck' || s === 'walk';

describe('Vögel', () => {
  it('laufen und picken ungestört am Boden', () => {
    const f = new Flocks(3, 6, seeded(1)), seen = new Set<string>();
    const start = f.birds.map((b) => [b.x, b.z]);
    for (let i = 0; i < 15 / DT; i++) { f.update(DT, [], obstacles); for (const b of f.birds) seen.add(b.state); }
    expect(seen).toContain('walk');
    expect(seen).toContain('peck');
    expect(f.birds.some((b, i) => Math.hypot(b.x - start[i][0], b.z - start[i][1]) > 0.5)).toBe(true);
  });

  it('fliegen auf, wenn jemand zu nahe kommt, und landen woanders', () => {
    const f = new Flocks(1, 6, seeded(2)), b = f.birds[0];
    const threat: Threat = { x: b.x + 1, z: b.z, fly: 3, player: true };
    for (let i = 0; i < 3 / DT; i++) f.update(DT, [threat], []);
    for (const o of f.birds) { expect(grounded(o.state)).toBe(false); expect(o.y).toBeGreaterThan(3); }
    let landed = false;
    for (let i = 0; i < 60 / DT && !landed; i++) {
      f.update(DT, [threat], []);
      landed = f.birds.every((o) => grounded(o.state));
    }
    expect(landed).toBe(true);
    for (const o of f.birds) { expect(o.y).toBe(0); expect(Math.hypot(o.x - threat.x, o.z - threat.z)).toBeGreaterThan(threat.fly); }
  });

  it('springen nie und bleiben am Boden aus Wasser und Maschinen heraus', () => {
    for (const seed of [3, 4, 5]) {
      const f = new Flocks(3, 6, seeded(seed));
      const threat: Threat = { x: 0, z: 20, fly: 2.5, player: true };
      for (let i = 0; i < 300 / DT; i++) {
        const before = f.birds.map((b) => ({ x: b.x, y: b.y, z: b.z }));
        threat.x = Math.sin(i * DT * 0.15) * 25;
        threat.z = 12 + Math.cos(i * DT * 0.23) * 12;
        f.update(DT, [threat], i < 5 ? [] : obstacles);
        f.birds.forEach((b, k) => {
          const p = before[k];
          if (!(Math.hypot(b.x - p.x, b.y - p.y, b.z - p.z) < 0.25)) throw new Error(`Sprung bei ${b.state}`);
          // Vor dem Turm (Rand bei z = -16,8) bleibt auch in der Luft Abstand
          if (b.z < -16) throw new Error(`Vogel im Turm: ${b.z}`);
          if (grounded(b.state) && (b.z > BIRD_AREA.maxZ + 0.5 || Math.abs(b.x) > BIRD_AREA.maxX + 0.5)) throw new Error('außerhalb');
          if (b.state === 'walk' && i > 600 && b.alarm === null && obstacles.some((o) => Math.hypot(o.x - b.x, o.z - b.z) < o.r)) throw new Error('in einer Maschine');
        });
      }
    }
  });
});
