import * as THREE from 'three';
import { WORLD } from '../data/balance';
import { comicMaterial, setComicTime } from './comic-material';
import { hash, merge, tint } from './shapes';

const SKY_TOP = 0x5fa3d6, HORIZON = 0xf3dcb0;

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
  const colors = new Float32Array(pos.count * 3), wet = new Float32Array(pos.count), uv = geo.attributes.uv;
  const sand = new THREE.Color(0xcfa56e), light = new THREE.Color(0xdcb984);
  const clay = new THREE.Color(0x8a5636), green = new THREE.Color(0x9aa457), c = new THREE.Color();
  const spread = (u: number) => 62 * u + 260 * u ** 5;
  for (let i = 0; i < pos.count; i++) {
    const x = spread(pos.getX(i)), z = spread(pos.getZ(i));
    pos.setXYZ(i, x, groundHeight(x, z), z);
    const n = noise(x * 3, z * 3) * 0.3 + 0.5;
    c.copy(sand).lerp(light, Math.min(1, Math.max(0, n)));
    c.lerp(green, 0.55 * smooth(26, 29, z + noise(x * 4, z) * 1.5) * (1 - smooth(29, 30, z)));
    wet[i] = smooth(WORLD.bankZ - 0.8, WORLD.bankZ + 0.3, z + noise(x * 5, z * 5) * 0.3) * (1 - smooth(RIVER_END, RIVER_END + 4, z));
    c.lerp(clay, wet[i]);
    c.toArray(colors, i * 3);
    uv.setXY(i, x / 5, z / 5);
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.setAttribute('aWet', new THREE.BufferAttribute(wet, 1));
  geo.setAttribute('aLayer', new THREE.BufferAttribute(new Float32Array(pos.count), 1));
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, comicMaterial({ use: 'ground' }));
  mesh.receiveShadow = true;
  return mesh;
}

