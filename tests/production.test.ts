import { describe, expect, it } from 'vitest';
import { BELT, type MachineKind } from '../src/data/balance';
import { STATIONS, STATION_KINDS } from '../src/data/buildings';
import { CREW, SCHAFFTI } from '../src/data/crew';
import { GRID, FRONT } from '../src/data/grid';
import { computeAim } from '../src/input/aim';
import { packMachine, parseCommand, unpackMachine } from '../src/net/protocol';
import { beltLength, beltStart, drawBelt } from '../src/sim/belts';
import { hubSpot } from '../src/sim/belt-edit';
import { execute, price } from '../src/sim/commands';
import { carryOf, crewGain, crewHands, crewOf, isWorking, slotSpot } from '../src/sim/crew';
import { deserialize, serialize } from '../src/sim/save';
import { newGame, newMachine, type Belt, type Crate, type Game, type Golem, type Stall, type Station } from '../src/sim/state';
import { drySpeed, workRate } from '../src/sim/stations';
import { step, TICK } from '../src/sim/step';
import { addBricks } from '../src/sim/stock';

const run = (g: Game, seconds: number) => { for (let i = 0; i < seconds / TICK; i++) { step(g); g.events.length = 0; } };
const add = <T = Station>(g: Game, kind: MachineKind, x: number, z: number, more: object = {}, rot = 0) => {
  const m = Object.assign(newMachine(g.nextId++, kind, x, z, rot, 10), more);
  g.machines.push(m);
  return m as T;
};
/** Band über die angegebenen Felder, 3 Schekel pro Meter. */
const belt = (g: Game, cells: [number, number][]) => add<Belt>(g, 'belt', cells[0][0], cells[0][1],
  { path: cells.flatMap(([x, z]) => [x, 0, z]), paid: (cells.length - 1) * 3 });
const line = (x: number, z: number, n: number): [number, number][] => Array.from({ length: n }, (_, i) => [x, z + i]);
const at = (g: Game, x: number, z: number) => Object.assign(g.players.p1, { x, z, y: 0 });
const belts = (g: Game) => g.machines.filter((m): m is Belt => m.kind === 'belt');
const rich = () => { const g = newGame(); g.shekel = 1e6; g.unlockAll = true; at(g, 24, 15); return g; };
const schaffti = (g: Game, strength = 3, speed = 3, skill = 3) => add<Golem>(g, 'golem', 21, 24, { stats: { strength, speed, skill } });

