// Flache Wendeltreppe an der Innenseite der Rampe. Sie überbrückt die hohen Blockstufen und
// wächst mit jeder fertigen Schicht. Sie besteht nur aus Formeln und muss nicht gespeichert werden.
import { BLOCK_HEIGHT, pointToTurn, rampRadius, type TowerParams } from './blueprint';

/** Tritte pro Schicht: 0,5 m hohe Stufen. */
export const TREADS = 5;
/** So viele Schichten liegt die Treppe über der Rampe. Sie beginnt deshalb vor dem Turm auf dem Boden. */
const LEAD = 0.7;
/** Ende des obersten Absatzes, in Schichten unterhalb der Rampe derselben Höhe. */
const LANDING = 0.25;
/** Breite von der Rampenmitte aus. Nach innen steckt die Treppe in der Turmwand. */
export const STAIR_IN = 5, STAIR_OUT = 1.2;

export const stairStart = (p: TowerParams) => -LEAD / p.layersPerTurn;
/** Ende des Absatzes, wenn `layers` Schichten fertig sind. */
export const stairEnd = (p: TowerParams, layers: number) => (layers - LANDING) / p.layersPerTurn;
/** Dort steht man sicher auf dem obersten Absatz. */
export const stairGoal = (p: TowerParams, layers: number) => (layers - 0.45) / p.layersPerTurn;
/** Anfang von Tritt `i` in Umdrehungen. */
export const treadStart = (p: TowerParams, i: number) => (i / TREADS - LEAD) / p.layersPerTurn;
export const treadHeight = (i: number) => ((i + 1) / TREADS) * BLOCK_HEIGHT;

/**
 * Glatte Schräge über den Tritten, etwa für Bänder: `s` in Umdrehungen und die Höhe. Sucht die oberste
 * Umrundung, die nicht über `max` liegt.
 */
export function rampAt(p: TowerParams, layers: number, x: number, z: number, max = Infinity) {
  if (layers === 0) return null;
  const dz = z - p.z, r = Math.hypot(x, dz);
  if (r > p.baseRadius + STAIR_OUT) return null;
  const turn = pointToTurn(x, dz), middle = (p.baseRadius - r) / p.terraceWidth - 0.5 - turn;
  let best: { s: number; y: number } | null = null;
  for (let k = Math.floor(middle) - 1; k <= Math.ceil(middle) + 1; k++) {
    const s = k + turn, off = r - rampRadius(p, s);
    if (s < stairStart(p) || s > stairEnd(p, layers) || off > STAIR_OUT || off < -STAIR_IN) continue;
    const y = Math.min(layers, s * p.layersPerTurn + LEAD + 1 / TREADS) * BLOCK_HEIGHT;
    if (y <= max && (!best || y > best.y)) best = { s, y };
  }
  return best;
}

/** Höchster Tritt an dieser Stelle, der nicht über `max` liegt. 0, wenn dort keiner ist. */
export function stairAt(p: TowerParams, layers: number, x: number, z: number, max = Infinity) {
  if (layers === 0) return 0;
  const dx = x, dz = z - p.z, r = Math.hypot(dx, dz);
  if (r > p.baseRadius + STAIR_OUT) return 0;
  const turn = pointToTurn(dx, dz), end = stairEnd(p, layers);
  let best = 0;
  // Innen- und Außenkante grenzen die möglichen Umrundungen ein
  const middle = (p.baseRadius - r) / p.terraceWidth - 0.5 - turn;
  for (let k = Math.floor(middle) - 1; k <= Math.ceil(middle) + 1; k++) {
    const s = k + turn;
    if (s < stairStart(p) || s > end) continue;
    const off = r - rampRadius(p, s);
    if (off > STAIR_OUT || off < -STAIR_IN) continue;
    const tread = Math.min(layers * TREADS - 1, Math.floor((s * p.layersPerTurn + LEAD) * TREADS + 1e-9));
    const h = treadHeight(tread);
    if (h <= max && h > best) best = h;
  }
  return best;
}
