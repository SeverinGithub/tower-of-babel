import * as THREE from 'three';
import { CLAY, MOLD, type BasicKind, type MachineKind } from '../data/balance';
import { STATION_KINDS } from '../data/buildings';
import { isWorking } from '../sim/crew';
import { listKinds } from '../sim/stock';
import type { Game, Golem, Machine } from '../sim/state';
import { Barbell, benchBody } from './bench';
import { TreadmillParts, treadmillBody } from './treadmill';
import { BeltsView, beltPiece } from './belts-view';
import { CrewView } from './crew-view';
import { fitted } from './fit';
import { brickColor } from './brick-colors';
import { stationModel } from './station-models';
import { isStation, StationsView } from './stations-view';
import { box, merge, tint } from './world';

const WOOD = 0x9a6a3c, DARK = 0x6f4826, ROPE = 0xd8bd86, BRONZE = 0xb9853f, CLOTH = 0x2f6f8f;
const cyl = (rt: number, rb: number, h: number, x: number, y: number, z: number, c: number, seg = 10) =>
  tint(new THREE.CylinderGeometry(rt, rb, h, seg).translate(x, y, z), c);

/** Holzrahmen für genau einen Ziegel: Bretter mit Maserung, verzapfte Ecken mit Bronzewinkeln, Seilgriffe. */
function moldBody() {
  const W = MOLD.width, D = MOLD.depth, T = 0.13, H = 0.44, LIGHT = 0xb58350, GRAIN = 0x835731;
  const p: THREE.BufferGeometry[] = [];
  // Kufen und Bodenbretter
  for (const x of [-0.5, 0.5]) p.push(box(0.16, 0.08, D + 0.06, x, 0.04, 0, DARK));
  for (let i = 0; i < 4; i++) p.push(box(W - 0.1, 0.05, (D - 0.14) / 4 - 0.015, 0, 0.105, (i - 1.5) * ((D - 0.14) / 4), i % 2 ? WOOD : GRAIN));
  const y = 0.1 + H / 2;
  for (const s of [-1, 1]) {
    // Lange Seite: zwei Bretter übereinander, oben eine helle, abgegriffene Kante
    const z = s * (D / 2 - T / 2);
    p.push(box(W - 0.04, H / 2 - 0.01, T, 0, y - H / 4, z, GRAIN), box(W - 0.04, H / 2 - 0.01, T, 0, y + H / 4, z, WOOD));
    p.push(box(W - 0.3, 0.025, T + 0.02, 0, 0.1 + H, z, LIGHT));
    for (const [x, dy, w] of [[-0.25, 0.14, 0.5], [0.3, 0.08, 0.36], [0.12, -0.1, 0.6], [-0.38, -0.15, 0.24]]) {
      p.push(box(w, 0.014, 0.01, x, y + dy, s * (D / 2 + 0.002), DARK));
    }
    // Kurze Seite mit Seilgriff
    const x = s * (W / 2 - T / 2);
    p.push(box(T, H / 2 - 0.01, D - 2 * T, x, y - H / 4, 0, GRAIN), box(T, H / 2 - 0.01, D - 2 * T, x, y + H / 4, 0, WOOD));
    p.push(box(T + 0.02, 0.025, D - 0.32, x, 0.1 + H, 0, LIGHT));
    p.push(tint(new THREE.TorusGeometry(0.15, 0.028, 6, 12, Math.PI).rotateZ(Math.PI).rotateY(Math.PI / 2).translate(s * (W / 2 + 0.03), y + 0.1, 0), ROPE));
    for (const k of [-0.15, 0.15]) p.push(tint(new THREE.SphereGeometry(0.045, 8, 6).translate(s * (W / 2 + 0.02), y + 0.11, k), ROPE));
    // Eckpfosten, Bronzewinkel und Holznägel
    for (const e of [-1, 1]) {
      const cx = s * (W / 2 - 0.07), cz = e * (D / 2 - 0.07);
      p.push(box(0.17, H + 0.07, 0.17, cx, 0.1 + (H + 0.07) / 2, cz, DARK), box(0.12, 0.03, 0.12, cx, 0.1 + H + 0.08, cz, LIGHT));
      for (const h of [-0.12, 0.12]) {
        p.push(box(0.3, 0.06, 0.02, s * (W / 2 - 0.13), y + h, e * (D / 2 + 0.02), BRONZE), box(0.02, 0.06, 0.3, s * (W / 2 + 0.02), y + h, e * (D / 2 - 0.13), BRONZE));
        p.push(tint(new THREE.SphereGeometry(0.022, 6, 5).translate(s * (W / 2 - 0.23), y + h, e * (D / 2 + 0.032)), LIGHT));
      }
    }
  }
  return merge(p);
}