describe('Bänder abreißen und flicken', () => {
  it('nimmt genau ein Feld heraus, lässt beide Reste stehen und erstattet nie mehr als die Hälfte', () => {
    const g = rich(), b = belt(g, line(22, 11, 10));
    Object.assign(b, { items: [8, 4, 1], wares: [2, 1, 0] });
    expect(execute(g, { type: 'removeBelt', playerId: 'p1', machineId: b.id, at: 4 })).toBe(true);
    const [front, back] = belts(g);
    expect([front, beltLength(front), front.items, front.wares]).toEqual([b, 3, [1], [0]]);
    expect([back.path[2], beltLength(back), back.items, back.wares]).toEqual([16, 4, [3], [2]]);
    expect(g.players.p1.bricks).toBe(1); // der Ziegel vom entfernten Feld
  });

  it('reißt das ganze Band Feld für Feld ab und erstattet dabei höchstens die Hälfte', () => {
    const g = rich(), money = g.shekel;
    belt(g, line(22, 11, 10));
    for (let i = 0; i < 10; i++) execute(g, { type: 'removeBelt', playerId: 'p1', machineId: belts(g)[0].id, at: 0 });
    expect(belts(g).length).toBe(0);
    expect(g.shekel - money).toBeGreaterThan(5);
    expect(g.shekel - money).toBeLessThanOrEqual(13);
  });

  it('geht auch mit vollen Händen, am letzten Feld und mit einem Mal für alles', () => {
    const g = rich(), p = g.players.p1, b = belt(g, line(22, 11, 10));
    addBricks(p, 0, 1);
    at(g, 22, 22.5);
    const aim = computeAim(g, p, { x: 22, y: 1.5, z: 22.5 }, { x: 0, y: -0.45, z: -0.893 });
    expect([aim.machine, aim.piece, aim.command]).toEqual([b, 9, null]);
    expect(aim.info).toContain('X: dieses Feld abreißen');
    execute(g, { type: 'removeBelt', playerId: 'p1', machineId: b.id, at: aim.piece });
    expect(beltLength(b)).toBe(8);
    expect(execute(g, { type: 'removeBelt', playerId: 'p1', machineId: b.id, at: 99 })).toBe(false);
    expect(execute(g, { type: 'removeBelt', playerId: 'p1', machineId: b.id, at: null })).toBe(true);
    expect(belts(g)).toEqual([]);
  });

  it('schließt eine Lücke wieder zu einem Band, ohne Ziegel zu verlieren', () => {
    const g = rich(), b = belt(g, line(22, 11, 10));
    execute(g, { type: 'removeBelt', playerId: 'p1', machineId: b.id, at: 4 });
    const back = belts(g)[1];
    Object.assign(b, { items: [2], wares: [1] });
    Object.assign(back, { items: [3, 1], wares: [2, 3] });
    const start = beltStart(g, { x: 22, y: 0, z: 14 })!;
    expect(start.from).toBe(b);
    expect(drawBelt(g, start.path, { x: 22, z: 16 }, 100, b)).toBe(true);
    const points = start.path.filter((_, i) => i % 3 !== 1);
    expect(execute(g, { type: 'layBelt', playerId: 'p1', from: b.id, points })).toBe(true);
    expect(belts(g)).toEqual([b]);
    expect([beltLength(b), b.items, b.wares, b.path]).toEqual([9, [8, 6, 2], [2, 3, 1], line(22, 11, 10).flatMap(([x, z]) => [x, 0, z])]);
  });

  it('macht aus einem Band keinen Kreis', () => {
    const g = rich(), ring: [number, number][] = [[22, 11], [22, 12], [23, 12], [24, 12], [24, 11]], b = belt(g, ring);
    expect(execute(g, { type: 'layBelt', playerId: 'p1', from: b.id, points: [24, 11, 23, 11, 22, 11] })).toBe(false);
  });

  it('ein einzelnes Feld fördert nicht schneller als ein langes Band', () => {
    const g = newGame(), from = add<Crate>(g, 'crate', 20, 10, { bricks: 60 });
    belt(g, [[22, 10]]);
    const to = add<Crate>(g, 'crate', 23.5, 10.5);
    run(g, 3);
    expect(from.bricks + to.bricks + belts(g)[0].items.length).toBe(60);
    expect(to.bricks).toBeGreaterThan(10);
    expect(to.bricks).toBeLessThanOrEqual((3 * BELT.speed) / BELT.gap + 2);
  });
});

describe('Knoten auf einem Band', () => {
  const build = (g: Game, kind: MachineKind, x: number, z: number, rot = 0) => execute(g, { type: 'build', playerId: 'p1', kind, x, z, rot });

  it('ersetzt das Feld, dreht sich in Laufrichtung, und die Ziegel laufen weiter', () => {
    for (const kind of ['merger', 'splitter', 'sorter', 'stacker'] as const) {
      const g = rich();
      add<Crate>(g, 'crate', 20, 10, { bricks: 20 });
      belt(g, Array.from({ length: 8 }, (_, i) => [22 + i, 10]));
      const to = add<Crate>(g, 'crate', 30.5, 10.5);
      run(g, 2);
      expect(build(g, kind, 25, 10), kind).toBe(true);
      const hub = g.machines.at(-1)!;
      expect([hub.kind, hub.x, hub.z, hub.rot, belts(g).map(beltLength)]).toEqual([kind, 25, 10, Math.PI / 2, [2, 3]]);
      run(g, 40);
      expect(to.bricks, kind).toBe(20);
    }
  });

  it('lässt an der Kurve Seitenausgänge und Seiteneingänge passen, aber keinen Stapler', () => {
    const g = rich();
    belt(g, [[22, 11], [22, 12], [22, 13], [23, 13], [24, 13]]);
    expect(hubSpot(g, 'splitter', 22, 13)!.rot).toBe(0);
    expect(hubSpot(g, 'merger', 22, 13)!.rot).toBe(Math.PI / 2);
    expect(hubSpot(g, 'stacker', 22, 13)).toBe(null);
    expect(build(g, 'crate', 22, 13)).toBe(false);
    expect(build(g, 'splitter', 22, 13)).toBe(true);
  });

  it('lässt direkt an einer Maschine ein Stück Band stehen und nimmt ohne Geld nichts weg', () => {
    const g = rich();
    add(g, 'crate', 20, 10);
    const b = belt(g, Array.from({ length: 5 }, (_, i) => [22 + i, 10]));
    expect(build(g, 'splitter', 22, 10)).toBe(false);
    g.shekel = price(g, 'splitter')! - 1;
    expect(build(g, 'splitter', 24, 10)).toBe(false);
    expect([belts(g), beltLength(b)]).toEqual([[b], 4]);
  });
});

