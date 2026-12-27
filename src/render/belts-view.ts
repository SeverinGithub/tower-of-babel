import * as THREE from 'three';
import { BELT } from '../data/balance';
import { beltLength, jamStart, pathPoint } from '../sim/belts';
import type { Belt, Game } from '../sim/state';
import { brickColor } from './brick-colors';
import { box, merge } from './world';

const WOOD = 0x9a6a3c, DARK = 0x6f4826;
const MAX_PIECES = 4000, MAX_BRICKS = 9000, MAX_SLATS = 400;
/** Höhe der Lauffläche über dem Boden. */
const TOP = 0.34;
/** Weiter weg sieht man die laufenden Pfeile nicht mehr. */
const SLAT_RANGE = 34;
/** Erst ab dieser Länge ist es ein Stau und keine kurze Schlange am Ende. */
const JAM_LENGTH = 5;

/** Ein Meter Band entlang +z. */
export const beltPiece = () => merge([
  box(0.07, 0.13, 1.1, 0.33, TOP - 0.02, 0, WOOD), box(0.07, 0.13, 1.1, -0.33, TOP - 0.02, 0, WOOD),
  box(0.06, TOP, 0.06, 0.33, TOP / 2 - 0.05, 0, DARK), box(0.06, TOP, 0.06, -0.33, TOP / 2 - 0.05, 0, DARK),
]);
const arrow = () => merge([1, -1].map((s) =>
  new THREE.BoxGeometry(0.3, 0.012, 0.075).rotateY(s * 0.55).translate(s * 0.115, 0, 0)).map((g) => {
  g.deleteAttribute('uv');
  return g;
}));

const RUNNING = new THREE.Color(0x5b4630), JAMMED = new THREE.Color(0xc23f26);
/** Wird mit der Holzfarbe malgenommen. Auch von der Seite soll man den Stau sehen. */
const PLAIN = new THREE.Color(1, 1, 1), ALARM = new THREE.Color(2.6, 0.45, 0.4);

/** Zeichnet alle Bänder mit einer Handvoll Aufrufen, egal wie lang sie sind. */
export class BeltsView {
  readonly group = new THREE.Group();
  private readonly frames: THREE.InstancedMesh;
  private readonly surface = new THREE.InstancedMesh(new THREE.BoxGeometry(0.6, 0.05, 1.08), new THREE.MeshLambertMaterial(), MAX_PIECES);
  private readonly slats = new THREE.InstancedMesh(arrow(), new THREE.MeshLambertMaterial({ color: 0xe2c083 }), MAX_SLATS);
  private readonly bricks = new THREE.InstancedMesh(new THREE.BoxGeometry(0.4, 0.26, 0.36), new THREE.MeshLambertMaterial(), MAX_BRICKS);
  private readonly draft: THREE.InstancedMesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
  private readonly o = new THREE.Object3D();
  private readonly shown = new Uint8Array(MAX_BRICKS);
  private recolor = false;
  private built = '';
  private jams = '';

