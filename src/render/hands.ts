import * as THREE from 'three';
import type { Player } from '../sim/state';
import { listKinds } from '../sim/stock';
import { brickColor } from './brick-colors';
import { merge, tint } from './world';

/** Was der Spieler vor sich sieht: Hände, Lehmschale oder Ziegelstapel. */
export class Hands {
  readonly group = new THREE.Group();
  private readonly bowl = new THREE.Group();
  private readonly clay: THREE.Mesh;
  private readonly stack = new THREE.Group();
  private readonly hands: THREE.Mesh[] = [];
  private readonly bricks: THREE.BufferGeometry[];
  private kick = 0;
  private bob = 0;
  private shown = 0;

  constructor() {
    const mat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
    const profile = [[0.05, 0], [0.16, 0.03], [0.24, 0.12], [0.27, 0.2], [0.24, 0.2], [0.2, 0.12], [0.02, 0.05]].map(([x, y]) => new THREE.Vector2(x, y));
    this.bowl.add(new THREE.Mesh(merge([tint(new THREE.LatheGeometry(profile, 20), 0xc07a48)]), mat));
    this.clay = new THREE.Mesh(tint(new THREE.SphereGeometry(0.21, 14, 6, 0, 6.3, 0, 1.4).scale(1, 0.5, 1), 0x6e3f26), mat);
    this.bowl.add(this.clay);
    this.bricks = Array.from({ length: 8 }, (_, k) => tint(new THREE.BoxGeometry(0.36, 0.2, 0.3), brickColor(k, 1).getHex()));
    for (let i = 0; i < 24; i++) {
      const b = new THREE.Mesh(this.bricks[0], mat);
      b.position.set(Math.sin(i * 2.3) * 0.012, i * 0.205, Math.cos(i * 1.7) * 0.01);
      b.rotation.y = Math.sin(i * 5.1) * 0.07;
      this.stack.add(b);
    }
    for (const s of [-1, 1]) {
      const h = new THREE.Mesh(tint(new THREE.SphereGeometry(0.065, 12, 10).scale(0.8, 1.25, 1.1), 0xb9794e), mat);
      h.position.x = s;
      this.hands.push(h);
      this.group.add(h);
    }
    this.group.add(this.bowl, this.stack);
  }

  bump(strength = 1) { this.kick = Math.min(1.4, this.kick + strength); }

  update(p: Player, dt: number, moving: boolean, clayFill: number, blowing: boolean) {
    this.kick *= Math.exp(-dt * 11);
    if (moving && p.grounded) this.bob += dt * 9;
    this.shown += (p.bricks - this.shown) * Math.min(1, dt * 16);
    const carrying = p.bricks > 0;
    this.stack.visible = carrying;
    this.bowl.visible = !carrying;
    const kinds = listKinds(p, 24);
    this.stack.children.forEach((b, i) => { b.visible = i < kinds.length; (b as THREE.Mesh).geometry = this.bricks[kinds[i] ?? 0]; });
    this.clay.visible = clayFill > 0;
    this.clay.position.y = 0.06 + clayFill * 0.11;
    this.clay.scale.setScalar(0.7 + clayFill * 0.35);

    // Der Stapel steht rechts, damit der Blick auf die Baustelle frei bleibt
    const x = carrying ? 0.46 : 0.34, y = carrying ? -0.5 : -0.47;
    this.group.scale.setScalar(carrying ? 0.66 : 0.62);
    this.group.position.set(
      x + Math.sin(this.bob * 0.5) * 0.012,
      y + Math.abs(Math.sin(this.bob * 0.5)) * 0.018 - this.kick * 0.05 - (blowing ? 0.12 : 0),
      -0.82 - this.kick * 0.13,
    );
    this.group.rotation.x = -this.kick * 0.14;
    const w = carrying ? 0.2 : 0.25;
    this.hands[0].position.set(-w, carrying ? 0 : 0.1, 0.05);
    this.hands[1].position.set(w, carrying ? 0 : 0.1, 0.05);
  }
}
