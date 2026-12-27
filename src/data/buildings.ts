// Alle Gebäude des Baumenüs außer den ersten sieben, die in balance.ts stehen.
// Preise in Schekel, Zeiten in Sekunden, Längen in Metern.

export const CATEGORIES = ['clay', 'haul', 'belts', 'power', 'refine', 'gold', 'tower', 'monuments', 'rest', 'fun'] as const;
export type Category = (typeof CATEGORIES)[number];

/** Wie eine Maschine angetrieben wird. `hand`: jemand muss kurbeln, `shaft`: nur mit Welle, `boost`: Welle macht schneller. */
export type Drive = 'hand' | 'shaft' | 'boost' | 'self';

export interface Spec {
  cat: Category;
  base: number; growth: number; max?: number;
  /** Ab so vielen Blöcken am Turm zu kaufen. */
  unlock: number;
  /** Platzbedarf als Kreisradius. */
  r: number;
  /** Höhe, auf der man die Maschine ansieht. */
  eye?: number;
  /** Steht nur in Ufernähe. */
  river?: true;
  /** Man kann darüberlaufen. */
  flat?: true;
  /** Lässt sich mit U ausbauen. */
  levels?: true;
  drive?: Drive;
  /** Belastung pro Umdrehung. */
  stress?: number;
  /** Quelle: so viel Belastung trägt sie. */
  power?: number;
  /** So weit reicht die Verbindung zur nächsten Welle, und so viele Anschlüsse gibt es. */
  link?: number; ports?: number;
  /** Wirkungskreis. */
  range?: number;
  /** Zeit pro Arbeitsschritt und Menge pro Schritt. */
  interval?: number; batch?: number;
  capacity?: number; clay?: number;
  /** Trockner: Tempo, das dazukommt. */
  dry?: number;
}

const S = <T extends Record<string, Spec>>(v: T) => v as { [K in keyof T]: Spec };

