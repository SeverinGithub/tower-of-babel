import * as THREE from 'three';
import { comicMaterial } from './comic-material';
import type { Player } from '../sim/state';
import { listKinds } from '../sim/stock';
import { brickColor } from './brick-colors';
import { brickGeometry, merge, tint } from './shapes';

/** Großer Holzeimer aus Dauben mit zwei Bronzereifen. */
function bucketBody() {
  const parts: THREE.BufferGeometry[] = [tint(new THREE.CylinderGeometry(0.26, 0.26, 0.03, 18).translate(0, 0.02, 0), 0x6f4826)];
  const staves = 18, tilt = Math.atan2(0.1, 0.44);
  for (let i = 0; i < staves; i++) {
    parts.push(tint(new THREE.BoxGeometry(0.118, 0.45, 0.03).rotateX(tilt).translate(0, 0.225, 0.31).rotateY((i / staves) * Math.PI * 2),
      [0x9a6a3c, 0x8a5c33, 0xa87646][i % 3]));
  }
  for (const y of [0.1, 0.35]) {
    const r = 0.279 + (y / 0.44) * 0.1;
    parts.push(tint(new THREE.CylinderGeometry(r + 0.008, r, 0.04, 24, 1, true).translate(0, y, 0), 0xb9853f));
  }
  return merge(parts);
}

/** Comichand mit vier dicken Fingern und Bronzereif. `s` ist die Seite, der Daumen zeigt nach innen. */
const hand = (s: number) => merge([
  tint(new THREE.SphereGeometry(0.062, 12, 10).scale(0.75, 1.15, 1.05), 0xb9794e),
  ...[0, 1, 2].map((i) => tint(new THREE.CapsuleGeometry(0.021, 0.05, 3, 8).rotateZ(s * 1.1).translate(-s * 0.03, 0.045 - i * 0.043, -0.055 + i * 0.006), 0xc4845a)),
  tint(new THREE.CapsuleGeometry(0.023, 0.045, 3, 8).rotateZ(s * 0.5).translate(-s * 0.02, 0.085, 0.01), 0xc4845a),
  tint(new THREE.CylinderGeometry(0.042, 0.075, 0.8, 12).translate(0, -0.42, 0).rotateX(-0.42).rotateZ(s * 0.2).translate(0, -0.01, 0.01), 0xb9794e), tint(new THREE.TorusGeometry(0.054, 0.013, 6, 14).rotateX(Math.PI / 2).translate(0, -0.12, 0).rotateX(-0.42).rotateZ(s * 0.2), 0xf0b632),
]);

/** Was der Spieler vor sich sieht: Hände, Topf, Eimer oder Ziegelstapel. */
export class Hands {
  readonly group = new THREE.Group();
  private readonly bowl = new THREE.Group();
  private readonly pot = new THREE.Group();
  private readonly bucket = new THREE.Group();
  private readonly clay: THREE.Mesh;
  private readonly stack = new THREE.Group();
  private readonly hands: THREE.Mesh[] = [];
  private readonly bricks: THREE.BufferGeometry[];
  private kick = 0;
  private bob = 0;
  private shown = 0;

  constructor() {
    const mat = comicMaterial({ side: THREE.DoubleSide });
    const profile = [[0.05, 0], [0.16, 0.03], [0.24, 0.12], [0.27, 0.2], [0.24, 0.2], [0.2, 0.12], [0.02, 0.05]].map(([x, y]) => new THREE.Vector2(x, y));
    this.pot.add(new THREE.Mesh(merge([tint(new THREE.LatheGeometry(profile, 20), 0xc07a48)]), mat));
    this.bucket.add(new THREE.Mesh(bucketBody(), mat));
    this.bowl.add(this.pot, this.bucket);
    this.clay = new THREE.Mesh(tint(new THREE.SphereGeometry(0.21, 14, 6, 0, 6.3, 0, 1.4).scale(1, 0.5, 1), 0x6e3f26), mat);
    this.bowl.add(this.clay);
    this.bricks = Array.from({ length: 8 }, (_, k) => brickGeometry(0.36, 0.2, 0.3, brickColor(k, 1).getHex()));
    for (let i = 0; i < 24; i++) {
      const b = new THREE.Mesh(this.bricks[0], mat);
      b.position.set(Math.sin(i * 2.3) * 0.012, i * 0.205, Math.cos(i * 1.7) * 0.01);
      b.rotation.y = Math.sin(i * 5.1) * 0.07;
      this.stack.add(b);
    }
    for (const s of [-1, 1]) {
      const h = new THREE.Mesh(hand(s), mat);
      h.position.x = s;
      this.hands.push(h);
      this.group.add(h);
    }
    this.group.add(this.bowl, this.stack);
  }

  bump(strength = 1) { this.kick = Math.min(1.4, this.kick + strength); }

  update(p: Player, dt: number, moving: boolean, clayFill: number, big: boolean, blowing: boolean) {
    this.kick *= Math.exp(-dt * 11);
    if (moving && p.grounded) this.bob += dt * 9;
    this.shown += (p.bricks - this.shown) * Math.min(1, dt * 16);
    const carrying = p.bricks > 0;
    this.stack.visible = carrying;
    this.bowl.visible = !carrying;
    const kinds = listKinds(p, 24);
    this.stack.children.forEach((b, i) => { b.visible = i < kinds.length; (b as THREE.Mesh).geometry = this.bricks[kinds[i] ?? 0]; });
    this.clay.visible = clayFill > 0;
    this.pot.visible = !big;
    this.bucket.visible = big;
    this.clay.position.y = big ? 0.06 + clayFill * 0.3 : 0.06 + clayFill * 0.11;
    this.clay.scale.setScalar(big ? 1.2 + clayFill * 0.42 : 0.7 + clayFill * 0.35);

    // Der Stapel steht rechts, damit der Blick auf die Baustelle frei bleibt
    const x = carrying ? 0.46 : 0.34, y = carrying ? -0.5 : -0.47;
    this.group.scale.setScalar(carrying ? 0.66 : 0.62);
    this.group.position.set(
      x + Math.sin(this.bob * 0.5) * 0.012,
      y + Math.abs(Math.sin(this.bob * 0.5)) * 0.018 - this.kick * 0.05 - (blowing ? 0.12 : 0),
      -0.82 - this.kick * 0.13,
    );
    this.group.rotation.x = -this.kick * 0.14;
    const w = carrying ? 0.2 : big ? 0.38 : 0.25, h = carrying ? 0 : big ? 0.24 : 0.1;
    this.hands[0].position.set(-w, h, 0.05);
    this.hands[1].position.set(w, h, 0.05);
  }
}
