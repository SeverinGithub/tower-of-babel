// Bausteine aller Modelle. Jede Form bekommt Farbe, Texturkoordinaten in Metern und ein Material aus dem Comic-Atlas.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

/** Reihenfolge der Ebenen in der Textur, siehe comic-textures.ts. Die vier Blockbilder stehen am Ende hintereinander. */
export const SURFACES = ['plain', 'wood', 'stone', 'clay', 'cloth', 'rope', 'metal', 'leaf', 'glaze', 'straw', 'fire', 'fur', 'sand', 'mud', 'pot', 'brick',
  'block', 'block2', 'block3', 'doodle'] as const;
export type Surface = (typeof SURFACES)[number];
export const layerOf = (s: Surface) => SURFACES.indexOf(s);

/** Welche Farbe aus welchem Material ist. Alles andere bleibt schlicht bemalt. */
const BY_COLOR = new Map<number, Surface>();
const assign = (s: Surface, ...colors: number[]) => { for (const c of colors) BY_COLOR.set(c, s); };
assign('wood', 0x9a6a3c, 0x6f4826, 0xc79a63, 0x8a5c33, 0xb58350, 0x835731, 0xb98650, 0xc99a62, 0x8a6238, 0x9c7044, 0xa87646);
assign('stone', 0xd3bb90, 0xa89376, 0xcdb68c, 0xb9a27c, 0x8f7a58, 0xc98e5c, 0xd9a270);
assign('clay', 0xb8784c, 0x9c5d38, 0x8a5636, 0xcf9a66);
assign('mud', 0x7d4a2e, 0x7d4a2c, 0x92593a, 0x6e3f26);
assign('pot', 0xc4673a, 0xc07a48);
assign('glaze', 0x2a7fb0, 0x2f6f8f, 0x5fb6d6);
assign('rope', 0xd8bd86);
assign('metal', 0xb9853f, 0xf0b632, 0xe0a02b);
assign('cloth', 0xc94f3d, 0x2f7fc1, 0x3f9b58, 0x7b4bb0, 0x2c9c98, 0xd06a9a, 0x5d6b7a, 0xf4ead4, 0xf2e6cc, 0xe8d6b4);
assign('leaf', 0x86b03f, 0x9cc452, 0x6f9a35);
assign('fire', 0xff8a2a);

/** So viele Meter deckt ein Bild ab. */
const TILE: Partial<Record<Surface, number>> = { wood: 0.9, stone: 1.5, clay: 1.1, cloth: 0.8, rope: 0.24, metal: 0.8, straw: 0.7, fur: 0.6, mud: 1.2, plain: 1.4, leaf: 0.9 };
/** Diese Bilder zeigen ein ganzes Muster und werden einmal über die Form gelegt. */
const WHOLE = new Set<Surface>(['pot', 'fire', 'brick', 'block', 'block2', 'block3', 'doodle']);

/** Wiederholbarer Zufall aus einer Lage im Raum, damit kein Brett aussieht wie das nächste. */
export const hash = (x: number, y = 0, z = 0) => {
  const v = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
  return v - Math.floor(v);
};

/** Rechnet die Texturkoordinaten der fertigen Formen von Three.js in Meter um. Bei Holz und Seil läuft v längs der Faser. */
function mapUv(geo: THREE.BufferGeometry, surface: Surface) {
  const uv = geo.attributes.uv as THREE.BufferAttribute | undefined, n = geo.attributes.position.count;
  if (!uv) { geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2)); return; }
  if (geo.userData.mapped || WHOLE.has(surface)) return;
  const t = TILE[surface] ?? 1, p = (geo as unknown as { parameters?: Record<string, number> }).parameters ?? {};
  const turn = (len: number) => Math.max(1, Math.round(len / t));
  const set = (i: number, u: number, v: number) => uv.setXY(i, u, v);
  switch (geo.type) {
    case 'BoxGeometry': {
      const { width: w, height: h, depth: d } = p, long = Math.max(w, h, d);
      const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
      if (n !== 24) break;
      for (let i = 0; i < n; i++) {
        const [a, b] = dims[Math.floor(i / 4)], u = uv.getX(i) * a / t, v = uv.getY(i) * b / t;
        if (a === long && b !== long) set(i, v, u); else set(i, u, v);
      }
      break;
    }
    case 'CylinderGeometry': case 'ConeGeometry': {
      const r = Math.max(p.radiusTop ?? 0, p.radiusBottom ?? p.radius ?? 0), side = geo.groups[0], seen = new Uint8Array(n);
      for (let k = side.start; k < side.start + side.count; k++) {
        const i = geo.index!.getX(k);
        if (!seen[i]) { seen[i] = 1; set(i, uv.getX(i) * turn(2 * Math.PI * r), uv.getY(i) * p.height / t); }
      }
      for (let i = 0; i < n; i++) if (!seen[i]) set(i, uv.getX(i) * 2 * r / t, uv.getY(i) * 2 * r / t);
      break;
    }
    case 'TorusGeometry':
      for (let i = 0; i < n; i++) set(i, uv.getY(i) * turn(2 * Math.PI * p.tube), uv.getX(i) * turn(p.arc * p.radius));
      break;
    case 'SphereGeometry': case 'IcosahedronGeometry': case 'CapsuleGeometry':
      for (let i = 0; i < n; i++) set(i, uv.getX(i) * turn(2 * Math.PI * p.radius), uv.getY(i) * turn(Math.PI * p.radius));
      break;
  }
}

