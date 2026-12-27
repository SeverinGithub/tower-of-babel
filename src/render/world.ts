import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { WORLD } from '../data/balance';

const SKY_TOP = 0x5fa3d6, HORIZON = 0xf3dcb0;

/** Färbt eine Geometrie einheitlich ein, damit mehrere zu einem Mesh verschmelzen können. */
export function tint(geo: THREE.BufferGeometry, color: number) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  const c = new THREE.Color(color);
  const n = g.attributes.position.count;
  const colors = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) c.toArray(colors, i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  g.deleteAttribute('uv');
  return g;
}

export const merge = (parts: THREE.BufferGeometry[]) => mergeGeometries(parts)!;
export const box = (w: number, h: number, d: number, x: number, y: number, z: number, color: number) =>
  tint(new THREE.BoxGeometry(w, h, d).translate(x, y, z), color);

const noise = (x: number, z: number) =>
  Math.sin(x * 0.045 + 1.3) * Math.cos(z * 0.038) + 0.5 * Math.sin(x * 0.11 - z * 0.07) + 0.25 * Math.sin(z * 0.21 + x * 0.05);
const smooth = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

const RIVER_END = 66;

function groundHeight(x: number, z: number) {
  const out = Math.max(Math.abs(x) - 95, -z - 180, z - RIVER_END - 6);
  const dunes = smooth(0, 60, out) * (5 + 6 * noise(x, z)) + smooth(0, 10, out) * 0.5;
  const river = smooth(WORLD.waterZ, WORLD.waterZ + 2.5, z) * (1 - smooth(RIVER_END - 3, RIVER_END, z));
  return Math.max(0, dunes) * (1 - river) - river * 1.6;
}

function makeGround() {
  const seg = 150;
  const geo = new THREE.PlaneGeometry(2, 2, seg, seg).rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const sand = new THREE.Color(0xe2bd80), light = new THREE.Color(0xf0d29a);
  const clay = new THREE.Color(0x8a5636), green = new THREE.Color(0x9aa457), c = new THREE.Color();
  const spread = (u: number) => 62 * u + 260 * u ** 5;
  for (let i = 0; i < pos.count; i++) {
    const x = spread(pos.getX(i)), z = spread(pos.getZ(i));
    pos.setXYZ(i, x, groundHeight(x, z), z);
    const n = noise(x * 3, z * 3) * 0.3 + 0.5;
    c.copy(sand).lerp(light, Math.min(1, Math.max(0, n)));
    c.lerp(green, 0.55 * smooth(26, 29, z + noise(x * 4, z) * 1.5) * (1 - smooth(29, 30, z)));
    c.lerp(clay, smooth(WORLD.bankZ - 0.8, WORLD.bankZ + 0.3, z + noise(x * 5, z * 5) * 0.3) * (1 - smooth(RIVER_END, RIVER_END + 4, z)));
    c.toArray(colors, i * 3);
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true }));
  mesh.receiveShadow = true;
  return mesh;
}

function waterTexture() {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 256;
  const ctx = cv.getContext('2d')!;
  ctx.fillStyle = '#4aa3a8';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 90; i++) {
    ctx.fillStyle = i % 3 ? 'rgba(255,255,255,.10)' : 'rgba(20,80,100,.16)';
    const x = (i * 97) % 256, y = (i * 53) % 256, w = 20 + ((i * 31) % 60);
    for (const ox of [0, -256]) { ctx.beginPath(); ctx.ellipse(x + ox, y, w, 1.6, 0, 0, 7); ctx.fill(); }
  }
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(40, 5);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function palmGeometry() {
  const parts: THREE.BufferGeometry[] = [];
  let x = 0;
  for (let i = 0; i < 6; i++) {
    parts.push(tint(new THREE.CylinderGeometry(0.16 - i * 0.012, 0.21 - i * 0.012, 0.95, 7).translate(x, 0.45 + i * 0.9, 0), i % 2 ? 0x8a6238 : 0x9c7044));
    x += 0.05 * i;
  }
  for (let i = 0; i < 9; i++) {
    const leaf = new THREE.PlaneGeometry(2.7, 0.7, 5, 2);
    const p = leaf.attributes.position;
    for (let k = 0; k < p.count; k++) {
      const u = (p.getX(k) + 1.35) / 2.7, w = p.getY(k);
      p.setXYZ(k, u * 2.6, 0.5 * u - 1.7 * u * u - Math.abs(w) * 0.45, w * (1 - u * u) * 1.2);
    }
    leaf.rotateY((i / 9) * Math.PI * 2 + 0.2).translate(x, 5.45, 0);
    parts.push(tint(leaf, i % 2 ? 0x6f9a35 : 0x86b03f));
  }
  const g = merge(parts);
  g.computeVertexNormals();
  return g;
}

