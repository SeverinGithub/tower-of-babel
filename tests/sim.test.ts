import { describe, expect, it } from 'vitest';
import { BLOCK_HEIGHT, generateBlueprint, rampPoint, TOWER, towerDistance } from '../src/sim/blueprint';
import { carryLimit, execute, placeBlock, price } from '../src/sim/commands';
import { deserialize, serialize } from '../src/sim/save';
import { computeAim } from '../src/input/aim';
import { newGame, newMachine, newPlayer, type Belt, type Crate, type Game, type Golem, type Mold } from '../src/sim/state';
import { beltEnd, beltLength, beltStart, drawBelt, jamStart, updateBelt } from '../src/sim/belts';
import { step, TICK } from '../src/sim/step';
import { movePlayer } from '../src/sim/movement';
import { stairGoal, stairStart } from '../src/sim/stairs';
import { BELT, BENCH_SPOT, CLAY, FOOTPRINT, MOLD, PLAYER, TRAINING, TREADMILL, TREADMILL_SPOT, type MachineKind } from '../src/data/balance';
import { updateLift, xpForNext } from '../src/sim/training';
import { tempoXpForNext, updateRun } from '../src/sim/treadmill';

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

/** Läuft mit dem Spieler die Treppe hinauf bis zur Umdrehung `goal`. */
const climb = (g: Game, goal: number) => {
  const p = g.players.p1, from = rampPoint(TOWER, stairStart(TOWER) - 0.01);
  Object.assign(p, { ...from, y: 0, vy: 0, grounded: true });
  let s = stairStart(TOWER);
  for (let i = 0; i < 60 * 900 && s < goal; i++) {
    const to = rampPoint(TOWER, s);
    if (Math.hypot(to.x - p.x, to.z - p.z) < 0.5) s += 0.004;
    p.yaw = Math.atan2(-(to.x - p.x), -(to.z - p.z));
    movePlayer(g, p, { forward: 1, right: 0, run: false, jump: false }, 1 / 60);
  }
  return p;
};

describe('Blaupause', () => {
  it('hat 23.034 Quader in 63 Schichten', () => {
    const b = generateBlueprint(TOWER);
    expect([b.blocks.length, b.layers, b.layers * BLOCK_HEIGHT]).toEqual([23034, 63, 157.5]);
  });

  it('ruht überall auf der Schicht darunter', () => {
    const { blocks } = generateBlueprint(TOWER);
    const taken = new Set(blocks.map((b) => `${b.layer}/${b.slot}`));
    expect(blocks.filter((b) => b.layer > 0 && !taken.has(`${b.layer - 1}/${b.slot}`))).toEqual([]);
  });

  it('hat eine Treppe, die nie höher als ein Tritt steigt', () => {
    const g = newGame();
    fillLayers(g, 63);
    let prev = 0;
    for (let s = stairStart(TOWER); s < stairGoal(TOWER, 63); s += 0.0005) {
      const p = rampPoint(TOWER, s);
      const h = g.tower.surface(p.x, p.z);
      expect(h - prev).toBeGreaterThanOrEqual(-1e-6);
      expect(h - prev).toBeLessThanOrEqual(PLAYER.stepUp);
      prev = h;
    }
    expect(prev).toBeCloseTo(157.5);
  });

  it('bringt den Spieler zu Fuß auf jede aktive Schicht', () => {
    for (const layers of [1, 2, 5, 9, 10, 23, 40, 62]) {
      const g = newGame();
      fillLayers(g, layers);
      const p = climb(g, stairGoal(TOWER, layers));
      expect(p.y).toBeCloseTo(layers * BLOCK_HEIGHT);
      // Vom Absatz nach innen auf die Baustelle, ohne herunterzufallen
      p.yaw = Math.atan2(p.x, p.z - TOWER.z);
      for (let i = 0; i < 60; i++) movePlayer(g, p, { forward: 1, right: 0, run: false, jump: false }, 1 / 60);
      expect(p.y).toBeCloseTo(layers * BLOCK_HEIGHT);
      expect(g.tower.nearestFree(p.x, p.z, PLAYER.reach)).not.toBeNull();
    }
  });
});

