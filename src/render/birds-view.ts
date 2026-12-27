import * as THREE from 'three';
import { comicMaterial } from './comic-material';
import { halfSpan } from '../sim/grid';
import type { Game } from '../sim/state';
import { Flocks, type Bird, type Obstacle, type Threat } from './flock';
import { box, merge, tint } from './shapes';
import { PALMS } from './world';

const CREAM = 0xf7ecd8, WING = 0xe9d8ba, TIP = 0xa8937a, BLUE = 0x3b72bd, ORANGE = 0xe8862c, DARK = 0x2b2420;
const FLOCKS = 3, PER_FLOCK = 6;
/** Etwas größer als echte Tauben, damit man sie aus der Egoperspektive gut sieht. */
const SCALE = 1.35;
/** Maße des Modells: Höhe der Körpermitte im Stand, Schulter, Länge des inneren Flügels. */
const STAND = 0.2, SHOULDER = new THREE.Vector3(0.06, 0.045, 0.06), INNER = 0.24;
const NECK = new THREE.Vector3(0, 0.05, 0.12), HIP = new THREE.Vector3(0.04, 0.15, 0);

/** Flache Feder- oder Flügelform aus Punkten (nach außen, nach vorn). */
function plate(points: [number, number][], color: number, y = 0) {
  const shape = new THREE.Shape(points.map(([x, z]) => new THREE.Vector2(x, z)));
  return tint(new THREE.ExtrudeGeometry(shape, { depth: 0.012, bevelEnabled: false }).rotateX(Math.PI / 2).translate(0, y, 0), color);
}
const ball = (r: number, sx: number, sy: number, sz: number, x: number, y: number, z: number, color: number, detail = 1) =>
  tint(new THREE.IcosahedronGeometry(r, detail).scale(sx, sy, sz).translate(x, y, z), color);

function bodyGeometry() {
  return merge([
    ball(0.1, 0.92, 0.92, 1.75, 0, 0, 0, CREAM),
    ball(0.07, 0.95, 0.9, 0.8, 0, -0.005, 0.115, BLUE),
    plate([[-0.03, -0.12], [0.03, -0.12], [0.065, -0.31], [0, -0.325], [-0.065, -0.31]], WING, 0.025),
    plate([[-0.064, -0.3], [0.064, -0.3], [0.068, -0.325], [0, -0.34], [-0.068, -0.325]], TIP, 0.024),
  ]);
}
function headGeometry() {
  return merge([
    tint(new THREE.CylinderGeometry(0.036, 0.058, 0.12, 7).rotateX(0.35).translate(0, 0.035, 0.012), CREAM),
    ball(0.052, 1, 1, 1.1, 0, 0.105, 0.04, CREAM),
    tint(new THREE.ConeGeometry(0.02, 0.065, 5).rotateX(Math.PI / 2 + 0.15).translate(0, 0.097, 0.12), ORANGE),
    box(0.012, 0.018, 0.018, 0.048, 0.118, 0.06, DARK),
    box(0.012, 0.018, 0.018, -0.048, 0.118, 0.06, DARK),
  ]);
}
/** Angelegte Flügel. Sie verschwinden, sobald sich die offenen entfalten. */
function foldedGeometry() {
  const side = (s: number) => [
    ball(0.1, 0.22, 0.6, 1.5, s * 0.088, 0.022, -0.02, WING),
    tint(new THREE.ConeGeometry(0.036, 0.17, 5).scale(0.45, 1, 1).rotateX(-Math.PI / 2).translate(s * 0.07, 0.03, -0.2), TIP),
  ];
  return merge([...side(1), ...side(-1)]);
}
const innerGeometry = () => plate([[0, 0.055], [INNER, 0.075], [INNER, -0.1], [0, -0.12]], WING);
const outerGeometry = () => merge([
  plate([[0, 0.075], [0.13, 0.045], [0.13, -0.085], [0, -0.1]], WING),
  plate([[0.13, 0.045], [0.29, -0.06], [0.27, -0.1], [0.13, -0.085]], TIP),
]);
const legGeometry = () => merge([
  box(0.013, 0.15, 0.013, 0, -0.075, 0, ORANGE),
  box(0.012, 0.01, 0.06, 0, -0.145, 0.025, ORANGE),
  box(0.045, 0.01, 0.014, 0, -0.145, 0.012, ORANGE),
]);

