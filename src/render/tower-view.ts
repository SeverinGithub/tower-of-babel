import * as THREE from 'three';
import { BLOCK_HEIGHT, ringSize, type Block, type Blueprint } from '../sim/blueprint';
import type { Game } from '../sim/state';

const GAP = 0.02, BEVEL = 0.05, POP_TIME = 0.24;

/** Keilstein für einen Ring, Mittelpunkt im Ursprung, Außenseite nach +x. */
function wedge(ring: number, bevel = BEVEL) {
  if (ring === 0) return new THREE.CylinderGeometry(1 - GAP - bevel, 1 - GAP, BLOCK_HEIGHT, 14);
  const half = Math.PI / ringSize(ring), mid = ring + 0.5, top = BLOCK_HEIGHT / 2;
  const corner = (r: number, side: number, inset: number, y: number) => {
    const rr = r === 0 ? ring + GAP + inset : ring + 1 - GAP - inset;
    return [rr * Math.cos(half) - mid, y, side * (rr * Math.sin(half) - GAP - inset)];
  };
  const loop = (inset: number, y: number) =>
    [corner(0, -1, inset, y), corner(1, -1, inset, y), corner(1, 1, inset, y), corner(0, 1, inset, y)];
  const a = loop(0, -top), b = loop(0, top - bevel), c = loop(bevel, top);
  const v: number[] = [];
  const quad = (p: number[], q: number[], r: number[], s: number[]) => v.push(...p, ...q, ...r, ...p, ...r, ...s);
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    quad(a[i], b[i], b[j], a[j]);
    quad(b[i], c[i], c[j], b[j]);
  }
  quad(c[0], c[3], c[2], c[1]);
  quad(a[0], a[1], a[2], a[3]);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
  g.computeVertexNormals();
  return g;
}