describe('Handarbeit', () => {
  it('bringt vom Schöpfen bis zum Setzen das richtige Geld', () => {
    const g = newGame();
    const p = g.players.p1;
    const mold = g.machines[0] as Mold;
    p.z = 27; // am Ufer
    p.training.level = 2; // zwei Ziegel tragen können, egal wie stark man anfängt
    const cmd = (c: object) => execute(g, { playerId: 'p1', ...c } as never);
    const second = g.machines[1] as Mold;
    for (let i = 0; i < 2; i++) expect(cmd({ type: 'scoop' })).toBe(true);
    expect([cmd({ type: 'scoop' }), p.clay]).toEqual([false, 1200]);
    expect(cmd({ type: 'fillMold', machineId: mold.id })).toBe(true);
    expect([p.clay, mold.clay]).toEqual([600, 600]);
    expect(cmd({ type: 'fillMold', machineId: mold.id })).toBe(false); // voll
    expect(cmd({ type: 'fillMold', machineId: second.id })).toBe(true);
    expect(cmd({ type: 'takeBricks', machineId: mold.id })).toBe(false);
    run(g, 20.1);
    expect(cmd({ type: 'takeBricks', machineId: mold.id })).toBe(true);
    expect(p.bricks).toBe(1);
    expect(cmd({ type: 'takeBricks', machineId: second.id })).toBe(true);
    const spot = g.tower.nearestFree(0, -40)!;
    expect(cmd({ type: 'placeBlock', blockId: spot.id })).toBe(false); // zu weit weg
    Object.assign(p, { x: spot.x, z: spot.z + 4 });
    expect(cmd({ type: 'placeBlock', blockId: spot.id })).toBe(true);
    expect(cmd({ type: 'placeBlock', blockId: spot.id })).toBe(false); // schon besetzt
    expect([g.shekel, p.bricks, g.tower.count]).toEqual([4, 1, 1]);
  });

  it('beginnt mit neun Formen, von denen man jede einzeln ansehen kann', () => {
    const g = newGame(), p = g.players.p1, molds = g.machines.filter((m) => m.kind === 'mold');
    expect(molds.length).toBe(9);
    const eye = { x: 0, y: 1.6, z: 20.3 };
    for (const m of molds) {
      const d = { x: m.x - eye.x, y: 0.3 - eye.y, z: m.z - eye.z }, l = Math.hypot(d.x, d.y, d.z);
      if (l < PLAYER.reach) expect(computeAim(g, p, eye, { x: d.x / l, y: d.y / l, z: d.z / l }).machine).toBe(m);
    }
  });

  it('fasst mit dem großen Eimer 6 kg, genug für alle neun Formen', () => {
    const g = newGame(), p = g.players.p1;
    g.shekel = 40;
    p.z = 27;
    expect(execute(g, { type: 'buyUpgrade', playerId: 'p1', kind: 'bowl' })).toBe(true);
    while (execute(g, { type: 'scoop', playerId: 'p1' }));
    expect(p.clay).toBe(6000);
    p.z = 24.5;
    for (const m of g.machines) if (m.kind === 'mold') expect(execute(g, { type: 'fillMold', playerId: 'p1', machineId: m.id })).toBe(true);
    expect(p.clay).toBe(600);
  });

  it('lässt den Spieler zwischen den Formen zum Fluss durch', () => {
    const g = newGame(), p = g.players.p1;
    Object.assign(p, { x: 1.25, z: 20, yaw: Math.PI });
    for (let i = 0; i < 180; i++) movePlayer(g, p, { forward: 1, right: 0, run: false, jump: false }, 1 / 60);
    expect(p.z).toBeGreaterThan(29);
  });

  it('trocknet beim Anpusten dreimal so schnell', () => {
    const g = newGame();
    const mold = g.machines[1] as Mold;
    mold.clay = CLAY.perMold;
    execute(g, { type: 'blow', playerId: 'p1', machineId: mold.id });
    run(g, 5.5);
    expect(mold.bricks).toBe(MOLD.bricks);
  });

  it('schiebt den Spieler nach oben, wenn unter ihm gebaut wird', () => {
    const g = newGame();
    const p = g.players.p1;
    Object.assign(p, { x: 5, z: TOWER.z + 5, y: 0 });
    fillLayers(g, 3);
    movePlayer(g, p, { forward: 0, right: 0, run: false, jump: false }, 1 / 60);
    expect(p.y).toBeCloseTo(3 * BLOCK_HEIGHT);
  });

  it('kommt mit einem Sprung aus einer Baulücke heraus', () => {
    const g = newGame();
    const p = g.players.p1;
    fillLayers(g, 2);
    const { blocks, layerStart } = g.tower.blueprint;
    const layer = blocks.slice(layerStart[2], layerStart[3]);
    for (const b of layer) if (b.x !== 0 || b.z !== TOWER.z) placeBlock(g, b.id, 'test');
    Object.assign(p, { x: 0, z: TOWER.z, y: 2 * BLOCK_HEIGHT, yaw: 0 });
    for (let i = 0; i < 90; i++) movePlayer(g, p, { forward: 1, right: 0, run: false, jump: i === 5 }, 1 / 60);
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
    expect(build(0, TOWER.z)).toBe(false); // auf dem Turm
    expect(build(0, 40)).toBe(false); // im Wasser
    expect(build(0, 24.5)).toBe(false); // besetzt
    expect(build(-5, 24.5)).toBe(true);
    expect(g.shekel).toBe(95);
    for (const z of [22, 19.5, 27]) expect(build(-5, z)).toBe(true);
    expect([g.shekel, price(g, 'mold')]).toEqual([79, 6]);
    execute(g, { type: 'remove', playerId: 'p1', machineId: g.machines.at(-1)!.id });
    expect(g.shekel).toBe(82);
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
    expect(g.tower.count).toBe(23034);
    console.log(`Turm mit 20 Lehmlingen fertig nach ${(g.finishedAt! / 60).toFixed(0)} Minuten`);
  }, 60_000); // simuliert mehrere Stunden, auf langsamen Rechnern dauert das
});

