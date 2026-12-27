import { describe, expect, it } from 'vitest';
import { CLAY, TREADMILL, UPGRADES, WORLD, type MachineKind } from '../src/data/balance';
import { BRICK, FLIGHT, GOLD, PEP, STATIONS, STATION_KINDS, TRADE, type StationKind } from '../src/data/buildings';
import { GRID } from '../src/data/grid';
import { GuestSession } from '../src/net/guest';
import { HostSession } from '../src/net/host';
import { packMachine, parseCommand, unpackMachine, type Link } from '../src/net/protocol';
import { stationModel, stationMover } from '../src/render/station-models';
import { canBuildAt, carryLimit, execute, isPermanent, placeBlock, price, unlockAt } from '../src/sim/commands';
import { drySpeed, goldLimit, golemSpeed, outOfReach } from '../src/sim/stations';
import { MONUMENTS, blessing, monumentCells, monumentFactor } from '../src/sim/monuments';
import { powerNets } from '../src/sim/power';
import { deserialize, packKinds, serialize } from '../src/sim/save';
import { newGame, newMachine, type Belt, type Crate, type Game, type Mold, type Station } from '../src/sim/state';
import { step, TICK } from '../src/sim/step';
import { addBricks, bestKind, countOf, kindValue, listKinds, moveBricks, removeBricks, type Stock } from '../src/sim/stock';
import { xpForNext } from '../src/sim/training';
import { tempoXpForNext } from '../src/sim/treadmill';
import { improveCost, score, tradeOffer } from '../src/sim/use';

const run = (g: Game, seconds: number) => { for (let i = 0; i < seconds / TICK; i++) { step(g); g.events.length = 0; } };
const add = <T extends Station | Crate | Mold = Station>(g: Game, kind: MachineKind, x: number, z: number, more: object = {}) => {
  const m = Object.assign(newMachine(g.nextId++, kind, x, z, 0, 1), more) as T;
  g.machines.push(m as never);
  return m;
};
/** Spieler neben eine Maschine stellen und etwas tun lassen. */
const act = (g: Game, type: 'use' | 'store' | 'improve' | 'blow' | 'startTraining' | 'remove', m: { id: number; x: number; z: number }) => {
  Object.assign(g.players.p1, { x: m.x, z: m.z + 1.5 });
  return execute(g, { type, playerId: 'p1', machineId: m.id });
};
const stock = (...kinds: number[]) => { const s: Stock = { bricks: 0 }; for (const k of kinds) addBricks(s, k); return s; };
const belt = (g: Game, x: number, z0: number, n: number, dx = 0) => {
  const path = Array.from({ length: n }, (_, i) => [x + dx * i, 0, z0 + (dx ? 0 : i)]).flat();
  return add(g, 'belt', x, z0, { path }) as unknown as Belt;
};

/** Vor dem Turm, auf der Seite zum Fluss. */
const TOWER_FRONT = -20;

describe('Ziegelarten', () => {
  it('zählen beim Umfüllen richtig und geben die wertvollsten zuerst', () => {
    const a = stock(0, 0, 1, 3, 4), b = stock();
    expect([a.bricks, countOf(a, 0), countOf(a, 3), bestKind(a)]).toEqual([5, 2, 1, 3]);
    expect(moveBricks(a, b, 3)).toBe(3);
    expect(a.bricks + b.bricks).toBe(5);
    expect(listKinds(b, 9).map(kindValue).reduce((x, y) => x + y)).toBeGreaterThan(listKinds(a, 9).map(kindValue).reduce((x, y) => x + y));
    removeBricks(a, 0);
    expect(a.bricks).toBe(1);
  });

  it('zahlen beim Setzen ihren Wert, und der Meißel tauscht sie aus', () => {
    const g = newGame(), p = g.players.p1;
    placeBlock(g, 0, 'test', 0);
    const plain = g.shekel;
    placeBlock(g, 1, 'test', 3);
    expect(g.shekel).toBe(plain * (1 + BRICK.value[3]));
    const b = g.tower.blueprint.blocks[0], before = score(g).points;
    Object.assign(p, { x: b.x, z: b.z + 1, y: 0, ...stock(2) });
    expect(execute(g, { type: 'swapBlock', playerId: 'p1', blockId: 0 })).toBe(false); // ohne Meißel
    add(g, 'chisel', 0, 22);
    expect(execute(g, { type: 'swapBlock', playerId: 'p1', blockId: 0 })).toBe(true);
    expect([g.tower.kinds[0], p.bricks, g.tower.tally[2], g.tower.count]).toEqual([2, 0, 1, 2]);
    expect(score(g).points).toBeGreaterThan(before);
  });
});

