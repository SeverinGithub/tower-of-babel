// Was der Spieler an einem der vielen Gebäude sieht und tun kann.
import { TRAINING } from '../data/balance';
import { GOLD, STATIONS } from '../data/buildings';
import { num, st, t } from '../i18n/de';
import { canWork, isPermanent } from '../sim/commands';
import { capacityOf, isHub, isRefiner, isStore, isThrower } from '../sim/logistics';
import { blessing, isMonument, monumentCells } from '../sim/monuments';
import { powerNets } from '../sim/power';
import { goldLimit, outOfReach } from '../sim/stations';
import type { Game, Player, Station } from '../sim/state';
import { bestKind, kindValue } from '../sim/stock';
import { canUse, improveCost, score, tradeOffer } from '../sim/use';
import type { Aim } from './aim';

/** Zustand in einer Zeile. */
function describe(g: Game, p: Player, m: Station): string | null {
  const spec = STATIONS[m.kind];
  if (isMonument(m.kind)) {
    const size = monumentCells(m.kind).length;
    return m.bricks < size ? st.monument(m.bricks, size) : st.blessing(m.kind, blessing(g, m.kind));
  }
  if (isThrower(m)) return outOfReach(g, m) ? st.tooFar : m.bricks === 0 && m.air.length === 0 ? st.empty : st.stock(m.bricks, capacityOf(m));
  if (isRefiner(m)) {
    if (m.bricks === 0 && m.out.bricks === 0) return `${st.takes[m.kind]}${m.kind === 'crucible' ? ` · ${st.gold(num(g.gold), num(goldLimit(g)))}` : ''}`;
    const state = m.on ? null : m.kind === 'crucible' && m.bricks > 0 ? (m.heat < 5 ? st.needsHand : g.gold < GOLD.cost[0] ? st.noGold : null)
      : spec.drive === 'shaft' && m.speed === 0 ? st.still : spec.drive === 'hand' && m.bricks > 0 ? st.needsHand : null;
    return [st.inOut(m.bricks, m.out.bricks), m.kind === 'crucible' ? `${st.heat(Math.round(m.heat))} · ${st.gold(num(g.gold), num(goldLimit(g)))}` : null, state].filter(Boolean).join(' · ');
  }
  if (spec.power || spec.link) {
    // Welcher Teil des Netzes läuft, steht an der Maschine selbst, auch bei Gästen
    const net = powerNets(g, (q) => q.on).find((n) => n.members.some((q) => q.id === m.id));
    if (!net || net.capacity === 0) return spec.drive === 'hand' ? st.needsHand : st.noSource;
    return st.power(Math.round(net.load), net.capacity, net.rpm) + (net.load > net.capacity ? ` · ${st.overload}` : '');
  }
  if (spec.drive === 'shaft' && m.speed === 0) return st.still;
  switch (m.kind) {
    case 'rack': return m.out.bricks > 0 ? null : m.clay >= spec.clay! ? st.drying(Math.floor(m.heat * 100)) : st.clay(m.clay, spec.clay!);
    case 'press': return `${st.clay(m.clay, spec.clay!)} · ${st.inOut(0, m.out.bricks)}`;
    case 'clayPile': return st.clay(m.clay, Math.round(spec.clay! * (1 + (m.level ?? 0) * 0.5)));
    case 'sieve': case 'cradle': return `${st.clay(m.clay, spec.clay!)} · ${st.gold(num(g.gold), num(goldLimit(g)))}`;
    case 'coffer': return st.gold(num(g.gold), num(goldLimit(g)));
    case 'store': case 'cart': return st.stock(m.bricks, capacityOf(m));
    case 'sorter': return st.sorter(m.note);
    case 'workPost': return st.post(m.on);
    case 'drum': case 'gong': case 'horn': return m.note > g.time ? st.wait(m.note - g.time) : null;
    case 'table': { const s = score(g); return st.score(num(s.total), Math.round(s.hand * 100), Math.round(s.golden * 100)); }
    case 'quay': {
      const { wait, offer } = tradeOffer(g, m);
      return offer ? st.offer(st.goods[offer.give](num(offer.cost)), st.goods[offer.get](num(offer.amount)), wait) : st.boat(wait);
    }
    case 'treadmill': case 'royalMill': return p.pace.level >= TRAINING.maxLevel ? st.pace.max : st.pace.info(p.pace.level, TRAINING.maxLevel);
    default: return isHub(m) ? st.stock(m.bricks, spec.capacity!) : null;
  }
}

export function aimStation(g: Game, p: Player, m: Station, aim: Aim, refund: string) {
  const playerId = p.id, machineId = m.id;
  aim.machine = m;
  const how = canUse(g, p, m);
  if (how) {
    aim.action = how === 'use' ? st.use[m.kind] ?? null : st[how];
    aim.command = { type: 'use', playerId, machineId };
  } else if ((m.kind === 'treadmill' || m.kind === 'royalMill') && p.pace.level < TRAINING.maxLevel) {
    aim.action = t.actions.train;
    aim.command = { type: 'startTraining', playerId, machineId };
  }
  if (canWork(m)) {
    aim.canBlow = true;
    const verb = st.workVerb[m.kind] ?? st.work;
    aim.action = aim.action ? `${aim.action} · ${verb}` : verb;
  }
  if (m.kind === 'rack' && m.clay >= STATIONS.rack.clay!) aim.progress = m.heat;
  if (m.kind === 'crucible') aim.progress = m.heat / 100;
  const cost = improveCost(m);
  const info = [describe(g, p, m), m.level ? st.level(m.level) : null].filter(Boolean).join(' · ');
  const keys = [
    isStore(m) && p.bricks > 0 ? st.store : null,
    cost === null ? null : st.improve((m.level ?? 0) + 1, num(cost)),
    isPermanent(m) ? null : refund,
  ].filter(Boolean).join(' · ');
  aim.info = [info, keys].filter(Boolean).join('\n');
  aim.improve = cost !== null && g.shekel >= cost;
}

/** Gesetzter Block im Blick, den der Meißel gegen den besten Ziegel aus der Hand tauschen könnte. */
export function swapTarget(g: Game, p: Player, eye: { x: number; y: number; z: number }, dir: { x: number; y: number; z: number }, reach: number) {
  const kind = bestKind(p);
  if (kind <= 0 || !g.machines.some((m) => m.kind === 'chisel')) return null;
  for (let d = 0.3; d < reach; d += 0.15) {
    const b = g.tower.blockAt(eye.x + dir.x * d, eye.y + dir.y * d, eye.z + dir.z * d);
    if (b) return kindValue(g.tower.kinds[b.id]) < kindValue(kind) ? b : null;
  }
  return null;
}