describe('Hantelbank', () => {
  const gym = () => {
    const g = newGame();
    const p = g.players.p1;
    add(g, 'bench', 6, 20);
    const machineId = g.machines.at(-1)!.id;
    Object.assign(p, { x: 6, z: 22 });
    return { g, p, machineId, start: () => execute(g, { type: 'startTraining', playerId: 'p1', machineId }) };
  };
  /** Ein Zug mit der Nadel im Abstand `off` zur Mitte. */
  const pull = (g: Game, off: number) => {
    const p = g.players.p1;
    return execute(g, { type: 'lift', playerId: 'p1', pos: p.lift!.target + off });
  };

  it('gibt mit wachsender Combo mehr XP und setzt sie bei einem Fehler zurück', () => {
    const { g, p, start } = gym();
    expect(start()).toBe(true);
    pull(g, 0); pull(g, 0); pull(g, 0.07);
    expect(p.lift!.combo).toBe(3);
    expect(p.training.xp).toBe(13 + 14 + 8);
    pull(g, 0.2);
    expect([p.lift!.combo, p.training.xp]).toEqual([0, 35]);
  });

  it('lässt den nächsten Zug sofort zu, mit neuem Feld und laufender Nadel', () => {
    const { g, p, start } = gym();
    start();
    for (const off of [0, 0.2, 0]) {
      const { target } = p.lift!;
      expect(pull(g, off)).toBe(true);
      expect(p.lift!.target).not.toBe(target);
      const { pos } = p.lift!;
      updateLift(p, 0.01);
      expect(p.lift!.pos).not.toBe(pos);
    }
  });

  it('hält die Nadel auf der Leiste', () => {
    const { p, start } = gym();
    start();
    for (let i = 0; i < 600; i++) {
      updateLift(p, 0.1);
      expect(p.lift!.pos).toBeGreaterThanOrEqual(0);
      expect(p.lift!.pos).toBeLessThanOrEqual(1);
    }
  });

  it('lässt pro Stufe einen Ziegel mehr tragen und hört bei der letzten auf', () => {
    const { g, p, start } = gym();
    start();
    p.training.xp = xpForNext(0) - 1;
    pull(g, 0);
    expect([p.training.level, carryLimit(g, p)]).toEqual([1, PLAYER.carry + 1]);
    p.training = { level: TRAINING.maxLevel - 1, xp: xpForNext(TRAINING.maxLevel - 1) - 1 };
    pull(g, 0);
    expect([p.training.level, p.lift]).toEqual([TRAINING.maxLevel, null]);
    expect(start()).toBe(false);
  });

  it('steht von Anfang an fest da und ist nicht zu kaufen', () => {
    const g = newGame(), p = g.players.p1, bench = g.machines.find((m) => m.kind === 'bench')!;
    g.shekel = 10_000;
    Object.assign(p, { x: BENCH_SPOT.x, z: BENCH_SPOT.z - 2 });
    expect(price(g, 'bench')).toBe(null);
    expect(execute(g, { type: 'build', playerId: 'p1', kind: 'bench', x: -12, z: 20, rot: 0 })).toBe(false);
    expect(execute(g, { type: 'remove', playerId: 'p1', machineId: bench.id })).toBe(false);
    const aim = computeAim(g, p, { x: p.x, y: 0.7, z: p.z }, { x: 0, y: 0, z: 1 });
    expect([aim.machine, aim.info]).toEqual([bench, 'Kraft 0 von 10']);
    expect(execute(g, aim.command!)).toBe(true);
  });

  it('beendet das Training, wenn die Bank abgerissen wird, und hat nur Platz für einen', () => {
    const { g, p, machineId, start } = gym();
    g.players.p2 = { ...newPlayer('p2'), x: 6, z: 22 };
    start();
    expect(execute(g, { type: 'startTraining', playerId: 'p2', machineId })).toBe(false);
    execute(g, { type: 'remove', playerId: 'p2', machineId });
    expect(p.lift).toBe(null);
  });
});

