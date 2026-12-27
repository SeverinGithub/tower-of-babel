import * as THREE from 'three';
import { BLOCK_HEIGHT, BLOCK_SIZE, rampRadius, turnToAngle, type Block, type Blueprint } from '../sim/blueprint';
import { STAIR_IN, STAIR_OUT, stairEnd, TREADS, treadHeight, treadStart } from '../sim/stairs';
import type { Game } from '../sim/state';
import { brickColor } from './brick-colors';
import { comicMaterial } from './comic-material';
import { tint } from './shapes';

const GAP = 0.03, BEVEL = 0.1, POP_TIME = 0.24;
/** So tief reicht ein Tritt nach unten, damit er immer auf Blöcken oder Boden aufsitzt. */
const TREAD_DEPTH = 1.35 * BLOCK_HEIGHT;

/** Gerader Quader mit gefaster Oberkante, Mittelpunkt im Ursprung. */
function cuboid(bevel = BEVEL) {
  const top = BLOCK_HEIGHT / 2;
  const loop = (inset: number, y: number) => {
    const h = BLOCK_SIZE / 2 - GAP - inset;
    return [[-h, y, -h], [h, y, -h], [h, y, h], [-h, y, h]];
  };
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
  // Auf jeder Seite liegt einmal das ganze Ziegelbild
  const n = g.attributes.normal, uv: number[] = [];
  for (let i = 0; i < v.length / 3; i++) {
    const [x, y, z] = v.slice(i * 3, i * 3 + 3), flat = Math.abs(n.getY(i)) > 0.95, side = Math.abs(n.getX(i)) > Math.abs(n.getZ(i));
    uv.push((side && !flat ? z : x) / BLOCK_SIZE + 0.5, flat ? z / BLOCK_SIZE + 0.5 : y / BLOCK_HEIGHT + 0.5);
  }
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  return tint(g, 0xffffff, 'block');
}

