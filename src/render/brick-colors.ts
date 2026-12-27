import * as THREE from 'three';
import { baseKind, isCarved } from '../sim/stock';

const PLAIN = Array.from({ length: 5 }, (_, i) => new THREE.Color().setHSL(0.07, 0.58, 0.48 + i * 0.02));
const FINE = [0xcf9a66, 0xf0d7a8, 0x1f8fc6, 0xffbe28].map((c) => new THREE.Color(c));
/** Beschriftete Ziegel sind etwas dunkler und rötlich, damit man sie vom Stapel unterscheidet. */
const INK = new THREE.Color(0.78, 0.66, 0.62);

const cache = new Map<number, THREE.Color>();
/** Farbe einer Ziegelart. `n` streut einfache Ziegel ein wenig. */
export function brickColor(kind: number, n = 0) {
  if (kind === 0) return PLAIN[(n * 7) % 5];
  let c = cache.get(kind);
  if (!c) cache.set(kind, c = FINE[baseKind(kind)].clone().multiply(isCarved(kind) ? INK : new THREE.Color(1, 1, 1)));
  return c;
}
