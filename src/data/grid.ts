// Das Bauraster: wie viele Zellen jede Maschine belegt und an welcher Zelle etwas hinein- oder herauskommt.
// Eine Zelle ist 1 m groß und liegt mittig auf ganzen Koordinaten. Ein Turmblock belegt genau 3 × 3 Zellen.
import type { MachineKind } from './balance';
import type { StationKind } from './buildings';

/** Seiten einer Maschine, die nicht gedreht ist: vorn ist +z, rechts ist +x. */
export const FRONT = 0, RIGHT = 1, BACK = 2, LEFT = 3;
export type Side = 0 | 1 | 2 | 3;

export interface Port {
  io: 'in' | 'out';
  /** An Ziegel-Anschlüsse passt ein Band. Lehm kommt von Hand oder aus Trichter und Schöpfwerk. */
  ware: 'brick' | 'clay';
  /** Zelle in der Maschine, von links hinten gezählt, und die Seite, an der es hinaus- oder hineingeht. */
  x: number; z: number; side: Side;
}

interface Layout {
  /** Breite und Tiefe in Zellen. */
  size: readonly [w: number, d: number];
  ports?: readonly Port[];
  /** Spalten links und rechts vom Modell, in denen nur die Ablage steht. */
  trays?: readonly [left: 0 | 1, right: 0 | 1];
}

const port = (io: Port['io'], side: Side, x: number, z: number, ware: Port['ware'] = 'brick'): Port => ({ io, ware, x, z, side });
const only = (w: number, d: number): Layout => ({ size: [w, d] });
/** Links hinein, rechts hinaus. Beide Ablagen haben eine eigene Zelle in Reihe `z`. */
const refiner = (w: number, d: number, z: number): Layout =>
  ({ size: [w, d], trays: [1, 1], ports: [port('in', LEFT, 0, z), port('out', RIGHT, w - 1, z)] });
const thrower = (w: number, d: number, z: number): Layout => ({ size: [w, d], trays: [1, 0], ports: [port('in', LEFT, 0, z)] });
/** Lager: zwei Eingänge links, zwei Ausgänge rechts. */
const storage = (n: number, rows: number[]): Layout =>
  ({ size: [n, n], ports: rows.flatMap((z) => [port('in', LEFT, 0, z), port('out', RIGHT, n - 1, z)]) });
const node = (...ports: [Port['io'], Side][]): Layout => ({ size: [1, 1], ports: ports.map(([io, side]) => port(io, side, 0, 0)) });
/** Monumente nehmen Ziegel in der Mitte jeder Seite an. */
const monument = (w: number, d: number): Layout => {
  const x = Math.floor(w / 2), z = Math.floor(d / 2);
  return { size: [w, d], ports: [port('in', FRONT, x, d - 1), port('in', RIGHT, w - 1, z), port('in', BACK, x, 0), port('in', LEFT, 0, z)] };
};

export const GRID: Record<MachineKind, Layout> = {
  mold: only(2, 1), fan: only(1, 1), hopper: only(2, 2), golem: only(1, 1), bench: only(3, 2), treadmill: only(2, 3), belt: only(1, 1),
  crate: storage(2, [0, 1]),
  // Lehm und Formen
  rack: { size: [3, 2], ports: [port('in', LEFT, 0, 1, 'clay'), port('out', RIGHT, 2, 1)] },
  sunstone: only(1, 1), oven: only(2, 2), mudWheel: only(3, 2), bellows: only(1, 2), dredge: only(4, 3),
  clayPile: { size: [2, 2], ports: [port('in', FRONT, 0, 1, 'clay')] },
  press: { size: [4, 2], trays: [1, 1], ports: [port('in', LEFT, 0, 1, 'clay'), port('out', RIGHT, 3, 1)] },
  // Transport
  walkway: only(2, 2), cart: only(1, 2), loader: only(1, 1), workPost: only(1, 1), store: storage(4, [1, 2]), quay: only(3, 4), arm: only(2, 2),
  // Bänder
  merger: node(['in', BACK], ['in', LEFT], ['in', RIGHT], ['out', FRONT]),
  splitter: node(['in', BACK], ['out', FRONT], ['out', LEFT], ['out', RIGHT]),
  sorter: node(['in', BACK], ['out', FRONT], ['out', LEFT], ['out', RIGHT]),
  stacker: node(['in', BACK], ['out', FRONT]),
  // Antrieb
  shaft: only(1, 1), gearbox: only(1, 1), crank: only(2, 1), treadwheel: only(3, 2), highShaft: only(1, 1), cogs: only(1, 1), waterWheel: only(3, 2),
  // Veredeln und Gold
  polishStone: refiner(3, 1, 0), polishWheel: refiner(4, 1, 0), scribe: refiner(4, 2, 1), glazeKiln: refiner(5, 3, 1), sealPress: refiner(4, 2, 1),
  crucible: refiner(4, 2, 1), coffer: only(1, 1),
  sieve: { size: [2, 1], ports: [port('in', LEFT, 0, 0, 'clay')] },
  cradle: { size: [3, 2], ports: [port('in', LEFT, 0, 1, 'clay')] },
  // Turm
  table: only(2, 1), ramp: only(2, 4), chisel: only(2, 1), scaffold: only(2, 2), wideScaffold: only(4, 2), lift: thrower(3, 2, 1),
  // Monumente
  gate: monument(11, 4), procession: monument(7, 15), gardens: monument(12, 9), lion: monument(5, 15), ziggurat: monument(13, 13),
  // Ausruhen, Trainieren und Spaß
  royalMill: only(2, 3), tea: only(1, 1), awning: only(3, 3), hearth: only(2, 2), jar: only(1, 1), wardrobe: only(2, 1), lounger: only(1, 2),
  drum: only(1, 1), goat: only(1, 2), gong: only(2, 1), litter: only(2, 3), horn: only(1, 2), flinger: only(2, 2),
  catapult: thrower(3, 3, 1), trebuchet: thrower(4, 3, 1), ape: only(1, 1), storks: thrower(3, 2, 1), idol: only(3, 3),
};

/** Was fährt oder läuft, wird nur beim Bauen ausgerichtet und belegt danach keine Zellen. Radius in Metern. */
export const MOBILE: Partial<Record<MachineKind | StationKind, number>> = { golem: 0.4, cart: 0.8, litter: 1 };
