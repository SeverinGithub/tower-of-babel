import * as THREE from 'three';
import { comicMaterial } from './comic-material';
import type { Game } from '../sim/state';
import { listKinds } from '../sim/stock';
import { brickColor } from './brick-colors';
import { LIE_HEIGHT, lifterSpot } from './bench';
import { runnerSpot } from './treadmill';
import { brickGeometry, merge, tint } from './shapes';

const ROBES = [0xc94f3d, 0x2f7fc1, 0x3f9b58, 0x7b4bb0, 0xe0a02b, 0x2c9c98, 0xd06a9a, 0x5d6b7a];
const SKIN = 0xb9794e, MAX_STACK = 24;

/** Gewand mit Fransen, Turban, Knollennase und ein babylonischer Lockenbart. */
function body(color: number) {
  const beard = 0x3a2418;
  return merge([
    tint(new THREE.CylinderGeometry(0.24, 0.4, 1.05, 16).translate(0, 0.62, 0), color, 'cloth'),
    ...[0.16, 0.34].map((y, i) => tint(new THREE.CylinderGeometry(0.4 - i * 0.055, 0.44 - i * 0.055, 0.13, 16).translate(0, y, 0), 0xf2e6cc, 'straw')),
    tint(new THREE.TorusGeometry(0.305, 0.045, 6, 18).rotateX(Math.PI / 2).translate(0, 0.72, 0), 0xf0b632), tint(new THREE.BoxGeometry(0.13, 0.98, 0.05).rotateX(-0.14).rotateZ(0.42).translate(0, 0.76, -0.33), 0xf2e6cc),
    tint(new THREE.SphereGeometry(0.27, 16, 12).translate(0, 1.38, 0), SKIN),
    tint(new THREE.SphereGeometry(0.28, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.45).translate(0, 1.44, 0.02), 0xf2e6cc),
    ...[[0.28, 1.5, 0.055], [0.24, 1.57, 0.05]].map(([r, y, t], i) => tint(new THREE.TorusGeometry(r, t, 6, 18).rotateX(Math.PI / 2 + (i ? 0.12 : -0.1)).translate(0, y, 0.02), i ? 0xf2e6cc : color, 'cloth')),
    tint(new THREE.SphereGeometry(0.05, 8, 6).translate(0, 1.55, -0.26), 0xf0b632),
    // Blickrichtung ist -z
    ...[-0.1, 0.1].flatMap((x) => [
      tint(new THREE.SphereGeometry(0.075, 10, 8).translate(x, 1.4, -0.215), 0xffffff),
      tint(new THREE.SphereGeometry(0.036, 8, 6).translate(x * 0.9, 1.395, -0.275), 0x1c120c),
      tint(new THREE.BoxGeometry(0.15, 0.035, 0.05).rotateZ(x * 1.8).translate(x, 1.485, -0.25), beard, 'plain'),
    ]),
    tint(new THREE.SphereGeometry(0.06, 10, 8).scale(1, 1.1, 1.2).translate(0, 1.33, -0.285), 0xc98558),
    ...[0, 1, 2].flatMap((row) => Array.from({ length: 5 - row }, (_, i) => {
      const k = i - (4 - row) / 2;
      return tint(new THREE.SphereGeometry(0.068, 8, 6).translate(k * 0.085, 1.235 - row * 0.085, -0.235 + Math.abs(k) * 0.035 + row * 0.012), beard, 'fur');
    })),
    ...[-1, 1].map((s) => tint(new THREE.SphereGeometry(0.12, 8, 6).scale(1, 0.55, 1.4).translate(s * 0.15, 0.06, -0.06), 0x8a5636)),
  ]);
}

const handsGeometry = () => merge([-1, 1].flatMap((s) => [tint(new THREE.SphereGeometry(0.09, 10, 8).translate(s * 0.34, 0.95, -0.26), SKIN), tint(new THREE.TorusGeometry(0.075, 0.022, 5, 12).translate(s * 0.34, 0.95, -0.19), 0xf0b632)]));

const LABEL_FONT = '48px "Lilita One", "Arial Rounded MT Bold", ui-rounded, "Trebuchet MS", system-ui, sans-serif';

function label(name: string) {
  const cv = document.createElement('canvas');
  cv.width = 512; cv.height = 96;
  const ctx = cv.getContext('2d')!;
  const draw = () => {
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.font = LABEL_FONT;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const w = Math.min(500, ctx.measureText(name).width + 48);
    // Steinplatte wie im HUD: Kontur, Unterkante, Fläche
    const slab = (y: number, h: number, inset: number, color: string) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.roundRect(256 - w / 2 + inset, y, w - 2 * inset, h, 10);
      ctx.fill();
    };
    slab(4, 90, 0, '#3b2515');
    slab(8, 82, 4, '#9a7b5b');
    slab(8, 72, 4, '#f0dcbb');
    slab(12, 64, 8, '#dfc09a');
    ctx.fillStyle = '#472a16';
    ctx.fillText(name, 256, 45, 470);
  };
  draw();
  const map = new THREE.CanvasTexture(cv);
  map.colorSpace = THREE.SRGBColorSpace;
  // Ein Canvas wartet nicht auf Schriften: neu zeichnen, sobald sie da ist
  if (!document.fonts.check(LABEL_FONT)) void document.fonts.load(LABEL_FONT).then(() => { draw(); map.needsUpdate = true; }, () => {});
  // Gleich groß auf jede Entfernung, damit man sich am großen Turm findet
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, depthTest: false, sizeAttenuation: false, fog: false }));
  s.scale.set(0.24, 0.045, 1);
  s.center.set(0.5, 0);
  s.renderOrder = 10;
  return s;
}