export const STATIONS = S({
  // Lehm und Formen
  rack: { cat: 'clay', base: 60, growth: 1.12, max: 60, unlock: 60, r: 1.35, eye: 0.7, clay: 12 },
  sunstone: { cat: 'clay', base: 700, growth: 1.35, max: 16, unlock: 200, r: 0.8, eye: 1.6, range: 7, dry: 0.8, levels: true },
  clayPile: { cat: 'clay', base: 100, growth: 1.2, max: 30, unlock: 400, r: 1.2, eye: 0.5, clay: 60, levels: true },
  oven: { cat: 'clay', base: 900, growth: 1.35, max: 20, unlock: 800, r: 1.1, eye: 1, range: 3.6, dry: 3, levels: true },
  mudWheel: { cat: 'clay', base: 500, growth: 1.25, max: 16, unlock: 1500, r: 1.4, eye: 1.5, river: true, range: 7, interval: 1.1, drive: 'boost', stress: 4, levels: true },
  press: { cat: 'clay', base: 2400, growth: 1.3, max: 16, unlock: 2000, r: 1.3, eye: 1.2, clay: 60, capacity: 60, interval: 0.7, drive: 'self', levels: true },
  bellows: { cat: 'clay', base: 900, growth: 1.25, max: 16, unlock: 3600, r: 0.9, eye: 0.8, range: 5, dry: 2, drive: 'shaft', stress: 4, levels: true },
  dredge: { cat: 'clay', base: 3000, growth: 1.5, max: 16, unlock: 6000, r: 1.8, eye: 1.6, river: true, range: 10, interval: 0.3, drive: 'shaft', stress: 10, levels: true },

  // Transport
  walkway: { cat: 'haul', base: 20, growth: 1.05, max: 60, unlock: 100, r: 1, eye: 0.1, flat: true },
  cart: { cat: 'haul', base: 60, growth: 1.3, max: 16, unlock: 250, r: 0.8, eye: 0.6, capacity: 30, levels: true },
  loader: { cat: 'haul', base: 120, growth: 1.2, max: 30, unlock: 350, r: 0.6, eye: 1, range: 5, interval: 1, batch: 4, drive: 'self', levels: true },
  workPost: { cat: 'haul', base: 250, growth: 1.2, max: 16, unlock: 400, r: 0.5, eye: 1.2, range: 9, levels: true },
  store: { cat: 'haul', base: 300, growth: 1.4, max: 16, unlock: 500, r: 2, eye: 1.2, range: 8, capacity: 800, interval: 0.25, levels: true },
  quay: { cat: 'haul', base: 1200, growth: 1, max: 1, unlock: 2000, r: 1.8, eye: 0.6, river: true },
  arm: { cat: 'haul', base: 1800, growth: 1.3, max: 16, unlock: 3200, r: 0.9, eye: 1.4, range: 8, interval: 0.6, batch: 10, drive: 'shaft', stress: 6, levels: true },

  // Bänder
  merger: { cat: 'belts', base: 40, growth: 1, unlock: 600, r: 0.6, eye: 0.5, capacity: 8 },
  splitter: { cat: 'belts', base: 40, growth: 1, unlock: 600, r: 0.6, eye: 0.5, capacity: 8 },
  sorter: { cat: 'belts', base: 90, growth: 1, unlock: 1200, r: 0.6, eye: 0.6, capacity: 8 },
  stacker: { cat: 'belts', base: 90, growth: 1, unlock: 1200, r: 0.6, eye: 0.6, capacity: 32, batch: 16 },

  // Antrieb
  shaft: { cat: 'power', base: 10, growth: 1, unlock: 2500, r: 0.3, eye: 0.7, link: 2.6, ports: 2 },
  gearbox: { cat: 'power', base: 30, growth: 1, unlock: 2500, r: 0.4, eye: 0.7, link: 2.6, ports: 5 },
  crank: { cat: 'power', base: 120, growth: 1.05, max: 16, unlock: 2500, r: 0.6, eye: 0.9, drive: 'hand', power: 64, link: 1.6, ports: 1 },
  treadwheel: { cat: 'power', base: 700, growth: 1.1, max: 16, unlock: 2800, r: 1.5, eye: 1.5, drive: 'hand', power: 320, link: 2.4, ports: 2 },
  highShaft: { cat: 'power', base: 40, growth: 1, unlock: 3000, r: 0.4, eye: 1.4, link: 6, ports: 3 },
  cogs: { cat: 'power', base: 80, growth: 1, unlock: 3200, r: 0.5, eye: 0.8, link: 2.6, ports: 2 },
  waterWheel: { cat: 'power', base: 1600, growth: 1.1, max: 16, unlock: 3500, r: 1.6, eye: 1.5, river: true, drive: 'self', power: 256, link: 2.6, ports: 2 },

  // Veredeln
  polishStone: { cat: 'refine', base: 80, growth: 1.2, max: 20, unlock: 300, r: 0.7, eye: 0.8, drive: 'hand', interval: 0.8, capacity: 30, levels: true },
  polishWheel: { cat: 'refine', base: 900, growth: 1.35, max: 16, unlock: 1500, r: 1.1, eye: 1, drive: 'boost', stress: 4, interval: 1.4, capacity: 60, levels: true },
  scribe: { cat: 'refine', base: 900, growth: 1.35, max: 16, unlock: 1500, r: 0.9, eye: 0.8, drive: 'hand', interval: 2, capacity: 30, levels: true },
  glazeKiln: { cat: 'refine', base: 2000, growth: 1.4, max: 16, unlock: 2600, r: 1.3, eye: 1.2, drive: 'boost', stress: 4, interval: 2.2, capacity: 60, levels: true },
  sealPress: { cat: 'refine', base: 4000, growth: 1.35, max: 16, unlock: 6000, r: 1.1, eye: 1.2, drive: 'shaft', stress: 12, interval: 0.9, capacity: 60, levels: true },

  // Gold
  coffer: { cat: 'gold', base: 150, growth: 1.2, max: 20, unlock: 5000, r: 0.7, eye: 0.5, capacity: 500 },
  sieve: { cat: 'gold', base: 250, growth: 1.25, max: 16, unlock: 5000, r: 0.9, eye: 0.7, river: true, drive: 'hand', clay: 24, interval: 0.6, batch: 1, levels: true },
  crucible: { cat: 'gold', base: 1500, growth: 1.4, max: 16, unlock: 5000, r: 1.1, eye: 1, drive: 'hand', interval: 1.6, capacity: 60, levels: true },
  cradle: { cat: 'gold', base: 2500, growth: 1.4, max: 16, unlock: 9200, r: 1.3, eye: 1, drive: 'shaft', stress: 6, clay: 60, interval: 0.5, batch: 2, levels: true },

  // Turm
  table: { cat: 'tower', base: 400, growth: 1.25, max: 4, unlock: 0, r: 0.9, eye: 0.8 },
  ramp: { cat: 'tower', base: 25, growth: 1.02, max: 60, unlock: 150, r: 1.5, eye: 0.6, flat: true },
  chisel: { cat: 'tower', base: 150, growth: 1, max: 1, unlock: 300, r: 0.7, eye: 0.8 },
  scaffold: { cat: 'tower', base: 40, growth: 1.08, max: 40, unlock: 600, r: 1.2, eye: 1.2, flat: true },
  wideScaffold: { cat: 'tower', base: 70, growth: 1.08, max: 40, unlock: 600, r: 2.2, eye: 1.2, flat: true },
  lift: { cat: 'tower', base: 200, growth: 1.15, max: 16, unlock: 800, r: 1.1, eye: 1.4, range: 26, capacity: 40, interval: 1.6, batch: 1, levels: true },

  // Monumente
  gate: { cat: 'monuments', base: 300, growth: 1, max: 1, unlock: 500, r: 5.6, eye: 1.5 },
  procession: { cat: 'monuments', base: 800, growth: 1, max: 1, unlock: 1500, r: 6.6, eye: 0.8 },
  gardens: { cat: 'monuments', base: 1500, growth: 1, max: 1, unlock: 3000, r: 5.6, eye: 1.5 },
  lion: { cat: 'monuments', base: 3000, growth: 1, max: 1, unlock: 6000, r: 5, eye: 1.5 },
  ziggurat: { cat: 'monuments', base: 6000, growth: 1, max: 1, unlock: 10000, r: 6.6, eye: 1.5 },

  // Ausruhen und Trainieren
  treadmill: { cat: 'rest', base: 60, growth: 1.15, max: 16, unlock: 0, r: 1.1, eye: 0.7 },
  royalMill: { cat: 'rest', base: 300, growth: 1.25, max: 16, unlock: 0, r: 1.1, eye: 0.7 },
  tea: { cat: 'rest', base: 10, growth: 1, max: 20, unlock: 0, r: 0.5, eye: 0.7 },
  awning: { cat: 'rest', base: 60, growth: 1.3, max: 16, unlock: 150, r: 1.5, eye: 1.4 },
  hearth: { cat: 'rest', base: 150, growth: 1.4, max: 6, unlock: 250, r: 0.9, eye: 0.7 },
  jar: { cat: 'rest', base: 90, growth: 1.3, max: 16, unlock: 250, r: 0.5, eye: 0.7 },
  wardrobe: { cat: 'rest', base: 150, growth: 1.25, max: 16, unlock: 300, r: 0.8, eye: 1.2 },
  lounger: { cat: 'rest', base: 140, growth: 1.3, max: 16, unlock: 400, r: 1.1, eye: 0.5 },

  // Spaß und Chaos
  drum: { cat: 'fun', base: 60, growth: 1.25, max: 6, unlock: 200, r: 0.7, eye: 0.8 },
  goat: { cat: 'fun', base: 150, growth: 2, max: 3, unlock: 250, r: 0.7, eye: 0.6 },
  gong: { cat: 'fun', base: 80, growth: 1, max: 1, unlock: 400, r: 0.8, eye: 1.3 },
  litter: { cat: 'fun', base: 250, growth: 1.5, max: 2, unlock: 400, r: 1, eye: 0.9 },
  horn: { cat: 'fun', base: 350, growth: 1, max: 1, unlock: 500, r: 0.9, eye: 1.2 },
  flinger: { cat: 'fun', base: 120, growth: 1.2, max: 16, unlock: 800, r: 1, eye: 0.6 },
  catapult: { cat: 'fun', base: 700, growth: 1.4, max: 16, unlock: 1000, r: 1.5, eye: 1, range: 40, capacity: 60, interval: 5, batch: 4, levels: true },
  trebuchet: { cat: 'fun', base: 1000, growth: 1.4, max: 16, unlock: 1200, r: 2.2, eye: 1.4, range: 75, capacity: 120, interval: 8, batch: 10, levels: true },
  ape: { cat: 'fun', base: 1000, growth: 1.5, max: 6, unlock: 2600, r: 0.6, eye: 0.7, range: 6 },
  storks: { cat: 'fun', base: 2000, growth: 1.4, max: 16, unlock: 3000, r: 1.2, eye: 1.5, range: 110, capacity: 60, interval: 1.4, batch: 1, levels: true },
  idol: { cat: 'fun', base: 12000, growth: 1, max: 1, unlock: 7200, r: 1.4, eye: 1.5 },
});
export type StationKind =
  | 'rack' | 'sunstone' | 'clayPile' | 'oven' | 'mudWheel' | 'press' | 'bellows' | 'dredge'
  | 'walkway' | 'cart' | 'loader' | 'workPost' | 'store' | 'quay' | 'arm'
  | 'merger' | 'splitter' | 'sorter' | 'stacker'
  | 'shaft' | 'gearbox' | 'crank' | 'treadwheel' | 'highShaft' | 'cogs' | 'waterWheel'
  | 'polishStone' | 'polishWheel' | 'scribe' | 'glazeKiln' | 'sealPress'
  | 'coffer' | 'sieve' | 'crucible' | 'cradle'
  | 'table' | 'ramp' | 'chisel' | 'scaffold' | 'wideScaffold' | 'lift'
  | 'gate' | 'procession' | 'gardens' | 'lion' | 'ziggurat'
  | 'treadmill' | 'royalMill' | 'tea' | 'awning' | 'hearth' | 'jar' | 'wardrobe' | 'lounger'
  | 'drum' | 'goat' | 'gong' | 'litter' | 'horn' | 'flinger' | 'catapult' | 'trebuchet' | 'ape' | 'storks' | 'idol';
