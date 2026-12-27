import { generateBlueprint, TOWER, towerDistance } from './blueprint';
import { emptyGame, newPlayer, type Game, type Machine, type Player, type Stats } from './state';
import type { UpgradeKind } from '../data/balance';

export const SAVE_VERSION = 2;

interface SaveV2 {
  version: 2;
  seed: number; time: number; shekel: number;
  /** Fertige Schichten und die Blöcke der angefangenen. */
  layers: number; active: number[];
  players: Record<string, Player>;
  upgrades: Record<UpgradeKind, number>;
  machines: Machine[];
  nextId: number;
  star: Game['star'];
  stats: Stats;
  finishedAt: number | null;
}

export function serialize(g: Game): string {
  const { tower } = g;
  const start = tower.blueprint.layerStart[tower.activeLayer];
  const active: number[] = [];
  for (let i = 0; i < tower.layerSize(tower.activeLayer); i++) if (tower.placed[start + i]) active.push(i);
  const save: SaveV2 = {
    version: SAVE_VERSION, seed: g.seed, time: g.time, shekel: g.shekel,
    layers: tower.activeLayer, active, players: g.players, upgrades: g.upgrades,
    machines: g.machines, nextId: g.nextId, star: g.star, stats: g.stats, finishedAt: g.finishedAt,
  };
  return JSON.stringify(save);
}

/** Blöcke pro Schicht im runden Alpha-Turm, den Version 1 noch kannte. */
const ALPHA_LAYERS = [438, 410, 383, 358, 334, 312, 287, 266, 244, 224, 203, 186, 168, 153, 134, 120, 106, 92, 81, 69, 61, 51, 43, 35, 28, 22, 17, 12, 9, 6, 3, 2];

/** Version 1 → 2: neuer Turm. Gleich viele Blöcke stehen dort schon, Geld und Maschinen bleiben. */
function migrateV1(s: Omit<SaveV2, 'version'>): SaveV2 {
  const { params, layerStart } = generateBlueprint(TOWER);
  const placed = ALPHA_LAYERS.slice(0, s.layers).reduce((a, b) => a + b, 0) + s.active.length;
  let layers = 0;
  while (layerStart[layers + 1] <= placed) layers++;
  const start = newPlayer('');
  const players = Object.fromEntries(Object.entries(s.players).map(([id, p]) =>
    [id, { ...p, x: start.x, y: start.y, z: start.z, vy: 0, grounded: true }]));
  let { shekel } = s;
  const machines = s.machines.filter((m) => {
    if (m.kind === 'golem') { Object.assign(m, { x: 0, z: start.z, phase: 'fetch', target: null, ramp: 0, timer: 0 }); return true; }
    // Wo jetzt der Turm steht, wird die Maschine zum vollen Preis erstattet
    if (towerDistance(params, m.x, m.z) > params.baseRadius + 3) return true;
    shekel += m.paid;
    return false;
  });
  return {
    ...s, version: 2, layers, active: Array.from({ length: placed - layerStart[layers] }, (_, i) => i),
    players, machines, shekel, star: null, finishedAt: null,
  };
}

/** Lädt einen Spielstand und hebt ältere Versionen an. */
export function deserialize(text: string): Game {
  let s = JSON.parse(text) as SaveV2;
  if ((s.version as number) === 1) s = migrateV1(s);
  if (s.version !== SAVE_VERSION) throw new Error(`Unbekannte Version des Spielstands: ${s.version}`);
  const g = emptyGame(s.seed);
  const { layerStart } = g.tower.blueprint;
  for (let id = 0; id < layerStart[s.layers]; id++) g.tower.place(id);
  for (const i of s.active) g.tower.place(layerStart[s.layers] + i);
  return Object.assign(g, {
    time: s.time, shekel: s.shekel, players: s.players, upgrades: s.upgrades,
    machines: s.machines, nextId: s.nextId, star: s.star, stats: s.stats, finishedAt: s.finishedAt,
  });
}
