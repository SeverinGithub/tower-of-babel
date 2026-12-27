import { describe, expect, it } from 'vitest';
import { GuestSession } from '../src/net/guest';
import { HostSession } from '../src/net/host';
import { cleanName, MAX_PLAYERS, parseCommand, parsePosition, PROTOCOL, type Link } from '../src/net/protocol';
import { execute, placeBlock } from '../src/sim/commands';
import { newGame, newMachine, type Belt, type Game } from '../src/sim/state';
import { step, TICK } from '../src/sim/step';
import { updateLift } from '../src/sim/training';

/** Zwei verbundene Enden. Nachrichten kommen als Kopie an, wie übers Netz. */
function pair(): [Link, Link] {
  let open = true;
  const make = (): Link => ({ send: () => {}, close: () => {}, onMessage: () => {}, onClose: () => {} });
  const a = make(), b = make();
  const join = (from: Link, to: Link) => {
    from.send = (m) => { const copy = JSON.stringify(m); queueMicrotask(() => { if (open) to.onMessage(JSON.parse(copy)); }); };
    from.close = () => { if (!open) return; open = false; queueMicrotask(() => { a.onClose(); b.onClose(); }); };
  };
  join(a, b); join(b, a);
  return [a, b];
}
const settle = () => new Promise((r) => setTimeout(r, 0));

async function connect(host: HostSession, name = 'Gast') {
  const [a, b] = pair();
  host.accept(a);
  return { guest: await GuestSession.join(b, name), link: b };
}
/** Lässt den Host laufen und stellt alles zu. */
async function run(g: Game, host: HostSession, seconds: number, guests: GuestSession[] = []) {
  for (let i = 0; i < seconds / TICK; i++) {
    step(g);
    guests.forEach((x) => x.update(TICK));
    host.update(TICK, g.events);
    g.events.length = 0;
    if (i % 150 === 149) await settle();
  }
  await settle();
}
const same = (a: Game, b: Game) => {
  expect(b.tower.count).toBe(a.tower.count);
  expect([...b.tower.placed]).toEqual([...a.tower.placed]);
  expect([b.shekel, b.tower.activeLayer, b.machines.length]).toEqual([a.shekel, a.tower.activeLayer, a.machines.length]);
};