describe('Gebäude', () => {
  it('haben alle ein Modell, einen Preis und überstehen Speichern und Netz', () => {
    const g = newGame();
    for (const kind of STATION_KINDS) {
      const geo = stationModel(kind).getAttribute('position').array as Float32Array;
      expect(geo.length > 0 && geo.every(Number.isFinite), kind).toBe(true);
      stationMover(kind);
      expect(price(g, kind)).toBeGreaterThan(0);
      const m = newMachine(7, kind, 1, 2, 0.5, 9) as Station;
      Object.assign(m, { ...stock(0, 2, 5), out: stock(1), clay: 2, on: true, level: 1, note: 3 });
      expect(unpackMachine(JSON.parse(JSON.stringify(packMachine(m)))), kind).toEqual(m);
    }
  });

  it('lassen sich erst ab ihrer Blockzahl bauen und mit U dreimal ausbauen', () => {
    const g = newGame();
    g.shekel = 1e6;
    Object.assign(g.players.p1, { x: 20, z: 20 });
    const build = { type: 'build', playerId: 'p1', kind: 'store', x: 20, z: 18, rot: 0 } as const;
    expect(execute(g, build)).toBe(false);
    for (let id = 0; id < unlockAt('store'); id++) placeBlock(g, id, 'test');
    expect(execute(g, build)).toBe(true);
    const m = g.machines.at(-1) as Station;
    for (let i = 0; i < 3; i++) expect(act(g, 'improve', m)).toBe(true);
    expect([act(g, 'improve', m), improveCost(m), m.level]).toEqual([false, null, 3]);
  });

  it('laufen alle zusammen, verlieren keine Ziegel und bleiben nach dem Laden gleich', () => {
    const g = newGame();
    let i = 0;
    for (const kind of STATION_KINDS) {
      const m = add(g, kind, -70 + (i % 12) * 12, 5 + Math.floor(i++ / 12) * 6);
      if (STATIONS[kind].clay) m.clay = STATIONS[kind].clay!;
      if (STATIONS[kind].capacity && kind !== 'coffer') Object.assign(m, stock(0, 0, 1, 1, 2, 4));
    }
    for (let k = 0; k < 4; k++) add(g, 'golem', k, 20);
    run(g, 40);
    const b = deserialize(serialize(g));
    expect(serialize(b)).toBe(serialize(g));
    run(g, 5); run(b, 5);
    expect(serialize(b)).toBe(serialize(g));
    expect(serialize(g)).not.toMatch(/null,null|NaN/);
    for (const m of g.machines) if ('bricks' in m) expect(m.bricks, m.kind).toBeGreaterThanOrEqual(0);
  });

  it('trocknen: Regal füllt zwölf auf einmal, Ofen und Sonnenstele beschleunigen', () => {
    const g = newGame(), rack = add(g, 'rack', 20, 20);
    Object.assign(g.players.p1, { clay: 1200 });
    expect(act(g, 'use', rack)).toBe(true);
    expect([rack.clay, g.players.p1.clay]).toEqual([1200, 0]);
    rack.clay = STATIONS.rack.clay!;
    const slow = drySpeed(g, rack);
    add(g, 'oven', 22.5, 20); add(g, 'sunstone', 20, 23);
    expect(drySpeed(g, rack)).toBeCloseTo(slow + STATIONS.oven.dry! + STATIONS.sunstone.dry!);
    run(g, 60);
    expect([rack.out.bricks, rack.clay]).toEqual([12, 0]);
    expect(act(g, 'use', rack)).toBe(true);
    expect(g.players.p1.bricks).toBe(carryLimit(g, g.players.p1));
  });

  it('holen Lehm aus dem Fluss und pressen Ziegel ohne Form', () => {
    const g = newGame(), press = add(g, 'press', 30, 24), store = add(g, 'store', 30, 19);
    add(g, 'mudWheel', 30, 28);
    run(g, 60);
    expect(store.bricks + press.out.bricks).toBeGreaterThan(20);
    expect(store.bricks).toBeGreaterThan(0);
  });
});