/** Standorte der Palmen, x und z. */
export const PALMS: readonly [number, number][] = [
  [-17, 27.5], [-20, 24], [18, 28], [23, 26], [30, 28.5], [-31, 27], [-40, 28], [41, 27],
  [-12, 69], [6, 71], [19, 68], [-34, 70], [38, 72], [-55, 26], [56, 27], [-52, -14], [54, -10],
];

export class World {
  readonly scene = new THREE.Scene();
  private readonly sun = new THREE.DirectionalLight(0xfff0d0, 3.1);
  private readonly water: THREE.CanvasTexture;

  constructor() {
    const { scene } = this;
    scene.fog = new THREE.Fog(HORIZON, 160, 620);
    scene.add(new THREE.HemisphereLight(0xcfe6ff, 0xc99a5e, 1.55));

    const { sun } = this;
    sun.position.set(-230, 330, 110);
    sun.target.position.set(0, 0, -70);
    scene.add(sun.target);
    sun.castShadow = true;
    sun.shadow.mapSize.set(4096, 4096);
    const cam = sun.shadow.camera;
    cam.left = -165; cam.right = 165; cam.top = 165; cam.bottom = -130; cam.near = 5; cam.far = 750;
    sun.shadow.bias = -0.0006;
    sun.shadow.normalBias = 0.12;
    scene.add(sun);

    const sky = new THREE.Mesh(
      new THREE.SphereGeometry(850, 24, 16),
      new THREE.ShaderMaterial({
        side: THREE.BackSide, depthWrite: false,
        uniforms: { top: { value: new THREE.Color(SKY_TOP) }, low: { value: new THREE.Color(HORIZON) } },
        vertexShader: 'varying float h; void main(){ h = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
        fragmentShader: 'uniform vec3 top, low; varying float h; void main(){ gl_FragColor = vec4(mix(low, top, smoothstep(0., .55, h)), 1.);\n#include <colorspace_fragment>\n}',
      }),
    );
    scene.add(sky, makeGround());

    this.water = waterTexture();
    const river = new THREE.Mesh(
      new THREE.PlaneGeometry(700, RIVER_END - WORLD.waterZ + 4).rotateX(-Math.PI / 2),
      new THREE.MeshPhongMaterial({ map: this.water, transparent: true, opacity: 0.88, shininess: 60, specular: 0x887755 }),
    );
    river.position.set(0, -0.28, (RIVER_END + WORLD.waterZ) / 2);
    river.receiveShadow = true;
    scene.add(river);
    this.addPlants();
    this.addMesas();
    this.addClayMounds();
  }

  private addPlants() {
    const mesh = new THREE.InstancedMesh(palmGeometry(), new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), PALMS.length);
    const o = new THREE.Object3D();
    PALMS.forEach(([x, z], i) => {
      o.position.set(x, groundHeight(x, z) - 0.1, z);
      o.rotation.y = i * 2.1;
      o.scale.setScalar(0.85 + ((i * 7) % 5) * 0.1);
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
    });
    mesh.castShadow = true;
    mesh.frustumCulled = false;
    this.scene.add(mesh);
  }

  private addClayMounds() {
    const parts: THREE.BufferGeometry[] = [];
    for (let i = 0; i < 46; i++) {
      const x = -44 + i * 1.95 + Math.sin(i * 7.3) * 0.7, s = 0.45 + Math.abs(Math.sin(i * 3.1)) * 0.55;
      parts.push(tint(new THREE.SphereGeometry(s, 9, 6).scale(1.2, 0.36, 0.9).rotateY(i).translate(x, 0, 31 + Math.sin(i * 5.7) * 0.7), i % 3 ? 0x7d4a2c : 0x92593a));
    }
    const mesh = new THREE.Mesh(merge(parts), new THREE.MeshLambertMaterial({ vertexColors: true }));
    mesh.castShadow = mesh.receiveShadow = true;
    this.scene.add(mesh);
  }

  private addMesas() {
    const parts: THREE.BufferGeometry[] = [];
    for (const [x, z, r, h] of [[-150, -120, 26, 30], [-105, -165, 16, 20], [140, -140, 32, 24], [175, -60, 18, 34], [-190, 20, 22, 22], [90, 190, 30, 20], [-80, 200, 24, 26]]) {
      parts.push(tint(new THREE.CylinderGeometry(r * 0.75, r, h, 9).translate(x, h / 2, z), 0xc98e5c));
      parts.push(tint(new THREE.CylinderGeometry(r * 0.5, r * 0.7, h * 0.35, 8).translate(x + 3, h * 1.15, z), 0xd9a270));
    }
    this.scene.add(new THREE.Mesh(merge(parts), new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true })));
  }

  update(time: number) {
    this.water.offset.set(time * 0.012, Math.sin(time * 0.3) * 0.01);
  }
}