/** Für die Blaupause: blaue Flächen mit hellen Kanten, wie eine Zeichnung. */
function outlined(ring: number) {
  const g = wedge(ring, 0.09), n = g.attributes.position.count;
  const normal = g.attributes.normal, colors = new Float32Array(n * 3);
  const face = new THREE.Color(0x1f86d8), edge = new THREE.Color(0xffffff);
  for (let i = 0; i < n; i++) {
    const slanted = normal.getY(i) > 0.1 && normal.getY(i) < 0.95;
    (slanted ? edge : face).toArray(colors, i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return g;
}

const easeOutBack = (t: number) => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2;

export class TowerView {
  readonly group = new THREE.Group();
  private readonly solid: THREE.InstancedMesh[] = [];
  private readonly ghost: THREE.InstancedMesh[] = [];
  private readonly full: THREE.InstancedMesh[] = [];
  private readonly geometries: THREE.BufferGeometry[] = [];
  private readonly ghostMaterial = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.4, depthWrite: false });
  private readonly fullMaterial = new THREE.MeshLambertMaterial({ color: 0x9adcff, transparent: true, opacity: 0.28 });
  private readonly ghostIndex = new Map<number, number>();
  private readonly pops: { block: Block; index: number; t: number }[] = [];
  private readonly cursor: THREE.Mesh;
  private readonly starBeam: THREE.Mesh;
  private readonly starCell: THREE.Mesh;
  private readonly o = new THREE.Object3D();
  private shownLayer = -1;
  private readonly bp: Blueprint;

  constructor(game: Game) {
    this.bp = game.tower.blueprint;
    const perRing: number[] = [];
    for (const b of this.bp.blocks) perRing[b.ring] = (perRing[b.ring] ?? 0) + 1;
    const solidMaterial = new THREE.MeshLambertMaterial({ color: 0xffffff });
    perRing.forEach((n, ring) => {
      const geo = wedge(ring);
      this.geometries.push(geo);
      const make = (count: number, mat: THREE.Material, shape: THREE.BufferGeometry = geo) => {
        const m = new THREE.InstancedMesh(shape, mat, count);
        m.count = 0;
        m.frustumCulled = false;
        this.group.add(m);
        return m;
      };
      const s = make(n, solidMaterial);
      s.castShadow = s.receiveShadow = true;
      this.solid.push(s);
      this.ghost.push(make(ringSize(ring), this.ghostMaterial, outlined(ring)));
      const f = make(n, this.fullMaterial);
      f.visible = false;
      this.full.push(f);
    });
    for (const b of this.bp.blocks) {
      const f = this.full[b.ring];
      f.setMatrixAt(f.count++, this.matrix(b));
      if (game.tower.placed[b.id]) this.append(b, false);
    }

    this.cursor = new THREE.Mesh(this.geometries[1], new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55, depthWrite: false }));
    const gold = { color: 0xffc533, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };
    this.starCell = new THREE.Mesh(this.geometries[1], new THREE.MeshBasicMaterial({ ...gold, opacity: 0.8 }));
    this.starBeam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.42, 30, 10, 1, true).translate(0, 15, 0),
      new THREE.MeshBasicMaterial({ ...gold, opacity: 0.35, side: THREE.DoubleSide }),
    );
    this.group.add(this.cursor, this.starCell, this.starBeam);
  }

  private matrix(b: Block, scale = 1, lift = 0) {
    const { o } = this;
    o.position.set(b.x, (b.layer + 0.5) * BLOCK_HEIGHT + lift, b.z);
    o.rotation.y = -b.angle;
    o.scale.setScalar(scale);
    o.updateMatrix();
    return o.matrix;
  }

  private append(b: Block, animate: boolean, star = false) {
    const m = this.solid[b.ring];
    const index = m.count++;
    // Leicht verschiedene Farbtöne, nach oben hin etwas heller
    const h = Math.abs(Math.sin(b.id * 127.1) * 43758.5) % 1;
    const c = star
      ? new THREE.Color(0xffc22e)
      : new THREE.Color().setHSL(0.068 + h * 0.022, 0.56 + h * 0.12, 0.47 + ((h * 7) % 1) * 0.1 + (b.layer / this.bp.layers) * 0.05);
    m.setColorAt(index, c);
    m.setMatrixAt(index, this.matrix(b, animate ? 0.5 : 1));
    this.upload(m, index);
    m.instanceColor!.addUpdateRange(index * 3, 3);
    m.instanceColor!.needsUpdate = true;
    if (animate) this.pops.push({ block: b, index, t: 0 });
  }

  private upload(m: THREE.InstancedMesh, index: number) {
    m.instanceMatrix.addUpdateRange(index * 16, 16);
    m.instanceMatrix.needsUpdate = true;
  }

  addBlock(id: number, star: boolean) {
    this.append(this.bp.blocks[id], true, star);
    const gi = this.ghostIndex.get(id);
    if (gi !== undefined) {
      const m = this.ghost[this.bp.blocks[id].ring];
      m.setMatrixAt(gi, this.matrix(this.bp.blocks[id], 0));
      this.upload(m, gi);
    }
  }

  private rebuildGhost(game: Game) {
    this.ghostIndex.clear();
    for (const m of this.ghost) m.count = 0;
    const { layerStart, blocks } = this.bp;
    const layer = game.tower.activeLayer;
    if (layer < this.bp.layers) {
      for (let id = layerStart[layer]; id < layerStart[layer + 1]; id++) {
        const b = blocks[id], m = this.ghost[b.ring];
        this.ghostIndex.set(id, m.count);
        m.setMatrixAt(m.count++, this.matrix(b, game.tower.placed[id] ? 0 : 1));
      }
    }
    for (const m of this.ghost) { m.instanceMatrix.clearUpdateRanges(); m.instanceMatrix.needsUpdate = true; }
  }

  update(game: Game, dt: number, time: number, cursorId: number | null, showFull: boolean) {
    if (this.shownLayer !== game.tower.activeLayer) {
      this.shownLayer = game.tower.activeLayer;
      this.rebuildGhost(game);
    }
    for (let i = this.pops.length - 1; i >= 0; i--) {
      const p = this.pops[i];
      p.t = Math.min(1, p.t + dt / POP_TIME);
      const m = this.solid[p.block.ring];
      m.setMatrixAt(p.index, this.matrix(p.block, 0.5 + 0.5 * easeOutBack(p.t), (1 - p.t) ** 2 * 0.7));
      this.upload(m, p.index);
      if (p.t === 1) this.pops.splice(i, 1);
    }
    this.ghostMaterial.opacity = 0.42 + Math.sin(time * 2.4) * 0.08;
    for (const m of this.full) m.visible = showFull;
    this.highlight(this.cursor, cursorId, 1.01);
    const star = game.star?.blockId ?? null;
    this.highlight(this.starCell, star, 1.02 + Math.sin(time * 6) * 0.03);
    this.starBeam.visible = star !== null;
    if (star !== null) {
      const b = this.bp.blocks[star];
      this.starBeam.position.set(b.x, b.layer * BLOCK_HEIGHT, b.z);
      this.starBeam.rotation.y = time;
    }
  }

  private highlight(mesh: THREE.Mesh, id: number | null, scale: number) {
    mesh.visible = id !== null;
    if (id === null) return;
    const b = this.bp.blocks[id];
    mesh.geometry = this.geometries[b.ring];
    mesh.position.set(b.x, (b.layer + 0.5) * BLOCK_HEIGHT, b.z);
    mesh.rotation.y = -b.angle;
    mesh.scale.setScalar(scale);
  }

  /** Nach dem Zeichnen: hochgeladene Bereiche vergessen. */
  afterRender() {
    for (const m of [...this.solid, ...this.ghost]) {
      m.instanceMatrix.clearUpdateRanges();
      m.instanceColor?.clearUpdateRanges();
    }
  }
}
