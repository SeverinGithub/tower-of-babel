// Plätze der Schafftis vor den Maschinen: eine Matte, und solange niemand da ist, ein durchsichtiger Platzhalter.
import * as THREE from 'three';
import type { Game } from '../sim/state';
import { crewOf, slotSpot, slotsOf } from '../sim/crew';
import { box, merge, tint } from './world';

const MAX_SLOTS = 800;
const mat = () => merge([
  box(0.76, 0.03, 0.62, 0, 0.02, 0, 0x7b4bb0), box(0.64, 0.02, 0.5, 0, 0.04, 0, 0xe8d6b4),
  ...[-0.13, 0.13].map((x) => tint(new THREE.SphereGeometry(0.08, 8, 6).scale(1, 0.15, 1.5).translate(x, 0.05, 0), 0x7b4bb0)),
]);

export class CrewView {
  readonly group = new THREE.Group();
  private readonly mats: THREE.InstancedMesh;
  private readonly ghosts: THREE.InstancedMesh;
  private readonly o = new THREE.Object3D();
  private key = '';

  constructor(body: THREE.BufferGeometry, material: THREE.Material) {
    this.mats = new THREE.InstancedMesh(mat(), material, MAX_SLOTS);
    this.ghosts = new THREE.InstancedMesh(body, new THREE.MeshBasicMaterial({ color: 0xb58be0, transparent: true, opacity: 0.28, depthWrite: false }), MAX_SLOTS);
    for (const m of [this.mats, this.ghosts]) { m.frustumCulled = false; m.count = 0; this.group.add(m); }
    this.mats.receiveShadow = true;
  }

  update(g: Game) {
    // Plätze ändern sich nur, wenn gebaut, abgerissen oder jemand geholt wird
    let key = '';
    for (const m of g.machines) if (m.kind === 'golem') { if (m.job !== null) key += `${m.id}>${m.job},`; } else if (slotsOf(m)) key += `${m.id},`;
    if (key === this.key) return;
    this.key = key;
    this.mats.count = this.ghosts.count = 0;
    for (const m of g.machines) {
      const slots = slotsOf(m), taken = slots ? crewOf(g, m).length : 0;
      for (let i = 0; i < slots && this.mats.count < MAX_SLOTS; i++) {
        const { x, z } = slotSpot(m, i);
        this.o.position.set(x, 0, z);
        this.o.rotation.set(0, m.rot + Math.PI, 0);
        this.o.updateMatrix();
        this.mats.setMatrixAt(this.mats.count++, this.o.matrix);
        if (i >= taken) this.ghosts.setMatrixAt(this.ghosts.count++, this.o.matrix);
      }
    }
    this.mats.instanceMatrix.needsUpdate = this.ghosts.instanceMatrix.needsUpdate = true;
  }
}
