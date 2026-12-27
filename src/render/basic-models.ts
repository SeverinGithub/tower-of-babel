// Modelle der ersten Maschinen. Die Schaftis stehen in schafti.ts, alle anderen Gebäude stehen in station-models.ts.
import * as THREE from 'three';
import { MOLD, type BasicKind } from '../data/balance';
import { beltPiece } from './belts-view';
import { benchBody } from './bench';
import {
  ball, beam, BRICK, BRONZE, CLAY, cyl, DARK, deck, eyes, GOLD, lash, LEAF, log, nails, PALE, pennants, posts, ring, ROCK, rollZ, ROPE, STONE, WOOD, type G, type P3,
} from './parts';
import { schaftiBody } from './schafti';
import { stallBody } from './stall';
import { box, merge, plank, tint } from './shapes';
import { treadmillBody } from './treadmill';

/** Holzrahmen für genau einen Ziegel: krumme Bretter, Bronzewinkel, Seilgriffe. */
function moldBody(): G[] {
  const W = MOLD.width, D = MOLD.depth, T = 0.13, H = 0.44, y = 0.1 + H / 2, p: G[] = [];
  for (const x of [-0.5, 0.5]) p.push(plank(0.18, 0.09, D + 0.04, x, 0.045, 0, DARK));
  p.push(...deck(W - 0.1, 0.05, D - 0.14, 0, 0.105, 0, 5));
  for (const s of [-1, 1]) {
    for (const [dy, c] of [[-H / 4, WOOD], [H / 4, PALE]]) {
      p.push(plank(W - 0.04, H / 2 - 0.014, T, 0, y + dy, s * (D / 2 - T / 2), c), plank(T, H / 2 - 0.014, D - 2 * T, s * (W / 2 - T / 2), y + dy, 0, c));
    }
    p.push(tint(new THREE.TorusGeometry(0.15, 0.036, 6, 12, Math.PI).rotateZ(Math.PI).rotateY(Math.PI / 2).translate(s * (W / 2 + 0.02), y + 0.1, 0), ROPE));
    for (const k of [-0.15, 0.15]) p.push(ball(0.055, s * (W / 2 + 0.01), y + 0.11, k, ROPE));
    for (const e of [-1, 1]) {
      const cx = s * (W / 2 - 0.08), cz = e * (D / 2 - 0.08);
      p.push(plank(0.19, H + 0.09, 0.19, cx, 0.1 + (H + 0.09) / 2, cz, DARK));
      p.push(box(0.32, 0.09, 0.025, s * (W / 2 - 0.15), y, e * (D / 2 + 0.016), BRONZE), box(0.025, 0.09, 0.32, s * (W / 2 + 0.016), y, e * (D / 2 - 0.15), BRONZE));
      p.push(...nails([[s * (W / 2 - 0.24), y, e * (D / 2 + 0.03)], [s * (W / 2 - 0.08), y, e * (D / 2 + 0.03)]]));
    }
  }
  return p;
}

/** Vier Palmwedel mit Bronzenabe. */
export const bladeGeometry = () => merge([
  ...[0, 1, 2, 3].flatMap((i) => {
    const leaf = new THREE.SphereGeometry(0.5, 10, 8).scale(0.38, 1, 0.055), p = leaf.attributes.position, uv = leaf.attributes.uv;
    for (let k = 0; k < p.count; k++) uv.setXY(k, p.getX(k) / 0.38 + 0.5, p.getY(k) + 0.5);
    leaf.userData.mapped = true;
    return [tint(leaf.rotateY(0.45).translate(0, 0.56, 0).rotateZ((i * Math.PI) / 2), i % 2 ? LEAF : 0x9cc452), box(0.05, 0.42, 0.05, 0, 0.22, 0, DARK).rotateZ((i * Math.PI) / 2)];
  }), rollZ(0.12, 0.12, 0, 0, 0, BRONZE), ball(0.075, 0, 0, 0.08, GOLD, 1, 1, 0.7),
]);

