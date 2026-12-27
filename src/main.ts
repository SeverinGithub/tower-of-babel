import * as THREE from 'three';
import { CRATE, FAN, HOPPER, PLAYER, TREADMILL, UPGRADES, type ItemKind, type MachineKind, type UpgradeKind } from './data/balance';
import { STATIONS, isStationKind } from './data/buildings';
import { addGolems, applyAdmin, buildAll, fillHands, fillLayers, maxUpgrades, supplyAll, teleport, type AdminOptions } from './admin';
import { ad, items, st, stallText, t } from './i18n/de';
import { computeAim, onPlane, type Aim } from './input/aim';
import { BeltTool } from './input/belt-tool';
import { Controls } from './input/controls';
import { LIE_TIME, lieOnBench } from './render/bench';
import { BirdsView } from './render/birds-view';
import { ComicPipeline } from './render/comic-pipeline';
import { Effects } from './render/effects';
import { Flights } from './render/flights';
import { Hands } from './render/hands';
import { thumbnails } from './render/thumbnails';
import { PortsView, type BuildHint } from './render/ports-view';
import { MachinesView } from './render/machines-view';
import { Sound } from './render/sound';
import { runOnTreadmill } from './render/treadmill';
import { TowerView } from './render/tower-view';
import { PlayersView } from './render/players-view';
import { World } from './render/world';
import { GuestSession, JoinFailed, type JoinError } from './net/guest';
import { HostSession } from './net/host';
import { cleanCode, connectTo, isCode, openRoom } from './net/peer';
import { cleanName } from './net/protocol';
import { backgroundTicker } from './net/ticker';
import { BLOCK_HEIGHT, TOWER } from './sim/blueprint';
import { carryLimit, clayLimit, execute, placeBlock, placement, price, unlocked, type Command } from './sim/commands';
import { snapRot } from './sim/grid';
import { movePlayer } from './sim/movement';
import { deserialize, serialize } from './sim/save';
import { newGame, type Game, type Machine } from './sim/state';
import { step, TICK } from './sim/step';
import { updateLift } from './sim/training';
import { updateRun } from './sim/treadmill';
import { TrainingPanel } from './ui/training';
import { TreadmillPanel } from './ui/treadmill';
import { Ui, type CoopInfo } from './ui/ui';

const query = new URLSearchParams(location.search);
/** Die Admin-Welt hat ihren eigenen Spielstand, damit der echte Turm unberührt bleibt. */
const adminWorld = query.has('admin');
const ADMIN_KEY = 'babel-admin';
const SAVE_KEY = adminWorld ? 'babel-admin-save' : 'babel-save', VOLUME_KEY = 'babel-volume', LOOK_KEY = 'babel-look';
/** Nach „Neues Spiel“ lädt die Seite neu und soll direkt losgehen. */
const START_KEY = 'babel-start';
const NAME_KEY = 'babel-name';
/** Code des Spiels, dem dieser Tab beigetreten ist. Überlebt ein Neuladen, aber nicht den Tab. */
const JOIN_KEY = 'babel-join', LEFT_KEY = 'babel-left';
const EYE = 1.55;
const debug = query.has('debug');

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

// Beitreten geht immer über ein Neuladen: So bleibt der eigene Turm vom fremden Spiel getrennt.
const invited = cleanCode(new URLSearchParams(location.hash.slice(1)).get('join') ?? '');
if (location.hash) history.replaceState(null, '', location.pathname + location.search);
if (isCode(invited)) sessionStorage.setItem(JOIN_KEY, invited);
function leave(reason?: JoinError): never | void {
  sessionStorage.removeItem(JOIN_KEY);
  if (reason) sessionStorage.setItem(LEFT_KEY, reason);
  location.reload();
}
const joinCode = sessionStorage.getItem(JOIN_KEY);
let joinError = sessionStorage.getItem(LEFT_KEY) as JoinError | null;
sessionStorage.removeItem(LEFT_KEY);

