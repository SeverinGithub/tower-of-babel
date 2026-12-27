import * as THREE from 'three';
import { CLAY, CRATE, FAN, HOPPER, PLAYER, type ItemKind, type MachineKind } from './data/balance';
import { t } from './i18n/de';
import { computeAim, onPlane, type Aim } from './input/aim';
import { Controls } from './input/controls';
import { sitOnBench } from './render/bench';
import { Effects } from './render/effects';
import { Hands } from './render/hands';
import { MachinesView } from './render/machines-view';
import { Sound } from './render/sound';
import { TowerView } from './render/tower-view';
import { World } from './render/world';
import { BLOCK_HEIGHT, TOWER } from './sim/blueprint';
import { canBuildAt, carryLimit, clayLimit, execute, placeBlock, price, type Command } from './sim/commands';
import { movePlayer } from './sim/movement';
import { deserialize, serialize } from './sim/save';
import { newGame, type Game, type Machine } from './sim/state';
import { step, TICK } from './sim/step';
import { updateLift } from './sim/training';
import { TrainingPanel } from './ui/training';
import { Ui } from './ui/ui';

const SAVE_KEY = 'babel-save', VOLUME_KEY = 'babel-volume';
const EYE = 1.55;
const debug = new URLSearchParams(location.search).has('debug');

let brokenSave = false;
function load(): Game | null {
  const text = localStorage.getItem(SAVE_KEY);
  if (!text) return null;
  try { return deserialize(text); } catch (e) {
    console.error(e);
    localStorage.setItem(`${SAVE_KEY}-defekt`, text);
    brokenSave = true;
    return null;
  }
}

const saved = load();
const game = saved ?? newGame(Date.now() | 0);
const player = game.players.p1;
player.blowing = null;
player.lift = null;
let resetting = false;
const save = () => { if (!resetting) localStorage.setItem(SAVE_KEY, serialize(game)); };

const canvas = document.getElementById('view') as HTMLCanvasElement;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
const camera = new THREE.PerspectiveCamera(72, 1, 0.05, 1800);
camera.rotation.order = 'YXZ';
function resize() {
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
}
addEventListener('resize', resize);
resize();

const world = new World();
const tower = new TowerView(game);
const machines = new MachinesView();
const effects = new Effects();
const hands = new Hands();
const sound = new Sound();
sound.volume = Number(localStorage.getItem(VOLUME_KEY) ?? 0.6);
world.scene.add(tower.group, machines.group, effects.group, camera);
camera.add(hands.group);

const preview = new THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>(
  machines.geometry('mold'), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.6 }));
const range = new THREE.Mesh(
  new THREE.RingGeometry(0.985, 1, 64).rotateX(-Math.PI / 2),
  new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8 }));
range.position.y = 0.05;
world.scene.add(preview, range);
const RANGE: Partial<Record<MachineKind, number>> = { fan: FAN.radius, crate: CRATE.radius, hopper: HOPPER.radius };

type Mode = 'pause' | 'play' | 'shop' | 'finish';
let mode: Mode = 'pause';
let build: { kind: MachineKind; rot: number } | null = null;
let speed = 1;
let cooldown = 0;
let finishTime = 0;
/** Bank, auf der die Kamera sitzt, und wie weit sie dort angekommen ist (0 bis 1). */
let seatAt: Machine | null = null, seat = 0;
/** Die Leertaste legt die Hantel ab und soll danach nicht auch noch springen. */
let spaceUsed = false;

const controls = new Controls(canvas);
const run = (c: Command) => execute(game, c);

const ui = new Ui({
  play() { sound.start(); setMode('play'); },
  closeShop: () => setMode('play'),
  volume(v) { sound.setVolume(v); localStorage.setItem(VOLUME_KEY, String(v)); },
  restart() { resetting = true; localStorage.removeItem(SAVE_KEY); location.reload(); },
  buy(kind: ItemKind) {
    if (kind === 'strength' || kind === 'speed' || kind === 'bowl') {
      run({ type: 'buyUpgrade', playerId: player.id, kind });
    } else {
      build = { kind, rot: 0 };
      setMode('play');
    }
  },
});