function bodyGeometry(kind: BasicKind): THREE.BufferGeometry {
  switch (kind) {
    case 'mold': return moldBody();
    case 'fan': return merge([
      cyl(0.09, 0.13, 1.9, 0, 0.95, 0, WOOD), box(0.8, 0.1, 0.16, 0, 0.05, 0, DARK), box(0.16, 0.1, 0.8, 0, 0.05, 0, DARK),
      tint(new THREE.CylinderGeometry(0.1, 0.1, 0.3, 8).rotateX(Math.PI / 2).translate(0, 1.9, 0.08), DARK),
    ]);
    case 'crate': {
      const p = [box(1.5, 0.1, 1.5, 0, 0.08, 0, DARK)];
      for (const s of [-1, 1]) for (const y of [0.28, 0.56]) {
        p.push(box(1.5, 0.2, 0.08, 0, y, s * 0.72, WOOD), box(0.08, 0.2, 1.5, s * 0.72, y, 0, WOOD));
      }
      for (const x of [-0.72, 0.72]) for (const z of [-0.72, 0.72]) p.push(box(0.14, 0.75, 0.14, x, 0.4, z, DARK));
      return merge(p);
    }
    case 'hopper': {
      const p = [
        tint(new THREE.CylinderGeometry(1.0, 0.28, 0.95, 4, 1, true).rotateY(Math.PI / 4).translate(0, 1.95, 0), WOOD),
        tint(new THREE.CylinderGeometry(0.98, 0.26, 0.93, 4, 1, true).scale(-1, 1, 1).rotateY(Math.PI / 4).translate(0, 1.95, 0), DARK),
        tint(new THREE.CylinderGeometry(0.88, 0.8, 0.08, 4).rotateY(Math.PI / 4).translate(0, 2.25, 0), 0x7d4a2e),
        cyl(0.16, 0.16, 0.6, 0, 1.25, 0, DARK, 8), box(1.5, 0.12, 0.1, 0, 2.42, 0.71, CLOTH), box(1.5, 0.12, 0.1, 0, 2.42, -0.71, CLOTH),
      ];
      for (const x of [-0.62, 0.62]) for (const z of [-0.62, 0.62]) p.push(box(0.12, 2.3, 0.12, x, 1.15, z, DARK));
      return merge(p);
    }
    case 'bench': return benchBody();
    case 'treadmill': return treadmillBody();
    case 'belt': return beltPiece();
    case 'golem': return golemBody();
  }
}

function golemBody() {
  const clay = 0xb8784c;
  return merge([
    tint(new THREE.CapsuleGeometry(0.27, 0.42, 4, 12).translate(0, 0.62, 0), clay),
    tint(new THREE.CylinderGeometry(0.29, 0.34, 0.24, 12).translate(0, 0.36, 0), 0xf2e6cc),
    ...[-0.1, 0.1].flatMap((x) => [
      tint(new THREE.SphereGeometry(0.075, 10, 8).translate(x, 0.88, 0.23), 0xffffff),
      tint(new THREE.SphereGeometry(0.036, 8, 6).translate(x * 0.95, 0.88, 0.297), 0x2a1a10),
    ]),
    tint(new THREE.SphereGeometry(0.05, 8, 6).translate(0, 0.79, 0.27), 0x9c5d38),
    ...[-1, 1].map((s) => tint(new THREE.SphereGeometry(0.1, 8, 6).scale(1, 0.6, 1.3).translate(s * 0.13, 0.06, 0.04), 0x8a5636)),
  ]);
}

const golemHat = () => merge([
  tint(new THREE.SphereGeometry(0.285, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.42).translate(0, 0.86, 0), 0xffffff),
  tint(new THREE.TorusGeometry(0.265, 0.045, 6, 16).rotateX(Math.PI / 2).translate(0, 0.96, 0), 0xe8e8e8),
]);

const bladeGeometry = () => merge([0, 1, 2, 3].map((i) =>
  tint(new THREE.SphereGeometry(0.5, 8, 6).scale(0.36, 1, 0.05).rotateY(0.45).translate(0, 0.52, 0).rotateZ((i * Math.PI) / 2), i % 2 ? 0x86b03f : 0x9cc452)));

const HATS = [0x7b4bb0, 0x2f7fc1, 0x3f9b58, 0xc94f3d, 0xe0a02b, 0x2c9c98];
const WET = new THREE.Color(0x7d4a2e);
const MAX_BRICKS = 4000, MAX_GOLEMS = 200;