describe('Laufband', () => {
  const gym = () => {
    const g = newGame(), p = g.players.p1, mill = g.machines.find((m) => m.kind === 'treadmill')!;
    Object.assign(p, { x: mill.x, z: mill.z - 2 });
    return { g, p, mill, start: (playerId = 'p1') => execute(g, { type: 'startTraining', playerId, machineId: mill.id }) };
  };
  /** Tippt `rate`-mal pro Sekunde. */
  const tap = (g: Game, rate: number, seconds: number) => {
    const p = g.players.p1;
    for (let i = 0; i < rate * seconds; i++) {
      updateRun(p, 1 / rate);
      execute(g, { type: 'stride', playerId: 'p1', speed: p.run!.speed });
    }
  };

  it('steht fest neben der Hantelbank und lässt sich ansehen und betreten', () => {
    const { g, p, mill } = gym();
    g.shekel = 10_000;
    expect(Math.hypot(mill.x - BENCH_SPOT.x, mill.z - BENCH_SPOT.z)).toBeLessThan(3);
    expect(price(g, 'treadmill')).toBe(null);
    expect(execute(g, { type: 'remove', playerId: 'p1', machineId: mill.id })).toBe(false);
    const aim = computeAim(g, p, { x: p.x, y: 0.7, z: p.z }, { x: 0, y: 0, z: 1 });
    expect([aim.machine, aim.info]).toEqual([mill, 'Tempo 0 von 10']);
    expect(execute(g, aim.command!)).toBe(true);
  });

  it('wird durch Tippen schneller, bremst ohne Schritte und gibt schnell mehr XP', () => {
    const { g, p, start } = gym();
    start();
    tap(g, 2, 3);
    expect(p.run!.speed).toBeLessThan(TREADMILL.fast);
    expect(p.tempo.xp).toBe(6);
    tap(g, 8, 4);
    expect(p.run!.speed).toBeGreaterThan(TREADMILL.fast);
    expect(p.run!.speed).toBeLessThanOrEqual(TREADMILL.maxSpeed);
    const { xp } = p.tempo, level = p.tempo.level;
    execute(g, { type: 'stride', playerId: 'p1', speed: p.run!.speed });
    expect([p.tempo.level, p.tempo.xp]).toEqual([level, xp + 2]);
    updateRun(p, 10);
    expect(p.run!.speed).toBeLessThan(0.01);
  });

  it('macht pro Stufe schneller und hört bei der letzten auf', () => {
    const { g, p, start } = gym();
    const walk = () => {
      Object.assign(p, { x: 30, z: 20, yaw: 0 });
      movePlayer(g, p, { forward: 1, right: 0, run: false, jump: false }, 0.1);
      return 20 - p.z;
    };
    const before = walk();
    p.tempo.level = 5;
    expect(walk() / before).toBeCloseTo(1 + 5 * TREADMILL.speedPerLevel);
    Object.assign(p, { x: TREADMILL_SPOT.x, z: TREADMILL_SPOT.z - 2 });
    p.tempo = { level: TREADMILL.maxLevel - 1, xp: tempoXpForNext(TREADMILL.maxLevel - 1) - 1 };
    start();
    execute(g, { type: 'stride', playerId: 'p1', speed: 0 });
    expect([p.tempo.level, p.run]).toEqual([TREADMILL.maxLevel, null]);
    expect(start()).toBe(false);
  });

  it('hat nur Platz für einen und lässt absteigen', () => {
    const { g, p, start } = gym();
    g.players.p2 = { ...newPlayer('p2'), x: p.x, z: p.z };
    start();
    expect(start('p2')).toBe(false);
    expect(execute(g, { type: 'stopTraining', playerId: 'p1' })).toBe(true);
    expect(p.run).toBe(null);
    expect(start('p2')).toBe(true);
  });
});

