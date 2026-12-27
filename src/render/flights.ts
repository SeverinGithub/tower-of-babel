import * as THREE from 'three';
import { comicMaterial } from './comic-material';
import { FLIGHT } from '../data/buildings';
import { BLOCK_HEIGHT, type Block } from '../sim/blueprint';
import { brickColor } from './brick-colors';
import { box, brickGeometry, merge, tint } from './shapes';

const MAX = 160;
type Style = 'arc' | 'stork' | 'lift';
interface Flight { from: THREE.Vector3; to: THREE.Vector3; t: number; time: number; style: Style }

const bird = () => merge([
  tint(new THREE.SphereGeometry(0.3, 10, 8).scale(0.8, 0.8, 1.7), 0xf4ead4), box(2.1, 0.05, 0.45, 0, 0.12, 0, 0xffffff), box(0.7, 0.06, 0.3, 1.1, 0.12, -0.1, 0x2a1a10), box(0.7, 0.06, 0.3, -1.1, 0.12, -0.1, 0x2a1a10),
  box(0.07, 0.07, 0.55, 0, 0.12, 0.7, 0xf4ead4), box(0.05, 0.05, 0.35, 0, 0.12, 1.1, 0xc94f3d),
]);

/** Ziegel auf dem Weg von einer Maschine zum Turm. */
export class Flights {
  readonly group = new THREE.Group();
  private readonly bricks = new THREE.InstancedMesh(brickGeometry(0.9, 0.7, 0.9), comicMaterial(), MAX);
  private readonly birds = new THREE.InstancedMesh(bird(), comicMaterial(), MAX);
  private list: (Flight & { kind: number })[] = [];
  private readonly o = new THREE.Object3D();
  private readonly p = new THREE.Vector3();

  constructor() {
    for (const m of [this.bricks, this.birds]) { m.frustumCulled = false; m.castShadow = true; m.count = 0; this.group.add(m); }
  }

  add(x: number, z: number, b: Block, kind: number, style: Style) {
    if (this.list.length >= MAX) this.list.shift();
    const time = style === 'stork' ? FLIGHT.storks : style === 'lift' ? FLIGHT.lift : FLIGHT.throw;
    this.list.push({ from: new THREE.Vector3(x, style === 'arc' ? 3 : 3.2, z), to: new THREE.Vector3(b.x, (b.layer + 1) * BLOCK_HEIGHT, b.z), t: 0, time, style, kind });
  }

  private at(f: Flight, t: number) {
    const { p } = this, far = f.from.distanceTo(f.to);
    if (f.style === 'lift') {
      // Erst senkrecht hoch, dann hinüber
      p.copy(f.from).setY(f.from.y + (f.to.y + 1.5 - f.from.y) * Math.min(1, t * 1.6));
      return p.lerp(f.to, Math.max(0, t * 2.5 - 1.5));
    }
    p.lerpVectors(f.from, f.to, t);
    p.y += Math.sin(t * Math.PI) * (f.style === 'stork' ? 5 : 6 + far * 0.3);
    return p;
  }

  update(dt: number) {
    for (const f of this.list) f.t += dt / f.time;
    this.list = this.list.filter((f) => f.t < 1);
    this.bricks.count = this.birds.count = 0;
    this.list.forEach((f, i) => {
      const { o } = this;
      o.position.copy(this.at(f, f.t));
      const { x, y, z } = o.position;
      if (f.style === 'stork') {
        const flap = 0.75 + Math.sin(f.t * 60) * 0.25;
        o.rotation.set(0, Math.atan2(f.to.x - f.from.x, f.to.z - f.from.z), Math.sin(f.t * 60) * 0.12);
        o.scale.set(flap, 1, 1);
        o.position.y += 0.9;
        o.updateMatrix();
        this.birds.setMatrixAt(this.birds.count++, o.matrix);
      }
      o.position.set(x, y, z);
      o.scale.setScalar(1);
      if (f.style === 'arc') o.rotation.set(f.t * 9 + i, f.t * 5, 0); else o.rotation.set(0, 0, 0);
      o.updateMatrix();
      this.bricks.setColorAt(this.bricks.count, brickColor(f.kind));
      this.bricks.setMatrixAt(this.bricks.count++, o.matrix);
    });
    for (const m of [this.bricks, this.birds]) m.instanceMatrix.needsUpdate = true;
    if (this.bricks.instanceColor) this.bricks.instanceColor.needsUpdate = true;
  }
}
