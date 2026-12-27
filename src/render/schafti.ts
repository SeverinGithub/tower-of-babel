// Die Schaftis: Figur aus wenigen Teilen und ihre Bewegung. Jede Teileart ist ein InstancedMesh, auch bei 200 Stück.
import * as THREE from 'three';
import type { Sort } from '../data/stall';
import { ball, cyl, DARK, GOLD, ROCK, ROPE, WHITE, type G } from './parts';
import { box, merge, tint } from './shapes';

export const SKIN: Record<Sort, number> = { blue: 0x2f62d8, orange: 0xf07a1e, red: 0xd0312d, gold: 0xffc02e };
const HIP = 0.34, SHOULDER = 0.72, LEG = 0.12, ARM = 0.27, MAX = 200;
/** Kleine Kugeln und Ringe mit wenigen Flächen: Davon laufen bis zu 200 Figuren herum. */
const dot = (r: number, x: number, y: number, z: number, c: number, sx = 1, sy = 1, sz = 1) =>
  tint(new THREE.SphereGeometry(r, 9, 6).scale(sx, sy, sz).translate(x, y, z), c);
const band = (r: number, tube: number, x: number, y: number, z: number, c: number) =>
  tint(new THREE.TorusGeometry(r, tube, 5, 16).rotateX(Math.PI / 2).translate(x, y, z), c);
type Part = 'skin' | 'gear' | 'leg' | 'arm' | 'tool';

/** Arme und Beine hängen an ihrem Gelenk im Ursprung. `skin` ist weiß, wenn die Farbe von der Instanz kommt. */
function parts(skin: number): Record<Part, G[]> {
  return {
    skin: [
      ball(0.235, 0, 1.0, 0, skin, 1, 0.96, 0.96, 'clay'),
      tint(new THREE.CapsuleGeometry(0.2, 0.24, 5, 14).scale(1, 1, 0.86).translate(0, 0.6, 0), skin, 'clay'),
    ],
    gear: [
      // Große Augen, die leicht zur Seite schielen
      ...[-1, 1].flatMap((s) => [dot(0.075, s * 0.1, 1.02, 0.185, 0xffffff, 1, 1.08, 0.6), dot(0.043, s * 0.1 + 0.016, 1.015, 0.224, 0x17110d, 1, 1, 0.5), dot(0.014, s * 0.1 + 0.032, 1.036, 0.243, 0xffffff)]),
      // Schiefes Grinsen
      tint(new THREE.TorusGeometry(0.06, 0.012, 5, 9, Math.PI * 0.9).rotateZ(Math.PI + 0.25).translate(0.01, 0.93, 0.215), 0x17110d, 'plain'),
      // Kappe mit Seilrand, hinten ein Nackentuch
      tint(new THREE.SphereGeometry(0.25, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.42).translate(0, 1.02, 0), WHITE),
      cyl(0.13, 0.19, 0.13, 0, 1.28, 0, WHITE, 14), band(0.243, 0.026, 0, 1.1, 0, ROPE), band(0.135, 0.02, 0, 1.34, 0, GOLD),
      box(0.34, 0.26, 0.05, 0, 0.94, -0.225, WHITE),
      // Halskragen, Fransenrock und Gürtel
      band(0.165, 0.035, 0, 0.77, 0, GOLD), band(0.2, 0.028, 0, 0.72, 0, GOLD),
      cyl(0.21, 0.27, 0.23, 0, 0.42, 0, WHITE, 16), band(0.215, 0.028, 0, 0.53, 0, ROPE),
      ...Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2; return cyl(0.022, 0.03, 0.09, Math.sin(a) * 0.262, 0.29, Math.cos(a) * 0.262, i % 2 ? ROPE : WHITE, 5); }),
    ],
    leg: [cyl(0.09, 0.09, 0.28, 0, -0.14, 0, skin, 10, 'clay'), box(0.19, 0.1, 0.27, 0, -0.29, 0.035, 0x54402f, 'plain')],
    arm: [
      tint(new THREE.CapsuleGeometry(0.062, 0.2, 3, 9).translate(0, -0.12, 0), skin, 'clay'), ball(0.075, 0, -0.27, 0, skin, 1, 1, 1, 'clay'),
    ],
    // Steinhammer, der aus der Faust nach oben ragt
    tool: [cyl(0.026, 0.03, 0.56, 0, 0.12, 0, DARK, 7), box(0.27, 0.15, 0.15, 0, 0.38, 0, ROCK), band(0.045, 0.018, 0, 0.27, 0, ROPE)].map((g) => g.rotateX(0.5).translate(0, -0.27, 0.05)),
  };
}
/** Ganze Figur in Ruhe, für Platzhalter und Bilder. */
export function schaftiBody() {
  const p = parts(SKIN.orange), at = (g: G[], x: number, y: number) => g.map((o) => o.clone().translate(x, y, 0));
  return merge([...p.skin, ...p.gear, ...at(p.leg, -LEG, HIP), ...at(p.leg, LEG, HIP), ...at(p.arm, -ARM, SHOULDER), ...at(p.arm, ARM, SHOULDER), ...at(p.tool, ARM, SHOULDER)]);
}