let hostSession: HostSession | null = null;
let room: Awaited<ReturnType<typeof openRoom>> | null = null;
let myName = localStorage.getItem(NAME_KEY) ?? '';

const ui = new Ui({
  play() { sound.start(); setMode('play'); },
  closeShop: () => setMode('play'),
  volume(v) { sound.setVolume(v); localStorage.setItem(VOLUME_KEY, String(v)); },
  look(v) { lookSpeed = v; localStorage.setItem(LOOK_KEY, String(v)); },
  mainMenu: () => setMode('menu'),
  restart() {
    resetting = true;
    localStorage.removeItem(SAVE_KEY);
    sessionStorage.setItem(START_KEY, '1');
    location.reload();
  },
  buy(kind: ItemKind) {
    if ((UPGRADES as ItemKind[]).includes(kind)) {
      run({ type: 'buyUpgrade', playerId: player.id, kind: kind as UpgradeKind });
    } else {
      build = { kind: kind as MachineKind, rot: 0 };
      ui.remember(kind);
      setMode('play');
    }
  },
  playerName(name) { myName = name; localStorage.setItem(NAME_KEY, name); },
  host: startHosting,
  stopHosting,
  join(code) { save(); sessionStorage.setItem(JOIN_KEY, code); location.reload(); },
  leave: () => leave(),
});

let guest: GuestSession | null = null;
if (joinCode) {
  ui.showConnecting(joinCode, () => leave());
  try {
    guest = await GuestSession.join(await connectTo(joinCode), cleanName(myName));
    guest.onEnd = () => leave('lost');
  } catch (e) {
    console.error(e);
    sessionStorage.removeItem(JOIN_KEY);
    joinError = e instanceof JoinFailed ? e.reason : 'network';
  }
}

const saved = guest ? null : load();
const game = guest?.game ?? saved ?? newGame(Date.now() | 0);
const player = guest?.player ?? game.players.p1;
// Gäste einer früheren Sitzung können noch im eigenen Spielstand stehen
if (!guest) for (const id of Object.keys(game.players)) if (id !== player.id) delete game.players[id];
player.blowing = null;
player.lift = player.run = null;
// Als Gast gilt der Stand des Hosts, da gibt es nichts zu verwalten
const admin: AdminOptions | null = adminWorld && !guest
  ? { money: true, gold: true, unlock: true, ...JSON.parse(localStorage.getItem(ADMIN_KEY) ?? '{}') } : null;
if (admin) { applyAdmin(game, admin); ui.enableAdmin(); }
let resetting = false;
const save = () => { if (!resetting && !guest) localStorage.setItem(SAVE_KEY, serialize(game)); };

async function startHosting() {
  if (room) return;
  const session = new HostSession(game, player.id, myName);
  session.onJoin = (n) => { ui.toast(t.coop.joined(n)); ui.coopChanged(); };
  session.onLeave = (n) => { ui.toast(t.coop.left(n)); ui.coopChanged(); };
  room = await openRoom((link) => session.accept(link));
  hostSession = session;
}
function stopHosting() {
  hostSession?.close();
  room?.close();
  hostSession = room = null;
}
function coopInfo(): CoopInfo {
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname) || location.protocol === 'file:';
  return {
    role: guest ? 'guest' : hostSession ? 'host' : 'solo', name: myName, code: room?.code ?? '',
    link: room && !local ? `${location.origin}${location.pathname}#join=${room.code}` : null,
    players: [...((guest ?? hostSession)?.names.values() ?? [])],
  };
}

