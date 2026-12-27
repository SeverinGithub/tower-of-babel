import * as THREE from 'three';
import { CLAY } from '../data/balance';
import { STATIONS, isStationKind } from '../data/buildings';
import { GRID } from '../data/grid';
import { CELL, isMonument, monumentCells, monumentFactor } from '../sim/monuments';
import { powered, powerLinks } from '../sim/power';
import type { Game, Station } from '../sim/state';
import { listKinds } from '../sim/stock';
import { brickColor } from './brick-colors';
import { fitOf, stationMover, type Mover } from './station-models';
import { tint } from './world';

interface Extra { mover?: { mesh: THREE.Mesh; def: Mover; turn: number }; cells?: THREE.InstancedMesh; ghost?: THREE.InstancedMesh; shown: string }
type Brick = (x: number, y: number, z: number, rot: number, kind: number) => void;
const MAX_LINKS = 600;

/** Alles Bewegliche an den Gebäuden: Räder, Stapel, Monumente und die Wellen dazwischen. */
export class StationsView {
  readonly group = new THREE.Group();
  private readonly movers = new Map<string, Mover | null>();
  private readonly extras = new Map<number, Extra>();
  private readonly links: THREE.InstancedMesh;
  private readonly o = new THREE.Object3D();
  private readonly cell = new THREE.BoxGeometry(CELL * 0.97, CELL * 0.97, CELL * 0.97);
  private readonly solid = new THREE.MeshLambertMaterial();
  private readonly plan = new THREE.MeshBasicMaterial({ color: 0x4aa8e8, transparent: true, opacity: 0.34, depthWrite: false });
  /** Füllt nur die Tiefe, damit von der Vorschau allein die vorderste Fläche zu sehen ist. */
  private readonly depth = new THREE.MeshBasicMaterial({ colorWrite: false, transparent: true });
  private layout = '';
  private net: { a: Station; b: Station }[] = [];
  private turn = 0;

  constructor(private readonly material: THREE.Material) {
    // Vierkantig, damit man die Drehung sieht
    this.links = new THREE.InstancedMesh(tint(new THREE.CylinderGeometry(0.07, 0.07, 1, 4), 0x8a5c33), material, MAX_LINKS);
    this.links.frustumCulled = false;
    this.links.castShadow = true;
    this.links.count = 0;
    this.group.add(this.links);
  }

  create(m: Station, root: THREE.Group) {
    const extra: Extra = { shown: '' };
    if (!this.movers.has(m.kind)) this.movers.set(m.kind, stationMover(m.kind));
    const def = this.movers.get(m.kind);
    if (def) {
      const mesh = new THREE.Mesh(def.geo, this.material);
      mesh.position.set(...def.at);
      mesh.castShadow = true;
      root.add(mesh);
      extra.mover = { mesh, def, turn: 0 };
    }
    if (isMonument(m.kind)) {
      const cells = monumentCells(m.kind);
      extra.cells = new THREE.InstancedMesh(this.cell, this.solid, cells.length);
      extra.ghost = new THREE.InstancedMesh(this.cell, this.plan, cells.length);
      cells.forEach(([x, y, z], i) => {
        this.o.position.set(x * CELL, (y + 0.5) * CELL + 0.06, z * CELL);
        this.o.rotation.set(0, 0, 0);
        this.o.scale.setScalar(1);
        this.o.updateMatrix();
        extra.cells!.setMatrixAt(i, this.o.matrix);
        // Etwas kleiner, damit sie im gesetzten Block verschwindet
        this.o.scale.setScalar(0.96);
        this.o.updateMatrix();
        extra.ghost!.setMatrixAt(i, this.o.matrix);
        extra.cells!.setColorAt(i, brickColor(0));
      });
      extra.cells.castShadow = extra.cells.receiveShadow = true;
      const mask = new THREE.InstancedMesh(this.cell, this.depth, cells.length);
      mask.instanceMatrix = extra.ghost.instanceMatrix;
      mask.renderOrder = -1;
      extra.ghost.add(mask);
      root.add(extra.cells, extra.ghost);
    }
    this.extras.set(m.id, extra);
  }

  remove(id: number) {
    const e = this.extras.get(id);
    e?.cells?.dispose();
    e?.ghost?.dispose();
    this.extras.delete(id);
  }

