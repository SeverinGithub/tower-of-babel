import * as THREE from 'three';
import { TRAINING } from '../data/balance';
import type { Lift, Machine } from '../sim/state';
import { box, merge, tint } from './world';

const WOOD = 0x9a6a3c, DARK = 0x6f4826, ROPE = 0xd8bd86, STONE = 0xcdb68c, POT = 0xc4673a, SKIN = 0xb9794e;
const RACK_Z = -0.35, RACK_Y = 1.45;

/** Walze entlang der x-Achse. */
const roll = (r: number, w: number, x: number, c: number, seg = 14) =>
  tint(new THREE.CylinderGeometry(r, r, w, seg).rotateZ(Math.PI / 2).translate(x, 0, 0), c);

export const benchBody = () => merge([
  // Liege
  box(0.5, 0.1, 1.35, 0, 0.45, 0.2, WOOD), box(0.42, 0.06, 1.25, 0, 0.53, 0.2, ROPE),
  box(0.4, 0.4, 0.1, 0, 0.2, 0.75, DARK), box(0.4, 0.4, 0.1, 0, 0.2, -0.2, DARK),
  // Ständer mit Gabeln und Querbalken
  ...[-0.66, 0.66].flatMap((x) => [
    box(0.13, 1.4, 0.13, x, 0.7, RACK_Z, DARK), box(0.18, 0.1, 0.8, x, 0.05, RACK_Z, WOOD),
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
    roll(0.36, 0.11, s * 0.9, STONE, 22), roll(0.26, 0.09, s * 1.0, WOOD, 18), roll(0.07, 0.07, s * 0.81, ROPE),
  ]),
]);

const fists = () => merge([-1, 1].map((s) =>
  tint(new THREE.SphereGeometry(0.075, 14, 10).scale(1.15, 0.95, 1).translate(s * 0.36, 0, 0.01), SKIN)));

/** Hantel mit den Fäusten, die nur beim Training zu sehen sind. */
export class Barbell {
  readonly root = new THREE.Group();
  private static bar: THREE.BufferGeometry | null = null;
  private static fists: THREE.BufferGeometry | null = null;
  private readonly hands: THREE.Mesh;

  constructor(material: THREE.Material) {
    const bar = new THREE.Mesh(Barbell.bar ??= barbell(), material);
    bar.castShadow = true;
    this.hands = new THREE.Mesh(Barbell.fists ??= fists(), material);
    this.root.add(bar, this.hands);
    this.update(null, 0);
  }

  update(l: Lift | null, time: number) {
    this.hands.visible = l !== null;
    let y = RACK_Y, tilt = 0;
    if (l) {
      y += 0.03 + Math.sin(time * 2.4) * 0.008;
      if (l.rest > 0 && l.last) {
        const miss = l.last === 'miss';
        const k = 1 - l.rest / (miss ? TRAINING.missRest : TRAINING.rest);
        // Erst zur Brust, dann nach oben. Daneben: Die Hantel sackt ab und wackelt.
        y += miss ? -Math.sin(k * Math.PI) * 0.14 : -Math.sin(k * Math.PI * 2) * 0.13;
        if (miss) tilt = Math.sin(k * 22) * (1 - k) * 0.09;
      }
    }
    this.root.position.set(0, y, RACK_Z);
    this.root.rotation.z = tilt;
  }
}

const seat = new THREE.Vector3();
const EYE = { y: 1.2, z: 0.35, pitch: 0.05 };

/** Schiebt die Kamera auf die Bank. `k` läuft von 0 (stehend) bis 1 (auf der Bank). */
export function sitOnBench(camera: THREE.Camera, m: Machine, k: number) {
  const e = k * k * (3 - 2 * k);
  seat.set(m.x + Math.sin(m.rot) * EYE.z, EYE.y, m.z + Math.cos(m.rot) * EYE.z);
  camera.position.lerp(seat, e);
  const turn = Math.atan2(Math.sin(m.rot - camera.rotation.y), Math.cos(m.rot - camera.rotation.y));
  camera.rotation.y += turn * e;
  camera.rotation.x += (EYE.pitch - camera.rotation.x) * e;
}