interface View {
  root: THREE.Group;
  clay?: THREE.Mesh<THREE.BufferGeometry, THREE.MeshLambertMaterial>;
  blade?: THREE.Mesh;
  barbell?: Barbell;
  treadmill?: TreadmillParts;
}

/** Wer schiebt, bestimmt die Höhe. Abgestellt steht der Karren auf der obersten Fläche. */
function riderHeight(g: Game, id: number) {
  return Object.values(g.players).find((p) => p.ride === id)?.y ?? 1000;
}

/** Zeichnet Maschinen, lose Ziegel und Lehmlinge. */
export class MachinesView {
  readonly group = new THREE.Group();
  readonly belts = new BeltsView();
  readonly stations: StationsView;
  private readonly crew: CrewView;
  private readonly material = new THREE.MeshLambertMaterial({ vertexColors: true });
  private readonly geometries = new Map<MachineKind, THREE.BufferGeometry>();
  private readonly views = new Map<number, View>();
  private readonly clayGeo = new THREE.BoxGeometry(MOLD.width - 0.26, 0.34, MOLD.depth - 0.26);
  private readonly bladeGeo = bladeGeometry();
  private readonly bricks = new THREE.InstancedMesh(new THREE.BoxGeometry(0.4, 0.26, 0.4), new THREE.MeshLambertMaterial(), MAX_BRICKS);
  private readonly golems: THREE.InstancedMesh;
  private readonly hats = new THREE.InstancedMesh(golemHat(), this.material, MAX_GOLEMS);
  private readonly golemY = new Map<number, number>();
  private readonly o = new THREE.Object3D();
  private readonly wet = new THREE.Color(0x6e3f26);
  private readonly dry = new THREE.Color(0xcf9a66);

  constructor() {
    this.stations = new StationsView(this.material);
    this.group.add(this.belts.group, this.stations.group);
    for (const k of STATION_KINDS) this.geometries.set(k, stationModel(k));
    for (const k of ['mold', 'fan', 'crate', 'hopper', 'golem', 'bench', 'treadmill', 'belt'] as const) this.geometries.set(k, fitted(k, bodyGeometry(k)));
    this.golems = new THREE.InstancedMesh(this.geometries.get('golem')!, this.material, MAX_GOLEMS);
    this.crew = new CrewView(this.geometries.get('golem')!, this.material);
    this.group.add(this.crew.group);
    for (const m of [this.bricks, this.golems, this.hats]) {
      m.castShadow = m.receiveShadow = true;
      m.frustumCulled = false;
      m.count = 0;
      this.group.add(m);
    }
    for (let i = 0; i < MAX_BRICKS; i++) this.bricks.setColorAt(i, WET);
  }

  geometry(kind: MachineKind) { return this.geometries.get(kind)!; }

  private create(m: Machine) {
    const root = new THREE.Group();
    const body = new THREE.Mesh(this.geometries.get(m.kind), this.material);
    body.castShadow = body.receiveShadow = true;
    root.add(body);
    root.position.set(m.x, 0, m.z);
    root.rotation.y = m.rot;
    const view: View = { root };
    if (m.kind === 'mold') {
      view.clay = new THREE.Mesh(this.clayGeo, new THREE.MeshLambertMaterial());
      view.clay.receiveShadow = true;
      root.add(view.clay);
    }
    if (m.kind === 'fan') {
      view.blade = new THREE.Mesh(this.bladeGeo, this.material);
      view.blade.position.set(0, 1.9, 0.26);
      view.blade.castShadow = true;
      root.add(view.blade);
    }
    if (m.kind === 'bench') {
      view.barbell = new Barbell(this.material);
      root.add(view.barbell.root);
    }
    if (m.kind === 'treadmill') {
      view.treadmill = new TreadmillParts(this.material);
      root.add(view.treadmill.root);
    }
    if (isStation(m)) this.stations.create(m, root);
    this.group.add(root);
    this.views.set(m.id, view);
    return view;
  }

  /** Loser Ziegel. Art -1 ist ein Klumpen nasser Lehm. */
  private readonly brick = (x: number, y: number, z: number, rot: number, kind = 0) => {
    if (this.bricks.count >= MAX_BRICKS) return;
    const { o } = this;
    o.position.set(x, y, z);
    o.rotation.set(0, rot, 0);
    o.scale.setScalar(1);
    o.updateMatrix();
    this.bricks.setColorAt(this.bricks.count, kind < 0 ? WET : brickColor(kind, this.bricks.count));
    this.bricks.setMatrixAt(this.bricks.count++, o.matrix);
  };