const training = new TrainingPanel();

function setMode(m: Mode) {
  mode = m;
  ui.close();
  ui.setHud(m !== 'finish' && m !== 'pause');
  if (m === 'play') controls.enable(); else controls.disable();
  if (m !== 'play') { player.blowing = null; run({ type: 'stopTraining', playerId: player.id }); }
  if (m === 'pause') { build = null; ui.showPause(game.time === 0, game.time > 0, sound.volume); save(); }
  if (m === 'shop') { build = null; ui.showShop(game); }
  if (m === 'finish') { finishTime = 0; ui.showFinish(game, () => setMode('play')); }
}
controls.onUnlock = () => { if (mode === 'play') setMode('pause'); };

const dir = new THREE.Vector3(), tmp = new THREE.Vector3();

function handleEvents() {
  for (const e of game.events) {
    switch (e.type) {
      case 'scoop': sound.scoop(); hands.bump(); effects.burst(player.x - Math.sin(player.yaw), 0.1, player.z - Math.cos(player.yaw) * 1.2, 5, 0x7a4a2c, 0.5, 0.08); break;
      case 'fill': sound.fill(); hands.bump(); effects.burst(e.x, 0.4, e.z, 7, 0x7a4a2c, 0.7, 0.08); break;
      case 'take': sound.take(); hands.bump(0.7); break;
      case 'moldReady': effects.burst(e.x, 0.5, e.z, 5, 0xfff3d6, 0.7, 0.08, -0.6); break;
      case 'buy': sound.buy(); effects.burst(e.x, 0.3, e.z, 10, 0xe8cf9b, 1.1, 0.13); break;
      case 'remove': sound.remove(); effects.burst(e.x, 0.3, e.z, 14, 0xe8cf9b, 1.1, 0.15); break;
      case 'place': {
        const b = game.tower.blueprint.blocks[e.blockId], y = (b.layer + 1) * BLOCK_HEIGHT;
        const own = e.by === player.id;
        const dist = Math.hypot(b.x - player.x, y - player.y, b.z - player.z);
        tower.addBlock(e.blockId, e.star);
        if (own || dist < 30) effects.burst(b.x, y - 0.5, b.z, own ? 9 : 4, 0xead2a2, 1.1, 0.12);
        if (own || dist < 14) ui.pop(`+${e.value}`, b.x, y + 0.2, b.z, e.star);
        if (own) { hands.bump(0.8); sound.place(1); } else if (dist < 25) sound.place(0.35 * (1 - dist / 25));
        if (e.star) { sound.star(); ui.toast(t.toast.starHit(e.value)); effects.burst(b.x, y, b.z, 40, 0xffc533, 1.8, 0.14); }
        break;
      }
      case 'layer':
        sound.layer();
        effects.layerWave((e.layer + 1) * BLOCK_HEIGHT);
        ui.toast(t.toast.layer(e.layer + 1));
        save();
        break;
      case 'star': sound.star(); ui.toast(t.toast.star); break;
      case 'lift':
        if (e.by !== player.id) break;
        sound.lift(e.quality, e.combo);
        training.result(e.quality, e.xp);
        break;
      case 'strengthUp': {
        if (e.by !== player.id) break;
        sound.layer();
        training.levelUp(e.level, carryLimit(game, player));
        const { x, y, z } = camera.position;
        for (const c of [0xffc533, 0x6fc8f0, 0xe0694f, 0x8fc15a]) effects.burst(x + dir.x * 2.2, y - 0.1, z + dir.z * 2.2, 14, c, 1.7, 0.03, 1);
        save();
        break;
      }
      case 'finished': sound.finish(); save(); setMode('finish'); break;
    }
  }
  game.events.length = 0;
}