/** Kopfbewegung beim Gehen: Der Kopf bleibt kurz in der Luft stehen, dann schnellt er nach vorn. */
function headBob(steps: number) {
  const u = steps - Math.floor(steps), hold = 0.68;
  if (u < hold) return 0.044 * (1 - (2 * u) / hold);
  const v = (u - hold) / (1 - hold);
  return 0.044 * (2 * v * v * (3 - 2 * v) - 1);
}

export class BirdsView {
  readonly group = new THREE.Group();
  readonly flocks = new Flocks(FLOCKS, PER_FLOCK);
  private readonly body: THREE.InstancedMesh;
  private readonly head: THREE.InstancedMesh;
  private readonly folded: THREE.InstancedMesh;
  private readonly inner: THREE.InstancedMesh;
  private readonly outer: THREE.InstancedMesh;
  private readonly leg: THREE.InstancedMesh;
  private obstacles: Obstacle[] = [];
  private obstacleAge = Infinity;
  private readonly lastSeen = new Map<string, { x: number; z: number; speed: number }>();

  constructor() {
    const n = this.flocks.birds.length;
    // Flache Schattierung rechnet die Normalen im Bild aus, deshalb darf der linke Flügel gespiegelt sein
    const mat = comicMaterial({ flatShading: true, side: THREE.DoubleSide });
    const make = (geo: THREE.BufferGeometry, count: number, shadow = true) => {
      const mesh = new THREE.InstancedMesh(geo, mat, count);
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      mesh.castShadow = shadow;
      mesh.frustumCulled = false;
      this.group.add(mesh);
      return mesh;
    };
    this.body = make(bodyGeometry(), n);
    this.head = make(headGeometry(), n);
    this.folded = make(foldedGeometry(), n, false);
    this.inner = make(innerGeometry(), n * 2);
    this.outer = make(outerGeometry(), n * 2);
    this.leg = make(legGeometry(), n * 2, false);
  }

  update(game: Game, dt: number) {
    if (dt <= 0) return;
    if ((this.obstacleAge += dt) > 0.4) { this.obstacleAge = 0; this.obstacles = this.findObstacles(game); }
    this.flocks.update(dt, this.findThreats(game, dt), this.obstacles);
    this.flocks.birds.forEach((b, i) => this.pose(b, i));
    for (const m of [this.body, this.head, this.folded, this.inner, this.outer, this.leg]) m.instanceMatrix.needsUpdate = true;
  }

  private findObstacles(game: Game) {
    const list: Obstacle[] = PALMS.map(([x, z]) => ({ x, z, r: 0.4 }));
    for (const m of game.machines) {
      if (m.kind === 'golem') continue;
      if (m.kind !== 'belt') { list.push({ x: m.x, z: m.z, r: halfSpan(m.kind) }); continue; }
      for (let i = 0; i < m.path.length; i += 3) {
        if (m.path[i + 1] < 1) list.push({ x: m.path[i], z: m.path[i + 2], r: 0.55 });
      }
    }
    return list;
  }

  private findThreats(game: Game, dt: number) {
    const list: Threat[] = [];
    for (const p of Object.values(game.players)) {
      const seen = this.lastSeen.get(p.id) ?? { x: p.x, z: p.z, speed: 0 };
      const now = Math.min(10, Math.hypot(p.x - seen.x, p.z - seen.z) / dt);
      const speed = seen.speed + (now - seen.speed) * (1 - Math.exp(-dt * 6));
      this.lastSeen.set(p.id, { x: p.x, z: p.z, speed });
      // Wer steht oder langsam geht, kommt näher heran als jemand, der rennt. Vom Turm herab erschreckt keiner.
      if (p.y < 4) list.push({ x: p.x, z: p.z, fly: 1.7 + speed * 0.42, player: true });
    }
    for (const m of game.machines) if (m.kind === 'golem') list.push({ x: m.x, z: m.z, fly: 1.1, player: false });
    return list;
  }