/** Zieht ein Band über die Wegpunkte, wie ein Spieler, der nebenher läuft. */
const layBelt = (g: Game, way: { x: number; z: number }[], from: Belt | null = null) => {
  const p = g.players.p1, first = from ? beltEnd(from) : { ...way[0], y: g.tower.surface(way[0].x, way[0].z) };
  const start = beltStart(g, first);
  if (!start) return null;
  for (const to of way) for (let i = 0; i < 60; i++) drawBelt(g, start.path, start.from, to, 1000);
  const points: number[] = [], n = start.path.length;
  for (let i = 0; i < n; i += 3) points.push(start.path[i], start.path[i + 2]);
  Object.assign(p, { x: start.path[n - 3], y: start.path[n - 2], z: start.path[n - 1] });
  if (!execute(g, { type: 'layBelt', playerId: 'p1', from: start.from?.id ?? null, points })) return null;
  return start.from ?? (g.machines.at(-1) as Belt);
};
const crateWith = (g: Game, x: number, z: number, bricks: number) => {
  add(g, 'crate', x, z);
  return Object.assign(g.machines.at(-1) as Crate, { bricks });
};
/** Strecke von der Kiste zur Treppe und auf ihr bis Umdrehung `to`. */
const upTheRamp = (to: number) => {
  const way = [{ x: 14, z: 6 }, { x: 34, z: -16 }, { x: 34, z: -27 }];
  for (let s = stairStart(TOWER) + 0.004; s <= to; s += 0.004) way.push(rampPoint(TOWER, s));
  return way;
};

