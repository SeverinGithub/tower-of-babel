import * as THREE from 'three';
import { TRAINING } from '../data/balance';
import type { Lift, Machine } from '../sim/state';
import { box, merge, plank, tint } from './shapes';
import { lash, log } from './parts';

const WOOD = 0x9a6a3c, DARK = 0x6f4826, ROPE = 0xd8bd86, STONE = 0xcdb68c, POT = 0xc4673a, SKIN = 0xb9794e;
const RACK_Z = -0.35, RACK_Y = 1.45;

/** Walze entlang der x-Achse. */
const roll = (r: number, w: number, x: number, c: number, seg = 14) =>
  tint(new THREE.CylinderGeometry(r, r, w, seg).rotateZ(Math.PI / 2).translate(x, 0, 0), c);

export const benchBody = () => merge([
  // Liege
  box(0.5, 0.1, 1.35, 0, 0.45, 0.2, WOOD), box(0.44, 0.08, 1.27, 0, 0.53, 0.2, 0xc94f3d), ...[-0.4, 0, 0.4].map((z) => box(0.46, 0.05, 0.05, 0, 0.545, 0.2 + z, ROPE)),
  box(0.4, 0.4, 0.1, 0, 0.2, 0.75, DARK), box(0.4, 0.4, 0.1, 0, 0.2, -0.2, DARK),
  // Ständer mit Gabeln und Querbalken
  ...[-0.66, 0.66].flatMap((x) => [
    ...log([x, 0.05, RACK_Z], [x, 1.4, RACK_Z], 0.08, DARK), ...lash(0.085, x, 0.55, RACK_Z, 4), plank(0.2, 0.1, 0.8, x, 0.05, RACK_Z, WOOD),
    box(0.15, 0.09, 0.15, x, 1.0, RACK_Z, ROPE), box(0.13, 0.16, 0.05, x, 1.45, RACK_Z - 0.09, DARK),
  ]),
  box(1.32, 0.1, 0.09, 0, 0.3, RACK_Z, WOOD),
  // Wasserkrug
  tint(new THREE.LatheGeometry([[0.01, 0], [0.1, 0], [0.17, 0.14], [0.15, 0.27], [0.07, 0.34], [0.1, 0.4], [0.07, 0.4]]
    .map(([x, y]) => new THREE.Vector2(x, y)), 14).translate(0.8, 0, 0.5), POT),
]);

const barbell = () => merge([
  roll(0.035, 2.15, 0, DARK),
  ...[-1, 1].flatMap((s) => [
    roll(0.36, 0.13, s * 0.9, STONE, 22), roll(0.27, 0.1, s * 1.0, WOOD, 18), roll(0.12, 0.13, s * 1.01, 0xb9853f), roll(0.07, 0.07, s * 0.81, ROPE),
  ]),
]);

const fist = () => tint(new THREE.SphereGeometry(0.075, 14, 10).scale(1.15, 0.95, 1), SKIN);
/** Ein Armstück der Länge 1 entlang der y-Achse. */
const armPiece = () => tint(new THREE.CylinderGeometry(0.042, 0.055, 1, 10), SKIN);

/** Wer auf der Bank liegt, drückt die Hantel über der Brust: `up` mit gestreckten Armen, `down` kurz vor der Brust. */
const PRESS = { up: 1.46, down: 1.12, z: -0.02 };
const SHOULDER = { x: 0.24, y: 0.78, z: -0.06 }, GRIP = 0.36, ARM = 0.37;
const UP = new THREE.Vector3(0, 1, 0);

/** Hantel mit Armen und Fäusten, die nur beim Training zu sehen sind. */
export class Barbell {
  readonly root = new THREE.Group();
  private static shared: { bar: THREE.BufferGeometry; fist: THREE.BufferGeometry; arm: THREE.BufferGeometry } | null = null;
  private readonly bar = new THREE.Group();
  private readonly arms = new THREE.Group();
  private readonly pieces: THREE.Mesh[];
  private readonly fists: THREE.Mesh[] = [];
  private readonly shoulder = new THREE.Vector3();
  private readonly elbow = new THREE.Vector3();
  private readonly hand = new THREE.Vector3();
  private readonly along = new THREE.Vector3();
  /** 0: Hantel liegt in den Gabeln, 1: über der Brust. */
  private held = 0;
  private last = 0;

  constructor(material: THREE.Material) {
    const geo = Barbell.shared ??= { bar: barbell(), fist: fist(), arm: armPiece() };
    const bar = new THREE.Mesh(geo.bar, material);
    bar.castShadow = true;
    this.bar.add(bar);
    this.pieces = [0, 1, 2, 3].map(() => new THREE.Mesh(geo.arm, material));
    this.arms.add(...this.pieces);
    for (const s of [-1, 1]) {
      const f = new THREE.Mesh(geo.fist, material);
      f.position.set(s * GRIP, 0, 0.01);
      this.bar.add(f);
      this.fists.push(f);
    }
    this.root.add(this.bar, this.arms);
    this.update(null, 0);
  }

