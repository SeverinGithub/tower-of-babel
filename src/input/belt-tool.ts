import { BELT, PRICES } from '../data/balance';
import { num, t } from '../i18n/de';
import { beltCost, beltGoal, beltSources, beltStart, beltTargets, drawBelt, joinAt, type Point } from '../sim/belts';
import type { Command } from '../sim/commands';
import type { Belt, Game } from '../sim/state';

/** Wohin der Blick auf Boden, Treppe oder Turm trifft. Weiter weg gilt der Punkt in größter Entfernung. */
export function lookAtGround(g: Game, eye: Point, dir: Point, max: number): Point {
  let p = { x: eye.x, y: eye.y, z: eye.z };
  for (let d = 0.4; d <= max; d += 0.2) {
    p = { x: eye.x + dir.x * d, y: eye.y + dir.y * d, z: eye.z + dir.z * d };
    const ground = g.tower.surface(p.x, p.z);
    if (p.y <= ground) return { x: p.x, y: ground, z: p.z };
  }
  return { ...p, y: g.tower.surface(p.x, p.z) };
}

/** Band ziehen: drücken, halten, loslassen. Merkt sich nur das angefangene Stück. */
export class BeltTool {
  private draft: { path: number[]; from: Belt | null } | null = null;
  /** Was gerade zu sehen sein soll. */
  path: number[] | null = null;
  ok = false;
  action = '';
  info = '';

  get drawing() { return this.draft !== null; }
  cancel() { this.draft = null; this.path = null; }

  /** Gibt beim Loslassen den fertigen Befehl zurück. */
  update(g: Game, playerId: string, eye: Point, dir: Point, pressed: boolean, held: boolean): Command | null {
    const to = lookAtGround(g, eye, dir, 9);
    if (!this.draft) {
      const start = beltStart(g, to);
      this.ok = start !== null;
      this.path = start?.path ?? [to.x, to.y, to.z];
      this.action = start?.from ? t.actions.beltExtend : t.actions.beltStart;
      this.info = !start ? t.info.beltBlocked : start.from ? t.info.beltJoin : beltSources(g, start.path).length ? t.info.beltCrate : t.info.beltNoCrate;
      if (pressed && start) this.draft = start;
      return null;
    }
    const { path, from } = this.draft;
    if (!held) {
      this.cancel();
      const points: number[] = [];
      for (let i = 0; i < path.length; i += 3) points.push(path[i], path[i + 2]);
      return path.length >= 6 ? { type: 'layBelt', playerId, from: from?.id ?? null, points } : null;
    }
    const money = Math.floor(g.shekel / PRICES.belt.base);
    this.ok = drawBelt(g, path, beltGoal(g, to), Math.min(BELT.maxPieces, money), from);
    this.path = path;
    this.action = t.actions.beltDraw(path.length / 3 - 1, num(beltCost(path)));
    this.info = this.ok ? '' : path.length / 3 > money ? t.info.beltMoney : t.info.beltBlocked;
    const [x, y, z] = path.slice(-3);
    if (this.ok && beltTargets(g, { path }).length) this.info = t.info.beltInto;
    else if (this.ok && path.length > 3 && joinAt(g, x, y, z, from)) this.info = t.info.beltClose;
    return null;
  }
}