const canvas = document.getElementById('view') as HTMLCanvasElement;
const renderer = new THREE.WebGLRenderer({ canvas, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
const camera = new THREE.PerspectiveCamera(72, 1, 0.05, 1800);
camera.rotation.order = 'YXZ';
const pipeline = new ComicPipeline(renderer);
function resize() {
  renderer.setSize(innerWidth, innerHeight, false);
  pipeline.resize();
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
}
addEventListener('resize', resize);
resize();

const world = new World();
const tower = new TowerView(game);
const machines = new MachinesView();
const players = new PlayersView();
const birds = new BirdsView();
const ports = new PortsView();
const effects = new Effects();
const flights = new Flights();
const hands = new Hands();
const sound = new Sound();
sound.volume = Number(localStorage.getItem(VOLUME_KEY) ?? 0.6);
world.scene.add(tower.group, machines.group, players.group, birds.group, ports.group, effects.group, flights.group, camera);
camera.add(hands.group);
birds.flocks.onTakeoff = (b) => {
  if (mode === 'menu' || mode === 'finish') return;
  const near = 1 - Math.hypot(b.x - player.x, player.y, b.z - player.z) / 22;
  if (near > 0) sound.flutter(near);
  effects.burst(b.x, 0.05, b.z, 3, 0xead2a2, 0.5, 0.06);
};

const preview = new THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>(
  machines.geometry('mold'), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.6 }));
const range = new THREE.Mesh(
  new THREE.RingGeometry(0.985, 1, 64).rotateX(-Math.PI / 2),
  new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8 }));
range.position.y = 0.05;
world.scene.add(preview, range);
const RANGE: Partial<Record<MachineKind, number>> = { fan: FAN.radius, crate: CRATE.radius, hopper: HOPPER.radius };
const rangeOf = (kind: MachineKind) => (isStationKind(kind) ? STATIONS[kind].range : RANGE[kind]);
ui.icons = () => thumbnails((kind) => machines.geometry(kind));

type Mode = 'menu' | 'pause' | 'play' | 'shop' | 'admin' | 'finish';
let mode: Mode = 'menu';
let build: { kind: MachineKind; rot: number } | null = null;
/** Was Raster und Anschlüsse gerade zeigen sollen. Entsteht in jedem Bild neu. */
let hint: BuildHint | null = null;
let speed = 1;
let cooldown = 0;
/** Zeit bis zum nächsten Bandfeld, solange X gedrückt ist. */
let tearing = 0;
/** Der Knoten, der gerade gebaut wird, würde ein Bandfeld ersetzen. */
let swapping = false;
let finishTime = 0;
/** Gerät, auf dem die Kamera liegt oder läuft, und wie weit sie dort angekommen ist (0 bis 1). */
let seatAt: Machine | null = null, seat = 0;
/** Gelaufene Meter auf dem Laufband, für das Wippen der Kamera. */
let runWay = 0;
/** Die Leertaste drückt die Hantel oder steigt vom Laufband und soll danach nicht auch noch springen. */
let spaceUsed = false;
let lookSpeed = Number(localStorage.getItem(LOOK_KEY) ?? 1);

const controls = new Controls(canvas);
const beltTool = new BeltTool();
const run = (c: Command) => guest ? guest.run(c) : execute(game, c);

const training = new TrainingPanel(), treadmill = new TreadmillPanel();
const inTraining = () => player.lift ?? player.run;

/** Wechsel zwischen normalem Spiel und Admin-Welt. Der Knopf erscheint nur beim Entwickeln und in der Admin-Welt selbst. */
const worldSwitch = guest || !(adminWorld || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) ? undefined : {
  text: adminWorld ? ad.leave : ad.open,
  go() {
    const q = new URLSearchParams(location.search);
    if (adminWorld) q.delete('admin'); else q.set('admin', '');
    location.search = q.toString();
  },
};

