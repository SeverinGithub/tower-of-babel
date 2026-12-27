import * as THREE from 'three';
import { TREADMILL } from '../data/balance';
import type { Machine, Run } from '../sim/state';
import { box, merge, tint } from './world';

const WOOD = 0x9a6a3c, DARK = 0x6f4826, ROPE = 0xd8bd86, STONE = 0xcdb68c, GLAZE = 0x2f6f8f, GOLD = 0xe0a02b, SKIN = 0xb9794e;
const DECK_Y = 0.24, BAR = { y: 1.12, z: -0.78 }, DIAL = { y: 1.24, z: -0.93, r: 0.3 };
/** Abstand der Latten. Hell und dunkel wechseln, deshalb wiederholt sich das Band nach zweien. */
const SLAT = 0.15, PERIOD = SLAT * 2, HALF = 0.9;

const roll = (r: number, w: number, x: number, y: number, z: number, c: number) =>
  tint(new THREE.CylinderGeometry(r, r, w, 14).rotateZ(Math.PI / 2).translate(x, y, z), c);
/** Scheibe, deren Fläche zum Läufer zeigt. */
const disc = (r: number, depth: number, z: number, c: number) =>
  tint(new THREE.CylinderGeometry(r, r, depth, 32).rotateX(Math.PI / 2).translate(0, DIAL.y, z), c);

/** Winkel des Zeigers: links steht das Band, rechts läuft es mit Höchsttempo. */
const dialAngle = (speed: number) => Math.PI * (0.5 - Math.min(1, speed / TREADMILL.maxSpeed)) * 1.3;

function ticks() {
  const parts: THREE.BufferGeometry[] = [];
  for (let v = 0; v <= TREADMILL.maxSpeed; v++) {
    const fast = v >= TREADMILL.fast;
    parts.push(tint(new THREE.BoxGeometry(0.018, fast ? 0.07 : 0.05, 0.012)
      .translate(0, DIAL.r - 0.075, 0).rotateZ(dialAngle(v)).translate(0, DIAL.y, DIAL.z + 0.055), fast ? GOLD : ROPE));
  }
  return parts;
}

/** Das königliche Band hat denselben Bau, nur in Gold und Blau. */
const PLAIN = { WOOD, DARK, ROPE }, ROYAL = { WOOD: GOLD, DARK: 0x24507f, ROPE: 0xb5402f };

export const treadmillBody = (royal = false) => { const { WOOD, DARK, ROPE } = royal ? ROYAL : PLAIN; return merge([
  // Rahmen mit Walzen und Abdeckungen, unter denen die Latten verschwinden
  ...[-1, 1].flatMap((s) => [
    box(0.13, 0.2, 2.3, s * 0.46, 0.18, 0, WOOD), box(0.2, 0.08, 0.26, s * 0.46, 0.04, 0.95, DARK), box(0.2, 0.08, 0.26, s * 0.46, 0.04, -0.95, DARK),
    roll(0.075, 0.06, s * 0.55, 0.18, 1, STONE), roll(0.075, 0.06, s * 0.55, 0.18, -1, STONE),
    // Pfosten, Handlauf und Seilwicklung
    box(0.1, 1.05, 0.1, s * 0.46, 0.72, -0.9, DARK), box(0.07, 0.07, 0.62, s * 0.46, 1.02, -0.62, WOOD), box(0.12, 0.12, 0.12, s * 0.46, 1.02, -0.9, ROPE),
    box(0.06, 0.55, 0.06, s * 0.46, 0.75, -0.36, DARK), box(0.06, 0.28, 0.06, s * 0.46, 0.36, -0.36, DARK),
  ]),
  box(0.8, 0.09, 1.9, 0, 0.13, 0, DARK),
  box(1.05, 0.13, 0.42, 0, 0.25, -1.02, WOOD), box(1.05, 0.13, 0.42, 0, 0.25, 1.02, WOOD),
  roll(0.04, 1.0, 0, BAR.y, BAR.z, WOOD), roll(0.05, 0.13, 0.2, BAR.y, BAR.z, ROPE), roll(0.05, 0.13, -0.2, BAR.y, BAR.z, ROPE),
  // Tempo-Scheibe aus glasiertem Ton
  box(0.1, 0.4, 0.06, 0, 0.98, DIAL.z - 0.03, DARK), box(0.92, 0.08, 0.08, 0, 0.84, -0.9, WOOD),
  disc(DIAL.r + 0.04, 0.06, DIAL.z, STONE), disc(DIAL.r, 0.07, DIAL.z + 0.01, GLAZE), ...ticks(),
]); };

