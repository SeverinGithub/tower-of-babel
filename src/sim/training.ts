import { TRAINING } from '../data/balance';
import { random, type Game, type Lift, type Player } from './state';

export type LiftQuality = 'perfect' | 'good' | 'miss';

/** XP von dieser Stufe bis zur nächsten. */
export const xpForNext = (level: number) => Math.round(TRAINING.xpBase * TRAINING.xpGrowth ** level);

export const comboFactor = (combo: number) => Math.min(TRAINING.maxFactor, 1 + TRAINING.factorPerCombo * combo);

const needleSpeed = (combo: number) =>
  Math.min(TRAINING.maxNeedle, TRAINING.needle + TRAINING.needlePerCombo * combo);

const newTarget = (g: Game) => {
  const [from, to] = TRAINING.targetRange;
  return from + random(g) * (to - from);
};

export const newLift = (g: Game, machineId: number): Lift =>
  ({ machineId, pos: 0, dir: 1, target: newTarget(g), combo: 0, rest: 0, last: null });

export function liftQuality(l: Lift): LiftQuality {
  const off = Math.abs(l.pos - l.target);
  return off <= TRAINING.perfect ? 'perfect' : off <= TRAINING.good ? 'good' : 'miss';
}

/** Bewegt die Nadel. Läuft wie movePlayer mit jedem Bild, damit Anzeige und Treffer genau zusammenpassen. */
export function updateLift(g: Game, p: Player, dt: number) {
  const l = p.lift;
  if (!l) return;
  if (l.rest > 0) {
    l.rest = Math.max(0, l.rest - dt);
    if (l.rest === 0) l.target = newTarget(g);
    return;
  }
  l.pos += l.dir * needleSpeed(l.combo) * dt;
  if (l.pos > 1) { l.pos = 2 - l.pos; l.dir = -1; }
  if (l.pos < 0) { l.pos = -l.pos; l.dir = 1; }
}

/** Ein Zug an der Hantel: wertet die Nadel aus und verbucht Combo, XP und Stufe. */
export function lift(g: Game, p: Player): boolean {
  const l = p.lift;
  if (!l || l.rest > 0) return false;
  const quality = liftQuality(l);
  l.combo = quality === 'miss' ? 0 : l.combo + 1;
  l.last = quality;
  l.rest = quality === 'miss' ? TRAINING.missRest : TRAINING.rest;
  const xp = Math.round(TRAINING.xp[quality] * comboFactor(l.combo));
  g.events.push({ type: 'lift', quality, combo: l.combo, xp, by: p.id });

  const s = p.training;
  s.xp += xp;
  while (s.level < TRAINING.maxLevel && s.xp >= xpForNext(s.level)) {
    s.xp -= xpForNext(s.level);
    s.level++;
    g.events.push({ type: 'strengthUp', level: s.level, by: p.id });
  }
  if (s.level >= TRAINING.maxLevel) { s.xp = 0; p.lift = null; }
  return true;
}