interface View { root: THREE.Group; stack: THREE.Mesh[]; tag: THREE.Sprite; name: string; body: THREE.Mesh; hands: THREE.Mesh; walk: number; lie: number }

/** Zeichnet die anderen Spieler mit Namen und Ziegelstapel. */
export class PlayersView {
  readonly group = new THREE.Group();
  private readonly views = new Map<string, View>();
  private readonly material = comicMaterial();
  private readonly hands = handsGeometry();
  private readonly bricks = Array.from({ length: 8 }, (_, k) => brickGeometry(0.4, 0.22, 0.34, brickColor(k, 1).getHex()));

  private create(id: string, name: string): View {
    const root = new THREE.Group();
    const mesh = new THREE.Mesh(body(ROBES[(Number(id.slice(1)) || 0) % ROBES.length]), this.material);
    mesh.castShadow = true;
    const hands = new THREE.Mesh(this.hands, this.material);
    hands.castShadow = true;
    mesh.add(hands);
    const stack = Array.from({ length: MAX_STACK }, (_, i) => {
      const b = new THREE.Mesh(this.bricks[0], this.material);
      b.position.set(0, 1.05 + i * 0.225, -0.46);
      b.rotation.y = Math.sin(i * 5.1) * 0.07;
      b.castShadow = true;
      return b;
    });
    const tag = label(name);
    root.add(mesh, tag, ...stack);
    this.group.add(root);
    const view = { root, stack, tag, name, body: mesh, hands, walk: 0, lie: 0 };
    this.views.set(id, view);
    return view;
  }

  private remove(id: string, v: View) {
    this.group.remove(v.root);
    v.body.geometry.dispose();
    v.tag.material.map!.dispose();
    v.tag.material.dispose();
    this.views.delete(id);
  }

  update(g: Game, ownId: string, names: ReadonlyMap<string, string>, dt: number) {
    for (const p of Object.values(g.players)) {
      if (p.id === ownId) continue;
      const name = names.get(p.id) ?? '';
      let v = this.views.get(p.id);
      if (v && v.name !== name) { this.remove(p.id, v); v = undefined; }
      if (!v) { v = this.create(p.id, name); v.root.position.set(p.x, p.y, p.z); v.root.rotation.y = p.yaw; }
      // Wer trainiert, liegt auf der Bank oder steht auf dem Laufband statt daneben
      const bench = p.lift && g.machines.find((m) => m.id === p.lift!.machineId);
      const mill = p.run && g.machines.find((m) => m.id === p.run!.machineId);
      const at = bench ? lifterSpot(bench) : mill ? runnerSpot(mill) : p;
      const { position, rotation } = v.root, k = Math.min(1, dt * 12);
      const dx = at.x - position.x, dy = at.y - position.y, dz = at.z - position.z;
      const far = Math.hypot(dx, dy, dz) > 12;
      position.set(...(far ? [at.x, at.y, at.z] : [position.x + dx * k, position.y + dy * k, position.z + dz * k]) as [number, number, number]);
      rotation.y += Math.atan2(Math.sin(at.yaw - rotation.y), Math.cos(at.yaw - rotation.y)) * k;
      const moving = (!bench && Math.hypot(dx, dz) > 0.05) || (p.run?.speed ?? 0) > 0.5;
      v.walk += moving ? dt * 11 : 0;
      v.body.position.y = moving ? Math.abs(Math.sin(v.walk)) * 0.09 : 0;
      v.body.rotation.z = moving ? Math.sin(v.walk) * 0.05 : 0;
      // Auf dem Rücken: Kopf unter der Hantel, etwas flacher, damit die Stange Platz hat. Die Arme zeichnet die Bank.
      v.lie += ((bench ? 1 : 0) - v.lie) * Math.min(1, dt * 7);
      v.body.rotation.x = v.lie * Math.PI / 2;
      v.body.position.y += v.lie * LIE_HEIGHT;
      v.body.scale.z = 1 - v.lie * 0.25;
      v.hands.visible = !bench;
      const kinds = listKinds(p, MAX_STACK);
      v.stack.forEach((b, i) => { b.visible = !bench && i < kinds.length; b.geometry = this.bricks[kinds[i] ?? 0]; });
      v.tag.position.y = Math.max(1.95, 1.2 + Math.min(p.bricks, MAX_STACK) * 0.225);
    }
    for (const [id, v] of this.views) if (!g.players[id]) this.remove(id, v);
  }
}