  update(g: Game, dt: number, time: number) {
    this.bricks.count = this.golems.count = this.hats.count = 0;
    const alive = new Set<number>();
    for (const m of g.machines) {
      alive.add(m.id);
      if (m.kind === 'belt') continue;
      if (m.kind === 'golem') { this.drawGolem(g, m, dt, time); continue; }
      const v = this.views.get(m.id) ?? this.create(m);
      if (v.treadmill) v.treadmill.update(Object.values(g.players).find((p) => p.run?.machineId === m.id)?.run ?? null, dt);
      if (m.kind === 'mold') {
        const clay = v.clay!;
        const ready = m.bricks > 0, f = ready ? 1 : m.clay / CLAY.perMold;
        clay.visible = f > 0;
        if (f > 0) {
          // Der fertige Ziegel ist geschrumpft und löst sich vom Rahmen
          const s = ready ? 0.92 : 1;
          clay.scale.set(s, f, s);
          clay.position.y = 0.13 + 0.17 * f;
          clay.material.color.lerpColors(this.wet, this.dry, ready ? 1 : m.dry);
        }
      } else if (m.kind === 'fan') {
        v.blade!.rotation.z = time * 7;
      } else if (m.kind === 'bench') {
        const user = Object.values(g.players).find((p) => p.lift?.machineId === m.id);
        v.barbell!.update(user?.lift ?? null, time);
      } else if (isStation(m)) {
        const moves = m.kind === 'cart', y = moves ? g.tower.ground(m.x, m.z, riderHeight(g, m.id), 1) : 0;
        if (moves) { v.root.position.set(m.x, y, m.z); v.root.rotation.y = m.rot; }
        this.stations.update(g, m, y, dt, this.brick);
      } else if (m.kind === 'crate') {
        const kinds = listKinds(m, m.bricks);
        for (let i = 0; i < m.bricks; i++) {
          const x = (i % 4) - 1.5, z = (Math.floor(i / 4) % 4) - 1.5;
          this.brick(m.x + x * 0.43, 0.3 + Math.floor(i / 16) * 0.27, m.z + z * 0.43, 0, kinds[i]);
        }
      }
    }
    for (const [id, v] of this.views) {
      if (alive.has(id)) continue;
      this.group.remove(v.root);
      v.clay?.material.dispose();
      this.stations.remove(id);
      this.views.delete(id);
    }
    for (const id of this.golemY.keys()) if (!alive.has(id)) this.golemY.delete(id);
    this.stations.updateLinks(g, dt);
    this.crew.update(g);
    for (const m of [this.bricks, this.golems, this.hats]) m.instanceMatrix.needsUpdate = true;
    this.bricks.instanceMatrix.clearUpdateRanges();
    this.bricks.instanceMatrix.addUpdateRange(0, this.bricks.count * 16);
    this.bricks.instanceColor!.clearUpdateRanges();
    this.bricks.instanceColor!.addUpdateRange(0, this.bricks.count * 3);
    this.bricks.instanceColor!.needsUpdate = true;
  }

  private drawGolem(g: Game, m: Golem, dt: number, time: number) {
    if (this.golems.count >= MAX_GOLEMS) return;
    const target = g.tower.surface(m.x, m.z);
    let y = this.golemY.get(m.id) ?? target;
    const diff = target - y;
    y = Math.abs(diff) < 0.01 ? target : y + diff * Math.min(1, dt * (diff > 0 ? 14 : 7));
    this.golemY.set(m.id, y);

    const moving = !(m.phase === 'place' || (m.phase === 'search') || (m.phase === 'fetch' && m.timer > 0));
    const phase = time * 11 + m.id * 1.7;
    const working = isWorking(m), hop = moving ? Math.abs(Math.sin(phase)) * 0.12 : 0;
    const squash = moving ? 1 : 1 + Math.sin(time * 2.5 + m.id) * 0.02;
    const { o } = this;
    o.position.set(m.x, y + hop, m.z);
    // Bei der Arbeit nickt er zur Maschine hin
    o.rotation.set(working ? 0.12 + Math.sin(phase * 0.7) * 0.12 : 0, m.rot, moving ? Math.sin(phase) * 0.09 : 0);
    o.scale.set(1, squash, 1);
    o.updateMatrix();
    const i = this.golems.count++;
    this.hats.count++;
    this.golems.setMatrixAt(i, o.matrix);
    this.hats.setMatrixAt(i, o.matrix);
    this.hats.setColorAt(i, new THREE.Color(HATS[m.id % HATS.length]));
    if (this.hats.instanceColor) this.hats.instanceColor.needsUpdate = true;
    listKinds(m, m.bricks).forEach((kind, k) => this.brick(m.x, y + hop + 1.3 + k * 0.27, m.z, m.rot + Math.sin(phase * 0.5 + k) * 0.05, kind));
  }
}
