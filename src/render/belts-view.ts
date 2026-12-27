import * as THREE from 'three';
import { comicMaterial } from './comic-material';
import { BELT } from '../data/balance';
import { beltEnd, beltLength, jamStart, pathPoint } from '../sim/belts';
import { portAt, quarter } from '../sim/grid';
import type { Belt, Game } from '../sim/state';
import { brickColor } from './brick-colors';
import { BRONZE, DARK, PALE, WOOD } from './parts';
import { box, brickGeometry, merge, tint, type Surface } from './shapes';

const MAX_PIECES = 4000, MAX_BRICKS = 9000, MAX_SLATS = 400;
/** Höhe der Lauffläche über dem Boden. */
const TOP = 0.34;
/** Weiter weg sieht man die laufenden Pfeile nicht mehr. */
const SLAT_RANGE = 34;
/** Erst ab dieser Länge ist es ein Stau und keine kurze Schlange am Ende. */
const JAM_LENGTH = 5;

/** Eine Zelle Band entlang +z. */
export const beltPiece = () => merge([
  ...[-1, 1].flatMap((s) => [
    box(0.09, 0.15, 1.02, s * 0.34, TOP - 0.02, 0, WOOD), box(0.08, TOP, 0.08, s * 0.34, TOP / 2 - 0.05, 0, DARK), tint(new THREE.IcosahedronGeometry(0.035, 0).translate(s * 0.39, TOP - 0.02, 0.24), BRONZE), tint(new THREE.IcosahedronGeometry(0.035, 0).translate(s * 0.39, TOP - 0.02, -0.24), BRONZE),
  ]),
  // Rollen unter dem Band und ein Querholz
  ...[-0.25, 0.25].map((z) => tint(new THREE.CylinderGeometry(0.05, 0.05, 0.62, 7).rotateZ(Math.PI / 2).translate(0, TOP - 0.075, z), PALE)), box(0.62, 0.06, 0.06, 0, 0.12, 0, DARK),
]);
/** Viertelring für eine Kurve, die von hinten kommt und nach rechts (+x) geht. */
function bend(inner: number, outer: number, h: number, y: number, color: number, surface?: Surface) {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, outer, Math.PI / 2, Math.PI, false);
  shape.absarc(0, 0, inner, Math.PI, Math.PI / 2, true);
  // Mitte des Rings ist die Ecke rechts hinten
  return tint(new THREE.ExtrudeGeometry(shape, { depth: h, bevelEnabled: false, curveSegments: 8 }).rotateX(-Math.PI / 2)
    .scale(1, 1, -1).translate(0.5, y - h / 2, -0.5), color, surface);
}
/** Durch das Spiegeln liefen die Dreiecke falsch herum. */
function flip(geo: THREE.BufferGeometry) {
  for (const name of Object.keys(geo.attributes)) {
    const a = geo.attributes[name], v = a.array as Float32Array, n = a.itemSize;
    for (let i = 0; i < a.count; i += 3) for (let k = 0; k < n; k++) [v[(i + 1) * n + k], v[(i + 2) * n + k]] = [v[(i + 2) * n + k], v[(i + 1) * n + k]];
  }
  return geo;
}
const bendFrame = () => merge([
  flip(merge([bend(0.135, 0.205, 0.13, TOP - 0.02, WOOD), bend(0.795, 0.865, 0.13, TOP - 0.02, WOOD)])),
  box(0.06, TOP, 0.06, -0.07, TOP / 2 - 0.05, 0.07, DARK), box(0.06, TOP, 0.06, 0.37, TOP / 2 - 0.05, -0.37, DARK),
]);
const arrow = () => merge([1, -1].map((s) =>
  tint(new THREE.BoxGeometry(0.3, 0.012, 0.075).rotateY(s * 0.55).translate(s * 0.115, 0, 0), 0xe2c083)));

const RUNNING = new THREE.Color(0x5b4630), JAMMED = new THREE.Color(0xc23f26);
/** Wird mit der Holzfarbe malgenommen. Auch von der Seite soll man den Stau sehen. */
const PLAIN = new THREE.Color(1, 1, 1), ALARM = new THREE.Color(2.6, 0.45, 0.4);