/** Comicwasser: Farbfelder, Schaumkringel und Glanzlichter mit Tuschekante. */
function waterTexture() {
  const size = 512, cv = document.createElement('canvas');
  cv.width = cv.height = size;
  const ctx = cv.getContext('2d')!;
  ctx.fillStyle = '#3f9fae';
  ctx.fillRect(0, 0, size, size);
  const blob = (x: number, y: number, w: number, h: number, color: string) => {
    ctx.fillStyle = color;
    for (const ox of [-size, 0, size]) for (const oy of [-size, 0, size]) { ctx.beginPath(); ctx.ellipse(x + ox, y + oy, w, h, 0, 0, 7); ctx.fill(); }
  };
  for (let i = 0; i < 40; i++) blob(hash(i, 1) * size, hash(i, 2) * size, 50 + hash(i, 3) * 90, 10 + hash(i, 4) * 16, i % 2 ? 'rgba(28,108,140,.26)' : 'rgba(120,214,206,.24)');
  ctx.lineCap = 'round';
  for (let i = 0; i < 46; i++) {
    const x = hash(i, 5) * size, y = hash(i, 6) * size, w = 16 + hash(i, 7) * 42;
    for (const ox of [-size, 0, size]) for (const [dy, color, line] of [[3, 'rgba(16,66,92,.5)', 6], [0, 'rgba(240,255,250,.9)', 4]] as const) {
      ctx.strokeStyle = color; ctx.lineWidth = line;
      ctx.beginPath(); ctx.moveTo(x + ox - w, y + dy); ctx.quadraticCurveTo(x + ox - w / 2, y + dy - 9, x + ox, y + dy); ctx.quadraticCurveTo(x + ox + w / 2, y + dy + 9, x + ox + w, y + dy); ctx.stroke();
    }
  }
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(58, 4);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function palmGeometry() {
  const parts: THREE.BufferGeometry[] = [];
  let x = 0;
  for (let i = 0; i < 6; i++) {
    parts.push(tint(new THREE.CylinderGeometry(0.16 - i * 0.012, 0.21 - i * 0.012, 0.95, 7).translate(x, 0.45 + i * 0.9, 0), i % 2 ? 0x8a6238 : 0x9c7044));
    // Ring aus alten Blattansätzen
    parts.push(tint(new THREE.CylinderGeometry(0.25 - i * 0.012, 0.18 - i * 0.012, 0.16, 7).translate(x, 0.86 + i * 0.9, 0), 0x6f4826));
    x += 0.05 * i;
  }
  for (let i = 0; i < 5; i++) parts.push(tint(new THREE.SphereGeometry(0.13, 8, 6).scale(1, 1.25, 1).translate(x + Math.cos(i * 1.3) * 0.22, 5.15 - (i % 2) * 0.16, Math.sin(i * 1.3) * 0.22), 0xa4502a));
  for (let i = 0; i < 9; i++) {
    const leaf = new THREE.PlaneGeometry(2.7, 0.7, 7, 2);
    const p = leaf.attributes.position, uv = leaf.attributes.uv;
    for (let k = 0; k < p.count; k++) {
      const u = (p.getX(k) + 1.35) / 2.7, w = p.getY(k);
      p.setXYZ(k, u * 2.6, 0.5 * u - 1.7 * u * u - Math.abs(w) * 0.45, w * (1 - u * u) * 1.2);
      // Die Rippe der Textur läuft senkrecht, das Blatt liegt quer
      uv.setXY(k, w / 0.7 + 0.5, u * 1.6);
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
    this.addClutter();
  }

  private addPlants() {
    const mesh = new THREE.InstancedMesh(palmGeometry(), comicMaterial({ side: THREE.DoubleSide }), PALMS.length);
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
      parts.push(tint(new THREE.SphereGeometry(s, 16, 10).scale(1.2, 0.36, 0.9).rotateY(i).translate(x, 0, 31 + Math.sin(i * 5.7) * 0.7), i % 3 ? 0x7d4a2c : 0x92593a));
    }
    const mesh = new THREE.Mesh(merge(parts), comicMaterial());
    mesh.castShadow = mesh.receiveShadow = true;
    this.scene.add(mesh);
  }

  /** Tafelberge aus Gesteinsschichten, jede etwas anders gefärbt und breit. */
  private addMesas() {
    const parts: THREE.BufferGeometry[] = [], tones = [0xc98e5c, 0xd9a270, 0xb97c50, 0xe0b07c];
    for (const [x, z, r, h] of [[-150, -120, 26, 30], [-105, -165, 16, 20], [140, -140, 32, 24], [175, -60, 18, 34], [-190, 20, 22, 22], [90, 190, 30, 20], [-80, 200, 24, 26]]) {
      const n = 6, step = (h * 1.3) / n;
      for (let i = 0; i < n; i++) {
        const at = r * (1 - 0.09 * i) * (0.93 + hash(x, i) * 0.14), g = new THREE.CylinderGeometry(at * 0.93, at, step * 1.02, 11);
        const uv = g.attributes.uv;
        for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * 9, uv.getY(k) * 0.7);
        g.userData.mapped = true;
        parts.push(tint(g.rotateY(hash(z, i)).translate(x + hash(i, x) * 2, (i + 0.5) * step, z), tones[i % 4], 'stone'));
      }
    }
    this.scene.add(new THREE.Mesh(merge(parts), comicMaterial({ flatShading: true })));
  }

  /** Kiesel und Grasbüschel auf dem Sand, Schilf am Ufer. Reine Zierde ohne Hindernis. */
  private addClutter() {
    const o = new THREE.Object3D();
    const scatter = (geo: THREE.BufferGeometry, material: THREE.Material, n: number, place: (i: number) => [x: number, z: number, scale: number]) => {
      const mesh = new THREE.InstancedMesh(geo, material, n);
      for (let i = 0; i < n; i++) {
        const [x, z, scale] = place(i);
        o.position.set(x, groundHeight(x, z) - 0.02, z);
        o.rotation.y = hash(i, 11) * 6.3;
        o.scale.setScalar(scale);
        o.updateMatrix();
        mesh.setMatrixAt(i, o.matrix);
      }
      mesh.frustumCulled = false;
      mesh.receiveShadow = true;
      this.scene.add(mesh);
    };
    const solid = comicMaterial(), thin = comicMaterial({ side: THREE.DoubleSide });
    const blade = (h: number, w: number, lean: number, turn: number, color: number) => {
      const g = new THREE.PlaneGeometry(w, h, 1, 3).translate(0, h / 2, 0), p = g.attributes.position;
      for (let k = 0; k < p.count; k++) { const u = p.getY(k) / h; p.setX(k, p.getX(k) * (1 - u * 0.9)); p.setZ(k, lean * u * u); }
      g.computeVertexNormals();
      return tint(g.rotateY(turn), color, 'leaf');
    };
    const pebble = merge([[0, 0, 0.13], [0.2, 0.08, 0.08], [-0.12, 0.17, 0.06]].map(([x, z, r]) =>
      tint(new THREE.IcosahedronGeometry(r, 1).scale(1.25, 0.6, 1).translate(x, r * 0.4, z), 0xa89376)));
    const tuft = merge(Array.from({ length: 7 }, (_, i) => blade(0.26 + (i % 3) * 0.09, 0.07, 0.13 + (i % 2) * 0.08, i * 0.9, i % 2 ? 0x9aa457 : 0x86b03f)));
    const reed = merge([...Array.from({ length: 8 }, (_, i) => blade(1.3 + (i % 3) * 0.35, 0.09, 0.3 + (i % 2) * 0.25, i * 0.8, i % 2 ? 0x6f9a35 : 0x86b03f)),
      ...[0, 1, 2].flatMap((i) => [tint(new THREE.CylinderGeometry(0.014, 0.02, 1.7, 5).translate(Math.cos(i * 2) * 0.12, 0.85, Math.sin(i * 2) * 0.12), 0x6f9a35),
        tint(new THREE.CapsuleGeometry(0.05, 0.2, 3, 7).translate(Math.cos(i * 2) * 0.12, 1.72, Math.sin(i * 2) * 0.12), 0x6f4826)])]);
    const plain = (i: number): [number, number] => [(hash(i, 1) - 0.5) * 170, -40 + hash(i, 2) * 68];
    scatter(pebble, solid, 260, (i) => [...plain(i), 0.5 + hash(i, 3)]);
    scatter(tuft, thin, 240, (i) => [...plain(i + 500), 0.6 + hash(i, 4) * 0.7]);
    // Der mittlere Uferstreifen bleibt frei, dort schöpft man Lehm und baut Schöpfwerke
    scatter(reed, thin, 90, (i) => { const far = i % 3 === 0; return [far ? (hash(i, 5) - 0.5) * 150 : (i % 2 ? 1 : -1) * (46 + hash(i, 5) * 40), far ? RIVER_END - 1 - hash(i, 6) * 1.5 : WORLD.waterZ + hash(i, 6) * 1.2, 0.7 + hash(i, 7) * 0.5]; });
  }

  update(time: number) {
    setComicTime(time);
    this.water.offset.set(time * 0.012, Math.sin(time * 0.3) * 0.01);
  }
}