export function bodyGeometry(kind: BasicKind): G {
  switch (kind) {
    case 'mold': return merge(moldBody());
    case 'fan': return merge([
      ...log([0, 0.1, 0], [0, 1.95, 0], 0.11, WOOD), ...lash(0.11, 0, 1.6, 0, 4), plank(0.86, 0.12, 0.18, 0, 0.09, 0, DARK), plank(0.18, 0.12, 0.86, 0, 0.1, 0, DARK), ...[[0.34, 0], [-0.34, 0], [0, 0.34], [0, -0.34]].map(([x, z]): G => beam([x, 0.14, z], [0, 0.62, 0], 0.07, WOOD)),
      rollZ(0.15, 0.32, 0, 1.9, 0.04, DARK), rollZ(0.17, 0.05, 0, 1.9, 0.17, BRONZE), ...eyes(0, 2.13, 0.06, 0.07, 0.1, -0.3),
    ]);
    case 'crate': return merge([
      ...deck(1.5, 0.1, 1.5, 0, 0.08, 0, 6, [DARK, WOOD]),
      ...[-1, 1].flatMap((s) => [0.27, 0.56].flatMap((y, i) => [plank(1.5, 0.23, 0.08, 0, y, s * 0.72, i ? PALE : WOOD), plank(0.08, 0.23, 1.5, s * 0.72, y, 0, i ? WOOD : PALE)])),
      ...[-0.72, 0.72].flatMap((x) => [-0.72, 0.72].flatMap((z) => [plank(0.17, 0.8, 0.17, x, 0.42, z, DARK), box(0.185, 0.07, 0.185, x, 0.68, z, BRONZE)])),
      ...nails([-0.5, 0, 0.5].flatMap((x): P3[] => [[x, 0.56, 0.77], [x, 0.27, 0.77], [x, 0.56, -0.77], [x, 0.27, -0.77]])), tint(new THREE.CircleGeometry(0.13, 12).translate(0.1, 0.42, 0.769), BRICK, 'clay'),
    ]);
    case 'hopper': {
      const funnel = (r: number, c: number, inside: boolean) => tint(new THREE.CylinderGeometry(r, 0.27, 0.95, 4, 1, true).scale(inside ? -1 : 1, 1, 1).rotateY(Math.PI / 4).translate(0, 1.95, 0), c);
      return merge([
        funnel(1.0, WOOD, false), funnel(0.96, DARK, true), tint(new THREE.CylinderGeometry(0.88, 0.8, 0.08, 4).rotateY(Math.PI / 4).translate(0, 2.22, 0), CLAY), ball(0.42, 0, 2.27, 0, CLAY, 1.1, 0.42, 1),
        ...[-1, 1].flatMap((s) => [plank(1.52, 0.13, 0.1, 0, 2.42, s * 0.71, PALE), plank(0.1, 0.13, 1.52, s * 0.71, 2.42, 0, PALE)]), cyl(0.19, 0.14, 0.5, 0, 1.27, 0, BRONZE, 10), ring(0.17, 0.035, 0, 1.03, 0, GOLD),
        ...posts(0.6, 0.6, 2.3, 0.08), ...[-1, 1].flatMap((s) => [plank(1.2, 0.1, 0.09, 0, 0.75, s * 0.62, WOOD), plank(0.09, 0.1, 1.2, s * 0.62, 0.75, 0, WOOD)]),
        // Kaut mit vollem Mund
        ...eyes(0, 2.1, 0.6, 0.12, 0.2, -0.25), ball(0.09, 0, 0.96, 0, CLAY, 1, 1.3, 1), ...pennants([-0.66, 2.32, 0.76], [0.66, 2.32, 0.76], 5), ball(0.2, 0.05, 0.05, 0, CLAY, 1.3, 0.35, 1.1), ball(0.13, -0.5, 0.06, 0.45, ROCK, 1, 0.7, 1), ball(0.1, 0.52, 0.05, 0.4, STONE, 1, 0.7, 1),
      ]);
    }
    case 'bench': return benchBody();
    case 'treadmill': return treadmillBody();
    case 'belt': return beltPiece();
    case 'golem': return schaftiBody();
    case 'stall': return stallBody();
  }
}