/** Zeichnet alle Bänder mit einer Handvoll Aufrufen, egal wie lang sie sind. */
export class BeltsView {
  readonly group = new THREE.Group();
  private readonly frames: THREE.InstancedMesh;
  private readonly surface = new THREE.InstancedMesh(tint(new THREE.BoxGeometry(0.6, 0.05, 1.01), 0xffffff, 'cloth'), comicMaterial(), MAX_PIECES);
  private readonly bendFrames: THREE.InstancedMesh;
  private readonly bendSurface: THREE.InstancedMesh;
  /** Für jede gezeichnete Zelle das Band, ihre Nummer darin und wo sie in welchem Mesh liegt. */
  private tiles: { belt: number; at: number; bend: boolean; i: number }[] = [];
  private readonly slats = new THREE.InstancedMesh(arrow(), comicMaterial(), MAX_SLATS);
  private readonly bricks = new THREE.InstancedMesh(brickGeometry(0.4, 0.26, 0.36), comicMaterial(), MAX_BRICKS);
  private readonly draft: THREE.InstancedMesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
  private readonly o = new THREE.Object3D();
  private readonly shown = new Uint8Array(MAX_BRICKS);
  private recolor = false;
  private built = '';
  private jams = '';

  constructor() {
    this.frames = new THREE.InstancedMesh(beltPiece(), comicMaterial(), MAX_PIECES);
    this.draft = new THREE.InstancedMesh(new THREE.BoxGeometry(0.92, 0.12, 0.92), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.65 }), BELT.maxPieces + 1);
    this.bendFrames = new THREE.InstancedMesh(bendFrame(), this.frames.material, MAX_PIECES);
    const top = flip(bend(0.2, 0.8, 0.05, TOP, 0xffffff, 'cloth'));
    this.bendSurface = new THREE.InstancedMesh(top, this.surface.material, MAX_PIECES);
    for (const m of [this.frames, this.surface, this.bendFrames, this.bendSurface, this.slats, this.bricks, this.draft]) {
      m.frustumCulled = false;
      m.count = 0;
      m.receiveShadow = true;
      this.group.add(m);
    }
    this.o.rotation.order = 'YXZ';
    for (let i = 0; i < MAX_BRICKS; i++) this.bricks.setColorAt(i, brickColor(0, i));
    this.surface.setColorAt(0, RUNNING);
    this.frames.setColorAt(0, PLAIN);
    this.bendSurface.setColorAt(0, RUNNING);
    this.bendFrames.setColorAt(0, PLAIN);
  }

  /** Stellt das Hilfsobjekt auf das Band, `d` Meter hinter dem Anfang und `lift` über dem Boden. */
  private put(path: number[], d: number, lift: number) {
    const last = path.length / 3 - 1, j = Math.round(d), p = this.o.position;
    let dx: number, dy: number, dz: number;
    if (j > 0 && j < last) {
      // In einer Zelle zwischen zwei anderen läuft der Weg als Bogen von Kante zu Kante
      const a = pathPoint(path, j - 1), b = pathPoint(path, j), c = pathPoint(path, j + 1), t = d - j + 0.5, u = 1 - t;
      const mix = (k: 'x' | 'y' | 'z') => (u * u * (a[k] + b[k])) / 2 + 2 * u * t * b[k] + (t * t * (b[k] + c[k])) / 2;
      const slope = (k: 'x' | 'y' | 'z') => u * (b[k] - a[k]) + t * (c[k] - b[k]);
      p.set(mix('x'), mix('y') + lift, mix('z'));
      [dx, dy, dz] = [slope('x'), slope('y'), slope('z')];
    } else {
      const i = Math.max(0, Math.min(last - 1, Math.floor(d))), f = d - i, a = pathPoint(path, i), b = pathPoint(path, Math.min(last, i + 1));
      [dx, dy, dz] = [b.x - a.x, b.y - a.y, b.z - a.z];
      p.set(a.x + dx * f, a.y + dy * f + lift, a.z + dz * f);
    }
    this.o.rotation.set(-Math.atan2(dy, Math.hypot(dx, dz)), Math.atan2(dx, dz), 0);
    this.o.updateMatrix();
    return this.o.matrix;
  }

  update(g: Game, near: { x: number; y: number; z: number }, time: number) {
    const belts = g.machines.filter((m): m is Belt => m.kind === 'belt');
    // Ob ein Band in einen Anschluss einbiegt, hängt auch von den Maschinen ab
    const built = `${g.machines.reduce((n, m) => n + (m.kind === 'golem' ? 0 : m.id), 0)}/${belts.map((b) => `${b.id}:${b.pathRev}`).join()}`;
    if (built !== this.built) { this.built = built; this.jams = ''; this.place(g, belts); }

    const jam = belts.map((b) => { const s = jamStart(b); return beltLength(b) - s > JAM_LENGTH ? Math.floor(s) : -1; });
    const jams = jam.join();
    if (jams !== this.jams) { this.jams = jams; this.color(jam); }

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

  private place(g: Game, belts: Belt[]) {
    this.tiles = [];
    let straight = 0, bends = 0;
    belts.forEach((b, belt) => {
      const last = beltLength(b), start = pathPoint(b.path, 0), end = beltEnd(b);
      const angle = (i: number) => { const p = pathPoint(b.path, i), q = pathPoint(b.path, i + 1); return Math.atan2(q.x - p.x, q.z - p.z); };
      // Am Anfang und am Ende zeigt die Zelle zum Anschluss, sonst geradeaus
      const near = (io: 'in' | 'out', p: typeof start) => {
        if (p.y >= 1) return null;
        for (const m of g.machines) if (m.kind !== 'belt') { const port = portAt(m, io, p.x, p.z); if (port) return port.angle; }
        return null;
      };
      const from = near('out', start), into = near('in', end);
      // Ein einzelnes Feld hat keinen Nachbarn und richtet sich nach dem Anschluss
      const alone = last === 0 ? from ?? (into === null ? 0 : into + Math.PI) : null;
      for (let i = 0; i <= last && straight + bends < MAX_PIECES; i++) {
        const enter = i > 0 ? angle(i - 1) : from ?? alone ?? angle(0), leave = i < last ? angle(i) : into === null ? alone ?? angle(last - 1) : into + Math.PI;
        const turn = (quarter(leave) - quarter(enter) + 4) % 4, p = pathPoint(b.path, i), { o } = this;
        // 1: nach rechts von +z aus gesehen, 3: dieselbe Kurve rückwärts durchlaufen
        const bend = turn === 1 || turn === 3;
        // Nachbarn treffen sich an der Kante auf halber Höhe, so reißt das Band auch an einer Stufe nicht auf
        const before = pathPoint(b.path, Math.max(0, i - 1)).y, after = pathPoint(b.path, Math.min(last, i + 1)).y, rise = (after - before) / 2;
        o.position.set(p.x, (before + 2 * p.y + after) / 4, p.z);
        o.scale.set(1, 1, bend ? 1 : Math.hypot(1, rise));
        o.rotation.set(bend ? 0 : -Math.atan(rise), turn === 3 ? enter + Math.PI / 2 : enter, 0);
        o.updateMatrix();
        const n = bend ? bends++ : straight++;
        (bend ? this.bendFrames : this.frames).setMatrixAt(n, o.matrix);
        if (!bend) { o.position.y += TOP; o.updateMatrix(); }
        (bend ? this.bendSurface : this.surface).setMatrixAt(n, o.matrix);
        this.tiles.push({ belt, at: i, bend, i: n });
      }
    });
    this.o.scale.setScalar(1);
    this.frames.count = this.surface.count = straight;
    this.bendFrames.count = this.bendSurface.count = bends;
    for (const m of [this.frames, this.surface, this.bendFrames, this.bendSurface]) m.instanceMatrix.needsUpdate = true;
  }

  private color(jam: number[]) {
    for (const { belt, at, bend, i } of this.tiles) {
      const stuck = jam[belt] >= 0 && at >= jam[belt];
      (bend ? this.bendSurface : this.surface).setColorAt(i, stuck ? JAMMED : RUNNING);
      (bend ? this.bendFrames : this.frames).setColorAt(i, stuck ? ALARM : PLAIN);
    }
    for (const m of [this.frames, this.surface, this.bendFrames, this.bendSurface]) m.instanceColor!.needsUpdate = true;
  }

  /** Zeigt das Band, das gerade gezogen wird. Ein einzelner Punkt ist die Stelle, an der es beginnen würde. */
  preview(path: number[] | null, ok: boolean) {
    this.draft.count = 0;
    if (!path) return;
    this.o.rotation.set(0, 0, 0);
    for (let i = 0; i < path.length; i += 3) {
      this.o.position.set(path[i], path[i + 1] + TOP, path[i + 2]);
      this.o.updateMatrix();
      this.draft.setMatrixAt(this.draft.count++, this.o.matrix);
    }
    this.draft.material.color.set(ok ? 0x9be36a : 0xff5a45);
    this.draft.instanceMatrix.needsUpdate = true;
  }
}