function showAdmin() {
  if (!admin) return;
  ui.showAdmin(admin, speed, {
    change() { if (!admin.money && game.shekel > 1e8) game.shekel = 0; localStorage.setItem(ADMIN_KEY, JSON.stringify(admin)); },
    speed(v) { speed = v; },
    layers: (n) => fillLayers(game, n),
    hands: (kind) => fillHands(game, player, kind),
    upgrades: () => maxUpgrades(game),
    supply: () => supplyAll(game),
    buildAll: () => ui.toast(ad.built(buildAll(game))),
    golems: () => addGolems(game, 10),
    teleport(up) { teleport(game, player, up); setMode('play'); },
    close: () => setMode('play'),
  });
}

function setMode(m: Mode) {
  mode = m;
  ui.close();
  ui.setHud(m === 'play' || m === 'shop' || m === 'admin');
  if (m === 'play') controls.enable(); else controls.disable();
  if (m !== 'play' && inTraining()) run({ type: 'stopTraining', playerId: player.id });
  if (m !== 'play' && player.blowing !== null) run({ type: 'blow', playerId: player.id, machineId: null });
  if (m === 'menu' || m === 'pause') {
    build = null;
    ui.showMenu(game, { main: m === 'menu', hasSave: game.time > 0, volume: sound.volume, look: lookSpeed, coop: coopInfo, world: worldSwitch });
    save();
  }
  if (m === 'admin') { build = null; showAdmin(); }
  if (m === 'shop') { build = null; ui.showShop(game); }
  if (m === 'finish') { finishTime = 0; ui.showFinish(game, () => setMode('play')); }
}
controls.onUnlock = () => { if (mode === 'play') setMode('pause'); };

const dir = new THREE.Vector3(), tmp = new THREE.Vector3();

function confetti() {
  const { x, y, z } = camera.position;
  for (const c of [0xffc533, 0x6fc8f0, 0xe0694f, 0x8fc15a]) effects.burst(x + dir.x * 2.2, y - 0.1, z + dir.z * 2.2, 14, c, 1.7, 0.03, 1);
}

function handleEvents() {
  for (const e of game.events) {
    switch (e.type) {
      case 'scoop': if (e.by === player.id) { sound.scoop(); hands.bump(); } effects.burst(e.x, 0.1, e.z, 5, 0x7a4a2c, 0.5, 0.08); break;
      case 'fill': if (e.by === player.id) { sound.fill(); hands.bump(); } effects.burst(e.x, 0.4, e.z, 7, 0x7a4a2c, 0.7, 0.08); break;
      case 'take': if (e.by === player.id) { sound.take(); hands.bump(0.7); } break;
      case 'moldReady': effects.burst(e.x, 0.5, e.z, 5, 0xfff3d6, 0.7, 0.08, -0.6); break;
      case 'buy': sound.buy(); effects.burst(e.x, 0.3, e.z, 10, 0xe8cf9b, 1.1, 0.13); break;
      case 'hire': if (e.by === player.id) ui.toast(stallText.hired(e.name)); break;
      case 'remove': sound.remove(); effects.burst(e.x, 0.3, e.z, 14, 0xe8cf9b, 1.1, 0.15); break;
      case 'place': {
        const b = game.tower.blueprint.blocks[e.blockId], y = (b.layer + 1) * BLOCK_HEIGHT;
        const own = e.by === player.id;
        const dist = Math.hypot(b.x - player.x, y - player.y, b.z - player.z);
        tower.addBlock(e.blockId, e.star, e.kind);
        if (own || dist < 30) effects.burst(b.x, y - 0.5, b.z, own ? 9 : 4, 0xead2a2, 1.1, 0.12);
        if (own || dist < 14) ui.pop(`+${e.value}`, b.x, y + 0.2, b.z, e.star);
        if (own) { hands.bump(0.8); sound.place(1); } else if (dist < 25) sound.place(0.35 * (1 - dist / 25));
        if (e.star) { sound.star(); ui.toast(t.toast.starHit(e.value)); effects.burst(b.x, y, b.z, 40, 0xffc533, 1.8, 0.14); }
        break;
      }
      case 'swap': {
        const b = game.tower.blueprint.blocks[e.blockId];
        tower.recolor(e.blockId, e.kind);
        sound.place(e.by === player.id ? 1 : 0.2);
        effects.burst(b.x, (b.layer + 1) * BLOCK_HEIGHT, b.z, 14, 0xffd873, 1.4, 0.12);
        break;
      }
      case 'throw': {
        flights.add(e.x, e.z, game.tower.blueprint.blocks[e.blockId], e.kind, e.style);
        const dist = Math.hypot(e.x - player.x, e.z - player.z);
        if (dist < 30 && e.style === 'arc') sound.whoosh(1 - dist / 30);
        break;
      }
      case 'use': {
        const text = st.toast[e.kind], loud = e.kind === 'drum' || e.kind === 'horn';
        if (loud) { sound.call(e.kind as 'drum' | 'horn'); effects.burst(e.x, 1.4, e.z, 16, 0xffd873, 2.2, 0.1, -0.5); }
        else if (e.by === player.id) sound.take();
        if (text && (loud || e.kind === 'quay' || e.by === player.id)) ui.toast(text);
        break;
      }
      case 'monument': sound.finish(); ui.toast(st.monumentDone(items[e.kind].name)); save(); break;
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
        training.levelUp(t.training.levelUp, t.training.levelUpText(e.level, carryLimit(game, player)));
        confetti();
        save();
        break;
      }
      case 'stride': if (e.by === player.id) sound.stride(e.fast); break;
      case 'tempoUp':
        if (e.by !== player.id) break;
        sound.layer();
        training.levelUp(t.treadmill.levelUp, t.treadmill.levelUpText(e.level, Math.round(e.level * TREADMILL.speedPerLevel * 100)));
        confetti();
        save();
        break;
      case 'finished': sound.finish(); save(); setMode('finish'); break;
    }
  }
  game.events.length = 0;
}