describe('Antrieb', () => {
  it('leitet Drehung über Wellen weiter, aber nur solange jemand kurbelt', () => {
    const g = newGame(), crank = add(g, 'crank', 20, 20), bellows = add(g, 'bellows', 28.4, 20);
    for (const x of [23, 26]) add(g, 'shaft', x, 20);
    run(g, 1);
    expect(bellows.speed).toBe(0);
    expect(act(g, 'blow', crank)).toBe(true);
    run(g, 1);
    expect(bellows.speed).toBe(1);
    g.machines = g.machines.filter((m) => m.x !== 23);
    run(g, 1);
    expect(bellows.speed).toBe(0);
  });

  it('wird mit Zahnrädern schneller und bei Überlast langsamer', () => {
    const g = newGame();
    add(g, 'waterWheel', 20, 20); add(g, 'cogs', 23, 20); add(g, 'gearbox', 26, 20);
    const on = () => true;
    expect(powerNets(g, on)[0]).toMatchObject({ rpm: 24, load: 0, speed: 1.5 });
    add(g, 'sealPress', 26, 23);
    const one = powerNets(g, on)[0];
    expect(one.load).toBeGreaterThan(one.capacity);
    expect(one.speed).toBeLessThan(1.5);
    expect(one.speed).toBeGreaterThan(0);
  });
});

describe('Veredeln und Gold', () => {
  it('macht aus einfachen Ziegeln polierte, glasierte und beschriftete', () => {
    const g = newGame(), stone = add(g, 'polishStone', 20, 20, stock(0, 0)), kiln = add(g, 'glazeKiln', 25, 20, stock(1, 1)), scribe = add(g, 'scribe', 30, 20, stock(2));
    run(g, 6);
    expect([stone.out.bricks, countOf(kiln.out, 2), scribe.out.bricks]).toEqual([0, 2, 0]); // Handarbeit wartet
    act(g, 'blow', stone); run(g, 3);
    act(g, 'blow', scribe); run(g, 3);
    expect([countOf(stone.out, 1), countOf(scribe.out, 6)]).toEqual([2, 1]);
  });

  it('siebt Gold bis zur Grenze und vergoldet nur im heißen Tiegel', () => {
    const g = newGame(), sieve = add(g, 'sieve', 20, 27, { clay: 24 * CLAY.perMold }), crucible = add(g, 'crucible', 26, 20, stock(0));
    act(g, 'blow', sieve); run(g, 20);
    expect(g.gold).toBe(24);
    run(g, 5);
    expect(crucible.out.bricks).toBe(0);
    act(g, 'blow', crucible); run(g, 10);
    expect([countOf(crucible.out, 3), g.gold]).toEqual([1, 24 - GOLD.cost[0]]);
    const small = goldLimit(g);
    add(g, 'coffer', 40, 20);
    expect(goldLimit(g)).toBe(small + STATIONS.coffer.capacity!);
  });

  it('lässt einen Lehmling am Posten und einen Affen mitarbeiten', () => {
    for (const helper of ['workPost', 'ape'] as const) {
      const g = newGame(), stone = add(g, 'polishStone', 20, 20, stock(0, 0, 0));
      add(g, helper, 23, 20);
      if (helper === 'workPost') add(g, 'golem', 20, 23);
      run(g, 25);
      expect(countOf(stone.out, 1), helper).toBe(3);
    }
  });
});

