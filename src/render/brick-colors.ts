import * as THREE from 'three';
import { baseKind, isCarved } from '../sim/stock';

const PLAIN = Array.from({ length: 5 }, (_, i) => new THREE.Color().setHSL(0.105 + i * 0.005, 0.52, 0.53 + i * 0.017));
const FINE = [0xcba75c, 0xeadfb8, 0x2f9ca4, 0xffa91f].map((c) => new THREE.Color(c));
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
