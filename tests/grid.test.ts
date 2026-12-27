import { readFileSync } from 'node:fs';
import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import type { MachineKind } from '../src/data/balance';
import { GRID } from '../src/data/grid';
import { STATION_KINDS } from '../src/data/buildings';
import { computeAim } from '../src/input/aim';
import { stationModel } from '../src/render/station-models';
import { beltGoal, beltSources, beltStart, beltTargets, drawBelt } from '../src/sim/belts';
import { canBuildAt, execute } from '../src/sim/commands';
import { gapBetween, isMobile, portsOf, sizeOf, snap, snapRot } from '../src/sim/grid';
import { movePlayer } from '../src/sim/movement';
import { deserialize, serialize } from '../src/sim/save';
import { newGame, newMachine, type Belt, type Crate, type Game, type Machine, type Station } from '../src/sim/state';
import { step, TICK } from '../src/sim/step';
import { addBricks, countOf } from '../src/sim/stock';
import { portInfo } from '../src/ui/port-info';

const add = (g: Game, kind: MachineKind, x: number, z: number, rot = 0) => {
  const m = newMachine(g.nextId++, kind, x, z, rot, 1);
  g.machines.push(m);
  return m;
};
/** Liegen beide Ränder auf Zellkanten, also auf halben Koordinaten? */
const onGrid = (m: Machine) => {
  const [w, d] = sizeOf(m);
  return Number.isInteger(m.x - w / 2 + 0.5) && Number.isInteger(m.z - d / 2 + 0.5) && snapRot(m.rot) === m.rot;
};
const allFit = (g: Game) => {
  const solid = g.machines.filter((m) => !isMobile(m.kind) && m.kind !== 'belt');
  for (const m of solid) expect(onGrid(m), m.kind).toBe(true);
  solid.forEach((a, i) => solid.slice(i + 1).forEach((b) => expect(gapBetween(a, b), `${a.kind}/${b.kind}`).toBeGreaterThanOrEqual(0)));
};

describe('Raster', () => {
  it('rastet jede Maschine in jeder Drehung auf ganze Zellen ein, und nichts überschneidet sich am Start', () => {
    for (const kind of Object.keys(GRID) as MachineKind[]) for (let q = 0; q < 4; q++) {
      const m = newMachine(1, kind, 20.37, -3.81, q * Math.PI / 2 + 0.3, 0);
      expect(onGrid(m), kind).toBe(true);
      expect(snap(kind, m.x, m.z, m.rot)).toEqual({ x: m.x, z: m.z, rot: m.rot });
    }
    allFit(newGame());
  });

  it('dreht beim Bauen nur um 90 Grad und erlaubt Wand an Wand, aber keine geteilte Zelle', () => {
    const g = newGame();
    g.shekel = 1e5;
    Object.assign(g.players.p1, { x: 24, z: 14 });
    const build = (x: number, z: number, rot = 0) => execute(g, { type: 'build', playerId: 'p1', kind: 'crate', x, z, rot });
    expect(build(20.4, 12.2, Math.PI / 4 + 0.1)).toBe(true);
    const m = g.machines.at(-1)!;
    expect([m.x, m.z, m.rot]).toEqual([20.5, 12.5, Math.PI / 2]);
    expect([build(21.4, 12.5), build(22.5, 12.5)]).toEqual([false, true]);
  });

  it('hat für jedes Gebäude ein Modell, das in seine Zellen passt', () => {
    for (const kind of STATION_KINDS) {
      if (isMobile(kind)) continue;
      const geo = stationModel(kind), [w, d] = GRID[kind].size;
      geo.computeBoundingBox();
      const size = geo.boundingBox!.getSize(new THREE.Vector3());
      expect(size.x <= w + 0.01 && size.z <= d + 0.01, `${kind} ${size.x} ${size.z}`).toBe(true);
      expect(portInfo(kind)).toMatch(/Felder/);
    }
  });

  it('hält Spieler am Rand der Zellen auf und trifft sie mit dem Blick', () => {
    const g = newGame(), p = g.players.p1, store = add(g, 'store', 20, 10);
    Object.assign(p, { x: 20.5, z: 15, yaw: 0 });
    for (let i = 0; i < 180; i++) movePlayer(g, p, { forward: 1, right: 0, run: false, jump: false }, 1 / 60);
    expect(p.z).toBeCloseTo(store.z + 2 + 0.3);
    expect(computeAim(g, p, { x: store.x + 1.9, y: 1, z: 14 }, { x: 0, y: 0, z: -1 }).machine).toBe(store);
    expect(computeAim(g, p, { x: store.x + 2.1, y: 1, z: 14 }, { x: 0, y: 0, z: -1 }).machine).toBe(null);
  });
});

