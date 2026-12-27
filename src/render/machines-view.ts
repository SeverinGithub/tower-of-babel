import * as THREE from 'three';
import { CLAY, MOLD, type MachineKind } from '../data/balance';
import { STATION_KINDS } from '../data/buildings';
import { isWorking } from '../sim/crew';
import { listKinds } from '../sim/stock';
import type { Game, Golem, Machine } from '../sim/state';
import { Barbell } from './bench';
import { TreadmillParts } from './treadmill';
import { BeltsView } from './belts-view';
import { comicMaterial } from './comic-material';
import { CrewView } from './crew-view';
import { bladeGeometry, bodyGeometry } from './basic-models';
import { SchaftiCrowd } from './schafti';
import { drawOffers, stallSign } from './stall';
import { fitted } from './fit';
import { brickColor } from './brick-colors';
import { stationModel } from './station-models';
import { isStation, StationsView } from './stations-view';
import { box, brickGeometry } from './shapes';

const WET = new THREE.Color(0x7d4a2e);
const MAX_BRICKS = 4000;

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

/** Zeichnet Maschinen, lose Ziegel und Schaftis. */
export class MachinesView {
  readonly group = new THREE.Group();
  readonly belts = new BeltsView();
  readonly stations: StationsView;
  private readonly crew: CrewView;
  private readonly material = comicMaterial();
  private readonly geometries = new Map<MachineKind, THREE.BufferGeometry>();
  private readonly views = new Map<number, View>();
  private readonly clayGeo = box(MOLD.width - 0.26, 0.34, MOLD.depth - 0.26, 0, 0, 0, 0xffffff, 'clay');
  private readonly bladeGeo = bladeGeometry();
  private readonly bricks = new THREE.InstancedMesh(brickGeometry(0.4, 0.26, 0.4), comicMaterial(), MAX_BRICKS);
  private readonly crowd = new SchaftiCrowd(this.material);
  private readonly golemY = new Map<number, number>();
  private readonly o = new THREE.Object3D();
  private readonly wet = new THREE.Color(0x6e3f26);
  private readonly dry = new THREE.Color(0xcf9a66);

  constructor() {
    this.stations = new StationsView(this.material);
    this.group.add(this.belts.group, this.stations.group);
    for (const k of STATION_KINDS) this.geometries.set(k, stationModel(k));
    for (const k of ['mold', 'fan', 'crate', 'hopper', 'golem', 'bench', 'treadmill', 'belt', 'stall'] as const) this.geometries.set(k, fitted(k, bodyGeometry(k)));
    this.crew = new CrewView(this.geometries.get('golem')!, this.material);
    this.bricks.castShadow = this.bricks.receiveShadow = true;
    this.bricks.frustumCulled = false;
    this.bricks.count = 0;
    this.group.add(this.crew.group, this.crowd.group, this.bricks);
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
      view.clay = new THREE.Mesh(this.clayGeo, comicMaterial());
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
    if (m.kind === 'stall') root.add(stallSign());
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
    this.bricks.count = 0;
    this.crowd.begin();
    const alive = new Set<number>();
    for (const m of g.machines) {
      alive.add(m.id);
      if (m.kind === 'belt') continue;
      if (m.kind === 'golem') { this.drawGolem(g, m, dt, time); continue; }
      const v = this.views.get(m.id) ?? this.create(m);
      if (m.kind === 'stall') drawOffers(m, this.crowd, time);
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
    this.crowd.end();
    this.bricks.instanceMatrix.needsUpdate = true;
    this.bricks.instanceMatrix.clearUpdateRanges();
    this.bricks.instanceMatrix.addUpdateRange(0, this.bricks.count * 16);
    this.bricks.instanceColor!.clearUpdateRanges();
    this.bricks.instanceColor!.addUpdateRange(0, this.bricks.count * 3);
    this.bricks.instanceColor!.needsUpdate = true;
  }

  private drawGolem(g: Game, m: Golem, dt: number, time: number) {
    const target = g.tower.surface(m.x, m.z);
    let y = this.golemY.get(m.id) ?? target;
    const diff = target - y;
    y = Math.abs(diff) < 0.01 ? target : y + diff * Math.min(1, dt * (diff > 0 ? 14 : 7));
    this.golemY.set(m.id, y);

    const moving = !(m.phase === 'place' || (m.phase === 'search') || (m.phase === 'fetch' && m.timer > 0));
    const phase = time * 11 + m.id * 1.7;
    const working = isWorking(m), hop = moving ? Math.abs(Math.sin(phase)) * 0.12 : 0;
    this.crowd.add(m.x, y + hop, m.z, m.rot, m.sort, {
      step: moving ? Math.sin(phase) * 0.6 : 0, sway: moving ? Math.sin(phase) * 0.06 : Math.sin(time * 2 + m.id) * 0.02,
      // Bei der Arbeit nickt er zur Maschine hin und hämmert
      nod: working ? 0.1 + Math.sin(phase * 0.7) * 0.08 : 0, swing: working || m.phase === 'place' ? 0.5 + Math.sin(phase * 0.7) * 0.5 : 0, loaded: m.bricks > 0,
    });
    listKinds(m, m.bricks).forEach((kind, k) => this.brick(m.x, y + hop + 1.52 + k * 0.27, m.z, m.rot + Math.sin(phase * 0.5 + k) * 0.05, kind));
  }
}
