import { describe, expect, it } from 'vitest';
import { addGolems, applyAdmin, buildAll, ENDLESS, fillHands, fillLayers, maxUpgrades, supplyAll, teleport } from '../src/admin';
import { STATION_KINDS } from '../src/data/buildings';
import { carryLimit, execute, unlocked } from '../src/sim/commands';
import { deserialize, serialize } from '../src/sim/save';
import { newGame } from '../src/sim/state';
import { step } from '../src/sim/step';
import { countOf } from '../src/sim/stock';

describe('Admin-Welt', () => {
  it('hält Geld und Gold voll und schaltet alles frei, solange es an ist', () => {
    const g = newGame(), all = { money: true, gold: true, unlock: true };
    expect(unlocked(g, 'trebuchet')).toBe(false);
    applyAdmin(g, all);
    Object.assign(g.players.p1, { x: 30, z: 20 });
    expect(execute(g, { type: 'build', playerId: 'p1', kind: 'trebuchet', x: 30, z: 18, rot: 0 })).toBe(true);
    applyAdmin(g, all);
    expect([g.shekel, g.gold]).toEqual([ENDLESS, 200]);
    // Die Freischaltung wandert nicht in den Spielstand
    expect(unlocked(deserialize(serialize(g)), 'storks')).toBe(false);
    applyAdmin(g, { money: false, gold: false, unlock: false });
    expect(unlocked(g, 'storks')).toBe(false);
  });

  it('stellt jedes Gebäude einmal auf, füllt alles und läuft danach weiter', () => {
    const g = newGame();
    buildAll(g);
    for (const kind of STATION_KINDS) expect(g.machines.filter((m) => m.kind === kind).length, kind).toBe(1);
    expect(buildAll(g)).toBe(0);
    addGolems(g, 10);
    maxUpgrades(g);
    supplyAll(g);
    const store = g.machines.find((m) => m.kind === 'store')!;
    expect('bricks' in store && store.bricks).toBe(800);
    for (let i = 0; i < 300; i++) step(g);
    expect(serialize(deserialize(serialize(g)))).toBe(serialize(g));
  });

  it('füllt Schichten und Hände und bringt den Spieler nach oben', () => {
    const g = newGame(), p = g.players.p1;
    fillLayers(g, 5);
    expect(g.tower.activeLayer).toBe(5);
    teleport(g, p, true);
    expect(p.y).toBeGreaterThan(8);
    fillHands(g, p, 7);
    expect([p.bricks, countOf(p, 7)]).toEqual([carryLimit(g, p), p.bricks]);
    fillHands(g, p, 0);
    expect(countOf(p, 0)).toBe(p.bricks);
    fillLayers(g, 99);
    expect(g.tower.finished).toBe(true);
    teleport(g, p, true);
    expect(Number.isFinite(p.x + p.y + p.z)).toBe(true);
  });
});
