// Spielwiese zum Ausprobieren: läuft nur mit ?admin und in einem eigenen Spielstand.
import { MOLD, PRICES, UPGRADES, WORLD, type MachineKind, type UpgradeKind } from './data/balance';
import { STATIONS, STATION_KINDS, isStationKind } from './data/buildings';
import { GRID } from './data/grid';
import { rampPoint, TOWER } from './sim/blueprint';
import { canBuildAt, carryLimit, placeBlock } from './sim/commands';
import { accepts, capacityOf, isRefiner, isStore, isThrower } from './sim/logistics';
import { stairGoal } from './sim/stairs';
import { clayRoom, goldLimit, isStation } from './sim/stations';
import { rollOffer } from './sim/stall';
import { newMachine, type Game, type Golem, type Mold, type Player, type Station } from './sim/state';
import { addBricks } from './sim/stock';

export interface AdminOptions { money: boolean; gold: boolean; unlock: boolean }
export const ENDLESS = 999_999_999;

/** Hält Geld und Gold voll. Läuft einmal pro Bild vor den Befehlen des Spielers. */
export function applyAdmin(g: Game, o: AdminOptions) {
  if (o.money) g.shekel = ENDLESS;
  if (o.gold) g.gold = goldLimit(g);
  g.unlockAll = o.unlock;
}

export function fillLayers(g: Game, n: number) {
  const { layerStart, layers } = g.tower.blueprint;
  const to = Math.min(layers, g.tower.activeLayer + n);
  for (let id = layerStart[g.tower.activeLayer]; id < layerStart[to]; id++) placeBlock(g, id, 'admin');
}

export function fillHands(g: Game, p: Player, kind: number) {
  p.clay = p.bricks = 0;
  delete p.fine;
  addBricks(p, kind, carryLimit(g, p));
}

export function maxUpgrades(g: Game) {
  for (const k of UPGRADES as UpgradeKind[]) g.upgrades[k] = Math.max(g.upgrades[k], PRICES[k].max ?? 10);
}

/** Füllt Formen, Lager und Maschinen mit dem, was sie brauchen. */
export function supplyAll(g: Game) {
  for (const m of g.machines) {
    if (m.kind === 'mold') { if (m.bricks === 0) { m.clay = m.dry = 0; m.bricks = MOLD.bricks; } continue; }
    if (clayRoom(m) > 0) (m as Mold | Station).clay += clayRoom(m);
    if (!isStore(m) && !(isStation(m) && (isRefiner(m) || isThrower(m)))) continue;
    // Der Glasurofen nimmt nur polierte Ziegel, alles andere auch einfache
    const kind = accepts(m, 0) ? 0 : 1;
    if (accepts(m, kind)) addBricks(m, kind, capacityOf(m) - m.bricks);
  }
}

/** Stellt jedes Gebäude, das noch fehlt, auf den nächsten freien Platz. Gibt zurück, wie viele es waren. */
export function buildAll(g: Game) {
  const spots: [number, number][] = [];
  for (let z = 6; z < WORLD.waterZ; z++) for (let x = 0; x < WORLD.halfWidth; x++) spots.push([x, z], [-x, z]);
  const area = (k: MachineKind) => GRID[k].size[0] * GRID[k].size[1];
  let n = 0;
  // Die großen zuerst, solange noch viel Platz ist
  const kinds: MachineKind[] = [...STATION_KINDS].sort((a, b) => area(b) - area(a));
  for (const kind of [...kinds, 'fan', 'hopper', 'crate'] as MachineKind[]) {
    if (g.machines.some((m) => m.kind === kind)) continue;
    const river = isStationKind(kind) && STATIONS[kind].river;
    const spot = spots.find(([x, z]) => (river || Math.hypot(x, z - 20) > 9) && canBuildAt(g, kind, x, z, 0, 1));
    if (!spot) continue;
    g.machines.push(newMachine(g.nextId++, kind, spot[0], spot[1], 0, 1));
    n++;
  }
  return n;
}

export function addGolems(g: Game, n: number) {
  for (let i = 0; i < n; i++) {
    const m = newMachine(g.nextId++, 'golem', (i % 5) * 1.2 - 2.4, 18 + Math.floor(i / 5) * 1.2, 0, 1) as Golem;
    const { sort, name, stats } = rollOffer(g);
    g.machines.push(Object.assign(m, { sort, name, stats }));
  }
}

/** Zurück an den Fluss oder hinauf zur aktiven Schicht. */
export function teleport(g: Game, p: Player, up: boolean) {
  const { tower } = g;
  const { x, z } = up ? rampPoint(TOWER, stairGoal(TOWER, tower.activeLayer)) : { x: 0, z: 20 };
  Object.assign(p, { x, z, y: up ? tower.surface(x, z) + 0.05 : 0, vy: 0, fly: null });
}