describe('Transport', () => {
  it('Verlader versorgt Maschinen und räumt Fertiges ins Lager', () => {
    const g = newGame(), store = add(g, 'store', 20, 20, stock(0, 0, 0, 0)), wheel = add(g, 'polishWheel', 24.5, 20);
    add(g, 'loader', 22.7, 21.5);
    run(g, 25);
    expect(countOf(store, 1)).toBe(4);
    expect(store.bricks + wheel.bricks + wheel.out.bricks).toBe(4);
  });

  it('Karren nimmt mehr mit und behält beim Abstellen, was nicht in die Hände passt', () => {
    const g = newGame(), p = g.players.p1, cart = add(g, 'cart', 20, 20), crate = add<Crate>(g, 'crate', 20, 17, { bricks: 60 });
    const hands = carryLimit(g, p);
    expect(act(g, 'use', cart)).toBe(true);
    expect(carryLimit(g, p)).toBe(hands + STATIONS.cart.capacity!);
    Object.assign(p, { x: 20, z: 19 });
    expect(execute(g, { type: 'takeBricks', playerId: 'p1', machineId: crate.id })).toBe(true);
    expect(p.bricks).toBe(hands + 30);
    run(g, 0.1);
    expect(execute(g, { type: 'use', playerId: 'p1', machineId: cart.id })).toBe(true);
    expect([p.bricks, cart.bricks, crate.bricks, p.ride]).toEqual([hands, 30, 60 - hands - 30, null]);
  });

  it('Sortierer trennt Arten auf zwei Bänder, Verteiler teilt gleichmäßig', () => {
    const g = newGame(), sorter = add(g, 'sorter', 20, 10, { note: 1 });
    Object.assign(sorter, stock(0, 0, 0, 1, 1, 1));
    const a = belt(g, 20, 11, 5), b = belt(g, 21, 10, 5, 1);
    const ca = add<Crate>(g, 'crate', 21, 15), cb = add<Crate>(g, 'crate', 26, 10);
    run(g, 25);
    expect([countOf(ca, 1), countOf(ca, 0), countOf(cb, 0), countOf(cb, 1)]).toEqual([3, 0, 3, 0]);
    expect([a.items.length, b.items.length]).toEqual([0, 0]);

    const h = newGame(), from = add<Crate>(h, 'crate', 20, 4, { bricks: 40 });
    belt(h, 22, 5, 4); add(h, 'splitter', 22, 9);
    belt(h, 22, 10, 5); belt(h, 23, 9, 5, 1);
    const x = add<Crate>(h, 'crate', 23, 14), y = add<Crate>(h, 'crate', 28, 9);
    run(h, 60);
    expect([from.bricks, x.bricks + y.bricks]).toEqual([0, 40]);
    expect(Math.abs(x.bricks - y.bricks)).toBeLessThanOrEqual(4);
  });

  it('Rundboot tauscht nur, was man bezahlen kann, und nur einmal pro Besuch', () => {
    const g = newGame(), quay = add(g, 'quay', 20, 28);
    const n = [...Array(20).keys()].find((i) => TRADE.offers[(i * 7 + 3) % TRADE.offers.length].get === 'gold')!;
    g.time = n * TRADE.cycle + 1;
    expect(act(g, 'use', quay)).toBe(false);
    g.shekel = 1000;
    expect(tradeOffer(g, quay).offer).toMatchObject({ get: 'gold', cost: 500 });
    expect(act(g, 'use', quay)).toBe(true);
    expect([g.gold, g.shekel, act(g, 'use', quay)]).toEqual([60, 500, false]);
  });
});

