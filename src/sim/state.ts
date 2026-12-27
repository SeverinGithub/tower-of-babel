import { generateBlueprint, TOWER } from './blueprint';
import { Tower } from './tower';
import { BENCH_SPOT, MOLD, TREADMILL_SPOT, type MachineKind, type UpgradeKind } from '../data/balance';
import type { LiftQuality } from './training';

export interface Player {
  id: string;
  x: number; y: number; z: number;
  vy: number;
  grounded: boolean;
  yaw: number; pitch: number;
  /** Lehm im Topf oder Eimer, in Gramm. */
  clay: number;
  bricks: number;
  /** Form, die gerade angepustet wird. */
  blowing: number | null;
  /** Trainierte Kraft: Stufe und XP seit der letzten Stufe. */
  training: { level: number; xp: number };
  /** Läuft gerade ein Satz an der Hantelbank? */
  lift: Lift | null;
  /** Trainiertes Tempo: Stufe und XP seit der letzten Stufe. */
  tempo: { level: number; xp: number };
  /** Läuft gerade auf dem Laufband? */
  run: Run | null;
}

export interface Lift {
  machineId: number;
  /** Nadel und Mitte des goldenen Felds, beide von 0 bis 1. */
  pos: number; dir: number; target: number;
  /** Nummer des Zugs auf dieser Bank. */
  rep: number;
  combo: number;
  /** Restzeit der Hantelbewegung, nur für die Anzeige. */
  rest: number;
  last: LiftQuality | null;
}

export interface Run {
  machineId: number;
  /** Tempo des Bands in Metern pro Sekunde. */
  speed: number;
}

interface MachineBase { id: number; x: number; z: number; rot: number; paid: number }
export interface Mold extends MachineBase { kind: 'mold'; clay: number; dry: number; bricks: number }
export interface Fan extends MachineBase { kind: 'fan' }
export interface Crate extends MachineBase { kind: 'crate'; bricks: number; timer: number }
export interface Hopper extends MachineBase { kind: 'hopper'; timer: number }
export interface Belt extends MachineBase {
  kind: 'belt';
  /** x, y, z im Wechsel, ein Punkt pro Meter. */
  path: number[];
  /** Weg jedes Ziegels vom Anfang, der vorderste zuerst. */
  items: number[];
  /** Zählen hoch, wenn Ziegel dazukommen oder gehen und wenn sich die Strecke ändert. */
  rev: number; pathRev: number;
}
export interface Bench extends MachineBase { kind: 'bench' }
export interface Treadmill extends MachineBase { kind: 'treadmill' }
export type GolemPhase = 'fetch' | 'approach' | 'climb' | 'search' | 'deliver' | 'place' | 'return';
export interface Golem extends MachineBase {
  kind: 'golem';
  phase: GolemPhase;
  bricks: number;
  /** Fortschritt auf der Spiralrampe in Umdrehungen. */
  ramp: number;
  target: number | null;
  timer: number;
}
export type Machine = Mold | Fan | Crate | Hopper | Golem | Bench | Treadmill | Belt;

export interface Stats {
  scoops: number; filled: number; blown: number; taken: number;
  placedByHand: number; placedByGolems: number;
  bought: number; built: number; earned: number; stars: number;
}

export type GameEvent =
  | { type: 'scoop' | 'fill' | 'take'; x: number; z: number; by: string }
  | { type: 'buy' | 'remove'; x: number; z: number }
  | { type: 'moldReady'; x: number; z: number }
  | { type: 'place'; blockId: number; value: number; star: boolean; by: string }
  | { type: 'layer'; layer: number }
  | { type: 'star'; blockId: number }
  | { type: 'lift'; quality: LiftQuality; combo: number; xp: number; by: string }
  | { type: 'strengthUp'; level: number; by: string }
  | { type: 'stride'; fast: boolean; by: string }
  | { type: 'tempoUp'; level: number; by: string }
  | { type: 'finished' };

export interface Game {
  seed: number;
  time: number;
  shekel: number;
  tower: Tower;
  players: Record<string, Player>;
  upgrades: Record<UpgradeKind, number>;
  machines: Machine[];
  nextId: number;
  star: { blockId: number; until: number } | null;
  stats: Stats;
  finishedAt: number | null;
  /** Nicht gespeichert: Ereignisse für Bild und Ton, Zeitpunkte der letzten Blöcke. */
  events: GameEvent[];
  recent: number[];
}

export function newPlayer(id: string): Player {
  return {
    id, x: 0, y: 0, z: 20, vy: 0, grounded: true, yaw: Math.PI, pitch: -0.12,
    clay: 0, bricks: 0, blowing: null, training: { level: 0, xp: 0 }, lift: null, tempo: { level: 0, xp: 0 }, run: null,
  };
}

export function newMachine(id: number, kind: MachineKind, x: number, z: number, rot: number, paid: number): Machine {
  const base = { id, x, z, rot, paid };
  switch (kind) {
    case 'mold': return { ...base, kind, clay: 0, dry: 0, bricks: 0 };
    case 'fan': return { ...base, kind };
    case 'crate': return { ...base, kind, bricks: 0, timer: 0 };
    case 'bench': case 'treadmill': return { ...base, kind };
    case 'belt': return { ...base, kind, path: [x, 0, z], items: [], rev: 0, pathRev: 0 };
    case 'hopper': return { ...base, kind, timer: 0 };
    case 'golem': return { ...base, kind, phase: 'fetch', bricks: 0, ramp: 0, target: null, timer: 0 };
  }
}

export function emptyGame(seed: number): Game {
  return {
    seed, time: 0, shekel: 0,
    tower: new Tower(generateBlueprint(TOWER)),
    players: {}, upgrades: { strength: 0, speed: 0, bowl: 0 },
    machines: [], nextId: 1, star: null,
    stats: {
      scoops: 0, filled: 0, blown: 0, taken: 0, placedByHand: 0, placedByGolems: 0,
      bought: 0, built: 0, earned: 0, stars: 0,
    },
    finishedAt: null, events: [], recent: [],
  };
}

export function newGame(seed = 1): Game {
  const g = emptyGame(seed);
  g.players.p1 = newPlayer('p1');
  for (const z of MOLD.start.zs) for (const x of MOLD.start.xs) g.machines.push(newMachine(g.nextId++, 'mold', x, z, 0, 0));
  g.machines.push(newMachine(g.nextId++, 'bench', BENCH_SPOT.x, BENCH_SPOT.z, BENCH_SPOT.rot, 0));
  g.machines.push(newMachine(g.nextId++, 'treadmill', TREADMILL_SPOT.x, TREADMILL_SPOT.z, TREADMILL_SPOT.rot, 0));
  return g;
}

/** Zufallszahl aus dem gespeicherten Seed (mulberry32). */
export function random(g: Game) {
  g.seed = (g.seed + 0x6d2b79f5) | 0;
  let t = g.seed;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