  update(l: Lift | null, time: number) {
    const dt = Math.max(0, Math.min(0.1, time - this.last));
    this.last = time;
    // Erst hinlegen, dann die Hantel aus den Gabeln heben
    this.held = l ? Math.min(1, this.held + dt / LIE_TIME) : Math.max(0, this.held - dt / 0.3);
    const out = smooth((this.held - 0.6) / 0.4);
    let y = PRESS.up + Math.sin(time * 2.4) * 0.006, tilt = 0;
    if (l && l.rest > 0 && l.last) {
      const miss = l.last === 'miss';
      const k = 1 - l.rest / (miss ? TRAINING.missRest : TRAINING.rest);
      // Zur Brust und wieder hoch. Daneben: Die Hantel sackt nur ab und wackelt.
      y -= (1 - Math.cos(k * Math.PI * 2)) / 2 * (PRESS.up - PRESS.down) * (miss ? 0.45 : 1);
      if (miss) tilt = Math.sin(k * 22) * (1 - k) * 0.09;
    }
    this.bar.position.set(0, RACK_Y + (y - RACK_Y) * out, RACK_Z + (PRESS.z - RACK_Z) * out);
    this.bar.rotation.z = tilt * out;
    this.arms.visible = l !== null && this.held > 0.6;
    for (const f of this.fists) f.visible = this.arms.visible;
    if (this.arms.visible) this.poseArms();
  }

  /** Beugt die Ellbogen nach außen, sodass die Arme immer gleich lang bleiben. */
  private poseArms() {
    const { shoulder, elbow, hand, along } = this;
    [-1, 1].forEach((s, i) => {
      shoulder.set(s * SHOULDER.x, SHOULDER.y, SHOULDER.z);
      hand.set(s * GRIP, 0, 0).applyEuler(this.bar.rotation).add(this.bar.position);
      along.subVectors(hand, shoulder);
      const reach = along.length(), bend = Math.sqrt(Math.max(0, ARM * ARM - reach * reach / 4));
      along.divideScalar(reach);
      elbow.set(s, 0, 0).addScaledVector(along, -s * along.x).normalize().multiplyScalar(bend)
        .add(shoulder).addScaledVector(along, reach / 2);
      this.between(this.pieces[i * 2], shoulder, elbow);
      this.between(this.pieces[i * 2 + 1], elbow, hand);
    });
  }

  private between(piece: THREE.Mesh, a: THREE.Vector3, b: THREE.Vector3) {
    const d = this.along.subVectors(b, a), length = d.length();
    piece.position.addVectors(a, b).multiplyScalar(0.5);
    piece.scale.set(1, length, 1);
    piece.quaternion.setFromUnitVectors(UP, d.divideScalar(length));
  }
}

const smooth = (k: number) => { const c = Math.max(0, Math.min(1, k)); return c * c * (3 - 2 * c); };

/** Sekunden vom Stehen bis zum Liegen. */
export const LIE_TIME = 0.9;
/** Erst auf der Kante sitzen, dann auf den Rücken legen: Kopf unter der Hantel, Füße am freien Ende. */
const SIT = { y: 1.3, z: 0.5, pitch: -0.1 }, LIE = { y: 0.86, z: -0.32, pitch: 0.88 };
const spot = new THREE.Vector3();

/** Legt die Kamera auf die Bank. `k` läuft von 0 (stehend) über das Sitzen bis 1 (auf dem Rücken). */
export function lieOnBench(camera: THREE.Camera, m: Machine, k: number) {
  const sit = smooth(k / 0.55), lie = smooth((k - 0.45) / 0.55);
  const z = SIT.z + (LIE.z - SIT.z) * lie;
  spot.set(m.x + Math.sin(m.rot) * z, SIT.y + (LIE.y - SIT.y) * lie, m.z + Math.cos(m.rot) * z);
  camera.position.lerp(spot, sit);
  // Der Blick geht zu den Füßen, also vom Ständer weg
  const yaw = m.rot + Math.PI;
  camera.rotation.y += Math.atan2(Math.sin(yaw - camera.rotation.y), Math.cos(yaw - camera.rotation.y)) * sit;
  camera.rotation.x += (SIT.pitch + (LIE.pitch - SIT.pitch) * lie - camera.rotation.x) * sit;
}

/** Wo die Füße eines Mitspielers sind, während er auf der Bank liegt. */
export const lifterSpot = (m: Machine) => ({ x: m.x + Math.sin(m.rot) * 1.04, y: 0, z: m.z + Math.cos(m.rot) * 1.04, yaw: m.rot + Math.PI });
/** Höhe der Körpermitte über dem Boden beim Liegen. */
export const LIE_HEIGHT = 0.78;
