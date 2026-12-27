import { describe, expect, it } from 'vitest';
import { BLOCK_HEIGHT, generateBlueprint, rampPoint, TOWERS } from '../src/sim/blueprint';
import { execute, placeBlock, price } from '../src/sim/commands';
import { deserialize, serialize } from '../src/sim/save';
import { newGame, newMachine, type Game, type Mold } from '../src/sim/state';
import { step, TICK } from '../src/sim/step';
import { movePlayer } from '../src/sim/movement';
import type { MachineKind } from '../src/data/balance';

const run = (g: Game, seconds: number) => {
  for (let i = 0; i < seconds / TICK; i++) { step(g); g.events.length = 0; }
};
const add = (g: Game, kind: MachineKind, x: number, z: number) =>
  g.machines.push(newMachine(g.nextId++, kind, x, z, 0, 1));
const factory = (golems: number) => {
  const g = newGame();
  for (const x of [-4.8, 4.8]) add(g, 'mold', x, 24.5);
  add(g, 'hopper', -2, 27); add(g, 'hopper', 2, 27);
  add(g, 'crate', -2, 22); add(g, 'crate', 2, 22);
  add(g, 'fan', 0, 22);
  for (let i = 0; i < golems; i++) add(g, 'golem', i, 20);
  return g;
};
const fillLayers = (g: Game, n: number) => {
  for (let id = 0; id < g.tower.blueprint.layerStart[n]; id++) placeBlock(g, id, 'test');
  g.events.length = 0;
};

describe('Blaupause', () => {
  it('hat 4.857 Blöcke in 32 Schichten, der große Turm 44.521', () => {
    const b = generateBlueprint(TOWERS.alpha);
    expect([b.blocks.length, b.layers]).toEqual([4857, 32]);
    expect(generateBlueprint(TOWERS.gross).blocks.length).toBe(44521);
  });

  it('hat eine Rampe ohne Stufe höher als ein Block', () => {
    const g = newGame();
    fillLayers(g, 32);
    let prev = 0;
    for (let s = 0; s < 3.6; s += 0.002) {
      const p = rampPoint(TOWERS.alpha, s);
      const h = g.tower.surface(p.x, p.z);
      expect(Math.abs(h - prev)).toBeLessThanOrEqual(BLOCK_HEIGHT + 1e-6);
      prev = h;
    }
    expect(prev).toBeGreaterThan(16);
  });

  it('lässt sich vom Spieler bis fast zur Spitze begehen', () => {
    const g = newGame();
    fillLayers(g, 32);
    const p = g.players.p1;
    Object.assign(p, { x: 0, z: 15, y: 0 });
    let s = 0;
    for (let i = 0; i < 60 * 120 && s < 3.4; i++) {
      const t = rampPoint(TOWERS.alpha, s);
      if (Math.hypot(t.x - p.x, t.z - p.z) < 0.4) s += 0.01;
      p.yaw = Math.atan2(-(t.x - p.x), -(t.z - p.z));
      movePlayer(g, p, { forward: 1, right: 0, run: false, jump: false }, 1 / 60);
    }
    expect(p.y).toBeGreaterThan(15);
  });
});