function act(aim: Aim, dt: number) {
  cooldown = Math.max(0, cooldown - dt);
  const blowing = controls.mouse.right && aim.canBlow && aim.machine ? aim.machine.id : null;
  if (blowing !== player.blowing) run({ type: 'blow', playerId: player.id, machineId: blowing });
  if (controls.hit('KeyX') && aim.machine) run({ type: 'remove', playerId: player.id, machineId: aim.machine.id });
  const clicked = controls.hit('Left');
  if (!aim.command || !(clicked || controls.mouse.left) || (cooldown > 0 && !clicked)) return;
  if (run(aim.command)) cooldown = aim.command.type === 'placeBlock' ? 0.13 : 0.32;
}

function actTraining() {
  if (controls.hit('Space')) { spaceUsed = true; run({ type: 'stopTraining', playerId: player.id }); return; }
  if (controls.hit('Left')) run({ type: 'lift', playerId: player.id });
}

function actBuild(b: NonNullable<typeof build>, eye: THREE.Vector3) {
  if (controls.hit('KeyR')) b.rot += Math.PI / 4;
  const flat = Math.hypot(dir.x, dir.z) || 1;
  const at = onPlane(eye, dir, 0, 9) ?? { x: player.x + (dir.x / flat) * 6, z: player.z + (dir.z / flat) * 6 };
  const ok = canBuildAt(game, b.kind, at.x, at.z);
  preview.geometry = machines.geometry(b.kind);
  preview.position.set(at.x, 0.02, at.z);
  preview.rotation.y = b.rot;
  preview.material.color.set(ok ? 0x9be36a : 0xff5a45);
  const r = RANGE[b.kind];
  range.visible = !!r;
  if (r) { range.position.set(at.x, 0.05, at.z); range.scale.setScalar(r); }
  if (controls.hit('Right')) { build = null; return; }
  if (!controls.hit('Left')) return;
  if (!ok || !run({ type: 'build', playerId: player.id, kind: b.kind, x: at.x, z: at.z, rot: b.rot })) { sound.deny(); return; }
  // Solange das Geld reicht, gleich die nächste setzen
  const next = price(game, b.kind);
  if (next === null || game.shekel < next) build = null;
}

function debugKeys() {
  if (controls.hit('KeyM')) game.shekel += 1000;
  if (controls.hit('KeyT')) speed = speed === 1 ? 10 : 1;
  if (controls.hit('KeyL') && !game.tower.finished) fillLayer();
}
function fillLayer() {
  const { layerStart } = game.tower.blueprint;
  const l = game.tower.activeLayer;
  for (let id = layerStart[l]; id < layerStart[l + 1]; id++) placeBlock(game, id, 'debug');
}

let last = performance.now(), acc = 0, clock = 0, saveTimer = 0, blowTimer = 0;
const frames: number[] = [];

function frame(now: number) {
  requestAnimationFrame(frame);
  tick(Math.min(0.1, (now - last) / 1000));
  last = now;
}

