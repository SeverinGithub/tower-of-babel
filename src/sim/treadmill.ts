import { TREADMILL, UPGRADE } from '../data/balance';
import type { Game, Player, Run } from './state';

/** XP von dieser Stufe bis zur nächsten. */
export const tempoXpForNext = (level: number) => Math.round(TREADMILL.xpBase * TREADMILL.xpGrowth ** level);

export const newRun = (machineId: number): Run => ({ machineId, speed: 0 });

/** Ohne neue Schritte wird das Band langsamer. Läuft wie updateLift mit jedem Bild. */
export function updateRun(p: Player, dt: number) {
  if (p.run) p.run.speed *= Math.exp(-TREADMILL.drag * dt);
}

/** XP für einen Schritt, mit Turnzeug. */
export const strideXp = (g: Game, fast: boolean) => TREADMILL.xp[fast ? 'fast' : 'slow'] * (1 + g.upgrades.gear * UPGRADE.gear);

/** Ein Schritt: beschleunigt das Band und gibt XP. `speed` ist das Tempo, wie der Spieler es sah. */
export function stride(g: Game, p: Player, speed: number): boolean {
  const r = p.run;
  if (!r) return false;
  r.speed = Math.min(TREADMILL.maxSpeed, speed + TREADMILL.kick);
  const fast = r.speed >= TREADMILL.fast;
  g.events.push({ type: 'stride', fast, by: p.id });

  const s = p.tempo;
  s.xp += strideXp(g, fast);
  while (s.level < TREADMILL.maxLevel && s.xp >= tempoXpForNext(s.level)) {
    s.xp -= tempoXpForNext(s.level);
    s.level++;
    g.events.push({ type: 'tempoUp', level: s.level, by: p.id });
  }
  if (s.level >= TREADMILL.maxLevel) { s.xp = 0; p.run = null; }
  return true;
}
