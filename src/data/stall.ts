// Schafti-Laden am Fluss: wer im Angebot ist, wie oft es wechselt und wo er steht.
import type { Stats3 } from './crew';

/** Fester Platz am Ufer, vom Start aus gleich neben den ersten Formen. Die Theke zeigt zum Turm. */
export const STALL_SPOT = { x: -9, z: 28, rot: Math.PI };
export const STALL = {
  places: 4,
  /** So oft kommen neue Schaftis, in Sekunden. */
  interval: 300,
  /** Standfläche auf der Theke: Höhe, Abstand zueinander und nach vorn. */
  top: 0.98, gap: 1.1, front: 0.75,
};

export const SORTS = ['blue', 'orange', 'red', 'gold'] as const;
export type Sort = (typeof SORTS)[number];
/** `weight`: wie oft eine Sorte kommt. `min` und `max`: Bereich ihrer Werte. */
export const SORT: Record<Sort, { weight: number; min: number; max: number }> = {
  blue: { weight: 45, min: 1, max: 3 },
  orange: { weight: 30, min: 2, max: 4 },
  red: { weight: 18, min: 3, max: 5 },
  gold: { weight: 7, min: 4, max: 5 },
};
/** Passende Sorte für Schaftis, die es schon vor dem Laden gab. */
export const sortFor = (s: Stats3): Sort => {
  const sum = s.strength + s.speed + s.skill;
  return sum <= 7 ? 'blue' : sum <= 10 ? 'orange' : sum <= 13 ? 'red' : 'gold';
};

export const NAMES = ['Adad', 'Belu', 'Dudu', 'Enlu', 'Gimil', 'Habil', 'Iddin', 'Ilu', 'Kubi', 'Kuri', 'Lipit', 'Mannu', 'Nabi', 'Nuri',
  'Puzu', 'Rimu', 'Sabu', 'Silli', 'Tabu', 'Ubar', 'Warad', 'Zuzu'];
export const nameFor = (id: number) => NAMES[id % NAMES.length];