describe('Schaftis an Maschinen', () => {
  const call = (g: Game, m: { id: number; x: number; z: number }, type: 'assign' | 'dismiss' = 'assign') => { at(g, m.x, m.z + 2.5); return execute(g, { type, playerId: 'p1', machineId: m.id }); };

  it('haben an jeder Maschine mit Arbeitsschritt einen Platz, der vorn frei von Anschlüssen ist', () => {
    for (const kind of STATION_KINDS) {
      const { drive, interval } = STATIONS[kind];
      if (drive === 'hand' || interval) expect(CREW[kind], kind).toBeDefined();
    }
    for (const kind of Object.keys(CREW) as MachineKind[]) expect(GRID[kind].ports?.some((p) => p.side === FRONT) ?? false, kind).toBe(false);
  });

  it('holt den besten freien, füllt nur die Plätze und lässt ihn wieder tragen', () => {
    const g = newGame(), stone = add(g, 'polishStone', 20, 20), dull = schaffti(g, 5, 5, 1), smart = schaffti(g, 1, 1, 5);
    expect(call(g, stone)).toBe(true);
    expect([smart.job, dull.job, call(g, stone)]).toEqual([stone.id, null, false]);
    run(g, 10);
    const spot = slotSpot(stone, 0);
    expect([isWorking(smart), Math.hypot(smart.x - spot.x, smart.z - spot.z) < 0.01]).toEqual([true, true]);
    // Er steht im Weg, gemeint ist trotzdem die Maschine
    const aim = computeAim(g, at(g, 20, 22.5), { x: 20, y: 1.5, z: 22.5 }, { x: 0, y: -0.4, z: -0.9165 });
    expect(aim.machine).toBe(stone);
    expect(aim.info).toContain('Schaftis: 1 von 1 · Geschick 5');
    expect(crewHands(g, stone)).toBeCloseTo(SCHAFFTI.hand + 5 * SCHAFFTI.handPerPoint);
    expect(call(g, stone, 'dismiss')).toBe(true);
    expect([smart.job, crewOf(g, stone).length, call(g, stone, 'dismiss')]).toEqual([null, 0, false]);
  });

  it('machen Handarbeit allein und alles andere schneller, je besser ihr Wert', () => {
    const polished = (skill: number) => {
      const g = newGame(), stone = add(g, 'polishStone', 20, 20, { bricks: 30 });
      if (skill) { schaffti(g, 3, 3, skill); call(g, stone); }
      run(g, 20);
      return stone.out.bricks;
    };
    expect(polished(0)).toBe(0);
    expect(polished(1)).toBeGreaterThan(5);
    expect(polished(5)).toBeGreaterThan(polished(1));

    const g = newGame(), press = add(g, 'press', 20, 20), plain = workRate(g, press);
    schaffti(g, 5); schaffti(g, 2);
    call(g, press); call(g, press);
    expect(crewGain(g, press)).toBe(0); // erst, wenn sie da sind
    run(g, 10);
    expect(workRate(g, press)).toBeCloseTo(plain * (1 + 7 * SCHAFFTI.gain));
  });

  it('verbessern Fächer, und eine Kurbel mit Schafti treibt an', () => {
    const g = newGame(), mold = g.machines[0], fan = add(g, 'fan', 0, 21), crank = add(g, 'crank', 30, 20), bellows = add(g, 'bellows', 33, 20);
    const before = drySpeed(g, mold as never);
    schaffti(g, 1, 5); call(g, fan);
    schaffti(g, 5, 1); call(g, crank);
    run(g, 12);
    expect(drySpeed(g, mold as never)).toBeGreaterThan(before);
    expect(bellows.speed).toBeGreaterThan(0);
  });

  it('bringen erst ihre Ziegel weg, kommen auch vom Turm herunter und sind nach einem Abriss wieder frei', () => {
    const g = newGame(), crate = add<Crate>(g, 'crate', 10, 18, { bricks: 60 }), stone = add(g, 'polishStone', 20, 20), m = schaffti(g);
    for (let i = 0; i < 200 && m.phase !== 'deliver'; i++) run(g, 0.5);
    expect(m.bricks).toBeGreaterThan(0);
    const total = () => crate.bricks + m.bricks + g.tower.count;
    const before = total();
    call(g, stone);
    run(g, 60);
    expect([isWorking(m), m.bricks, total()]).toEqual([true, 0, before]);
    call(g, stone);
    execute(g, { type: 'remove', playerId: 'p1', machineId: stone.id });
    expect(m.job).toBe(null);
    run(g, 60);
    expect(g.tower.count).toBeGreaterThan(before - crate.bricks - 9);
  });

  it('bekommen beim Kauf gewürfelte Werte, tragen danach und überstehen Netz und Speichern', () => {
    const g = rich(), seen = new Set<string>();
    const stall = g.machines.find((m): m is Stall => m.kind === 'stall')!;
    at(g, stall.x, 25);
    for (let i = 0; i < 3; i++) {
      stall.next = 0;
      run(g, TICK);
      for (const o of [...stall.offers]) execute(g, { type: 'hire', playerId: 'p1', machineId: stall.id, offerId: o!.id });
    }
    const all = g.machines.filter((m): m is Golem => m.kind === 'golem');
    for (const m of all) {
      seen.add(JSON.stringify(m.stats));
      for (const v of Object.values(m.stats)) expect(v >= SCHAFFTI.min && v <= SCHAFFTI.max && Number.isInteger(v)).toBe(true);
      expect(unpackMachine(JSON.parse(JSON.stringify(packMachine({ ...m, job: 4 }))))).toMatchObject({ stats: m.stats, job: 4 });
      expect(unpackMachine(packMachine(m))).toMatchObject({ job: null });
      expect(carryOf(m)).toBeGreaterThanOrEqual(6);
    }
    expect(seen.size).toBeGreaterThan(5);
    const stone = add(g, 'polishStone', 24, 20, { bricks: 20 });
    call(g, stone);
    run(g, 5);
    const b = deserialize(serialize(g));
    run(g, 5); run(b, 5);
    expect(serialize(b)).toBe(serialize(g));
  });
});

