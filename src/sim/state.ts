import { generateBlueprint, TOWER } from './blueprint';
import { Tower } from './tower';
import { BENCH_SPOT, MOLD, TREADMILL_SPOT, UPGRADES, type MachineKind, type UpgradeKind } from '../data/balance';
import { snap } from './grid';
import type { StationKind } from '../data/buildings';
import { SCHAFFTI, type Stats3 } from '../data/crew';
import { nameFor, STALL_SPOT, type Sort } from '../data/stall';
import type { Stock } from './stock';
import type { LiftQuality } from './training';

export interface Player extends Stock {
  id: string;
  x: number; y: number; z: number;
  vy: number;
  grounded: boolean;
  yaw: number; pitch: number;
  /** Lehm im Topf oder Eimer, in Gramm. */
  clay: number;
  /** Form, die gerade angepustet wird, oder Maschine, an der jemand arbeitet. */
  blowing: number | null;
  /** Trainierte Kraft: Stufe und XP seit der letzten Stufe. */
  training: { level: number; xp: number };
  /** Läuft gerade ein Satz an der Hantelbank? */
  lift: Lift | null;
  /** Karren, den der Spieler gerade schiebt. */
  ride: number | null;
  /** Stärkungen und bis wann sie wirken. */
  boost: { jar: number; hearth: number };
  /** Flug aus der Spielerschleuder. Rechnet jeder für sich selbst. */
  fly: { from: [number, number, number]; to: [number, number, number]; t: number } | null;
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

interface MachineBase { id: number; x: number; z: number; rot: number; paid: number; level?: number }
export interface Mold extends MachineBase { kind: 'mold'; clay: number; dry: number; bricks: number }
export interface Fan extends MachineBase { kind: 'fan' }
export interface Crate extends MachineBase, Stock { kind: 'crate'; timer: number }
export interface Hopper extends MachineBase { kind: 'hopper'; timer: number }
export interface Belt extends MachineBase {
  kind: 'belt';
  /** x, y, z im Wechsel, ein Punkt pro Meter. */
  path: number[];
  /** Weg jedes Ziegels vom Anfang, der vorderste zuerst. */
  items: number[];
  /** Art jedes Ziegels, gleiche Reihenfolge wie `items`. */
  wares: number[];
  /** Zählen hoch, wenn Ziegel dazukommen oder gehen und wenn sich die Strecke ändert. */
  rev: number; pathRev: number;
}
export interface Bench extends MachineBase { kind: 'bench' }
export interface Treadmill extends MachineBase { kind: 'treadmill' }
/** Ein Schafti auf der Theke. Nach dem Kauf behält er seine Nummer. */
export interface Offer { id: number; sort: Sort; name: string; stats: Stats3 }
export interface Stall extends MachineBase {
  kind: 'stall';
  /** Ein Eintrag pro Platz, null ist verkauft. */
  offers: (Offer | null)[];
  /** Spielzeit, zu der neue kommen. */
  next: number;
}
export type GolemPhase = 'fetch' | 'approach' | 'climb' | 'search' | 'deliver' | 'place' | 'return';
export interface Golem extends MachineBase, Stock {
  kind: 'golem';
  phase: GolemPhase;
  /** Fortschritt auf der Spiralrampe in Umdrehungen. */
  ramp: number;
  target: number | null;
  timer: number;
  stats: Stats3;
  sort: Sort;
  name: string;
  /** Maschine, an der dieser Schafti arbeitet. null: Er trägt Ziegel. */
  job: number | null;
}
/** Alle übrigen Gebäude. Was die Felder bedeuten, hängt von der Art ab, siehe stations.ts. */
export interface Station extends MachineBase, Stock {
  kind: StationKind;
  /** Fertige Ziegel zum Abholen. */
  out: Stock;
  clay: number;
  /** Zeit seit dem letzten Arbeitsschritt. */
  timer: number;
  /** Hitze am Tiegel bis 100, Wartezeit am Stapler. */
  heat: number;
  /** Tempo der Welle, 0 heißt Stillstand. */
  speed: number;
  /** Läuft gerade? */
  on: boolean;
  /** Eingestellte Ziegelart, letzter Ausgang oder letzter Handel. */
  note: number;
  /** Ziegel, die gerade zum Turm fliegen. */
  air: { block: number; t: number; kind: number }[];
}
export type Machine = Mold | Fan | Crate | Hopper | Golem | Bench | Treadmill | Belt | Stall | Station;

export interface Stats {
  scoops: number; filled: number; blown: number; taken: number;
  placedByHand: number; placedByGolems: number; placedByMachines: number;
  bought: number; built: number; earned: number; stars: number;
}

export type GameEvent =
  | { type: 'scoop' | 'fill' | 'take'; x: number; z: number; by: string }
  | { type: 'buy' | 'remove'; x: number; z: number }
  | { type: 'hire'; name: string; by: string }
  | { type: 'moldReady'; x: number; z: number }
  | { type: 'place'; blockId: number; value: number; star: boolean; by: string; kind: number }
  | { type: 'swap'; blockId: number; kind: number; by: string }
  | { type: 'throw'; x: number; z: number; blockId: number; kind: number; style: 'arc' | 'stork' | 'lift' }
  | { type: 'use'; kind: StationKind; x: number; z: number; by: string }
  | { type: 'monument'; kind: StationKind }
  | { type: 'layer'; layer: number }
  | { type: 'star'; blockId: number }
  | { type: 'lift'; quality: LiftQuality; combo: number; xp: number; by: string }
  | { type: 'strengthUp'; level: number; by: string }
  | { type: 'stride'; fast: boolean; by: string }
  | { type: 'tempoUp'; level: number; by: string }
  | { type: 'finished' };

export interface Game {
  /** Nur in der Admin-Welt: Freischaltungen gelten nicht. Steht nicht im Spielstand. */
  unlockAll?: boolean;
  seed: number;
  time: number;
  shekel: number;
  tower: Tower;
  players: Record<string, Player>;
  upgrades: Record<UpgradeKind, number>;
  machines: Machine[];
  nextId: number;
  star: { blockId: number; until: number } | null;
  /** Goldsplitter der Gruppe. */
  gold: number;
  /** Schwung für alle Schaftis. */
  pep: { until: number; factor: number };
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
    ride: null, boost: { jar: 0, hearth: 0 }, fly: null,
  };
}

