import { describe, expect, it } from 'vitest';
import { SORT, STALL, STALL_SPOT } from '../src/data/stall';
import { computeAim } from '../src/input/aim';
import { packMachine, parseCommand, unpackMachine } from '../src/net/protocol';
import { execute, isPermanent } from '../src/sim/commands';
import { deserialize, serialize } from '../src/sim/save';
import { offerPrice, offerSpot } from '../src/sim/stall';
import { newGame, newMachine, type Game, type Golem, type Stall } from '../src/sim/state';
import { step } from '../src/sim/step';

const stallOf = (g: Game) => g.machines.find((m): m is Stall => m.kind === 'stall')!;
const golems = (g: Game) => g.machines.filter((m): m is Golem => m.kind === 'golem');
/** Spiel mit vollem Laden, der Spieler steht davor. */
const open = (shekel = 1e6) => {
  const g = newGame(7), stall = stallOf(g);
  step(g);
  g.shekel = shekel;
  Object.assign(g.players.p1, { x: stall.x, z: 25 });
  return { g, stall, hire: (offerId: number) => execute(g, { type: 'hire', playerId: 'p1', machineId: stall.id, offerId }) };
};

describe('Schafti-Laden', () => {
  it('steht fest am Ufer und bietet vier verschiedene an, deren Werte zur Sorte passen', () => {
    const { g, stall } = open();
    expect(stall).toMatchObject(STALL_SPOT);
    expect(isPermanent(stall)).toBe(true);
    expect(execute(g, { type: 'remove', playerId: 'p1', machineId: stall.id })).toBe(false);
    for (let round = 0; round < 40; round++) {
      stall.next = 0;
      step(g);
      expect(new Set(stall.offers.map((o) => o!.name)).size).toBe(STALL.places);
      for (const o of stall.offers) for (const v of Object.values(o!.stats)) expect(v >= SORT[o!.sort].min && v <= SORT[o!.sort].max).toBe(true);
    }
  });

  it('verkauft jeden nur einmal, genau zum angezeigten Preis, und macht den nächsten teurer', () => {
    const { g, stall, hire } = open(), [first, second] = stall.offers, cost = offerPrice(g, first!), later = offerPrice(g, second!);
    expect(hire(first!.id)).toBe(true);
    expect(g.shekel).toBe(1e6 - cost);
    expect(golems(g)).toMatchObject([{ id: first!.id, name: first!.name, sort: first!.sort, stats: first!.stats, paid: cost }]);
    expect(hire(first!.id)).toBe(false);
    expect(offerPrice(g, second!)).toBeGreaterThan(later);
    g.shekel = offerPrice(g, second!) - 1;
    expect(hire(second!.id)).toBe(false);
    expect([stall.offers[0], golems(g).length]).toEqual([null, 1]);
  });

  it('verkauft nicht aus der Ferne, und im Baumenü gibt es keine mehr', () => {
    const { g, stall, hire } = open();
    g.players.p1.x = 30;
    expect(hire(stall.offers[0]!.id)).toBe(false);
    expect(execute(g, { type: 'build', playerId: 'p1', kind: 'golem', x: 30, z: 20, rot: 0 })).toBe(false);
  });

  it('füllt sich nach der Zeit neu auf', () => {
    const { g, stall, hire } = open(), before = stall.offers.map((o) => o!.id);
    hire(before[0]);
    g.time = stall.next - 1;
    step(g);
    expect(stall.offers[0]).toBe(null);
    g.time = stall.next;
    step(g);
    expect(stall.offers.every((o) => o && !before.includes(o.id))).toBe(true);
  });

  it('zeigt beim Ansehen genau den Schafti im Fadenkreuz', () => {
    const { g, stall } = open(), p = g.players.p1;
    stall.offers.forEach((o, i) => {
      const { x, z } = offerSpot(stall, i), eye = { x: stall.x, y: 1.55, z: 25 }, d = [x - eye.x, STALL.top + 0.65 - eye.y, z - eye.z], n = Math.hypot(...d);
      const look = { x: d[0] / n, y: d[1] / n, z: d[2] / n };
      expect(computeAim(g, p, eye, look).command).toEqual({ type: 'hire', playerId: 'p1', machineId: stall.id, offerId: o!.id });
      g.shekel = 0;
      const poor = computeAim(g, p, eye, look);
      expect([poor.command, poor.info!.includes('Dir fehlen')]).toEqual([null, true]);
      g.shekel = 1e6;
    });
  });

  it('übersteht Netz und Speichern, und Gäste dürfen nur gültige Käufe schicken', () => {
    const { g, stall, hire } = open();
    hire(stall.offers[1]!.id);
    for (const m of [stall, golems(g)[0]]) expect(unpackMachine(JSON.parse(JSON.stringify(packMachine(m))))).toMatchObject(m.kind === 'stall' ? { offers: m.offers } : { name: (m as Golem).name, sort: (m as Golem).sort });
    expect(serialize(deserialize(serialize(g)))).toBe(serialize(g));
    expect(parseCommand({ type: 'hire', machineId: 3, offerId: 9 }, 'p2')).toEqual({ type: 'hire', playerId: 'p2', machineId: 3, offerId: 9 });
    expect(parseCommand({ type: 'hire', machineId: 3 }, 'p2')).toBe(null);
    expect(parseCommand({ type: 'build', kind: 'golem', x: 0, z: 0, rot: 0 }, 'p2')).toBe(null);
  });

  it('kommt in Stände der Version 12, auch wenn dort schon etwas steht, und benennt alte Schaftis', () => {
    const g = newGame();
    g.machines = g.machines.filter((m) => m.kind !== 'stall');
    g.machines.push(newMachine(500, 'crate', STALL_SPOT.x, STALL_SPOT.z, 0, 90), newMachine(501, 'golem', 5, 15, 0, 160));
    const old = JSON.parse(serialize(g));
    old.version = 12;
    const golem = old.machines.find((m: Golem) => m.kind === 'golem');
    delete golem.sort; delete golem.name;
    golem.stats = { strength: 5, speed: 5, skill: 5 };
    const b = deserialize(JSON.stringify(old)), stall = stallOf(b);
    expect(b.machines.find((m) => m.id === 500)).toMatchObject({ kind: 'crate' });
    expect(Math.hypot(stall.x - STALL_SPOT.x, stall.z - STALL_SPOT.z)).toBeGreaterThan(0);
    expect(golems(b)[0]).toMatchObject({ sort: 'gold', name: expect.any(String), stats: golem.stats });
    step(b);
    expect(stall.offers.length).toBe(STALL.places);
  });
});