export const STATION_KINDS = Object.keys(STATIONS) as StationKind[];
export const isStationKind = (k: string): k is StationKind => Object.hasOwn(STATIONS, k);

/** Ausbau: Jede Stufe bringt die Hälfte des Grundtempos dazu. */
export const LEVEL = { max: 3, cost: 0.8, growth: 2.2, gain: 0.5 };

/** Ziegelarten: einfach, poliert, glasiert, golden. Beschriftet zählt 4 dazu. */
export const BRICK = { value: [1, 2, 5, 30], points: [10, 25, 60, 300], carved: 2, carvedPoints: 250, kinds: 8 };

export const POWER = { rpm: 16, cogs: 8, maxRpm: 32 };
/** So viel schafft ein Posten oder Affe gegenüber einem Spieler. */
export const CREW = { post: 0.75, ape: 0.5 };

export const GOLD = {
  /** Platz ohne Truhe. */
  base: 200,
  cost: [20, 16, 12], hotCost: [15, 12, 9], hot: 85,
  /** Hitze pro Sekunde: von Hand, mit Blasebalg, Verlust. */
  hand: 12, bellows: 20, loss: 4, handMax: 75,
};

export const CART = { reach: 2, speed: 0.9 };
export const LITTER = { speed: 1.6 };
export const WALKWAY = { speed: 1.8, half: 1.1 };
export const FLIGHT = { throw: 1.8, storks: 4, lift: 1.4, liftLayer: 26, player: 2.4 };