/** Färbt eine Geometrie ein und gibt ihr ein Material, damit mehrere zu einem Mesh verschmelzen können. */
export function tint(geo: THREE.BufferGeometry, color: number, surface: Surface = BY_COLOR.get(color) ?? 'plain') {
  mapUv(geo, surface);
  geo.computeBoundingBox();
  const at = geo.boundingBox!.min, shift = WHOLE.has(surface) ? 0 : hash(at.x, at.y, at.z), edge = geo.attributes.edge;
  const g = geo.index ? geo.toNonIndexed() : geo, c = new THREE.Color(color), n = g.attributes.position.count;
  const colors = new Float32Array(n * 3), layers = new Float32Array(n).fill(layerOf(surface)), uv = g.attributes.uv;
  for (let i = 0; i < n; i++) {
    // Abgestoßene Kanten sind heller, wie mit trockenem Pinsel gezogen
    const k = edge ? 1 + 0.4 * g.attributes.edge.getX(i) : 1;
    colors[i * 3] = c.r * k; colors[i * 3 + 1] = c.g * k; colors[i * 3 + 2] = c.b * k;
    if (shift) uv.setXY(i, uv.getX(i) + shift, uv.getY(i) + shift * 7.3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  g.setAttribute('aLayer', new THREE.BufferAttribute(layers, 1));
  g.deleteAttribute('edge');
  g.clearGroups();
  return g;
}

export const merge = (parts: THREE.BufferGeometry[]) => mergeGeometries(parts)!;

/** Quader mit gebrochenen Kanten. `wonk` verzieht die Ecken ein wenig, damit er von Hand gemacht aussieht. */
export function chamferBox(w: number, h: number, d: number, bevel = 0.03, wonk = 0, tile = 1) {
  const size = [w, h, d], b = Math.min(bevel, Math.min(w, h, d) * 0.24), long = Math.max(w, h, d);
  const pos: number[] = [], uvs: number[] = [], edges: number[] = [];
  const nudge = (s: number[], k: number) => (hash(s[0] + w * 3, s[1] + h * 5 + k, s[2] + d * 7) - 0.5) * 2 * Math.min(wonk, size[k] * 0.12);
  /** Eckpunkt `s` (Vorzeichen), an Achse `on` ganz außen, an den anderen um die Fase eingerückt. */
  const point = (s: number[], on: number) => size.map((v, k) => s[k] * (v / 2 - (k === on ? 0 : b)) + nudge(s, k));
  const push = (p: number[], axis: number, e: number) => {
    const [a, c] = axis === 0 ? [2, 1] : axis === 1 ? [0, 2] : [0, 1], u = p[a] / tile, v = p[c] / tile;
    pos.push(...p);
    if (size[a] === long && size[c] !== long) uvs.push(v, u); else uvs.push(u, v);
    edges.push(e);
  };
  const face = (ps: number[][], out: number[], axis: number, e: number) => {
    const [p, q, r] = ps, x = [0, 1, 2].map((k) => q[k] - p[k]), y = [0, 1, 2].map((k) => r[k] - p[k]);
    const dot = (x[1] * y[2] - x[2] * y[1]) * out[0] + (x[2] * y[0] - x[0] * y[2]) * out[1] + (x[0] * y[1] - x[1] * y[0]) * out[2];
    const o = dot > 0 ? ps : [...ps].reverse();
    for (let i = 1; i + 1 < o.length; i++) for (const v of [o[0], o[i], o[i + 1]]) push(v, axis, e);
  };
  for (let a = 0; a < 3; a++) {
    const u = (a + 1) % 3, v = (a + 2) % 3;
    const sign = (x: number, y: number, z: number) => { const s = [0, 0, 0]; s[a] = x; s[u] = y; s[v] = z; return s; };
    for (const s of [-1, 1]) {
      face([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([y, z]) => point(sign(s, y, z), a)), sign(s, 0, 0), a, 0);
      // Kante zwischen den Flächen u und v, entlang a
      for (const t of [-1, 1]) {
        const p = sign(-1, s, t), q = sign(1, s, t);
        face([point(p, u), point(q, u), point(q, v), point(p, v)], sign(0, s, t), u, 1);
      }
    }
  }
  for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) {
    const s = [x, y, z];
    face([point(s, 0), point(s, 1), point(s, 2)], s, 1, 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setAttribute('edge', new THREE.Float32BufferAttribute(edges, 1));
  g.computeVertexNormals();
  g.userData.mapped = true;
  return g;
}

export function box(w: number, h: number, d: number, x: number, y: number, z: number, color: number, surface: Surface = BY_COLOR.get(color) ?? 'plain') {
  // An sehr dünnen Teilen sieht niemand die Kante
  if (Math.min(w, h, d) < 0.045) return tint(new THREE.BoxGeometry(w, h, d).translate(x, y, z), color, surface);
  return tint(chamferBox(w, h, d, 0.03, 0, TILE[surface] ?? 1).translate(x, y, z), color, surface);
}
/** Wie `box`, aber krumm gesägt. */
export const plank = (w: number, h: number, d: number, x: number, y: number, z: number, color: number, surface: Surface = BY_COLOR.get(color) ?? 'plain') =>
  tint(chamferBox(w, h, d, 0.035, 0.028, TILE[surface] ?? 1).translate(x, y, z), color, surface);

/** Loser Ziegel: Das Ziegelbild liegt einmal auf jeder Seite, die Farbe kommt von der Instanz. */
export function brickGeometry(w: number, h: number, d: number, color = 0xffffff) {
  const g = chamferBox(w, h, d, 0.028), p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const x = Math.abs(n.getX(i)), y = Math.abs(n.getY(i)), z = Math.abs(n.getZ(i));
    uv.setXY(i, (x > y && x > z ? p.getZ(i) / d : p.getX(i) / w) + 0.5, (y >= x && y >= z ? p.getZ(i) / d : p.getY(i) / h) + 0.5);
  }
  return tint(g, color, 'brick');
}