function act(aim: Aim, dt: number) {
  cooldown = Math.max(0, cooldown - dt);
  const blowing = controls.mouse.right && aim.canBlow && aim.machine ? aim.machine.id : null;
  if (blowing !== player.blowing) run({ type: 'blow', playerId: player.id, machineId: blowing });
  // Gedrückt halten nimmt ein Bandfeld nach dem anderen weg, aber nie aus Versehen eine Maschine
  const tear = controls.hit('KeyX');
  tearing = controls.keys.has('KeyX') ? tearing - dt : 0;
  if (aim.machine && (tear || (aim.machine.kind === 'belt' && controls.keys.has('KeyX') && tearing <= 0))) {
    const machineId = aim.machine.id, all = controls.keys.has('ShiftLeft') || controls.keys.has('ShiftRight');
    tearing = tear ? 0.35 : 0.12;
    if (aim.machine.kind !== 'belt') run({ type: 'remove', playerId: player.id, machineId });
    else if (tear || !all) run({ type: 'removeBelt', playerId: player.id, machineId, at: all ? null : aim.piece });
  }
  if (aim.machine && controls.hit('KeyC') && !run({ type: 'assign', playerId: player.id, machineId: aim.machine.id })) sound.deny();
  if (aim.machine && controls.hit('KeyV')) run({ type: 'dismiss', playerId: player.id, machineId: aim.machine.id });
  if (controls.hit('KeyU') && aim.machine && aim.improve) run({ type: 'improve', playerId: player.id, machineId: aim.machine.id });
  if (controls.hit('KeyE')) {
    const m = aim.machine;
    if (m && player.bricks > 0 && (m.kind === 'crate' || m.kind === 'store')) run({ type: 'store', playerId: player.id, machineId: m.id });
    else if (player.ride !== null) run({ type: 'use', playerId: player.id, machineId: player.ride });
  }
  const clicked = controls.hit('Left');
  // Umschalten, Trommeln und Einsteigen nur mit einem frischen Klick, nicht beim Halten
  const once = aim.command?.type === 'hire' || aim.command?.type === 'use' && aim.action !== null && Object.values(st.use).some((v) => aim.action!.startsWith(v!));
  if (once && !clicked) return;
  if (!aim.command || !(clicked || controls.mouse.left) || (cooldown > 0 && !clicked)) return;
  if (run(aim.command)) cooldown = aim.command.type === 'placeBlock' ? 0.13 : 0.32;
}