export interface Pose {
  /** Beinschwung in Radiant. */
  step?: number;
  /** Neigung nach vorn und zur Seite. */
  nod?: number; sway?: number;
  /** Hammerschlag von 0 bis 1. */
  swing?: number;
  /** Beide Arme oben, weil er Ziegel auf dem Kopf trägt. */
  loaded?: boolean;
}

export class SchaftiCrowd {
  readonly group = new THREE.Group();
  private readonly meshes = {} as Record<Part, THREE.InstancedMesh>;
  private readonly root = new THREE.Object3D();
  private readonly joint = new THREE.Object3D();
  private readonly m = new THREE.Matrix4();
  private readonly colors = Object.fromEntries(Object.entries(SKIN).map(([k, c]) => [k, new THREE.Color(c)])) as Record<Sort, THREE.Color>;

  constructor(material: THREE.Material) {
    for (const [k, g] of Object.entries(parts(0xffffff)) as [Part, G[]][]) {
      const mesh = new THREE.InstancedMesh(merge(g), material, k === 'leg' || k === 'arm' ? MAX * 2 : MAX);
      mesh.castShadow = mesh.receiveShadow = true;
      mesh.frustumCulled = false;
      mesh.count = 0;
      // Die Farben müssen vor dem ersten Bild da sein, sonst fehlt dem Shader das Attribut
      if (k !== 'gear' && k !== 'tool') mesh.setColorAt(0, this.colors.blue);
      this.meshes[k] = mesh;
      this.group.add(mesh);
    }
  }

  begin() { for (const m of Object.values(this.meshes)) m.count = 0; }

  private put(k: Part, matrix: THREE.Matrix4, color?: THREE.Color) {
    const mesh = this.meshes[k], i = mesh.count++;
    mesh.setMatrixAt(i, matrix);
    if (color) mesh.setColorAt(i, color);
  }

  private limb(k: 'leg' | 'arm', x: number, y: number, rx: number, rz: number, color: THREE.Color) {
    this.joint.position.set(x, y, 0);
    this.joint.rotation.set(rx, 0, rz);
    this.joint.updateMatrix();
    this.put(k, this.m.multiplyMatrices(this.root.matrix, this.joint.matrix), color);
  }

  add(x: number, y: number, z: number, rot: number, sort: Sort, { step = 0, nod = 0, sway = 0, swing = 0, loaded = false }: Pose = {}) {
    if (this.meshes.skin.count >= MAX) return;
    const color = this.colors[sort];
    this.root.position.set(x, y, z);
    // Erst drehen, dann neigen, damit er immer nach vorn nickt
    this.root.rotation.set(nod, rot, sway, 'YXZ');
    this.root.updateMatrix();
    this.put('skin', this.root.matrix, color);
    this.put('gear', this.root.matrix);
    this.limb('leg', -LEG, HIP, step, 0, color);
    this.limb('leg', LEG, HIP, -step, 0, color);
    this.limb('arm', -ARM, SHOULDER, loaded ? Math.PI : -step * 0.8, loaded ? -0.25 : -0.28, color);
    this.limb('arm', ARM, SHOULDER, loaded ? Math.PI : step * 0.5 - swing * 1.5, loaded ? 0.25 : 0.28, color);
    if (!loaded) this.put('tool', this.m);
  }

  end() {
    for (const m of Object.values(this.meshes)) {
      m.instanceMatrix.needsUpdate = true;
      if (m.instanceColor) m.instanceColor.needsUpdate = true;
    }
  }
}
