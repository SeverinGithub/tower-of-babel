// Nachrichten zwischen Host und Gästen. Der Host rechnet das Spiel, Gäste schicken Befehle.
import { BELT, TREADMILL, UPGRADES, WORLD, type MachineKind, type UpgradeKind } from '../data/balance';
import { STATION_KINDS } from '../data/buildings';
import { STATS } from '../data/crew';
import type { Sort } from '../data/stall';
import type { Command } from '../sim/commands';
import type { Game, GameEvent, GolemPhase, Lift, Machine, Player, Station, Stats } from '../sim/state';

/** Erhöhen, sobald alte und neue Fassungen nicht mehr zusammen spielen können. */
export const PROTOCOL = 10;
export const MAX_PLAYERS = 8;

/** Eine Verbindung zu genau einer Gegenstelle. Reihenfolge und Zustellung sind garantiert. */
export interface Link {
  send(msg: unknown): void;
  close(): void;
  onMessage: (msg: unknown) => void;
  onClose: () => void;
}

export type Position = [x: number, y: number, z: number, yaw: number, pitch: number];
export type PlayerRow = [id: string, name: string, pos: Position, clay: number, bricks: number, training: Player['training'], lift: Lift | null, rest: PlayerExtra];
/** Laufband und alles, was erst mit den vielen Gebäuden dazukam. */
export type PlayerExtra = Pick<Player, 'fine' | 'tempo' | 'run' | 'ride' | 'boost'>;
export const playerExtra = ({ fine, tempo, run, ride, boost }: Player): PlayerExtra => ({ fine, tempo, run, ride, boost });
export type MachineRow = [id: number, kind: MachineKind, x: number, z: number, rot: number, paid: number, ...rest: (number | string)[]];

export interface StateMessage {
  t: 'state';
  time: number; shekel: number; gold: number; pep: Game['pep'];
  upgrades: Record<UpgradeKind, number>;
  star: Game['star'];
  stats: Stats;
  finishedAt: number | null;
  /** Blöcke in der letzten Minute. */
  rate: number;
  players: PlayerRow[];
  /** Nur geänderte Maschinen und die Nummern der entfernten. */
  machines: MachineRow[];
  gone: number[];
  events: GameEvent[];
}
export type HostMessage =
  | { t: 'welcome'; id: string; save: string; names: [id: string, name: string][] }
  | { t: 'refused'; reason: 'version' | 'full' }
  | { t: 'bye' }
  | StateMessage;
export type GuestMessage =
  | { t: 'hello'; protocol: number; name: string }
  | { t: 'pos'; pos: Position }
  | { t: 'cmd'; pos: Position; cmd: Command }
  | { t: 'ping' };

const round = (v: number) => Math.round(v * 100) / 100;

export function packMachine(m: Machine): MachineRow {
  const row: MachineRow = [m.id, m.kind, round(m.x), round(m.z), round(m.rot), m.paid];
  if (m.kind === 'mold') row.push(m.clay, round(m.dry), m.bricks);
  if (m.kind === 'crate') row.push(m.bricks, packList(m.fine));
  // Weg auf zwei Stellen genau. Den Weg lässt der Host weg, solange der Gast ihn schon hat.
  if (m.kind === 'belt') row.push(m.path.map(round).join(' '), m.items.map(round).join(' '), m.rev, m.pathRev, m.wares.join(''));
  if (m.kind === 'golem') row.push(m.phase, m.bricks, round(m.timer), packList(m.fine), m.job ?? 0, STATS.map((s) => m.stats[s]).join(' '), m.sort, m.name);
  if (m.kind === 'stall') row.push(round(m.next), JSON.stringify(m.offers));
  // Zeitzähler bleiben beim Host, sonst ginge jede laufende Maschine zehnmal pro Sekunde übers Netz
  if (isStation(m)) {
    row.push(m.bricks, packList(m.fine), m.out.bricks, packList(m.out.fine), m.clay, Math.round(m.heat),
      round(m.speed), Number(m.on), round(m.note), m.level ?? 0);
  }
  return row;
}

const packList = (v: number[] | undefined) => (v ? v.join(' ') : '');
const fineOf = (v: unknown) => (v ? { fine: numbers(v) } : {});
const isStation = (m: Machine): m is Station => (STATION_KINDS as string[]).includes(m.kind);
const numbers = (v: unknown) => (v ? String(v).split(' ').map(Number) : []);