function actTraining() {
  if (controls.hit('Right')) { run({ type: 'stopTraining', playerId: player.id }); return; }
  if (!controls.hit('Space')) return;
  spaceUsed = true;
  run({ type: 'lift', playerId: player.id, pos: player.lift!.pos });
}

function actRunning() {
  const space = controls.hit('Space');
  if (space) spaceUsed = true;
  if (space || controls.hit('Right')) { run({ type: 'stopTraining', playerId: player.id }); return; }
  for (const key of ['KeyW', 'KeyS', 'ArrowUp', 'ArrowDown']) {
    if (controls.hit(key) && player.run) run({ type: 'stride', playerId: player.id, speed: player.run.speed });
  }
}

function actBelt(eye: THREE.Vector3) {
  if (controls.hit('Right')) { if (beltTool.drawing) beltTool.cancel(); else build = null; return; }
  const command = beltTool.update(game, player.id, eye, dir, controls.hit('Left'), controls.mouse.left);
  if (command && !run(command)) sound.deny();
  const { path } = beltTool;
  if (path) hint = { at: { x: path[path.length - 3], z: path[path.length - 1] }, find: beltTool.drawing ? 'in' : 'out' };
}

function actBuild(b: NonNullable<typeof build>, eye: THREE.Vector3) {
  if (controls.hit('KeyR')) b.rot = snapRot(b.rot + Math.PI / 2);
  const flat = Math.hypot(dir.x, dir.z) || 1;
  const look = onPlane(eye, dir, 0, 9) ?? { x: player.x + (dir.x / flat) * 6, z: player.z + (dir.z / flat) * 6 };
  const { ok, swap, ...at } = placement(game, b.kind, look.x, look.z, b.rot);
  swapping = swap !== null;
  hint = { at, pose: { kind: b.kind, ...at }, ok };
  preview.geometry = machines.geometry(b.kind);
  preview.position.set(at.x, 0.02, at.z);
  preview.rotation.y = at.rot;
  preview.material.color.set(ok ? 0x9be36a : 0xff5a45);
  const r = rangeOf(b.kind);
  range.visible = !!r;
  if (r) { range.position.set(at.x, 0.05, at.z); range.scale.setScalar(r); }
  if (controls.hit('Right')) { build = null; return; }
  if (!controls.hit('Left')) return;
  if (!ok || !unlocked(game, b.kind) || !run({ type: 'build', playerId: player.id, kind: b.kind, x: at.x, z: at.z, rot: b.rot })) { sound.deny(); return; }
  // Solange das Geld reicht, gleich die nächste setzen
  const next = price(game, b.kind);
  if (next === null || game.shekel < next) build = null;
}