  private readonly root = new THREE.Matrix4();
  private readonly trunk = new THREE.Matrix4();
  private readonly part = new THREE.Matrix4();
  private readonly tmp = new THREE.Matrix4();
  private readonly euler = new THREE.Euler();
  private readonly quat = new THREE.Quaternion();
  private readonly pos = new THREE.Vector3();
  private readonly scl = new THREE.Vector3();

  private local(px: number, py: number, pz: number, rx: number, ry: number, rz: number, sx = 1, sy = 1, sz = 1) {
    this.quat.setFromEuler(this.euler.set(rx, ry, rz, 'YXZ'));
    return this.tmp.compose(this.pos.set(px, py, pz), this.quat, this.scl.set(sx, sy, sz));
  }

  private pose(b: Bird, i: number) {
    const { root, trunk, part } = this;
    const air = b.y > 0 || b.state === 'takeoff' ? 1 : 0;
    const s = SCALE * b.size, wave = Math.sin(b.flap);
    root.copy(this.local(b.x, b.y, b.z, 0, b.heading, 0, s, s, s));

    // Der Körper hebt sich, wenn die Flügel nach unten schlagen, und kippt beim Picken nach vorn
    const waddle = Math.sin(b.steps * Math.PI) * 0.07 * Math.min(1, b.speed * 2) * (1 - air);
    const lift = -wave * 0.025 * b.amp * b.open;
    trunk.multiplyMatrices(root, this.local(0, STAND + lift - b.peck * 0.02, 0, b.pitch - 0.12 * (1 - air) + b.peck * 0.85, 0, b.roll + waddle));
    this.body.setMatrixAt(i, trunk);

    const bob = air ? 0 : headBob(b.steps) * Math.min(1, b.speed * 3);
    // Der Kopf bleibt im Flug waagerecht und streckt sich nach vorn
    part.multiplyMatrices(trunk, this.local(NECK.x, NECK.y - 0.015 * air, NECK.z + bob, b.peck * 1.05 + air * (0.4 - b.pitch * 0.6), b.look, 0));
    this.head.setMatrixAt(i, part);

    const shut = Math.max(0.001, 1 - b.open);
    part.multiplyMatrices(trunk, this.local(0, 0, 0, 0, 0, 0, shut, shut, shut));
    this.folded.setMatrixAt(i, part);

    const open = Math.max(0.001, b.open);
    // Beim Gleiten stehen die Flügel leicht nach oben. Die Spitze hinkt dem Schlag hinterher.
    const up = 0.14 + wave * 0.95 * b.amp, bend = -0.08 + Math.sin(b.flap - 1.1) * 0.6 * b.amp;
    const twist = Math.cos(b.flap) * 0.25 * b.amp;
    for (const side of [1, -1]) {
      const k = side > 0 ? i * 2 : i * 2 + 1;
      part.multiplyMatrices(trunk, this.local(side * SHOULDER.x, SHOULDER.y, SHOULDER.z, 0, 0, 0, side * open, open, open));
      part.multiply(this.local(0, 0, 0, twist, 0, up));
      this.inner.setMatrixAt(k, part);
      part.multiply(this.local(INNER, 0, 0, 0, 0.12, bend));
      this.outer.setMatrixAt(k, part);

      // Im Stand hängen die Beine am Boden, im Flug liegen sie unter dem Schwanz, beim Landen strecken sie sich vor
      const reach = b.state === 'land' ? Math.max(0, -b.pitch) * 1.4 : 0;
      const swing = Math.sin(b.steps * Math.PI) * side;
      const raise = Math.max(0, Math.cos(b.steps * Math.PI) * side) * Math.min(1, b.speed * 3) * 0.025;
      if (air) part.multiplyMatrices(trunk, this.local(side * HIP.x, HIP.y - STAND, HIP.z, 1.35 * b.open * (1 - Math.min(1, reach * 1.2)) - reach * 0.5, 0, 0));
      else part.multiplyMatrices(root, this.local(side * HIP.x, HIP.y + raise, HIP.z, -swing * 0.5 * Math.min(1, b.speed * 3), 0, 0));
      this.leg.setMatrixAt(k, part);
    }
  }
}