describe('Förderbänder', () => {
  it('bringen Ziegel von Kiste zu Kiste und verlieren keinen', () => {
    const g = newGame();
    g.shekel = 100;
    const a = crateWith(g, 20, 10, 40), b = crateWith(g, 20, 27, 0);
    const belt = layBelt(g, [{ x: 20, z: 11.6 }, { x: 20, z: 25.4 }])!;
    expect(beltLength(belt)).toBe(13);
    expect(g.shekel).toBe(100 - 13 * 3);
    for (let i = 0; i < 40 / TICK; i++) {
      step(g);
      expect(a.bricks + b.bricks + belt.items.length).toBe(40);
      for (let k = 1; k < belt.items.length; k++) expect(belt.items[k - 1] - belt.items[k]).toBeGreaterThanOrEqual(BELT.gap - 1e-9);
    }
    expect([a.bricks, b.bricks, belt.items.length]).toEqual([0, 40, 0]);
  });

  it('stauen sich am Ende und laufen nach dem Verlängern weiter', () => {
    const g = newGame();
    g.shekel = 500;
    crateWith(g, 20, 10, 60);
    const belt = layBelt(g, [{ x: 20, z: 11.6 }, { x: 20, z: 22 }])!, length = beltLength(belt);
    run(g, 20);
    expect([belt.items[0], jamStart(belt) < 1]).toEqual([length, true]);
    expect(layBelt(g, [{ x: 28, z: 24 }], belt)).toBe(belt);
    expect(beltLength(belt)).toBeGreaterThan(length + 5);
    step(g);
    expect(jamStart(belt)).toBe(beltLength(belt));
  });

  it('lassen sich nur mit genug Geld und nicht durch Maschinen oder den Turm legen', () => {
    const g = newGame();
    g.shekel = 10;
    expect(layBelt(g, [{ x: 20, z: 12 }, { x: 20, z: 25 }])).toBe(null);
    g.shekel = 1000;
    const points = (x: number, z: number, n: number) => Array.from({ length: n * 2 }, (_, i) => (i % 2 ? z + (i - 1) / 2 : x));
    Object.assign(g.players.p1, { x: 0, z: 22 });
    const lay = (pts: number[]) => execute(g, { type: 'layBelt', playerId: 'p1', from: null, points: pts });
    expect(lay(points(0, 18, 8))).toBe(false); // durch die Form bei z = 24,5
    expect(lay([5, 18, 5, 25])).toBe(false); // Punkte zu weit auseinander
    fillLayers(g, 2);
    g.shekel = 1000;
    Object.assign(g.players.p1, { x: 0, z: -36 });
    expect(lay(points(0, -40, 4))).toBe(false); // im Turm
    expect(g.shekel).toBe(1000);
  });

  it('lassen Spieler Ziegel nehmen und das Ende abschneiden', () => {
    const g = newGame(), p = g.players.p1;
    g.shekel = 300;
    crateWith(g, 20, 10, 60);
    const belt = layBelt(g, [{ x: 20, z: 11.6 }, { x: 20, z: 26 }])!;
    run(g, 20);
    const before = belt.items.length;
    expect(execute(g, { type: 'takeBricks', playerId: 'p1', machineId: belt.id })).toBe(true);
    expect([p.bricks, belt.items.length]).toEqual([PLAYER.carry, before - PLAYER.carry]);
    const money = g.shekel, length = beltLength(belt);
    expect(execute(g, { type: 'cutBelt', playerId: 'p1', machineId: belt.id, at: length - 4 })).toBe(true);
    expect([beltLength(belt), g.shekel]).toEqual([length - 4, money + 6]);
    expect(belt.items[0]).toBeLessThanOrEqual(length - 4);
    Object.assign(p, { z: 12 });
    execute(g, { type: 'cutBelt', playerId: 'p1', machineId: belt.id, at: 0 });
    expect(g.machines.includes(belt)).toBe(false);
  });

  it('führen die Treppe hinauf, und Lehmlinge bleiben oben und bauen von dort', () => {
    const g = newGame();
    fillLayers(g, 4);
    g.shekel = 100_000;
    const goal = stairGoal(TOWER, 4), crate = crateWith(g, 14, 8, 60);
    const belt = layBelt(g, upTheRamp(goal))!;
    expect(belt).not.toBe(null);
    const end = beltEnd(belt);
    expect(end.y).toBeGreaterThan(3 * BLOCK_HEIGHT);
    for (let i = 3; i < belt.path.length; i += 3) expect(Math.abs(belt.path[i + 1] - belt.path[i - 2])).toBeLessThanOrEqual(BELT.maxStep);
    for (let i = 0; i < 6; i++) add(g, 'golem', i, 20);
    const golems = g.machines.filter((m): m is Golem => m.kind === 'golem');
    let count = g.tower.count, up = 0;
    for (let s = 0; s < 420; s++) {
      crate.bricks = 60;
      run(g, 1);
      if (s === 240) count = g.tower.count;
      if (s > 240) up += golems.filter((m) => towerDistance(TOWER, m.x, m.z) < TOWER.baseRadius).length / 180 / 6;
    }
    expect(up).toBeGreaterThan(0.9);
    expect(g.tower.count - count).toBeGreaterThan(60);
  });

  it('bleiben auch mit tausenden Ziegeln schnell', () => {
    const b = Object.assign(newMachine(1, 'belt', 0, 0, 0, 0) as Belt, {
      path: Array.from({ length: 1500 * 3 }, (_, i) => (i % 3 === 2 ? i / 3 : 0)),
      items: Array.from({ length: 3000 }, (_, i) => 1499 - i * 0.49),
    });
    const g = newGame(), start = performance.now();
    for (let i = 0; i < 300; i++) updateBelt(g, b, TICK);
    expect((performance.now() - start) / 300).toBeLessThan(2);
  });
});