describe('Turm, Monumente und Chaos', () => {
  it('Aufzug, Katapult, Trebuchet und Störche setzen Blöcke, ohne Ziegel zu verlieren', () => {
    for (const kind of ['lift', 'catapult', 'trebuchet', 'storks'] as const) {
      const g = newGame(), x = 0;
      // So nah am Turm, wie man bauen darf
      let z = WORLD.minZ;
      while (!canBuildAt(g, kind, x, z) || z < TOWER_FRONT) z += 0.25;
      const m = add(g, kind, x, z, stock(0, 0, 0, 0, 1, 1, 2, 3)), bricks = m.bricks;
      run(g, 40);
      expect(g.stats.placedByMachines, kind).toBeGreaterThan(5);
      expect(g.tower.count + m.bricks + m.air.length, kind).toBe(bricks);
      expect(g.tower.tally.reduce((a, b) => a + b)).toBe(g.tower.count);
    }
  });

  it('Aufzug reicht neben dem Turm bis zur versprochenen Schicht und nicht weiter', () => {
    const g = newGame();
    let z = TOWER_FRONT;
    while (!canBuildAt(g, 'lift', 0, z)) z += 0.25;
    const m = add(g, 'lift', 0, z);
    for (let id = 0; id < g.tower.blueprint.layerStart[FLIGHT.liftLayer - 1]; id++) placeBlock(g, id, 'test');
    expect(outOfReach(g, m)).toBe(false);
    for (let id = g.tower.blueprint.layerStart[FLIGHT.liftLayer - 1]; id < g.tower.blueprint.layerStart[FLIGHT.liftLayer]; id++) placeBlock(g, id, 'test');
    expect(outOfReach(g, m)).toBe(true);
  });

  it('Monumente segnen erst, wenn sie fertig sind, und mehr mit besseren Ziegeln', () => {
    for (const kind of MONUMENTS) {
      const size = monumentCells(kind).length, g = newGame();
      expect(new Set(monumentCells(kind).map(String)).size, kind).toBe(size);
      // Jede kleine Zelle liegt über dem Grundriss im Bauraster
      const [w, d] = GRID[kind].size;
      for (const [x, , z] of monumentCells(kind)) expect(Math.abs(x) + 0.5 <= w / 2 && Math.abs(z) + 0.5 <= d / 2, `${kind} ${x} ${z}`).toBe(true);
      const m = add(g, kind, 40, 10, { bricks: size - 1 });
      expect([blessing(g, kind), isPermanent(m)]).toEqual([0, true]);
      Object.assign(g.players.p1, stock(0));
      expect(act(g, 'use', m)).toBe(true);
      const plain = blessing(g, kind);
      expect(plain).toBeGreaterThan(0);
      expect(g.events.some((e) => e.type === 'monument')).toBe(true);
      Object.assign(m, { fine: [0, 0, size, 0, 0, 0, 0] });
      expect(monumentFactor(m)).toBeGreaterThan(1);
      expect(blessing(g, kind)).toBeGreaterThan(plain);
    }
  });

  it('Trommel, Horn und Ziege treiben Lehmlinge an, Tee und Essen den Spieler', () => {
    const g = newGame(), calm = golemSpeed(g), drum = add(g, 'drum', 20, 20), hearth = add(g, 'hearth', 24, 20);
    expect(act(g, 'use', drum)).toBe(true);
    expect(golemSpeed(g)).toBeCloseTo(calm * PEP.drum.factor);
    expect(act(g, 'use', drum)).toBe(false);
    run(g, PEP.drum.wait + 1);
    expect(golemSpeed(g)).toBeCloseTo(calm);
    add(g, 'goat', 30, 20);
    expect(golemSpeed(g)).toBeGreaterThan(calm);
    const hands = carryLimit(g, g.players.p1);
    expect(act(g, 'use', hearth)).toBe(false);
    g.shekel = 8;
    expect(act(g, 'use', hearth)).toBe(true);
    expect([carryLimit(g, g.players.p1), g.shekel]).toEqual([hands + 3, 0]);
  });

  it('Spielerschleuder landet auf der aktiven Schicht, das Laufband trainiert Tempo', async () => {
    const { movePlayer } = await import('../src/sim/movement');
    const g = newGame(), p = g.players.p1;
    for (let id = 0; id < g.tower.blueprint.layerStart[3]; id++) placeBlock(g, id, 'test');
    const cart = add(g, 'cart', 20, 21);
    Object.assign(p, { ride: cart.id, bricks: 30 });
    const f = add(g, 'flinger', 20, 20), mill = add(g, 'royalMill', 24, 20);
    expect(act(g, 'use', f)).toBe(true);
    // Der Karren bleibt mit seiner Ladung unten
    expect([p.ride, p.bricks, p.bricks + cart.bricks]).toEqual([null, carryLimit(g, p), 30]);
    for (let i = 0; i < 60 * 4; i++) movePlayer(g, p, { forward: 0, right: 0, run: false, jump: false }, 1 / 60);
    expect(p.fly).toBe(null);
    expect(p.y).toBeGreaterThan(2);
    p.y = 0;
    expect(act(g, 'startTraining', mill)).toBe(true);
    // Königlich gibt 2,5-mal so viel wie der Schritt auf dem einfachen Band, mit Turnzeug noch mehr
    const step = () => { const { xp } = p.tempo; execute(g, { type: 'stride', playerId: 'p1', speed: 0 }); return p.tempo.xp - xp; };
    expect(step()).toBeCloseTo(TREADMILL.xp.slow * 2.5);
    g.upgrades.gear = 2;
    expect(step()).toBeCloseTo(TREADMILL.xp.slow * 2.5 * 1.5);
    expect(p.training.level + p.training.xp).toBe(0);
    expect(act(g, 'remove', mill)).toBe(true);
    expect(p.run).toBe(null);
  });
});