describe('Handarbeit', () => {
  it('bringt vom Schöpfen bis zum Setzen das richtige Geld', () => {
    const g = newGame();
    const p = g.players.p1;
    const mold = g.machines[0] as Mold;
    p.z = 27; // am Ufer
    const cmd = (c: object) => execute(g, { playerId: 'p1', ...c } as never);
    for (let i = 0; i < 3; i++) expect(cmd({ type: 'scoop' })).toBe(true);
    expect(cmd({ type: 'scoop' })).toBe(false);
    expect(cmd({ type: 'fillMold', machineId: mold.id })).toBe(true);
    expect(cmd({ type: 'takeBricks', machineId: mold.id })).toBe(false);
    run(g, 20.1);
    expect(cmd({ type: 'takeBricks', machineId: mold.id })).toBe(true);
    expect(p.bricks).toBe(3);
    const spot = g.tower.nearestFree(0, 14)!;
    expect(cmd({ type: 'placeBlock', blockId: spot.id })).toBe(false); // zu weit weg
    Object.assign(p, { x: 0, z: 15 });
    expect(cmd({ type: 'placeBlock', blockId: spot.id })).toBe(true);
    expect(cmd({ type: 'placeBlock', blockId: spot.id })).toBe(false); // schon besetzt
    expect([g.shekel, p.bricks, g.tower.count]).toEqual([2, 2, 1]);
  });

  it('trocknet beim Anpusten dreimal so schnell', () => {
    const g = newGame();
    const mold = g.machines[1] as Mold;
    mold.clay = 3;
    execute(g, { type: 'blow', playerId: 'p1', machineId: mold.id });
    run(g, 5.5);
    expect(mold.bricks).toBe(3);
  });

  it('schiebt den Spieler nach oben, wenn unter ihm gebaut wird', () => {
    const g = newGame();
    const p = g.players.p1;
    Object.assign(p, { x: 5, z: 5, y: 0 });
    fillLayers(g, 3);
    movePlayer(g, p, { forward: 0, right: 0, run: false, jump: false }, 1 / 60);
    expect(p.y).toBeCloseTo(3 * BLOCK_HEIGHT);
  });
});

describe('Kaufen', () => {
  it('zieht den Preis ab, verteuert den nächsten Kauf und erstattet die Hälfte', () => {
    const g = newGame();
    g.shekel = 100;
    g.players.p1.z = 27;
    const build = (x: number, z: number) =>
      execute(g, { type: 'build', playerId: 'p1', kind: 'mold', x, z, rot: 0 });
    expect(build(0, 0)).toBe(false); // auf dem Turm
    expect(build(0, 40)).toBe(false); // im Wasser
    expect(build(0, 24.5)).toBe(false); // besetzt
    expect(build(4.8, 24.5)).toBe(true);
    expect(g.shekel).toBe(85);
    expect(price(g, 'mold')).toBe(17);
    execute(g, { type: 'remove', playerId: 'p1', machineId: g.machines.at(-1)!.id });
    expect(g.shekel).toBe(92);
  });
});

describe('Automatisierung', () => {
  it('setzt Blöcke ohne Spieler', () => {
    const g = factory(2);
    run(g, 180);
    expect(g.stats.placedByGolems).toBeGreaterThan(20);
    expect(g.stats.placedByHand).toBe(0);
  });

  it('schickt nie zwei Lehmlinge zum selben Platz', () => {
    const g = factory(12);
    for (let i = 0; i < 120 / TICK; i++) {
      step(g);
      const t = g.machines.flatMap((m) => (m.kind === 'golem' && m.target !== null ? [m.target] : []));
      expect(new Set(t).size).toBe(t.length);
    }
  });

  it('baut den ganzen Turm fertig, ohne hängen zu bleiben', () => {
    const g = factory(20);
    let last = 0;
    for (let min = 0; min < 600 && g.finishedAt === null; min++) {
      run(g, 60);
      if (min % 5 === 4) { expect(g.tower.count).toBeGreaterThan(last); last = g.tower.count; }
    }
    expect(g.tower.count).toBe(4857);
    console.log(`Turm mit 20 Lehmlingen fertig nach ${(g.finishedAt! / 60).toFixed(0)} Minuten`);
  });
});

describe('Spielstand', () => {
  it('ist nach Speichern und Laden derselbe und läuft gleich weiter', () => {
    const a = factory(5);
    run(a, 240);
    const b = deserialize(serialize(a));
    expect(serialize(b)).toBe(serialize(a));
    run(a, 60); run(b, 60);
    expect(serialize(b)).toBe(serialize(a));
  });
});
