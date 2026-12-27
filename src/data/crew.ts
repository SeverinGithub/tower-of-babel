// Schafftis: die kleinen Arbeiter. Wo sie Platz haben, welcher Wert dort zählt und was er bringt.
import type { MachineKind } from './balance';

/** Kraft, Tempo, Geschick. */
export const STATS = ['strength', 'speed', 'skill'] as const;
export type Stat = (typeof STATS)[number];
export type Stats3 = Record<Stat, number>;

export const SCHAFFTI = {
  /** Werte gehen von 1 bis 5. Mit lauter Dreien trägt ein Schaffti so viel und so schnell, wie GOLEM es angibt. */
  min: 1, max: 5, average: 3,
  /** So viel schneller arbeitet eine Maschine pro Punkt des Werts, der dort zählt. */
  gain: 0.1,
  /** Handarbeit: Anteil am Tempo eines Spielers, fest und pro Punkt. */
  hand: 0.4, handPerPoint: 0.1,
  /** Beim Tragen, pro Punkt über oder unter dem Durchschnitt. */
  carryPerPoint: 1, speedPerPoint: 0.08, placePerPoint: 0.15,
};

const at = (stat: Stat, slots = 1) => ({ stat, slots });
export const CREW: Partial<Record<MachineKind, { stat: Stat; slots: number }>> = {
  // Lehm und Formen
  fan: at('speed'), hopper: at('strength'), oven: at('skill'), bellows: at('strength'),
  mudWheel: at('strength'), dredge: at('strength', 2), press: at('strength', 2),
  // Lagern und Verladen
  crate: at('speed'), store: at('speed', 2), loader: at('speed'),
  // Antrieb
  crank: at('strength'), treadwheel: at('speed', 2),
  // Veredeln und Gold
  polishStone: at('skill'), polishWheel: at('skill'), scribe: at('skill'), glazeKiln: at('skill', 2), sealPress: at('strength', 2),
  sieve: at('skill'), cradle: at('skill'), crucible: at('skill'),
  // Zum Turm
  lift: at('strength'), catapult: at('strength'), trebuchet: at('strength', 2), storks: at('skill'),
};