const slats = () => {
  const parts: THREE.BufferGeometry[] = [];
  for (let i = 0; i < Math.round((HALF * 2 + PERIOD) / SLAT); i++) {
    parts.push(box(0.76, 0.045, SLAT - 0.025, 0, DECK_Y - 0.02, -HALF - PERIOD + (i + 0.5) * SLAT, i % 2 ? 0xb98650 : 0xc99a62));
  }
  return merge(parts);
};
const needle = () => merge([
  tint(new THREE.BoxGeometry(0.028, DIAL.r - 0.09, 0.014).translate(0, (DIAL.r - 0.09) / 2, 0), 0xe0694f),
  tint(new THREE.CylinderGeometry(0.04, 0.04, 0.03, 14).rotateX(Math.PI / 2), GOLD),
]);
const fist = () => tint(new THREE.SphereGeometry(0.07, 14, 10).scale(1.15, 0.95, 1), SKIN);

/** Was sich am Laufband bewegt: Latten, Zeiger und die Fäuste am Griff. */
export class TreadmillParts {
  readonly root = new THREE.Group();
  private static shared: { slats: THREE.BufferGeometry; needle: THREE.BufferGeometry; fist: THREE.BufferGeometry } | null = null;
  private readonly slats: THREE.Mesh;
  private readonly needle: THREE.Mesh;
  private readonly fists: THREE.Mesh[];
  private speed = 0;
  private way = 0;

  constructor(material: THREE.Material) {
    const geo = TreadmillParts.shared ??= { slats: slats(), needle: needle(), fist: fist() };
    this.slats = new THREE.Mesh(geo.slats, material);
    this.slats.receiveShadow = true;
    this.needle = new THREE.Mesh(geo.needle, material);
    this.needle.position.set(0, DIAL.y, DIAL.z + 0.07);
    this.fists = [-1, 1].map(() => new THREE.Mesh(geo.fist, material));
    this.root.add(this.slats, this.needle, ...this.fists);
    this.update(null, 0);
  }

  update(r: Run | null, dt: number) {
    // Steigt jemand ab, läuft das Band noch kurz aus
    this.speed += ((r?.speed ?? 0) - this.speed) * Math.min(1, dt * (r ? 14 : 3));
    this.way += this.speed * dt;
    this.slats.position.z = this.way % PERIOD;
    this.needle.rotation.z = dialAngle(this.speed);
    this.fists.forEach((f, i) => {
      const s = i ? 1 : -1;
      f.visible = r !== null;
      f.position.set(s * 0.33, BAR.y + 0.015 + Math.sin(this.way * STEPS + i * Math.PI) * 0.008, BAR.z + 0.01);
    });
  }
}

/** Schwung der Schritte pro Meter Band. */
const STEPS = 2.2;
const spot = new THREE.Vector3();
const EYE = { y: 1.74, z: 0.12, pitch: -0.27 };

/** Schiebt die Kamera aufs Band. `k` läuft von 0 (daneben) bis 1 (auf dem Band), `way` sind gelaufene Meter. */
export function runOnTreadmill(camera: THREE.Camera, m: Machine, k: number, way: number, speed: number) {
  const e = k * k * (3 - 2 * k), swing = Math.min(1, speed / TREADMILL.fast);
  const side = Math.sin(way * STEPS) * 0.02 * swing, up = Math.abs(Math.cos(way * STEPS)) * 0.045 * swing;
  spot.set(m.x + Math.sin(m.rot) * EYE.z + Math.cos(m.rot) * side, EYE.y + up, m.z + Math.cos(m.rot) * EYE.z - Math.sin(m.rot) * side);
  camera.position.lerp(spot, e);
  camera.rotation.y += Math.atan2(Math.sin(m.rot - camera.rotation.y), Math.cos(m.rot - camera.rotation.y)) * e;
  camera.rotation.x += (EYE.pitch - camera.rotation.x) * e;
}

/** Wo ein Mitspieler steht, während er läuft. */
export const runnerSpot = (m: Machine) => ({ x: m.x + Math.sin(m.rot) * 0.1, y: DECK_Y, z: m.z + Math.cos(m.rot) * 0.1, yaw: m.rot });