export function unpackMachine(row: MachineRow): Machine {
  const [id, kind, x, z, rot, paid, a, b, c, d, e, f, h, i, j, k] = row;
  const base = { id, x, z, rot, paid };
  switch (kind) {
    case 'mold': return { ...base, kind, clay: a as number, dry: b as number, bricks: c as number };
    case 'crate': return { ...base, kind, bricks: a as number, ...fineOf(b), timer: 0 };
    case 'golem': {
      const [strength, speed, skill] = numbers(f);
      return { ...base, kind, phase: a as GolemPhase, bricks: b as number, timer: c as number, ramp: 0, target: null, ...fineOf(d), job: (e as number) || null, stats: { strength, speed, skill }, sort: h as Sort, name: i as string };
    }
    case 'belt': return { ...base, kind, path: numbers(a), items: numbers(b), rev: c as number, pathRev: d as number, wares: [...String(e ?? '')].map(Number) };
    case 'hopper': return { ...base, kind, timer: 0 };
    case 'stall': return { ...base, kind, next: a as number, offers: JSON.parse(b as string) };
    case 'fan': case 'bench': case 'treadmill': return { ...base, kind };
    default: return {
      ...base, kind, bricks: a as number, ...fineOf(b), out: { bricks: c as number, ...fineOf(d) }, clay: e as number, heat: f as number,
      speed: h as number, on: i === 1, note: j as number, level: k as number, timer: 0, air: [],
    };
  }
}

// Was von Gästen kommt, wird geprüft: Ein kaputter oder böswilliger Gast darf den Spielstand nicht beschädigen.

const finite = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);
const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
const MACHINES: string[] = ['mold', 'fan', 'crate', 'hopper', ...STATION_KINDS];

export function cleanName(v: unknown) {
  const name = typeof v === 'string' ? [...v.replace(/[\p{C}\s]+/gu, ' ').trim()].slice(0, 16).join('') : '';
  return name || 'Baumeister';
}

export function parsePosition(v: unknown): Position | null {
  if (!Array.isArray(v) || v.length !== 5 || !v.every(finite)) return null;
  const [x, y, z, yaw, pitch] = v as Position;
  return [clamp(x, -WORLD.halfWidth, WORLD.halfWidth), clamp(y, 0, 400), clamp(z, WORLD.minZ, WORLD.waterZ + 1), yaw, clamp(pitch, -1.5, 1.5)];
}

/** Baut aus Rohdaten einen gültigen Befehl für genau diesen Spieler. */
export function parseCommand(v: unknown, playerId: string): Command | null {
  if (typeof v !== 'object' || v === null) return null;
  const c = v as Record<string, unknown>;
  switch (c.type) {
    case 'scoop': return { type: 'scoop', playerId };
    case 'layBelt':
      return (c.from === null || finite(c.from)) && Array.isArray(c.points) && c.points.length <= (BELT.maxPieces + 1) * 2 && c.points.every(finite)
        ? { type: 'layBelt', playerId, from: c.from, points: c.points } : null;
    case 'removeBelt': return finite(c.machineId) && (c.at === null || finite(c.at)) ? { type: 'removeBelt', playerId, machineId: c.machineId, at: c.at } : null;
    case 'stopTraining': return { type: 'stopTraining', playerId };
    case 'lift': return finite(c.pos) ? { type: 'lift', playerId, pos: clamp(c.pos, 0, 1) } : null;
    case 'stride': return finite(c.speed) ? { type: 'stride', playerId, speed: clamp(c.speed, 0, TREADMILL.maxSpeed) } : null;
    case 'fillMold': case 'takeBricks': case 'remove': case 'startTraining': case 'use': case 'store': case 'improve': case 'assign': case 'dismiss':
      return finite(c.machineId) ? { type: c.type, playerId, machineId: c.machineId } : null;
    case 'hire': return finite(c.machineId) && finite(c.offerId) ? { type: 'hire', playerId, machineId: c.machineId, offerId: c.offerId } : null;
    case 'blow': return c.machineId === null || finite(c.machineId) ? { type: 'blow', playerId, machineId: c.machineId } : null;
    case 'placeBlock': return Number.isInteger(c.blockId) ? { type: 'placeBlock', playerId, blockId: c.blockId as number } : null;
    case 'swapBlock': return Number.isInteger(c.blockId) ? { type: 'swapBlock', playerId, blockId: c.blockId as number } : null;
    case 'buyUpgrade': return (UPGRADES as unknown[]).includes(c.kind) ? { type: 'buyUpgrade', playerId, kind: c.kind as UpgradeKind } : null;
    case 'build':
      return MACHINES.includes(c.kind as string) && finite(c.x) && finite(c.z) && finite(c.rot)
        ? { type: 'build', playerId, kind: c.kind as MachineKind, x: c.x, z: c.z, rot: c.rot } : null;
    default: return null;
  }
}