describe('Spielstand Version 10', () => {
  /** Stand aus der Fassung mit den Gebäuden, aber noch ohne Laufband-Minispiel und Einzelformen. */
  const withBuildings = () => {
    const g = newGame();
    for (let id = 0; id < 700; id++) placeBlock(g, id, 'test', id % 3);
    g.machines = g.machines.filter((m) => m.kind !== 'treadmill' && m.kind !== 'mold');
    add(g, 'press', 30, 20, { clay: 7 });
    add(g, 'mold', 20, 20, { clay: 3, paid: 15 });
    const old = JSON.parse(serialize(g));
    old.version = 8;
    old.machines.push({ id: g.nextId, kind: 'treadmill', x: -20, z: 20, rot: 1, paid: 60, bricks: 0, out: { bricks: 0 }, clay: 0, timer: 0, heat: 0, speed: 0, on: false, note: 0, air: [] });
    old.nextId++;
    const p = old.players.p1;
    delete p.tempo; delete p.run;
    p.pace = { level: 3, xp: xpForNext(3) / 2 };
    p.lift = { machineId: g.nextId, pos: 0, dir: 1, target: 0.5, rep: 0, combo: 0, rest: 0, last: null };
    p.clay = 2;
    return { g, old };
  };

  it('hebt Version 8 mit Gebäuden an: Gramm, Tempo und gekaufte Laufbänder', () => {
    const { g, old } = withBuildings(), b = deserialize(JSON.stringify(old)), p = b.players.p1;
    expect([...b.tower.kinds]).toEqual([...g.tower.kinds]);
    expect((b.machines.find((m) => m.kind === 'press') as Station).clay).toBe(7 * CLAY.perMold);
    expect([p.clay, p.lift, p.run, p.tempo.level, 'pace' in p]).toEqual([1200, null, null, 3, false]);
    expect(p.tempo.xp / tempoXpForNext(3)).toBeCloseTo(0.5, 1);
    const mills = b.machines.filter((m) => m.kind === 'treadmill'), molds = b.machines.filter((m): m is Mold => m.kind === 'mold');
    expect(mills.map((m) => [m.paid, isPermanent(m)]).sort()).toEqual([[0, true], [60, false]]);
    expect(molds.map((m) => [m.clay, m.paid])).toEqual([[600, 5], [600, 5], [600, 5]]);
    expect(new Set(b.machines.map((m) => m.id)).size).toBe(b.machines.length);
    run(b, 5);
    expect(serialize(deserialize(serialize(b)))).toBe(serialize(b));
  });

  it('hebt Version 9 ohne Gebäude an und behält Laufband, Tempo und Formen', () => {
    const g = newGame();
    g.players.p1.tempo = { level: 2, xp: 11 };
    g.players.p1.clay = 600;
    const old = JSON.parse(serialize(g));
    old.version = 9;
    for (const k of ['kinds', 'gold', 'pep']) delete old[k];
    for (const k of ['ride', 'boost', 'outfit', 'fly']) delete old.players.p1[k];
    old.upgrades = { strength: 1, speed: 0, bowl: 1 };
    const b = deserialize(JSON.stringify(old));
    expect(b.machines).toEqual(g.machines);
    expect(b.players.p1).toMatchObject({ tempo: { level: 2, xp: 11 }, clay: 600, ride: null });
    expect([b.upgrades.bowl, b.upgrades.spells, b.gold]).toEqual([1, 0, 0]);
    run(b, 2);
  });

  it('hebt Version 7 an und behält Geld, Bänder und Fortschritt', () => {
    const g = newGame();
    g.shekel = 321;
    for (let id = 0; id < 700; id++) placeBlock(g, id, 'test');
    const old = JSON.parse(serialize(g));
    const path = [20, 0, 10, 20, 0, 11, 20, 0, 12];
    old.version = 7;
    old.machines.push({ id: 99, kind: 'belt', x: 20, z: 10, rot: 0, paid: 4, path, items: [1.5, 0.5], rev: 0, pathRev: 0 });
    for (const k of ['kinds', 'gold', 'pep']) delete old[k];
    for (const k of ['tempo', 'run', 'ride', 'boost', 'outfit', 'fly']) delete old.players.p1[k];
    delete old.stats.placedByMachines;
    old.upgrades = { strength: 2, speed: 1, bowl: 0 };
    const b = deserialize(JSON.stringify(old));
    expect([b.shekel, b.tower.count, b.gold, b.stats.placedByMachines, b.tower.tally[0]]).toEqual([g.shekel, 700, 0, 0, 700]);
    expect((b.machines.find((m) => m.id === 99) as Belt).wares).toEqual([0, 0]);
    expect([Object.keys(b.upgrades).sort(), b.upgrades.strength]).toEqual([[...UPGRADES].sort(), 2]);
    expect(b.players.p1).toMatchObject({ tempo: { level: 0, xp: 0 }, ride: null, outfit: 0 });
    run(b, 2);
  });

  it('merkt sich die Ziegelart jedes Blocks und bleibt dabei klein', () => {
    const g = newGame();
    for (let id = 0; id < 900; id++) placeBlock(g, id, 'test', id > 300 && id < 500 ? 2 : id === 600 ? 7 : 0);
    const b = deserialize(serialize(g));
    expect([...b.tower.kinds]).toEqual([...g.tower.kinds]);
    expect(b.tower.tally).toEqual(g.tower.tally);
    expect(packKinds(g.tower.kinds)).toBe('0x301 2x199 0x100 7x1');
  });
});