describe('Koop', () => {
  it('lässt Host und Gast gleichzeitig am selben Turm bauen', async () => {
    const g = newGame(), host = new HostSession(g, 'p1', 'Host');
    const { guest } = await connect(host);
    const spots = [g.tower.nearestFree(-10, -30)!, g.tower.nearestFree(10, -30)!];
    Object.assign(g.players.p1, { x: spots[0].x, z: spots[0].z + 3, bricks: 1 });
    g.players.p2.bricks = 1;
    Object.assign(guest.player, { x: spots[1].x, z: spots[1].z + 3 });
    expect(execute(g, { type: 'placeBlock', playerId: 'p1', blockId: spots[0].id })).toBe(true);
    guest.run({ type: 'placeBlock', playerId: 'p2', blockId: spots[1].id });
    await settle();
    await run(g, host, 0.3);
    expect(g.tower.count).toBe(2);
    expect(g.players.p2.bricks).toBe(0);
    same(g, guest.game);
    expect(guest.game.events.filter((e) => e.type === 'place').map((e) => e.type === 'place' && e.by)).toEqual(['p1', 'p2']);
    guest.leave();
  });

  it('hält einen Gast über viele Blöcke, Käufe und Abrisse auf demselben Stand', async () => {
    const g = newGame(), host = new HostSession(g, 'p1', 'Host');
    for (let id = 0; id < 500; id++) placeBlock(g, id, 'test');
    for (const [k, x, z] of [['hopper', 0, 27], ['crate', 2, 22], ['fan', 0, 22], ['golem', 1, 18], ['golem', 2, 18]] as const) {
      g.machines.push(newMachine(g.nextId++, k, x, z, 0, 10));
    }
    const { guest } = await connect(host);
    await run(g, host, 60, [guest]);
    guest.run({ type: 'buyUpgrade', playerId: 'p2', kind: 'strength' });
    await settle();
    g.machines = g.machines.filter((m) => m.kind !== 'fan');
    for (let id = g.tower.blueprint.layerStart[0]; id < g.tower.blueprint.layerStart[2]; id++) placeBlock(g, id, 'test');
    await run(g, host, 60, [guest]);
    expect(guest.game.upgrades.strength).toBe(1);
    expect(g.stats.placedByGolems).toBeGreaterThan(0);
    same(g, guest.game);
    // Wer später kommt, bekommt den ganzen Stand
    const late = await connect(host, 'Spät');
    await run(g, host, 5);
    same(g, late.guest.game);
    same(g, guest.game);
    guest.leave(); late.guest.leave();
  });

  it('wertet das Hanteltraining eines Gastes sofort und beim Host gleich', async () => {
    const g = newGame(), host = new HostSession(g, 'p1', 'Host');
    g.machines.push(newMachine(g.nextId++, 'bench', 6, 20, 0, 75));
    const machineId = g.machines.at(-1)!.id;
    const { guest } = await connect(host);
    const p = guest.player;
    Object.assign(p, { x: 6, z: 22 });
    expect(guest.run({ type: 'startTraining', playerId: 'p2', machineId })).toBe(true);
    for (let i = 0; i < 8; i++) {
      guest.run({ type: 'lift', playerId: 'p2', pos: p.lift!.target });
      await settle();
      for (const q of [p, g.players.p2]) updateLift(q, 1);
      await run(g, host, 0.2, [guest]);
    }
    expect(p.training.level).toBe(1);
    expect(g.players.p2.training).toEqual(p.training);
    // Jeder eigene Zug zählt nur einmal, obwohl der Host ihn auch meldet
    expect(guest.game.events.filter((e) => e.type === 'lift').length).toBe(8);
    guest.run({ type: 'stopTraining', playerId: 'p2' });
    await settle();
    expect(g.players.p2.lift).toBe(null);
    guest.leave();
  });

  it('wertet das Laufband eines Gastes sofort und beim Host gleich', async () => {
    const g = newGame(), host = new HostSession(g, 'p1', 'Host');
    const mill = g.machines.find((m) => m.kind === 'treadmill')!;
    const { guest } = await connect(host);
    const p = guest.player;
    Object.assign(p, { x: mill.x, z: mill.z - 2 });
    expect(guest.run({ type: 'startTraining', playerId: 'p2', machineId: mill.id })).toBe(true);
    for (let i = 0; i < 40; i++) guest.run({ type: 'stride', playerId: 'p2', speed: p.run!.speed });
    await settle();
    await run(g, host, 0.3, [guest]);
    expect(p.tempo.level).toBe(1);
    expect(g.players.p2.tempo).toEqual(p.tempo);
    expect(guest.game.events.filter((e) => e.type === 'stride').length).toBe(40);
    expect(parseCommand({ type: 'stride', speed: 999 }, 'p2')).toEqual({ type: 'stride', playerId: 'p2', speed: 8 });
    expect(parseCommand({ type: 'stride', speed: 'x' }, 'p2')).toBe(null);
    guest.run({ type: 'stopTraining', playerId: 'p2' });
    await settle();
    expect(g.players.p2.run).toBe(null);
    guest.leave();
  });

  it('zeigt dem Gast dieselben Bänder, auch beim Verlängern und Abschneiden', async () => {
    const g = newGame(), host = new HostSession(g, 'p1', 'Host');
    g.shekel = 1000;
    g.machines.push(Object.assign(newMachine(g.nextId++, 'crate', 20, 10, 0, 90), { bricks: 50 }));
    const { guest } = await connect(host);
    const line = (x: number, z: number, n: number) => Array.from({ length: n * 2 }, (_, i) => (i % 2 ? z + (i - 1) / 2 : x));
    const belts = () => [g, guest.game].map((q) => q.machines.find((m): m is Belt => m.kind === 'belt')!);
    const check = () => {
      const [a, b] = belts();
      expect(b.path.length).toBe(a.path.length);
      expect(b.items.length).toBe(a.items.length);
      a.items.forEach((d, i) => expect(Math.abs(d - b.items[i])).toBeLessThan(0.5));
    };
    Object.assign(guest.player, { x: 20, z: 18 });
    guest.run({ type: 'layBelt', playerId: 'p2', from: null, points: line(20, 11.6, 8) });
    await settle();
    await run(g, host, 5, [guest]);
    check();
    guest.run({ type: 'layBelt', playerId: 'p2', from: belts()[1].id, points: line(20, 18.6, 7) });
    await settle();
    await run(g, host, 5, [guest]);
    expect(belts()[0].path.length).toBe(14 * 3);
    check();
    guest.run({ type: 'cutBelt', playerId: 'p2', machineId: belts()[1].id, at: 9 });
    await settle();
    await run(g, host, 3, [guest]);
    expect(belts()[0].path.length).toBe(10 * 3);
    check();
    guest.leave();
  });

  it('räumt auf, wenn ein Gast geht, und sagt den anderen Bescheid', async () => {
    const g = newGame(), host = new HostSession(g, 'p1', 'Host');
    const left: string[] = [];
    host.onLeave = (n) => left.push(n);
    const a = await connect(host, 'Anna'), b = await connect(host, 'Ben');
    await run(g, host, 0.2);
    expect([...a.guest.names.values()]).toEqual(['Host', 'Anna', 'Ben']);
    b.guest.leave();
    await settle();
    await run(g, host, 0.2);
    expect(left).toEqual(['Ben']);
    expect(Object.keys(g.players)).toEqual(['p1', 'p2']);
    expect([...a.guest.names.values()]).toEqual(['Host', 'Anna']);
    let ended = false;
    a.guest.onEnd = () => { ended = true; };
    host.close();
    await settle();
    expect([ended, Object.keys(g.players)]).toEqual([true, ['p1']]);
  });

  it('lehnt andere Fassungen und zu viele Spieler ab', async () => {
    const g = newGame(), host = new HostSession(g, 'p1', 'Host');
    const [a, b] = pair();
    host.accept(a);
    const answer = new Promise((r) => { b.onMessage = r; });
    b.send({ t: 'hello', protocol: PROTOCOL + 1, name: 'x' });
    expect(await answer).toEqual({ t: 'refused', reason: 'version' });
    const all = [];
    for (let i = 1; i < MAX_PLAYERS; i++) all.push((await connect(host)).guest);
    await expect(connect(host)).rejects.toMatchObject({ reason: 'full' });
    all.forEach((x) => x.leave());
  });

  it('verwirft unsinnige Nachrichten, ohne den Spielstand zu beschädigen', async () => {
    const g = newGame(), host = new HostSession(g, 'p1', 'Host');
    g.shekel = 1000;
    const { guest, link } = await connect(host);
    const pos = [0, 0, 20, 0, 0], world = () => JSON.stringify([g.machines, g.shekel, g.tower.count, Object.keys(g.players), g.players.p1]), before = world();
    for (const bad of [
      null, 5, 'x', { t: 'cmd' }, { t: 'pos', pos: [null, 0, 0, 0, 0] }, { t: 'cmd', pos, cmd: null },
      { t: 'cmd', pos, cmd: { type: 'build', kind: 'mold', x: null, z: 20, rot: 0 } },
      { t: 'cmd', pos, cmd: { type: 'build', kind: '__proto__', x: 5, z: 20, rot: 0 } },
      { t: 'cmd', pos, cmd: { type: 'buyUpgrade', kind: 'constructor' } },
      { t: 'cmd', pos, cmd: { type: 'placeBlock', blockId: 0.5 } },
    ]) link.send(bad);
    await settle();
    expect(world()).toBe(before);
    expect(parseCommand({ type: 'scoop', playerId: 'p1' }, 'p2')).toEqual({ type: 'scoop', playerId: 'p2' });
    expect(parsePosition([1e9, -5, 0, 0, 9])).toEqual([85, 0, 0, 0, 1.5]);
    expect([cleanName('  A\n\u0000B  '), cleanName(''), cleanName('x'.repeat(99)).length]).toEqual(['A B', 'Baumeister', 16]);
    guest.leave();
  });
});
