// Blick auf die Theke im Schafti-Laden: Wer steht da, was kann er, was kostet er?
import { STALL } from '../data/stall';
import { crew, stallText } from '../i18n/de';
import { offerPrice, offerSpot } from '../sim/stall';
import type { Game, Player, Stall } from '../sim/state';
import type { Aim } from './aim';

type Vec = { x: number; y: number; z: number };

/** Platz, dessen Figur der Blick am nächsten kommt. null, wenn er an allen vorbeigeht. */
function seenPlace(m: Stall, eye: Vec, dir: Vec) {
  let best: number | null = null, dist = 0.62;
  m.offers.forEach((o, i) => {
    if (!o) return;
    const { x, z } = offerSpot(m, i), ox = x - eye.x, oy = STALL.top + 0.65 - eye.y, oz = z - eye.z;
    const along = ox * dir.x + oy * dir.y + oz * dir.z, off = Math.sqrt(Math.max(0, ox * ox + oy * oy + oz * oz - along * along));
    if (along > 0 && off < dist) { best = i; dist = off; }
  });
  return best;
}

export function aimStall(g: Game, p: Player, m: Stall, eye: Vec, dir: Vec, aim: Aim) {
  const i = seenPlace(m, eye, dir), offer = i === null ? null : m.offers[i], next = stallText.next(Math.max(0, m.next - g.time));
  if (!offer) { aim.info = `${m.offers.some(Boolean) ? stallText.look : stallText.soldOut}\n${next}`; return; }
  const cost = offerPrice(g, offer), short = cost - g.shekel;
  aim.action = stallText.buy(offer.name, cost);
  if (short <= 0) aim.command = { type: 'hire', playerId: p.id, machineId: m.id, offerId: offer.id };
  aim.info = [`${stallText.sort(offer.sort)} · ${crew.stats(offer.stats)}`, short > 0 ? stallText.short(short) : null, next].filter(Boolean).join('\n');
}