function tick(dt: number) {
  const start = performance.now();
  clock += dt;
  if (mode === 'play') {
    const look = controls.look();
    if (player.lift) look.x = look.y = 0;
    player.yaw -= look.x * 0.0022;
    player.pitch = Math.max(-1.5, Math.min(1.5, player.pitch - look.y * 0.0022));
    if (controls.hit('KeyQ')) { if (build) build = null; else setMode('shop'); }
    if (debug) debugKeys();
  } else if (mode === 'shop' && (controls.hit('KeyQ') || controls.hit('Escape'))) setMode('play');

  const k = controls.keys;
  const axis = (a: string, b: string, c: string, d: string) =>
    Number(k.has(a) || k.has(b)) - Number(k.has(c) || k.has(d));
  if (!k.has('Space')) spaceUsed = false;
  const input = {
    forward: axis('KeyW', 'ArrowUp', 'KeyS', 'ArrowDown'), right: axis('KeyD', 'ArrowRight', 'KeyA', 'ArrowLeft'),
    run: k.has('ShiftLeft') || k.has('ShiftRight'), jump: k.has('Space') && !spaceUsed,
  };
  const moving = mode === 'play' && !player.lift && (input.forward !== 0 || input.right !== 0);

  let aim: Aim | null = null;
  const beforeY = player.y;
  if (mode !== 'pause') {
    for (acc += dt * speed; acc >= TICK; acc -= TICK) step(game);
    if (player.lift) updateLift(game, player, dt);
    else movePlayer(game, player, mode === 'play' ? input : { forward: 0, right: 0, run: false, jump: false }, dt);
  }
  // Stufen weich nehmen statt springen
  eyeOffset += beforeY - player.y;
  if (!player.grounded) eyeOffset = Math.abs(player.y - beforeY) < 0.3 ? 0 : eyeOffset;
  eyeOffset = Math.max(-1, Math.min(1, eyeOffset * Math.exp(-dt * 13)));

  if (mode === 'finish') {
    finishTime += dt;
    const a = Math.PI / 2 + finishTime * 0.3;
    camera.position.set(Math.cos(a) * 235, 110 + Math.sin(finishTime * 0.2) * 15, Math.sin(a) * 235 + TOWER.z);
    camera.lookAt(0, 72, TOWER.z);
    camera.rotateY(-0.3); // Turm links, Statistik rechts
  } else {
    camera.position.set(player.x, player.y + EYE + eyeOffset, player.z);
    camera.rotation.set(player.pitch, player.yaw, 0);
    if (player.lift) seatAt = game.machines.find((m) => m.id === player.lift!.machineId) ?? seatAt;
    seat = Math.max(0, Math.min(1, seat + (player.lift ? dt : -dt) / 0.35));
    if (seatAt && seat > 0) sitOnBench(camera, seatAt, seat);
  }
  hands.group.visible = mode !== 'finish' && !build && seat === 0;
  camera.getWorldDirection(dir);

  if (mode === 'play') {
    if (player.lift) actTraining();
    else if (build) actBuild(build, camera.position);
    else { aim = computeAim(game, player, camera.position, dir); act(aim, dt); }
  }
  preview.visible = build !== null;
  range.visible = range.visible && build !== null;
  if (player.blowing !== null) {
    blowTimer -= dt;
    if (blowTimer <= 0) {
      blowTimer = 0.28;
      sound.blow();
      const m = game.machines.find((o) => o.id === player.blowing);
      if (m) effects.burst(m.x, 0.45, m.z, 3, 0xffffff, 0.8, 0.09, -1);
    }
  }
  handleEvents();

  controls.endFrame();
  world.update(clock);
  tower.update(game, dt, clock, aim?.placeId ?? null, mode === 'play' && k.has('KeyB'));
  machines.update(game, dt, clock);
  effects.update(dt);
  hands.update(player, dt, moving, player.clay / Math.max(CLAY.perMold, clayLimit(game)), player.blowing !== null);
  renderer.render(world.scene, camera);
  tower.afterRender();

  ui.update(game, player, aim, build?.kind ?? null);
  training.update(player);
  ui.updatePops(dt, (x, y, z) => {
    tmp.set(x, y, z).project(camera);
    return tmp.z > 1 ? null : { x: (tmp.x * 0.5 + 0.5) * innerWidth, y: (-tmp.y * 0.5 + 0.5) * innerHeight };
  });

  if (mode !== 'pause' && (saveTimer += dt) > 10) { saveTimer = 0; save(); }
  if (debug) {
    frames.push(dt);
    if (frames.length > 60) frames.shift();
    const fps = frames.length / frames.reduce((a, b) => a + b, 0);
    ui.setFps(`${fps.toFixed(0)} FPS · ${(performance.now() - start).toFixed(1)} ms · ${renderer.info.render.calls} Aufrufe\nM: Geld · T: Tempo ×${speed} · L: Schicht füllen`);
  }
}
let eyeOffset = 0;

addEventListener('pagehide', save);
document.addEventListener('visibilitychange', () => { if (document.hidden) save(); });
if (brokenSave) ui.toast(t.toast.saveBroken, true);
if (debug) Object.assign(window, { babel: { game, player, controls, run, tick, fillLayer, setMode, renderer, reach: PLAYER.reach } });
setMode('pause');
requestAnimationFrame(frame);
