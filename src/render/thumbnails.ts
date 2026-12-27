import * as THREE from 'three';
import { STATION_KINDS } from '../data/buildings';
import type { MachineKind } from '../data/balance';
import { CELL, isMonument, monumentCells } from '../sim/monuments';
import { bladeGeometry } from './basic-models';
import { comicMaterial } from './comic-material';
import { ComicPipeline } from './comic-pipeline';
import { brickGeometry } from './shapes';
import { stationMover } from './station-models';

const SIZE = 208;
let done: Map<string, string> | null = null;

/** Zeichnet jedes Modell einmal als kleines Bild fürs Baumenü. Danach wird der eigene Renderer wieder freigegeben. */
export function thumbnails(geometry: (kind: MachineKind) => THREE.BufferGeometry) {
  if (done) return done;
  done = new Map();
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true });
  renderer.setSize(SIZE, SIZE, false);
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(28, 1, 1, 300);
  const sun = new THREE.DirectionalLight(0xffe9bd, 2.35);
  sun.position.set(-3, 6, 4);
  scene.add(new THREE.HemisphereLight(0xf6f0e4, 0xe3c48c, 2.1), sun);
  const pipeline = new ComicPipeline(renderer, 0), material = comicMaterial();
  pipeline.resize();
  const cell = brickGeometry(CELL * 0.94, CELL * 0.94, CELL * 0.94, 0xd3a566), blades = bladeGeometry(), bounds = new THREE.Box3(), ball = new THREE.Sphere();
  for (const kind of ['mold', 'fan', 'crate', 'hopper', 'golem', 'bench', 'treadmill', 'belt', ...STATION_KINDS] as MachineKind[]) {
    const root = new THREE.Group(), geo = geometry(kind);
    if (!geo) continue;
    root.add(new THREE.Mesh(geo, material));
    const mover = kind in { mold: 1, fan: 1, crate: 1, hopper: 1, golem: 1, bench: 1, treadmill: 1, belt: 1 } ? null : stationMover(kind as (typeof STATION_KINDS)[number]);
    if (mover) { const m = new THREE.Mesh(mover.geo, material); m.position.set(...mover.at); root.add(m); }
    if (kind === 'fan') { const m = new THREE.Mesh(blades, material); m.position.set(0, 1.9, 0.26); root.add(m); }
    if (isMonument(kind)) for (const [x, y, z] of monumentCells(kind)) {
      const m = new THREE.Mesh(cell, material);
      m.position.set(x * CELL, (y + 0.5) * CELL, z * CELL);
      root.add(m);
    }
    scene.add(root);
    bounds.setFromObject(root).getBoundingSphere(ball);
    camera.position.copy(ball.center).add(new THREE.Vector3(0.62, 0.5, 0.95).normalize().multiplyScalar(ball.radius * 4.1));
    camera.lookAt(ball.center);
    pipeline.render(scene, camera);
    done.set(kind, renderer.domElement.toDataURL());
    scene.remove(root);
    mover?.geo.dispose();
  }
  cell.dispose();
  blades.dispose();
  material.dispose();
  pipeline.dispose();
  renderer.dispose();
  renderer.forceContextLoss();
  return done;
}
