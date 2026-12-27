import { emptyGame, type Game, type Machine, type Player, type Stats } from './state';
import type { UpgradeKind } from '../data/balance';

export const SAVE_VERSION = 1;

interface SaveV1 {
  version: 1;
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
  const save: SaveV1 = {
    version: SAVE_VERSION, seed: g.seed, time: g.time, shekel: g.shekel,
    layers: tower.activeLayer, active, players: g.players, upgrades: g.upgrades,
    machines: g.machines, nextId: g.nextId, star: g.star, stats: g.stats, finishedAt: g.finishedAt,
  };
  return JSON.stringify(save);
}

/** Lädt einen Spielstand. Ältere Versionen werden hier später schrittweise angehoben. */
export function deserialize(text: string): Game {
  const s = JSON.parse(text) as SaveV1;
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