describe('Spielstand und Befehle', () => {
  it('erstattet entfernte Gebäude ganz, rettet ihre Ziegel und gibt Schaftis Durchschnittswerte', () => {
    const g = newGame();
    add(g, 'golem', 20, 20);
    const crate = add<Crate>(g, 'crate', 20, 10);
    const old = JSON.parse(serialize(g));
    old.version = 11;
    const golem = old.machines.find((m: Golem) => m.kind === 'golem');
    delete golem.stats; delete golem.job;
    const gone = { rot: 0, paid: 70, out: { bricks: 0 }, bricks: 0, clay: 0, timer: 0, heat: 0, speed: 0, on: false, note: 0, air: [] };
    old.machines.push({ ...gone, id: 900, kind: 'rack', x: 30, z: 10, out: { bricks: 12 } }, { ...gone, id: 901, kind: 'litter', x: 30, z: 20 });
    Object.assign(old.players.p1, { outfit: 3, ride: 901, boost: { tea: 5, jar: 6, hearth: 7, lounger: 8 } });
    const b = deserialize(JSON.stringify(old));
    expect(b.shekel).toBe(140);
    expect((b.machines.find((m) => m.id === crate.id) as Crate).bricks).toBe(12);
    expect(b.machines.find((m) => m.kind === 'golem')).toMatchObject({ job: null, sort: 'orange', name: expect.any(String), stats: { strength: 3, speed: 3, skill: 3 } });
    expect(b.players.p1).toMatchObject({ ride: null, boost: { jar: 6, hearth: 7 } });
    expect('outfit' in b.players.p1).toBe(false);
    run(b, 2);
  });

  it('prüft, was Gäste schicken', () => {
    for (const type of ['assign', 'dismiss']) {
      expect(parseCommand({ type, machineId: 4 }, 'p2')).toEqual({ type, playerId: 'p2', machineId: 4 });
      expect(parseCommand({ type, machineId: null }, 'p2')).toBe(null);
    }
    expect(parseCommand({ type: 'removeBelt', machineId: 4, at: null }, 'p2')).toEqual({ type: 'removeBelt', playerId: 'p2', machineId: 4, at: null });
    expect(parseCommand({ type: 'removeBelt', machineId: 4, at: 'x' }, 'p2')).toBe(null);
    expect(parseCommand({ type: 'build', kind: 'rack', x: 1, z: 2, rot: 0 }, 'p2')).toBe(null);
  });
});