describe('Anschlüsse', () => {
  it('drehen sich mit und liegen immer genau eine Zelle vor der Maschine', () => {
    for (const kind of Object.keys(GRID) as MachineKind[]) for (let q = 0; q < 4; q++) {
      const m = newMachine(1, kind, 20, 10, q * Math.PI / 2, 0);
      for (const p of portsOf(m)) {
        expect([p.x, p.z, p.outX, p.outZ].every(Number.isInteger), kind).toBe(true);
        expect(gapBetween(m, { kind: 'shaft', x: p.x, z: p.z, rot: 0 })).toBeLessThan(0);
        expect(gapBetween(m, { kind: 'shaft', x: p.outX, z: p.outZ, rot: 0 })).toBe(0);
        expect([Math.round(Math.sin(p.angle)) + 0, Math.round(Math.cos(p.angle)) + 0]).toEqual([p.outX - p.x, p.outZ - p.z]);
      }
    }
  });

  it('verbinden Bänder nur am richtigen Anschluss, auch um die Ecke', () => {
    const g = newGame();
    g.shekel = 1e4;
    const crate = add(g, 'crate', 20, 10) as Crate, wheel = add(g, 'polishWheel', 30, 18) as Station;
    addBricks(crate, 0, 5);
    const out = portsOf(crate).find((p) => p.port.io === 'out')!, into = portsOf(wheel).find((p) => p.port.io === 'in')!;
    // Ein Blick auf die Kante der Maschinen genügt
    const start = beltStart(g, { x: out.x + 0.3, y: 0, z: out.z })!;
    expect(start.path).toEqual([out.outX, 0, out.outZ]);
    expect(drawBelt(g, start.path, beltGoal(g, { x: into.x, y: 0, z: into.z }), 100)).toBe(true);
    const points = start.path.filter((_, i) => i % 3 !== 1);
    Object.assign(g.players.p1, { x: into.outX, z: into.outZ + 1 });
    expect(execute(g, { type: 'layBelt', playerId: 'p1', from: null, points: points.map((v) => v + 0.5) })).toBe(false);
    expect(execute(g, { type: 'layBelt', playerId: 'p1', from: null, points })).toBe(true);
    const belt = g.machines.at(-1) as Belt;
    expect([beltSources(g, belt.path), beltTargets(g, belt)]).toEqual([[crate], [wheel]]);
    for (let i = 0; i < 40 / TICK; i++) step(g);
    expect(countOf(wheel.out, 1)).toBe(5);
    // Am Eingang der Kiste kommt nichts heraus
    const back = portsOf(crate).find((p) => p.port.io === 'in')!;
    expect(beltSources(g, [back.outX, 0, back.outZ])).toEqual([]);
    expect(canBuildAt(g, 'shaft', out.outX, out.outZ)).toBe(false);
  });
});

describe('Spielstand Version 11', () => {
  // Mit der letzten Fassung vor dem Raster erzeugt: alle Gebäude, schräge Maschinen, runde Bänder, eins davon auf dem Turm
  const text = readFileSync(new URL('./fixtures/v10.json', import.meta.url), 'utf8');

  it('stellt einen echten alten Stand aufs Raster und behält Maschinen, Bänder, Geld und Ziegel', () => {
    const old = JSON.parse(text) as { machines: Machine[]; shekel: number }, g = deserialize(text);
    const count = (ms: Machine[]) => ms.reduce((n, m) => n + ('bricks' in m ? m.bricks : 0) + ('out' in m ? m.out.bricks : 0) + (m.kind === 'belt' ? m.items.length : 0), 0);
    // Was es seit Version 12 nicht mehr gibt, wird zum vollen Preis erstattet, seine Ziegel wandern ins Lager
    const kept = old.machines.filter((m) => m.kind in GRID), gone = old.machines.filter((m) => !(m.kind in GRID));
    expect(gone.length).toBeGreaterThan(5);
    // Der Schafti-Laden kam erst mit Version 13 dazu
    expect(g.machines.filter((m) => m.kind === 'stall').length).toBe(1);
    expect(g.machines.filter((m) => m.kind !== 'stall').map((m) => [m.id, m.kind, m.paid])).toEqual(kept.map((m) => [m.id, m.kind, m.paid]));
    expect([count(g.machines), g.shekel]).toEqual([count(old.machines), old.shekel + gone.reduce((n, m) => n + m.paid, 0)]);
    allFit(g);
    const belts = g.machines.filter((m): m is Belt => m.kind === 'belt');
    expect(belts.map((b) => [beltSources(g, b.path)[0]?.kind, beltTargets(g, b)[0]?.kind])).toEqual([['crate', undefined], ['crate', 'polishWheel'], ['polishWheel', 'store']]);
    for (const b of belts) for (let i = 3; i < b.path.length; i += 3) {
      expect(Math.abs(b.path[i] - b.path[i - 3]) + Math.abs(b.path[i + 2] - b.path[i - 1])).toBe(1);
    }
    expect(belts[0].path.at(-2)).toBeGreaterThan(5);
    for (let i = 0; i < 300; i++) step(g);
    expect(serialize(deserialize(serialize(g)))).toBe(serialize(g));
  });

  it('erstattet, was nirgends mehr hinpasst, statt es zu verlieren', () => {
    const old = JSON.parse(text);
    // Ein Band mitten durch den Turm lässt sich nicht neu legen
    const path = Array.from({ length: 12 }, (_, i) => [i, 0, -72]).flat();
    old.machines.push({ id: 9999, kind: 'belt', x: 0, z: -72, rot: 0, paid: 33, path, items: [4], wares: [0], rev: 0, pathRev: 0 });
    const g = deserialize(JSON.stringify(old));
    expect(g.machines.some((m) => m.id === 9999)).toBe(false);
    expect(g.shekel).toBeGreaterThanOrEqual(old.shekel + 33);
  });
});