/** Neue Maschine, immer genau auf dem Raster. */
export function newMachine(id: number, kind: MachineKind, atX: number, atZ: number, turn: number, paid: number): Machine {
  const { x, z, rot } = snap(kind, atX, atZ, turn);
  const base = { id, x, z, rot, paid };
  switch (kind) {
    case 'mold': return { ...base, kind, clay: 0, dry: 0, bricks: 0 };
    case 'fan': return { ...base, kind };
    case 'crate': return { ...base, kind, bricks: 0, timer: 0 };
    case 'bench': case 'treadmill': return { ...base, kind };
    case 'belt': return { ...base, kind, path: [x, 0, z], items: [], wares: [], rev: 0, pathRev: 0 };
    case 'hopper': return { ...base, kind, timer: 0 };
    case 'golem': return { ...base, kind, phase: 'fetch', bricks: 0, ramp: 0, target: null, timer: 0, stats: { strength: SCHAFFTI.average, speed: SCHAFFTI.average, skill: SCHAFFTI.average }, sort: 'orange', name: nameFor(id), job: null };
    case 'stall': return { ...base, kind, offers: [], next: 0 };
    default: return { ...base, kind, bricks: 0, out: { bricks: 0 }, clay: 0, timer: 0, heat: 0, speed: 0, on: false, note: 0, air: [] };
  }
}

export function emptyGame(seed: number): Game {
  return {
    seed, time: 0, shekel: 0,
    tower: new Tower(generateBlueprint(TOWER)),
    players: {}, upgrades: Object.fromEntries(UPGRADES.map((k) => [k, 0])) as Record<UpgradeKind, number>,
    machines: [], nextId: 1, star: null, gold: 0, pep: { until: 0, factor: 1 },
    stats: {
      scoops: 0, filled: 0, blown: 0, taken: 0, placedByHand: 0, placedByGolems: 0, placedByMachines: 0,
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
  g.machines.push(newMachine(g.nextId++, 'stall', STALL_SPOT.x, STALL_SPOT.z, STALL_SPOT.rot, 0));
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