describe('Spielstand', () => {
  it('ergänzt in Version 3 die trainierte Kraft', () => {
    const old = JSON.parse(serialize(newGame()));
    old.version = 3;
    old.players.p1.bricks = 2;
    delete old.players.p1.training;
    delete old.players.p1.lift;
    const { p1 } = deserialize(JSON.stringify(old)).players;
    expect([p1.training, p1.lift, p1.bricks]).toEqual([{ level: 0, xp: 0 }, null, 2]);
  });

  it('stellt in Version 5 die feste Hantelbank dazu, auch wenn ihr Platz verbaut ist', () => {
    for (const blocked of [false, true]) {
      const a = newGame();
      a.machines = a.machines.filter((m) => m.kind !== 'bench');
      a.machines.push(newMachine(a.nextId++, 'bench', 6, 20, 0, 75));
      if (blocked) add(a, 'crate', BENCH_SPOT.x, BENCH_SPOT.z);
      const g = deserialize(JSON.stringify({ ...JSON.parse(serialize(a)), version: 5 }));
      const benches = g.machines.filter((m) => m.kind === 'bench'), fixed = benches[1];
      expect(benches.map((m) => m.paid)).toEqual([75, 0]);
      expect(fixed.x === BENCH_SPOT.x && fixed.z === BENCH_SPOT.z).toBe(!blocked);
      for (const m of g.machines) {
        if (m !== fixed) expect(Math.hypot(m.x - fixed.x, m.z - fixed.z)).toBeGreaterThanOrEqual(FOOTPRINT[m.kind] + FOOTPRINT.bench);
      }
      expect(new Set(g.machines.map((m) => m.id)).size).toBe(g.machines.length);
      expect(deserialize(serialize(g)).machines.length).toBe(g.machines.length);
    }
  });

  it('rückt in Version 6 die feste Hantelbank auf die andere Seite', () => {
    const a = newGame(), bench = a.machines.find((m) => m.kind === 'bench')!;
    bench.x = -5.8;
    const g = deserialize(JSON.stringify({ ...JSON.parse(serialize(a)), version: 6 }));
    expect(g.machines.filter((m) => m.kind === 'bench').map((m) => [m.id, m.x, m.z])).toEqual([[bench.id, BENCH_SPOT.x, BENCH_SPOT.z]]);
    expect(new Set(g.machines.map((m) => m.id)).size).toBe(g.machines.length);
  });

  it('stellt in Version 7 das Laufband dazu, auch wenn sein Platz verbaut ist', () => {
    for (const blocked of [false, true]) {
      const a = newGame();
      a.machines = a.machines.filter((m) => m.kind !== 'treadmill');
      if (blocked) add(a, 'crate', TREADMILL_SPOT.x, TREADMILL_SPOT.z);
      const old = JSON.parse(serialize(a));
      old.version = 7;
      delete old.players.p1.tempo;
      delete old.players.p1.run;
      const g = deserialize(JSON.stringify(old)), mills = g.machines.filter((m) => m.kind === 'treadmill');
      expect(mills.length).toBe(1);
      expect(mills[0].x === TREADMILL_SPOT.x && mills[0].z === TREADMILL_SPOT.z).toBe(!blocked);
      for (const m of g.machines) {
        if (m !== mills[0]) expect(Math.hypot(m.x - mills[0].x, m.z - mills[0].z)).toBeGreaterThanOrEqual(FOOTPRINT[m.kind] + FOOTPRINT.treadmill);
      }
      expect(g.machines.find((m) => m.kind === 'bench')).toEqual(a.machines.find((m) => m.kind === 'bench'));
      expect([g.players.p1.tempo, g.players.p1.run]).toEqual([{ level: 0, xp: 0 }, null]);
      expect(new Set(g.machines.map((m) => m.id)).size).toBe(g.machines.length);
    }
  });

  it('macht in Version 8 aus jeder Form drei und rechnet Lehm in Gramm um', () => {
    const a = newGame();
    a.machines = a.machines.filter((m) => m.kind !== 'mold');
    for (const x of [-2.4, 0, 2.4]) a.machines.push(newMachine(a.nextId++, 'mold', x, 24.5, 0, x ? 0 : 17));
    const [full, ready, part] = a.machines.filter((m): m is Mold => m.kind === 'mold');
    Object.assign(full, { clay: 3, dry: 0.5 });
    ready.bricks = 2;
    part.clay = 1;
    a.players.p1.clay = 3;
    const old = { ...JSON.parse(serialize(a)), version: 8 };
    for (const k of ['kinds', 'gold', 'pep']) delete old[k]; // Diese Fassung kannte die Gebäude noch nicht
    const g = deserialize(JSON.stringify(old));
    const molds = g.machines.filter((m): m is Mold => m.kind === 'mold');
    const sum = (f: (m: Mold) => number) => molds.reduce((n, m) => n + f(m), 0);
    expect([molds.length, sum((m) => m.clay), sum((m) => m.bricks), sum((m) => m.paid)]).toEqual([9, 4 * 600, 2, 17]);
    expect(molds.filter((m) => m.dry === 0.5 && m.clay === 600).length).toBe(3);
    expect(g.players.p1.clay).toBe(1200);
    molds.forEach((m, i) => molds.slice(i + 1).forEach((o) => expect(Math.hypot(m.x - o.x, m.z - o.z)).toBeGreaterThanOrEqual(2 * FOOTPRINT.mold)));
    expect(serialize(deserialize(serialize(g)))).toBe(serialize(g));
  });

  it('ist nach Speichern und Laden derselbe und läuft gleich weiter', () => {
    const a = factory(5);
    a.shekel = 300;
    layBelt(a, [{ x: 4, z: 21.6 }, { x: 14, z: 20 }]);
    run(a, 240);
    const b = deserialize(serialize(a));
    expect(serialize(b)).toBe(serialize(a));
    run(a, 60); run(b, 60);
    expect(serialize(b)).toBe(serialize(a));
  });

  it('übernimmt Stände aus der Alpha mit gleich vielen Blöcken', () => {
    const old = JSON.parse(serialize(factory(2)));
    Object.assign(old, { version: 1, shekel: 500, layers: 2, active: [0, 1, 2], finishedAt: 99 });
    Object.assign(old.players.p1, { y: 12, z: 3, bricks: 2 });
    old.machines.push({ id: 99, kind: 'fan', x: 0, z: -40, rot: 0, paid: 60 });
    const g = deserialize(JSON.stringify(old));
    expect(g.tower.count).toBe(438 + 410 + 3);
    expect([g.shekel, g.finishedAt, g.players.p1.y, g.players.p1.bricks]).toEqual([560, null, 0, 2]);
    expect(g.machines.some((m) => m.id === 99)).toBe(false);
    run(g, 240);
    expect(g.tower.count).toBeGreaterThan(851);
    expect(serialize(deserialize(serialize(g)))).toBe(serialize(g));
  });

  it('holt nach dem Versetzen des Turms alle zurück an den Fluss', () => {
    const a = factory(3);
    fillLayers(a, 12);
    run(a, 60);
    const old = JSON.parse(serialize(a));
    Object.assign(old, { version: 2, shekel: 10 });
    Object.assign(old.players.p1, { y: 20, z: -60 });
    old.machines.push({ id: 99, kind: 'fan', x: 0, z: -25, rot: 0, paid: 60 });
    const g = deserialize(JSON.stringify(old));
    expect([g.tower.count, g.shekel, g.players.p1.y]).toEqual([a.tower.count, 70, 0]);
    expect(g.machines.some((m) => m.id === 99)).toBe(false);
    expect(g.machines.every((m) => Math.hypot(m.x, m.z - TOWER.z) > TOWER.baseRadius)).toBe(true);
  });
});
