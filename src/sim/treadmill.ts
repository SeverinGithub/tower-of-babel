import { TREADMILL, UPGRADE } from '../data/balance';
import { REST } from '../data/buildings';
import type { Game, Machine, Player, Run } from './state';

/** Das feste Laufband und das königliche aus dem Baumenü. */
export const isMill = (m: Machine) => m.kind === 'treadmill' || m.kind === 'royalMill';

/** XP von dieser Stufe bis zur nächsten. */
export const tempoXpForNext = (level: number) => Math.round(TREADMILL.xpBase * TREADMILL.xpGrowth ** level);

export const newRun = (machineId: number): Run => ({ machineId, speed: 0 });

/** Ohne neue Schritte wird das Band langsamer. Läuft wie updateLift mit jedem Bild. */
export function updateRun(p: Player, dt: number) {
  if (p.run) p.run.speed *= Math.exp(-TREADMILL.drag * dt);
}

/** XP für einen Schritt, mit Turnzeug, Ruheliege und königlichem Band. */
export function strideXp(g: Game, p: Player, fast: boolean) {
  const royal = g.machines.some((m) => m.id === p.run?.machineId && m.kind === 'royalMill');
  return TREADMILL.xp[fast ? 'fast' : 'slow'] * (1 + g.upgrades.gear * UPGRADE.gear)
    * (royal ? REST.royalXp : 1) * (g.time < p.boost.lounger ? 1 + REST.lounger.xp : 1);
}

/** Ein Schritt: beschleunigt das Band und gibt XP. `speed` ist das Tempo, wie der Spieler es sah. */
export function stride(g: Game, p: Player, speed: number): boolean {
  const r = p.run;
  if (!r) return false;
  r.speed = Math.min(TREADMILL.maxSpeed, speed + TREADMILL.kick);
  const fast = r.speed >= TREADMILL.fast;
  g.events.push({ type: 'stride', fast, by: p.id });

  const s = p.tempo;
  s.xp += strideXp(g, p, fast);
  while (s.level < TREADMILL.maxLevel && s.xp >= tempoXpForNext(s.level)) {
    s.xp -= tempoXpForNext(s.level);
    s.level++;
    g.events.push({ type: 'tempoUp', level: s.level, by: p.id });
  }
  if (s.level >= TREADMILL.maxLevel) { s.xp = 0; p.run = null; }
  return true;
}
