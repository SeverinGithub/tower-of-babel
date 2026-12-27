import { TRAINING } from '../data/balance';
import { REST } from '../data/buildings';
import { UPGRADE, type MachineKind } from '../data/balance';
import type { Game, Lift, Player } from './state';

/** Was ein Gerät trainiert: Kraft auf der Bank, Tempo auf dem Laufband. */
export const statOf = (kind: MachineKind | undefined): 'training' | 'pace' | null =>
  kind === 'bench' ? 'training' : kind === 'treadmill' || kind === 'royalMill' ? 'pace' : null;

export type LiftQuality = 'perfect' | 'good' | 'miss';

/** XP von dieser Stufe bis zur nächsten. */
export const xpForNext = (level: number) => Math.round(TRAINING.xpBase * TRAINING.xpGrowth ** level);

export const comboFactor = (combo: number) => Math.min(TRAINING.maxFactor, 1 + TRAINING.factorPerCombo * combo);

const needleSpeed = (combo: number) =>
  Math.min(TRAINING.maxNeedle, TRAINING.needle + TRAINING.needlePerCombo * combo);

/** Folgt nur aus Bank und Zugnummer: Gast und Host kommen so ohne Absprache auf dasselbe goldene Feld. */
function targetFor(machineId: number, rep: number) {
  const [from, to] = TRAINING.targetRange;
  const v = Math.sin(machineId * 12.9898 + rep * 78.233) * 43758.5453;
  return from + (v - Math.floor(v)) * (to - from);
}

export const newLift = (machineId: number): Lift =>
  ({ machineId, pos: 0, dir: 1, target: targetFor(machineId, 0), rep: 0, combo: 0, rest: 0, last: null });

export function liftQuality(l: Lift): LiftQuality {
  const off = Math.abs(l.pos - l.target);
  return off <= TRAINING.perfect ? 'perfect' : off <= TRAINING.good ? 'good' : 'miss';
}

/** Bewegt die Nadel. Läuft wie movePlayer mit jedem Bild, damit Anzeige und Treffer genau zusammenpassen. */
export function updateLift(p: Player, dt: number) {
  const l = p.lift;
  if (!l) return;
  l.rest = Math.max(0, l.rest - dt);
  l.pos += l.dir * needleSpeed(l.combo) * dt;
  if (l.pos > 1) { l.pos = 2 - l.pos; l.dir = -1; }
  if (l.pos < 0) { l.pos = -l.pos; l.dir = 1; }
}

/** Ein Zug an der Hantel: verbucht Combo, XP und Stufe. `pos` ist die Nadel, wie der Spieler sie sah. */
export function lift(g: Game, p: Player, pos: number): boolean {
  const l = p.lift;
  if (!l) return false;
  l.pos = pos;
  const quality = liftQuality(l);
  l.target = targetFor(l.machineId, ++l.rep);
  l.combo = quality === 'miss' ? 0 : l.combo + 1;
  l.last = quality;
  l.rest = quality === 'miss' ? TRAINING.missRest : TRAINING.rest;
  const kind = g.machines.find((m) => m.id === l.machineId)?.kind, stat = statOf(kind) ?? 'training';
  const xp = Math.round(TRAINING.xp[quality] * comboFactor(l.combo) * (1 + g.upgrades.gear * UPGRADE.gear)
    * (kind === 'royalMill' ? REST.royalXp : 1) * (g.time < p.boost.lounger ? 1 + REST.lounger.xp : 1));
  g.events.push({ type: 'lift', quality, combo: l.combo, xp, by: p.id });

  const s = p[stat];
  s.xp += xp;
  while (s.level < TRAINING.maxLevel && s.xp >= xpForNext(s.level)) {
    s.xp -= xpForNext(s.level);
    s.level++;
    g.events.push({ type: 'strengthUp', level: s.level, by: p.id, stat });
  }
  if (s.level >= TRAINING.maxLevel) { s.xp = 0; p.lift = null; }
  return true;
}
