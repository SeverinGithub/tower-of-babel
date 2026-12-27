// Macht das Raster und die Anschlüsse sichtbar: Pfeile an jeder Maschine, Zellen und Schilder beim Bauen.
import * as THREE from 'three';
import { BELT } from '../data/balance';
import type { Port } from '../data/grid';
import { beltEnd, pathPoint } from '../sim/belts';
import { portsOf, sizeOf, type Pose, type WorldPort } from '../sim/grid';
import type { Game } from '../sim/state';
import { portLabel } from '../ui/port-info';
import { comicMaterial } from './comic-material';
import { portColor } from './fit';
import { box } from './shapes';

const MAX_PORTS = 600, MAX_LABELS = 4, GRID_CELLS = 24;
/** Schilder bleiben auf dem Bildschirm gleich groß, egal wie weit weg der Anschluss ist. */
const LABEL = 0.042;
/** Schrift und Pfeile liegen so knapp über dem Boden, dass nichts flackert. */
const GROUND = 0.035, ON_BELT = 0.46;

const arrowShape = () => {
  const s = new THREE.Shape([[-0.12, -0.36], [0.12, -0.36], [0.12, 0], [0.32, 0], [0, 0.38], [-0.32, 0], [-0.12, 0]].map(([x, y]) => new THREE.Vector2(x, y)));
  // Zeigt nach dem Kippen nach +z
  return new THREE.ShapeGeometry(s).rotateX(-Math.PI / 2).rotateY(Math.PI);
};

/** Rasterlinien, die zum Rand hin verschwinden. */
function gridTexture() {
  const size = 1024, cell = size / GRID_CELLS, c = document.createElement('canvas');
  c.width = c.height = size;
  const q = c.getContext('2d')!;
  q.strokeStyle = '#fff';
  q.lineWidth = 2;
  for (let i = 0; i <= GRID_CELLS; i++) {
    q.beginPath();
    q.moveTo(i * cell, 0); q.lineTo(i * cell, size);
    q.moveTo(0, i * cell); q.lineTo(size, i * cell);
    q.stroke();
  }
  const fade = q.createRadialGradient(size / 2, size / 2, size * 0.12, size / 2, size / 2, size / 2);
  fade.addColorStop(0, 'rgba(0,0,0,1)');
  fade.addColorStop(1, 'rgba(0,0,0,0)');
  q.globalCompositeOperation = 'destination-in';
  q.fillStyle = fade;
  q.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(c);
  t.anisotropy = 8;
  return t;
}

function labelTexture(text: string, color: number) {
  const c = document.createElement('canvas'), q = c.getContext('2d')!, font = '700 44px system-ui, sans-serif';
  q.font = font;
  c.width = Math.ceil(q.measureText(text).width) + 56;
  c.height = 76;
  q.fillStyle = `#${color.toString(16).padStart(6, '0')}`;
  q.beginPath();
  q.roundRect(0, 0, c.width, c.height, 22);
  q.fill();
  q.font = font;
  q.fillStyle = '#fff';
  q.textBaseline = 'middle';
  q.fillText(text, 28, 40);
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  return { map, ratio: c.width / c.height };
}

/** Was gerade gebaut wird: eine Maschine an ihrem Platz oder ein Band, das einen Aus- oder Eingang sucht. */
export interface BuildHint { at: { x: number; z: number }; pose?: Pose; ok?: boolean; find?: Port['io'] }