  constructor() {
    this.frames = new THREE.InstancedMesh(beltPiece(), new THREE.MeshLambertMaterial({ vertexColors: true }), MAX_PIECES);
    this.draft = new THREE.InstancedMesh(new THREE.BoxGeometry(BELT.width, 0.12, 1.02), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.65 }), BELT.maxPieces + 1);
    for (const m of [this.frames, this.surface, this.slats, this.bricks, this.draft]) {
      m.frustumCulled = false;
      m.count = 0;
      m.receiveShadow = true;
      this.group.add(m);
    }
    this.o.rotation.order = 'YXZ';
    for (let i = 0; i < MAX_BRICKS; i++) this.bricks.setColorAt(i, brickColor(0, i));
    this.surface.setColorAt(0, RUNNING);
    this.frames.setColorAt(0, PLAIN);
  }

  /** Stellt das Hilfsobjekt auf das Band, `d` Meter hinter dem Anfang und `lift` über dem Boden. */
  private put(path: number[], d: number, lift: number) {
    const last = path.length / 3 - 1, i = Math.max(0, Math.min(last - 1, Math.floor(d))), f = d - i;
    const a = pathPoint(path, i), b = pathPoint(path, Math.min(last, i + 1));
    const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;
    this.o.position.set(a.x + dx * f, a.y + dy * f + lift, a.z + dz * f);
    this.o.rotation.set(-Math.atan2(dy, Math.hypot(dx, dz)), Math.atan2(dx, dz), 0);
    this.o.updateMatrix();
    return this.o.matrix;
  }

  update(g: Game, near: { x: number; y: number; z: number }, time: number) {
    const belts = g.machines.filter((m): m is Belt => m.kind === 'belt');
    const built = belts.map((b) => `${b.id}:${b.pathRev}`).join();
    if (built !== this.built) { this.built = built; this.jams = ''; this.place(belts); }

    const jam = belts.map((b) => { const s = jamStart(b); return beltLength(b) - s > JAM_LENGTH ? Math.floor(s) : -1; });
    const jams = jam.join();
    if (jams !== this.jams) { this.jams = jams; this.color(belts, jam); }

    let bricks = 0, slats = 0;
    belts.forEach((b, n) => {
      b.items.forEach((d, i) => {
        if (bricks >= MAX_BRICKS) return;
        const kind = b.wares[i] ?? 0;
        // Die Farbe nur anfassen, wenn an dieser Stelle vorher etwas anderes lag
        if (this.shown[bricks] !== kind) { this.shown[bricks] = kind; this.bricks.setColorAt(bricks, brickColor(kind, bricks)); this.recolor = true; }
        this.bricks.setMatrixAt(bricks++, this.put(b.path, d, TOP + 0.17));
      });
      const length = beltLength(b), stop = jam[n] < 0 ? length : jam[n];
      for (let i = 0; i < length && slats < MAX_SLATS; i++) {
        const k = i * 3;
        if (Math.abs(b.path[k] - near.x) + Math.abs(b.path[k + 2] - near.z) > SLAT_RANGE || Math.abs(b.path[k + 1] - near.y) > 12) continue;
        // Im Stau stehen auch die Pfeile
        const d = i + (i < stop ? (time * BELT.speed) % 1 : 0.5);
        if (d <= length) this.slats.setMatrixAt(slats++, this.put(b.path, d, TOP + 0.035));
      }
    });
    if (this.recolor) { this.recolor = false; this.bricks.instanceColor!.needsUpdate = true; }
    this.bricks.count = bricks;
    this.slats.count = slats;
    // Nur den benutzten Teil zur Grafikkarte schicken
    for (const [m, n] of [[this.bricks, bricks], [this.slats, slats]] as const) {
      m.instanceMatrix.clearUpdateRanges();
      m.instanceMatrix.addUpdateRange(0, n * 16);
      m.instanceMatrix.needsUpdate = n > 0;
    }
  }

  private place(belts: Belt[]) {
    let n = 0;
    for (const b of belts) for (let i = 0; i < beltLength(b) && n < MAX_PIECES; i++, n++) {
      this.frames.setMatrixAt(n, this.put(b.path, i + 0.5, 0));
      this.surface.setMatrixAt(n, this.put(b.path, i + 0.5, TOP));
    }
    this.frames.count = this.surface.count = n;
    this.frames.instanceMatrix.needsUpdate = this.surface.instanceMatrix.needsUpdate = true;
  }

  private color(belts: Belt[], jam: number[]) {
    let n = 0;
    belts.forEach((b, k) => {
      for (let i = 0; i < beltLength(b) && n < MAX_PIECES; i++, n++) {
        const stuck = jam[k] >= 0 && i >= jam[k];
        this.surface.setColorAt(n, stuck ? JAMMED : RUNNING);
        this.frames.setColorAt(n, stuck ? ALARM : PLAIN);
      }
    });
    this.surface.instanceColor!.needsUpdate = this.frames.instanceColor!.needsUpdate = true;
  }

  /** Zeigt das Band, das gerade gezogen wird. Ein einzelner Punkt ist die Stelle, an der es beginnen würde. */
  preview(path: number[] | null, ok: boolean) {
    this.draft.count = 0;
    if (!path) return;
    const pieces = path.length / 3 - 1;
    if (pieces === 0) {
      this.o.position.set(path[0], path[1] + TOP, path[2]);
      this.o.rotation.set(0, 0, 0);
      this.o.updateMatrix();
      this.draft.setMatrixAt(this.draft.count++, this.o.matrix);
    }
    for (let i = 0; i < pieces; i++) this.draft.setMatrixAt(this.draft.count++, this.put(path, i + 0.5, TOP));
    this.draft.material.color.set(ok ? 0x9be36a : 0xff5a45);
    this.draft.instanceMatrix.needsUpdate = true;
  }
}
