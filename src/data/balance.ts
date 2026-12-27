// Alle Balancing-Zahlen. Preise in Schekel, Zeiten in Sekunden, Längen in Metern.

import { STATIONS, type StationKind } from './buildings';

export type BasicKind = 'mold' | 'fan' | 'crate' | 'hopper' | 'golem' | 'bench' | 'belt';
export type MachineKind = BasicKind | StationKind;
export type UpgradeKind = 'strength' | 'speed' | 'bowl' | 'arms' | 'breath' | 'gear' | 'lore' | 'spells';
export const UPGRADES: UpgradeKind[] = ['strength', 'speed', 'bowl', 'arms', 'breath', 'gear', 'lore', 'spells'];
export type ItemKind = MachineKind | UpgradeKind;

export const PRICES: Record<ItemKind, { base: number; growth: number; max?: number }> = {
  ...STATIONS,
  mold: { base: 15, growth: 1.15 },
  strength: { base: 25, growth: 1.5 },
  speed: { base: 30, growth: 1.6, max: 10 },
  bowl: { base: 40, growth: 1, max: 1 },
  arms: { base: 60, growth: 4, max: 4 },
  breath: { base: 50, growth: 6, max: 3 },
  gear: { base: 80, growth: 4, max: 4 },
  lore: { base: 200, growth: 3, max: 5 },
  spells: { base: 600, growth: 3, max: 3 },
  fan: { base: 60, growth: 1.25 },
  crate: { base: 90, growth: 1.25 },
  hopper: { base: 130, growth: 1.3 },
  golem: { base: 160, growth: 1.1 },
  /** Steht von Anfang an da und ist nicht zu kaufen. */
  bench: { base: 0, growth: 1, max: 0 },
  /** Pro Meter. */
  belt: { base: 3, growth: 1 },
};

export const REFUND = 0.5;

/** Wirkung pro Stufe der Upgrades: Reichweite in Metern, sonst Anteile. */
export const UPGRADE = { arms: 0.6, breath: 0.6, gear: 0.25, lore: 0.15, spells: 0.15 };

export const CLAY = {
  perMold: 3,
  bowlCapacity: 3,
  /** Mit der größeren Schale: Lehm pro Schaufel und Fassungsvermögen. */
  bigScoop: 3,
  bigCapacity: 9,
};

export const MOLD = { bricks: 3, dryTime: 16, blowFactor: 3 };

export const PLAYER = {
  carry: 3,
  walk: 4.6,
  run: 7.4,
  speedPerLevel: 0.08,
  /** Pro trainierter Stufe auf dem Laufband. */
  pacePerLevel: 0.03,
  reach: 5.5,
  /** So weit nach oben oder unten lassen sich Blöcke setzen. */
  reachUp: 2.6,
  /** Reicht genau, um auf einen Block zu springen. */
  jump: 9.4,
  gravity: 16,
  height: 1.7,
  radius: 0.3,
  /** Etwas mehr als ein Tritt der Wendeltreppe. */
  stepUp: 0.68,
};

export const FAN = { radius: 4, bonus: 1 };
export const CRATE = { radius: 5, capacity: 60, interval: 0.5 };
export const HOPPER = { radius: 4.5, interval: 0.5, minZ: 22 };
export const GOLEM = { carry: 8, speed: 6, patience: 4, placeTime: 0.35 };

export const BELT = {
  speed: 3, gap: 0.45, width: 0.7,
  /** So nah muss eine Kiste am Anfang oder Ende stehen. */
  crateReach: 2.5, crateCapacity: CRATE.capacity,
  /** So nah am Ende verlängert ein neues Band das alte. */
  snap: 1.5,
  /** Höchster Knick pro Meter und höchste Stufe pro Meter. */
  maxTurn: 0.5, maxStep: 1.1,
  maxPieces: 400,
  /** Länge am Ende, aus der Lehmlinge sich bedienen, und Umkreis für Spieler. */
  pickup: 4, playerPickup: 3,
  /** So viele Meter vor dem Ende zählen für Lehmlinge schon als „kommt gleich“. */
  lookAhead: 40,
} as const;

/** Fester Platz der Hantelbank neben den ersten Formen: rechts, wenn man vom Fluss zum Turm schaut. */
export const BENCH_SPOT = { x: 5.8, z: 27.5, rot: -Math.PI * 0.8 };

/** Hantelbank. Längen auf der Leiste gehen von 0 bis 1, `perfect` und `good` sind der erlaubte Abstand zur Mitte. */
export const TRAINING = {
  /** Jede Stufe trägt einen Ziegel mehr. */
  maxLevel: 10,
  xpBase: 100, xpGrowth: 1.5,
  xp: { perfect: 12, good: 6, miss: 0 },
  perfect: 0.035, good: 0.1,
  targetRange: [0.25, 0.75],
  /** Leistenlängen pro Sekunde. Mit jeder Combo wird die Nadel schneller. */
  needle: 0.7, needlePerCombo: 0.04, maxNeedle: 1.5,
  factorPerCombo: 0.1, maxFactor: 2,
  /** So lange bewegt sich die Hantel nach einem Zug. Nur fürs Auge, der nächste Zug geht sofort. */
  rest: 0.35, missRest: 0.5,
} as const;

export const STAR = { every: 200, duration: 90, factor: 30 };

export const blockValue = (layer: number) => 4 + Math.floor(layer / 5);

/** Platzbedarf auf dem Boden als Kreisradius. */
export const FOOTPRINT: Record<MachineKind, number> = {
  ...(Object.fromEntries(Object.entries(STATIONS).map(([k, s]) => [k, s.r])) as Record<StationKind, number>),
  mold: 0.75, fan: 0.5, crate: 0.85, hopper: 0.95, golem: 0.4, bench: 1.15, belt: 0.35,
};

export const WORLD = {
  /** Ab hier beginnt das Lehmufer, danach das Wasser. */
  bankZ: 29.5,
  waterZ: 32,
  halfWidth: 85,
  minZ: -170,
  /** Um den Turm bleibt ein Weg frei. */
  towerMargin: 1.6,
};