describe('Gebäude im Koop', () => {
  const link = (): [Link, Link] => {
    const make = (): Link => ({ send: () => {}, close: () => {}, onMessage: () => {}, onClose: () => {} });
    const a = make(), b = make();
    for (const [x, y] of [[a, b], [b, a]]) x.send = (m) => { const s = JSON.stringify(m); queueMicrotask(() => y.onMessage(JSON.parse(s))); };
    return [a, b];
  };
  const settle = () => new Promise((r) => setTimeout(r, 0));

  it('zeigt dem Gast Stationen, Ziegelarten und Gold wie beim Host', async () => {
    const g = newGame(), host = new HostSession(g, 'p1', 'Host');
    g.gold = 50;
    placeBlock(g, 0, 'test', 2);
    const store = add(g, 'store', 20, 20, stock(0, 1, 2)), sorter = add(g, 'sorter', 24, 20), drum = add(g, 'drum', 27, 20);
    add(g, 'chisel', 0, 24);
    const [a, b] = link();
    host.accept(a);
    const guest = await GuestSession.join(b, 'Gast'), q = guest.game;
    const go = async (seconds: number) => {
      for (let i = 0; i < seconds / TICK; i++) { step(g); guest.update(TICK); host.update(TICK, g.events); g.events.length = 0; if (i % 30 === 29) await settle(); }
      await settle();
    };
    const find = (id: number) => q.machines.find((m) => m.id === id) as Station;
    expect([q.gold, q.tower.kinds[0], countOf(find(store.id), 2)]).toEqual([50, 2, 1]);
    g.players.p2.training.level = 2; // drei Ziegel tragen
    Object.assign(guest.player, { x: 20, z: 22 });
    guest.run({ type: 'use', playerId: 'p2', machineId: store.id });
    await settle(); await go(0.5);
    expect([g.players.p2.bricks, guest.player.bricks, find(store.id).bricks]).toEqual([3, 3, 0]);
    expect([bestKind(g.players.p2), bestKind(guest.player)]).toEqual([2, 2]);
    placeBlock(g, 1, 'test', 0);
    await go(0.3);
    const block = g.tower.blueprint.blocks[1];
    Object.assign(guest.player, { x: block.x, y: 0, z: block.z + 1 });
    guest.run({ type: 'swapBlock', playerId: 'p2', blockId: 1 });
    await settle(); await go(0.5);
    expect([g.tower.kinds[1], q.tower.kinds[1]]).toEqual([2, 2]);
    Object.assign(guest.player, { x: 24, z: 22 });
    guest.run({ type: 'use', playerId: 'p2', machineId: sorter.id });
    await settle();
    guest.run({ type: 'use', playerId: 'p2', machineId: drum.id });
    await settle(); await go(0.5);
    expect([sorter.note, find(sorter.id).note]).toEqual([1, 1]);
    expect([g.pep.factor, q.pep.factor]).toEqual([PEP.drum.factor, PEP.drum.factor]);
    guest.leave();
  });

  it('prüft die neuen Befehle', () => {
    for (const type of ['use', 'store', 'improve']) {
      expect(parseCommand({ type, machineId: 4 }, 'p2')).toEqual({ type, playerId: 'p2', machineId: 4 });
      expect(parseCommand({ type, machineId: 'x' }, 'p2')).toBe(null);
    }
    expect(parseCommand({ type: 'swapBlock', blockId: 1.5 }, 'p2')).toBe(null);
    expect(parseCommand({ type: 'swapBlock', blockId: 3 }, 'p2')).toEqual({ type: 'swapBlock', playerId: 'p2', blockId: 3 });
    for (const kind of STATION_KINDS as StationKind[]) expect(parseCommand({ type: 'build', kind, x: 1, z: 2, rot: 0 }, 'p2')).toMatchObject({ kind });
    const g = newGame();
    expect(execute(g, { type: 'swapBlock', playerId: 'p1', blockId: 999999 })).toBe(false);
    expect(execute(g, { type: 'use', playerId: 'p1', machineId: 1 })).toBe(false);
  });

  it('rechnet auch eine große Fabrik schnell genug', () => {
    const g = newGame();
    const kinds: StationKind[] = ['polishWheel', 'gearbox', 'loader', 'store', 'rack', 'oven', 'shaft', 'sealPress'];
    for (let i = 0; i < 240; i++) add(g, kinds[i % 8], -70 + (i % 40) * 3.5, 6 + Math.floor(i / 40) * 4, STATIONS[kinds[i % 8]].capacity ? { bricks: 40 } : {});
    for (let i = 0; i < 30; i++) add(g, 'golem', i, 20);
    run(g, 1);
    const t = performance.now();
    run(g, 10);
    // Ein Zeitschritt darf nur einen kleinen Teil eines Bildes kosten
    expect((performance.now() - t) / (10 / TICK)).toBeLessThan(4);
  });
});
