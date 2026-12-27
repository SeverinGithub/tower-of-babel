import * as THREE from 'three';
import { TOWER } from '../sim/blueprint';

const MAX = 240;

/** Staub, Funken und die Lichtwelle beim Schichtwechsel. */
export class Effects {
  readonly group = new THREE.Group();
  private readonly mesh = new THREE.InstancedMesh(
    new THREE.IcosahedronGeometry(1, 0),
    new THREE.MeshLambertMaterial({ transparent: true, opacity: 0.8 }), MAX);
  private readonly parts = Array.from({ length: MAX }, () => ({ p: new THREE.Vector3(), v: new THREE.Vector3(), life: 0, max: 1, size: 0, g: 0 }));
  private next = 0;
  private readonly wave = new THREE.Mesh(
    new THREE.RingGeometry(0.86, 1, 64).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ color: 0xffd873, transparent: true, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }));
  private waveT = 1;
  private readonly o = new THREE.Object3D();

  constructor() {
    this.mesh.frustumCulled = false;
    this.wave.visible = false;
    this.wave.position.z = TOWER.z;
    for (let i = 0; i < MAX; i++) this.mesh.setColorAt(i, new THREE.Color(0xffffff));
    this.group.add(this.mesh, this.wave);
  }

  burst(x: number, y: number, z: number, n: number, color: number, spread = 1, size = 0.1, gravity = 1.5) {
    const c = new THREE.Color(color);
    for (let i = 0; i < n; i++) {
      const q = this.parts[this.next];
      const a = Math.random() * 6.283, r = 0.35 + Math.random() * 0.25;
      q.p.set(x + Math.cos(a) * r * spread, y + Math.random() * 0.1, z + Math.sin(a) * r * spread);
      q.v.set(Math.cos(a) * spread * 1.3, 0.5 + Math.random() * 1.1, Math.sin(a) * spread * 1.3);
      q.life = q.max = 0.35 + Math.random() * 0.35;
      q.size = size * (0.6 + Math.random() * 0.8);
      q.g = gravity;
      this.mesh.setColorAt(this.next, c);
      this.next = (this.next + 1) % MAX;
    }
    this.mesh.instanceColor!.needsUpdate = true;
  }

  layerWave(y: number) {
    this.waveT = 0;
    this.wave.position.y = y + 0.1;
  }

  update(dt: number) {
    this.parts.forEach((q, i) => {
      q.life = Math.max(0, q.life - dt);
      q.v.y -= q.g * dt;
      q.v.multiplyScalar(1 - 2.5 * dt);
      q.p.addScaledVector(q.v, dt);
      this.o.position.copy(q.p);
      this.o.scale.setScalar(q.size * Math.sqrt(q.life / q.max));
      this.o.updateMatrix();
      this.mesh.setMatrixAt(i, this.o.matrix);
    });
    this.mesh.instanceMatrix.needsUpdate = true;
    this.waveT = Math.min(1, this.waveT + dt / 1.3);
    this.wave.visible = this.waveT < 1;
    this.wave.scale.setScalar(1 + this.waveT * (TOWER.baseRadius + 16));
    this.wave.material.opacity = (1 - this.waveT) * 0.8;
  }
}