/** Segen eines fertigen Monuments mit einfachen Ziegeln. Besseres Material hebt ihn bis zum `maxFactor`. */
export const BLESSING = { gate: 0.25, procession: 0.12, gardens: 0.25, lion: 0.15, ziggurat: 3, gain: 0.35, maxFactor: 12 };

export const REST = {
  tea: { time: 90, speed: 0.1 }, jar: { time: 150, speed: 0.15 },
  hearth: { time: 240, carry: 3, cost: 8 }, lounger: { time: 240, xp: 0.5 },
  awning: 0.04, awnings: 5, goat: 0.08, idol: 0.1, royalXp: 2.5,
};
/** Schwung für alle Lehmlinge. */
export const PEP = { drum: { time: 25, factor: 1.3, wait: 40 }, gong: { time: 12, factor: 1.2, wait: 30 }, horn: { time: 50, factor: 1.6, wait: 150 } };

/** Das Rundboot legt an, bleibt eine Weile und bringt jedes Mal ein anderes Angebot. */
export const TRADE = {
  cycle: 300, stay: 150,
  offers: [
    { give: 'shekel', cost: 500, get: 'gold', amount: 60 },
    { give: 'gold', cost: 30, get: 'shekel', amount: 1100 },
    { give: 'shekel', cost: 300, get: 'pep', amount: 180 },
    { give: 'shekel', cost: 900, get: 'glazed', amount: 40 },
    { give: 'shekel', cost: 350, get: 'polished', amount: 60 },
  ] as const,
};