function debugKeys() {
  if (controls.hit('KeyM')) game.shekel += 10000;
  if (controls.hit('KeyG')) game.gold += 100;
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
let lastFrame = performance.now();
const NO_NAMES: ReadonlyMap<string, string> = new Map();

function frame(now: number) {
  requestAnimationFrame(frame);
  lastFrame = performance.now();
  frameStep(now);
}
function frameStep(now: number) {
  tick(Math.max(0, Math.min(0.1, (now - last) / 1000)));
  last = now;
}

// Verdeckt oder im Hintergrund liefert der Browser keine Bilder mehr, und document.hidden sagt das nicht
// zuverlässig. Wer mit anderen spielt, rechnet deshalb weiter, sobald eine Weile kein Bild kam.
backgroundTicker(50, () => {
  const now = performance.now();
  if ((guest || hostSession) && now - lastFrame > 200) frameStep(now);
});

function tick(dt: number) {
  const start = performance.now();
  clock += dt;
  if (admin) { applyAdmin(game, admin); ui.endless = admin.money; }
  if (mode === 'play') {
    const look = controls.look();
    if (inTraining()) look.x = look.y = 0;
    player.yaw -= look.x * 0.0022 * lookSpeed;
    player.pitch = Math.max(-1.5, Math.min(1.5, player.pitch - look.y * 0.0022 * lookSpeed));
    if (controls.hit('KeyQ')) {
      if (player.run) run({ type: 'stopTraining', playerId: player.id });
      else if (build) build = null; else setMode('shop');
    }
    if (debug && !guest) debugKeys();
    if (admin && controls.hit('KeyP')) setMode('admin');
  } else if (mode === 'shop' && ((controls.hit('KeyQ') && !ui.typing) || controls.hit('Escape'))) setMode('play');
  else if (mode === 'admin' && (controls.hit('KeyP') || controls.hit('Escape'))) setMode('play');
  else if ((mode === 'menu' || mode === 'pause') && controls.hit('Escape')) ui.back();
  // Gemeinsam läuft die Zeit auch weiter, wenn einer das Menü offen hat
  const shared = guest !== null || (hostSession?.guestCount ?? 0) > 0;
  const running = shared || (mode !== 'menu' && mode !== 'pause');

  const k = controls.keys;
  const axis = (a: string, b: string, c: string, d: string) =>
    Number(k.has(a) || k.has(b)) - Number(k.has(c) || k.has(d));
  if (!k.has('Space')) spaceUsed = false;
  const input = {
    forward: axis('KeyW', 'ArrowUp', 'KeyS', 'ArrowDown'), right: axis('KeyD', 'ArrowRight', 'KeyA', 'ArrowLeft'),
    run: k.has('ShiftLeft') || k.has('ShiftRight'), jump: k.has('Space') && !spaceUsed,
  };
  const moving = mode === 'play' && !inTraining() && (input.forward !== 0 || input.right !== 0);

  let aim: Aim | null = null;
  hint = null;
  swapping = false;
  const beforeY = player.y;
  if (running) {
    if (guest) guest.update(dt);
    else for (acc += dt * speed; acc >= TICK; acc -= TICK) step(game);
    for (const p of Object.values(game.players)) { updateLift(p, dt); updateRun(p, dt); }
    if (!inTraining()) movePlayer(game, player, mode === 'play' ? input : { forward: 0, right: 0, run: false, jump: false }, dt);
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
  } else if (mode === 'menu') {
    const a = Math.PI / 2 - 0.5 + clock * 0.03;
    camera.position.set(Math.cos(a) * 185, 42, Math.sin(a) * 185 + TOWER.z);
    camera.lookAt(0, 68, TOWER.z);
    camera.rotateY(0.34 * Math.min(1, camera.aspect / 1.6)); // Menü links, Turm rechts
  } else {
    camera.position.set(player.x, player.y + EYE + eyeOffset, player.z);
    camera.rotation.set(player.pitch, player.yaw, 0);
    const busy = inTraining(), pace = player.run?.speed ?? 0;
    if (busy) seatAt = game.machines.find((m) => m.id === busy.machineId) ?? seatAt;
    seat = Math.max(0, Math.min(1, seat + (busy ? dt : -dt) / (seatAt?.kind === 'bench' ? LIE_TIME : 0.35)));
    runWay += pace * dt;
    if (seatAt && seat > 0) {
      if (seatAt.kind === 'bench') lieOnBench(camera, seatAt, seat); else runOnTreadmill(camera, seatAt, seat, runWay, pace);
    }
  }
  hands.group.visible = player.ride === null && mode !== 'finish' && mode !== 'menu' && !build && seat === 0;
  camera.getWorldDirection(dir);

  if (mode === 'play') {
    if (player.lift) actTraining();
    else if (player.run) actRunning();
    else if (build?.kind === 'belt') actBelt(camera.position);
    else if (build) actBuild(build, camera.position);
    else { aim = computeAim(game, player, camera.position, dir); act(aim, dt); }
  }
  const laying = build?.kind === 'belt';
  if (!laying) beltTool.cancel();
  machines.belts.preview(laying ? beltTool.path : null, beltTool.ok);
  ports.update(game, build ? hint : null, aim?.machine ?? null);
  preview.visible = build !== null && !laying;
  range.visible = range.visible && preview.visible;
  const worked = game.machines.find((o) => o.id === player.blowing);
  if (player.blowing !== null) {
    blowTimer -= dt;
    if (blowTimer <= 0) {
      blowTimer = 0.28;
      if (worked && worked.kind !== 'mold') sound.work(); else sound.blow();
      const m = worked;
      if (m) effects.burst(m.x, 0.45, m.z, 3, 0xffffff, 0.8, 0.09, -1);
    }
  }
  hostSession?.update(dt, game.events);
  handleEvents();

  controls.endFrame();
  world.update(clock);
  tower.update(game, dt, clock, aim?.placeId ?? null, mode === 'menu' || (mode === 'play' && k.has('KeyB')));
  machines.update(game, dt, clock);
  machines.belts.update(game, camera.position, clock);
  players.update(game, player.id, (guest ?? hostSession)?.names ?? NO_NAMES, dt);
  birds.update(game, running || mode === 'menu' ? dt : 0);
  effects.update(dt);
  flights.update(dt);
  hands.update(player, dt, moving, player.clay / clayLimit(game), game.upgrades.bowl > 0, player.blowing !== null);
  if (!document.hidden) pipeline.render(world.scene, camera);
  if (!document.hidden) tower.afterRender();

  if (admin) applyAdmin(game, admin);
  ui.update(game, player, aim, build?.kind ?? null, laying ? beltTool : build && swapping ? { action: `${items[build.kind].name}: ${t.actions.build}`, info: t.info.hubSwap } : null);
  training.update(player);
  treadmill.update(game, player);
  ui.updatePops(dt, (x, y, z) => {
    tmp.set(x, y, z).project(camera);
    return tmp.z > 1 ? null : { x: (tmp.x * 0.5 + 0.5) * innerWidth, y: (-tmp.y * 0.5 + 0.5) * innerHeight };
  });

  if (running && (saveTimer += dt) > 10) { saveTimer = 0; save(); }
  if (debug) {
    frames.push(dt);
    if (frames.length > 60) frames.shift();
    const fps = frames.length / frames.reduce((a, b) => a + b, 0);
    ui.setFps(`${fps.toFixed(0)} FPS · ${(performance.now() - start).toFixed(1)} ms · ${renderer.info.render.calls} Aufrufe\nM: Geld · T: Tempo ×${speed} · L: Schicht füllen · G: Gold`);
  }
}
let eyeOffset = 0;

addEventListener('pagehide', () => { save(); stopHosting(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) save(); });
if (debug) Object.assign(window, { babel: { game, player, birds, controls, run, tick, fillLayer, setMode, renderer, ui, camera, reach: PLAYER.reach } });
if (guest) {
  // Die Maus darf erst nach einem Klick gefangen werden, deshalb zuerst das Menü
  setMode('pause');
} else if (sessionStorage.getItem(START_KEY)) {
  sessionStorage.removeItem(START_KEY);
  // Ton erlaubt der Browser erst nach dem ersten Klick
  addEventListener('pointerdown', () => sound.start(), { once: true });
  setMode('play');
} else setMode('menu');
if (joinError) ui.toast(t.coop.errors[joinError], true);
if (brokenSave) ui.toast(t.toast.saveBroken, true);
requestAnimationFrame(frame);
