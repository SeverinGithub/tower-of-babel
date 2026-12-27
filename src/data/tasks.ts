// Jedes Gebäude hat genau eine Aufgabe. Baumenü und Anzeige im Spiel sagen damit überall dasselbe.
import type { MachineKind } from './balance';

export type Task = 'dig' | 'form' | 'dry' | 'refine' | 'gold' | 'store' | 'move' | 'power' | 'place' | 'bless' | 'boost' | 'train' | 'tool';

export const TASKS: Record<MachineKind, Task> = {
  hopper: 'dig', mudWheel: 'dig', dredge: 'dig',
  mold: 'form', press: 'form',
  fan: 'dry', oven: 'dry', bellows: 'dry',
  polishStone: 'refine', polishWheel: 'refine', scribe: 'refine', glazeKiln: 'refine', sealPress: 'refine', crucible: 'refine',
  sieve: 'gold', cradle: 'gold',
  clayPile: 'store', crate: 'store', store: 'store', coffer: 'store',
  belt: 'move', merger: 'move', splitter: 'move', sorter: 'move', stacker: 'move', loader: 'move', cart: 'move', walkway: 'move', flinger: 'move', golem: 'move',
  crank: 'power', treadwheel: 'power', waterWheel: 'power', shaft: 'power', gearbox: 'power', cogs: 'power',
  lift: 'place', catapult: 'place', trebuchet: 'place', storks: 'place',
  gate: 'bless', procession: 'bless', gardens: 'bless', lion: 'bless', ziggurat: 'bless',
  awning: 'boost', hearth: 'boost', jar: 'boost', drum: 'boost', goat: 'boost', horn: 'boost',
  bench: 'train', treadmill: 'train',
  stall: 'tool', table: 'tool', chisel: 'tool', quay: 'tool',
};