/** Für die Blaupause: blaue Flächen mit hellen Kanten, wie eine Zeichnung. */
function outlined() {
  const g = cuboid(0.2), n = g.attributes.position.count;
  const normal = g.attributes.normal, colors = new Float32Array(n * 3);
  const face = new THREE.Color(0x1f86d8), edge = new THREE.Color(0xffffff);
  for (let i = 0; i < n; i++) {
    const slanted = normal.getY(i) > 0.1 && normal.getY(i) < 0.95;
    (slanted ? edge : face).toArray(colors, i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return g;
}

/** Ein Tritt der Treppe in Einheitsgröße. Er wird auf rund 2 m gestreckt, deshalb das gröbere Bild. */
function tread() {
  const g = new THREE.BoxGeometry(1, 1, 1), uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 1.3, uv.getY(i) * (Math.floor(i / 4) === 2 || Math.floor(i / 4) === 3 ? 1.3 : 2.2));
  g.userData.mapped = true;
  return tint(g, 0xb89c66, 'stone');
}

/** Zufall je Block ohne sichtbares Muster in der Fläche. */
function scatter(n: number) {
  let v = Math.imul(n ^ (n >>> 15) ^ 0x5bd1e995, 0x85ebca6b);
  v = Math.imul(v ^ (v >>> 13), 0xc2b2ae35);
  return ((v ^ (v >>> 16)) >>> 0) / 4294967296;
}

const easeOutBack = (t: number) => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2;

export class TowerView {
  readonly group = new THREE.Group();
  private readonly solid: THREE.InstancedMesh;
  private readonly ghost: THREE.InstancedMesh;
  private readonly full: THREE.InstancedMesh;
  private readonly stairs: THREE.InstancedMesh;
  private readonly ghostMaterial = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.4, depthWrite: false });
  private readonly fullMaterial = new THREE.MeshLambertMaterial({ color: 0x9adcff, transparent: true, opacity: 0.28 });
  private readonly ghostIndex = new Map<number, number>();
  private readonly solidIndex = new Map<number, number>();
  private readonly pops: { block: Block; index: number; t: number }[] = [];
  private readonly cursor: THREE.Mesh;
  private readonly starBeam: THREE.Mesh;
  private readonly starCell: THREE.Mesh;
  private readonly o = new THREE.Object3D();
  private shownLayer = -1;
  private readonly bp: Blueprint;

  constructor(game: Game) {
    this.bp = game.tower.blueprint;
    const { blocks, grid } = this.bp, geometry = cuboid();
    const make = (count: number, mat: THREE.Material, shape: THREE.BufferGeometry = geometry) => {
      const m = new THREE.InstancedMesh(shape, mat, count);
      m.count = 0;
      m.frustumCulled = false;
      this.group.add(m);
      return m;
    };
    this.solid = make(blocks.length, comicMaterial({ use: 'blocks' }));
    this.ghost = make(grid * grid, this.ghostMaterial, outlined());
    this.full = make(blocks.length, this.fullMaterial);
    this.full.visible = false;
    this.stairs = make(1600, comicMaterial(), tread());
    for (const m of [this.solid, this.stairs]) m.castShadow = m.receiveShadow = true;
    for (const b of blocks) {
      // Was schon steht, braucht kein Geisterbild
      this.full.setMatrixAt(this.full.count++, this.matrix(b, game.tower.placed[b.id] ? 0 : 1));
      if (game.tower.placed[b.id]) this.append(b, false, false, game.tower.kinds[b.id]);
    }

    this.cursor = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55, depthWrite: false }));
    const gold = { color: 0xffc533, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };
    this.starCell = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ ...gold, opacity: 0.8 }));
    this.starBeam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.8, 1.2, 90, 10, 1, true).translate(0, 45, 0),
      new THREE.MeshBasicMaterial({ ...gold, opacity: 0.35, side: THREE.DoubleSide }),
    );
    this.group.add(this.cursor, this.starCell, this.starBeam);
  }

  private matrix(b: Block, scale = 1, lift = 0) {
    const { o } = this;
    o.position.set(b.x, (b.layer + 0.5) * BLOCK_HEIGHT + lift, b.z);
    o.rotation.y = 0;
    o.scale.setScalar(scale);
    o.updateMatrix();
    return o.matrix;
  }

  private append(b: Block, animate: boolean, star = false, kind = 0) {
    const m = this.solid;
    const index = m.count++;
    this.solidIndex.set(b.id, index);
    // Jeder Block hat seinen eigenen Sandton, von Ocker bis blassgelb
    const h = scatter(b.id), s = scatter(b.id + 50000), l = scatter(b.id + 100000);
    const c = star
      ? new THREE.Color(0xffc22e)
      : kind > 0 ? brickColor(kind).clone().multiplyScalar(0.92 + h * 0.12)
      : new THREE.Color().setHSL(0.104 + h * 0.028, 0.4 + s * 0.2, 0.5 + l * 0.13);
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

  /** Ein Block wurde gegen eine andere Ziegelart getauscht. */
  recolor(id: number, kind: number) {
    const index = this.solidIndex.get(id);
    if (index === undefined) return;
    this.solid.setColorAt(index, brickColor(kind));
    this.solid.instanceColor!.addUpdateRange(index * 3, 3);
    this.solid.instanceColor!.needsUpdate = true;
  }

  addBlock(id: number, star: boolean, kind = 0) {
    this.append(this.bp.blocks[id], true, star, kind);
    this.full.setMatrixAt(id, this.matrix(this.bp.blocks[id], 0));
    // Meist unsichtbar: ohne Teilbereiche, sonst ginge die Änderung bis zum nächsten Anzeigen verloren
    this.full.instanceMatrix.needsUpdate = true;
    const gi = this.ghostIndex.get(id);
    if (gi !== undefined) {
      this.ghost.setMatrixAt(gi, this.matrix(this.bp.blocks[id], 0));
      this.upload(this.ghost, gi);
    }
  }

  private rebuildGhost(game: Game) {
    this.ghostIndex.clear();
    const m = this.ghost;
    m.count = 0;
    const { layerStart, blocks } = this.bp;
    const layer = game.tower.activeLayer;
    if (layer < this.bp.layers) {
      for (let id = layerStart[layer]; id < layerStart[layer + 1]; id++) {
        const b = blocks[id];
        this.ghostIndex.set(id, m.count);
        m.setMatrixAt(m.count++, this.matrix(b, game.tower.placed[id] ? 0 : 1));
      }
    }
    m.instanceMatrix.clearUpdateRanges();
    m.instanceMatrix.needsUpdate = true;
  }

  /** Die Treppe reicht immer bis zur aktiven Schicht. */
  private rebuildStairs(layers: number) {
    const { o, stairs } = this, { params } = this.bp;
    stairs.count = 0;
    const width = STAIR_IN + STAIR_OUT;
    for (let i = 0; i < layers * TREADS; i++) {
      const from = treadStart(params, i);
      const to = i === layers * TREADS - 1 ? stairEnd(params, layers) : treadStart(params, i + 1);
      const length = (to - from) * Math.PI * 2 * (rampRadius(params, from) + STAIR_OUT);
      const pieces = Math.max(1, Math.ceil(length / 2.2));
      for (let k = 0; k < pieces; k++) {
        const s = from + ((k + 0.5) / pieces) * (to - from), a = turnToAngle(s);
        const r = rampRadius(params, s) + (STAIR_OUT - STAIR_IN) / 2;
        // Knapp unter der Lauffläche, damit nichts mit Blockoberseiten flimmert
        o.position.set(Math.cos(a) * r, treadHeight(i) - 0.02 - TREAD_DEPTH / 2, Math.sin(a) * r + params.z);
        o.rotation.y = -a;
        o.scale.set(width, TREAD_DEPTH, length / pieces + 0.04);
        o.updateMatrix();
        stairs.setMatrixAt(stairs.count++, o.matrix);
      }
    }
    stairs.instanceMatrix.needsUpdate = true;
  }

  update(game: Game, dt: number, time: number, cursorId: number | null, showFull: boolean) {
    if (this.shownLayer !== game.tower.activeLayer) {
      this.shownLayer = game.tower.activeLayer;
      this.rebuildGhost(game);
      this.rebuildStairs(game.tower.activeLayer);
    }
    for (let i = this.pops.length - 1; i >= 0; i--) {
      const p = this.pops[i];
      p.t = Math.min(1, p.t + dt / POP_TIME);
      const m = this.solid;
      m.setMatrixAt(p.index, this.matrix(p.block, 0.5 + 0.5 * easeOutBack(p.t), (1 - p.t) ** 2 * 0.7));
      this.upload(m, p.index);
      if (p.t === 1) this.pops.splice(i, 1);
    }
    this.ghostMaterial.opacity = 0.42 + Math.sin(time * 2.4) * 0.08;
    this.full.visible = showFull;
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
    mesh.position.set(b.x, (b.layer + 0.5) * BLOCK_HEIGHT, b.z);
    mesh.scale.setScalar(scale);
  }

  /** Nach dem Zeichnen: hochgeladene Bereiche vergessen. */
  afterRender() {
    for (const m of [this.solid, this.ghost]) {
      m.instanceMatrix.clearUpdateRanges();
      m.instanceColor?.clearUpdateRanges();
    }
  }
}