export class PortsView {
  readonly group = new THREE.Group();
  private readonly chutes = new THREE.InstancedMesh(box(0.74, 0.3, 0.14, 0, 0, 0, 0xffffff, 'wood'), comicMaterial(), MAX_PORTS);
  private readonly arrows = new THREE.InstancedMesh(arrowShape(), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), MAX_PORTS);
  private readonly cells = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.94, 0.94).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.45, depthWrite: false }), MAX_PORTS);
  private readonly ghosts = new THREE.InstancedMesh(arrowShape(), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), 8);
  private readonly base = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.4, depthWrite: false }));
  private readonly grid = new THREE.Mesh(new THREE.PlaneGeometry(GRID_CELLS, GRID_CELLS).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ map: gridTexture(), transparent: true, opacity: 0.75, depthWrite: false }));
  private readonly labels: THREE.Sprite[] = [];
  private readonly textures = new Map<string, ReturnType<typeof labelTexture>>();
  private readonly o = new THREE.Object3D();
  private readonly color = new THREE.Color();
  private key = NaN;
  private open: { port: WorldPort; y: number }[] = [];

  constructor() {
    for (const m of [this.chutes, this.arrows, this.cells, this.ghosts]) {
      m.frustumCulled = false;
      m.count = 0;
      m.setColorAt(0, this.color);
      this.group.add(m);
    }
    for (let i = 0; i < MAX_LABELS; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ depthTest: false, sizeAttenuation: false }));
      s.renderOrder = 10;
      this.labels.push(s);
      this.group.add(s);
    }
    this.group.add(this.base, this.grid);
  }

  private put(mesh: THREE.InstancedMesh, x: number, y: number, z: number, angle: number, color: number) {
    if (mesh.count >= mesh.instanceMatrix.count) return;
    this.o.position.set(x, y, z);
    this.o.rotation.set(0, angle, 0);
    this.o.updateMatrix();
    mesh.setMatrixAt(mesh.count, this.o.matrix);
    mesh.setColorAt(mesh.count++, this.color.set(color));
  }
  private send(mesh: THREE.InstancedMesh) {
    mesh.instanceMatrix.needsUpdate = true;
    mesh.instanceColor!.needsUpdate = true;
  }
  /** Pfeil in der Zelle vor dem Anschluss, in Richtung der Ziegel. */
  private arrow(mesh: THREE.InstancedMesh, p: WorldPort, y: number) {
    this.put(mesh, p.outX, y, p.outZ, p.angle + (p.port.io === 'in' ? Math.PI : 0), portColor(p.port));
  }

  /** `looked` ist die Maschine im Blick, an ihr stehen die Schilder. */
  update(g: Game, build: BuildHint | null, looked: Pose | null) {
    let key = 17;
    for (const m of g.machines) if (m.kind !== 'golem') key = (Math.imul(key, 31) + m.id * 7 + m.x * 26 + m.z * 194 + m.rot * 50 + (m.kind === 'belt' ? m.pathRev : 0)) | 0;
    if (key !== this.key) { this.key = key; this.rebuild(g); }

    this.grid.visible = build !== null;
    this.cells.count = this.ghosts.count = 0;
    const pose = build?.pose ?? null;
    this.base.visible = pose !== null;
    if (build) {
      // Linien liegen auf den Kanten der Zellen, also auf halben Koordinaten
      this.grid.position.set(Math.round(build.at.x) + 0.5, 0.03, Math.round(build.at.z) + 0.5);
      for (const { port } of this.open) {
        if (port.port.ware === 'clay' ? !!build.find : build.find && build.find !== port.port.io) continue;
        this.put(this.cells, port.outX, 0.032, port.outZ, 0, portColor(port.port));
      }
      this.send(this.cells);
    }
    if (pose) {
      const [w, d] = sizeOf(pose);
      this.base.position.set(pose.x, 0.04, pose.z);
      this.base.scale.set(w, 1, d);
      this.base.material.color.set(build!.ok ? 0x7fd34e : 0xff4a35);
      for (const p of portsOf(pose)) this.arrow(this.ghosts, p, 0.06);
      this.send(this.ghosts);
    }
    this.label(pose ?? (build ? null : looked));
  }

  private rebuild(g: Game) {
    this.chutes.count = this.arrows.count = 0;
    this.open = [];
    const ends = { in: new Set<string>(), out: new Set<string>() }, covered = new Set<string>();
    for (const m of g.machines) {
      if (m.kind !== 'belt') continue;
      const a = pathPoint(m.path, 0), b = beltEnd(m);
      if (a.y < 1) ends.out.add(`${a.x},${a.z}`);
      if (b.y < 1) ends.in.add(`${b.x},${b.z}`);
      for (let i = 0; i < m.path.length; i += 3) if (m.path[i + 1] < 1) covered.add(`${m.path[i]},${m.path[i + 2]}`);
    }
    for (const m of g.machines) for (const p of portsOf(m)) {
      this.put(this.chutes, p.x + Math.sin(p.angle) * 0.46, 0.19, p.z + Math.cos(p.angle) * 0.46, p.angle, portColor(p.port));
      const at = `${p.outX},${p.outZ}`;
      if (p.port.ware === 'brick' && ends[p.port.io].has(at)) continue;
      // Läuft ein Band nur vorbei, liegt der Pfeil darauf: Hier ist nichts verbunden
      const y = covered.has(at) ? ON_BELT : GROUND;
      this.open.push({ port: p, y });
      this.arrow(this.arrows, p, y);
    }
    this.send(this.chutes);
    this.send(this.arrows);
  }

  private label(pose: Pose | null) {
    let n = 0;
    const done = new Set<string>();
    for (const p of pose ? portsOf(pose) : []) {
      // Zwei gleiche Anschlüsse nebeneinander brauchen nur ein Schild
      const side = `${p.port.io}${p.port.side}`;
      if (done.has(side) || n >= MAX_LABELS) continue;
      done.add(side);
      const text = portLabel(pose!.kind, p.port), id = `${text}/${portColor(p.port)}`;
      let t = this.textures.get(id);
      if (!t) this.textures.set(id, t = labelTexture(text, portColor(p.port)));
      const s = this.labels[n++];
      s.visible = true;
      if (s.material.map !== t.map) { s.material.map = t.map; s.material.needsUpdate = true; }
      s.position.set(p.outX, BELT.width + 0.15 * (n % 2), p.outZ);
      s.scale.set(LABEL * t.ratio, LABEL, 1);
    }
    for (; n < MAX_LABELS; n++) this.labels[n].visible = false;
  }
}