  update(g: Game, m: Station, y: number, dt: number, brick: Brick) {
    const e = this.extras.get(m.id)!;
    if (e.mover) {
      const { mesh, def } = e.mover;
      const speed = def.by === 'always' ? 1 : def.by === 'on' ? Number(m.on) : m.speed;
      e.mover.turn += dt * def.rate * speed;
      mesh.rotation[def.axis] = def.swing ? Math.sin(e.mover.turn) * def.swing : e.mover.turn;
    }
    if (e.cells) {
      const key = `${m.bricks}/${m.fine?.join() ?? ''}`;
      if (key !== e.shown) {
        e.shown = key;
        listKinds(m, m.bricks).forEach((k, i) => e.cells!.setColorAt(i, brickColor(k, i)));
        e.cells.count = m.bricks;
        e.cells.instanceColor!.needsUpdate = true;
        e.ghost!.visible = monumentFactor(m) === 0;
      }
      return;
    }
    const sin = Math.sin(m.rot), cos = Math.cos(m.rot);
    const put = (x: number, h: number, z: number, kind: number) => brick(m.x + x * cos + z * sin, y + h, m.z - x * sin + z * cos, m.rot, kind);
    const f = fitOf(m.kind);
    if (m.kind === 'store') {
      const full = Math.min(96, Math.ceil((m.bricks / STATIONS.store.capacity!) * 96));
      const kinds = listKinds(m, m.bricks), step = kinds.length / Math.max(1, full);
      for (let i = 0; i < full; i++) put(((i % 6) - 2.5) * 0.5, 0.38 + Math.floor(i / 36) * 0.27, (Math.floor((i % 36) / 6) - 2.5) * 0.5, kinds[Math.floor(i * step)]);
      return;
    }
    if (m.kind === 'cart') {
      const by = Object.values(g.players).find((p) => p.ride === m.id);
      listKinds(by ?? m, 18).forEach((k, i) => put(((i % 3) - 1) * 0.33, 0.6 + Math.floor(i / 9) * 0.26, (Math.floor((i % 9) / 3) - 1) * 0.42, k));
      return;
    }
    if (m.kind === 'clayPile') {
      const n = Math.min(12, Math.ceil(m.clay / (CLAY.perMold * 5)));
      for (let i = 0; i < n; i++) put(Math.cos(i * 2.4) * (0.62 - i * 0.045), 0.2 + i * 0.05, Math.sin(i * 2.4) * (0.62 - i * 0.045), -1);
      return;
    }
    if (m.kind === 'rack') {
      const kinds = m.out.bricks > 0 ? listKinds(m.out, 12) : new Array<number>(Math.min(12, Math.floor(m.clay / CLAY.perMold))).fill(-1);
      kinds.forEach((k, i) => put((-0.86 + (i % 6) * 0.34) * f.sx, 0.68 * f.sy, (i < 6 ? -0.36 : 0.36) * f.sz, k));
      return;
    }
    if (m.kind === 'stacker' || m.kind === 'merger' || m.kind === 'splitter' || m.kind === 'sorter') {
      listKinds(m, 8).forEach((k, i) => put(0, 0.46 + i * 0.1, 0, k));
      return;
    }
    // Links wartet, rechts ist fertig, jeweils auf der Ablage am Anschluss
    const { size: [w, d], ports, trays } = GRID[m.kind];
    for (const p of trays ? ports! : []) {
      const x = p.x - (w - 1) / 2, z = p.z - (d - 1) / 2;
      const kinds = p.io === 'out' ? listKinds(m.out, 12) : p.ware === 'clay'
        ? new Array<number>(Math.ceil((m.clay / STATIONS[m.kind].clay!) * 8)).fill(-1) : listKinds(m, 12);
      kinds.forEach((k, i) => put(x + (i % 2) * 0.42 - 0.21, 0.3 + Math.floor(i / 4) * 0.27, z + (Math.floor(i / 2) % 2) * 0.42 - 0.21, k));
    }
  }

  /** Wellen zwischen den Maschinen. Welche verbunden sind, rechnet die Simulation mit derselben Regel. */
  updateLinks(g: Game, dt: number) {
    const nodes = powered(g), layout = nodes.map((m) => m.id).join();
    // Gäste bekommen bei jeder Änderung neue Objekte, deshalb immer frisch verbinden, sobald eins ausgetauscht wurde
    if (layout !== this.layout || this.net.some((l) => !nodes.includes(l.a) || !nodes.includes(l.b))) {
      this.layout = layout;
      this.net = powerLinks(nodes).map(([a, b]) => ({ a, b }));
    }
    this.turn += dt;
    const from = new THREE.Vector3(), to = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), spin = new THREE.Quaternion();
    this.links.count = Math.min(MAX_LINKS, this.net.length);
    this.net.slice(0, MAX_LINKS).forEach(({ a, b }, i) => {
      from.set(a.x, height(a), a.z);
      to.set(b.x, height(b), b.z).sub(from);
      const length = to.length();
      this.o.position.copy(from).addScaledVector(to, 0.5);
      this.o.quaternion.setFromUnitVectors(up, to.normalize()).multiply(spin.setFromAxisAngle(up, this.turn * 4 * a.speed));
      this.o.scale.set(1, length, 1);
      this.o.updateMatrix();
      this.links.setMatrixAt(i, this.o.matrix);
    });
    this.links.instanceMatrix.needsUpdate = true;
  }
}
const height = (m: Station) => (m.kind === 'highShaft' ? 2.4 : m.kind === 'waterWheel' ? 1.7 : m.kind === 'treadwheel' ? 1.6 : 0.78) * fitOf(m.kind).sy;
export const isStation = (m: Game['machines'][number]): m is Station => isStationKind(m.kind);
