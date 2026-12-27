import { generateBlueprint, TOWER, towerDistance } from './blueprint';
import { canBuildAt, isFixed } from './commands';
import { emptyGame, newMachine, newPlayer, type Game, type Machine, type Player, type Stats } from './state';
import { BENCH_SPOT, type UpgradeKind } from '../data/balance';

export const SAVE_VERSION = 8;

interface SaveV8 {
  version: 8;
  seed: number; time: number; shekel: number;
  /** Fertige Schichten und die Blöcke der angefangenen. */
  layers: number; active: number[];
  /** Ziegelarten der gesetzten Blöcke als „Art×Anzahl“, damit 23.034 Blöcke klein bleiben. */
  kinds: string;
  gold: number;
  pep: Game['pep'];
  players: Record<string, Player>;
  upgrades: Record<UpgradeKind, number>;
  machines: Machine[];
  nextId: number;
  star: Game['star'];
  stats: Stats;
  finishedAt: number | null;
}

export function packKinds(kinds: Uint8Array) {
  const runs: string[] = [];
  let last = kinds.length;
  while (last > 0 && kinds[last - 1] === 0) last--;
  for (let i = 0; i < last;) {
    let n = 1;
    while (i + n < last && kinds[i + n] === kinds[i]) n++;
    runs.push(`${kinds[i]}x${n}`);
    i += n;
  }
  return runs.join(' ');
}
function unpackKinds(text: string, length: number) {
  const kinds = new Uint8Array(length);
  let at = 0;
  for (const run of text ? text.split(' ') : []) {
    const [k, n] = run.split('x').map(Number);
    kinds.fill(k, at, at + n);
    at += n;
  }
  return kinds;
}

export function serialize(g: Game): string {
  const { tower } = g;
  const start = tower.blueprint.layerStart[tower.activeLayer];
  const active: number[] = [];
  for (let i = 0; i < tower.layerSize(tower.activeLayer); i++) if (tower.placed[start + i]) active.push(i);
  const save: SaveV8 = {
    version: SAVE_VERSION, seed: g.seed, time: g.time, shekel: g.shekel,
    layers: tower.activeLayer, active, kinds: packKinds(tower.kinds), gold: g.gold, pep: g.pep, players: g.players, upgrades: g.upgrades,
    machines: g.machines, nextId: g.nextId, star: g.star, stats: g.stats, finishedAt: g.finishedAt,
  };
  return JSON.stringify(save);
}

/** Blöcke pro Schicht im runden Alpha-Turm, den Version 1 noch kannte. */
const ALPHA_LAYERS = [438, 410, 383, 358, 334, 312, 287, 266, 244, 224, 203, 186, 168, 153, 134, 120, 106, 92, 81, 69, 61, 51, 43, 35, 28, 22, 17, 12, 9, 6, 3, 2];

type OldSave = Omit<SaveV8, 'version'> & { version: number };

/** Version 1 → 2: neuer Turm, in dem schon gleich viele Blöcke stehen. */
function migrateV1(s: OldSave): OldSave {
  const { layerStart } = generateBlueprint(TOWER);
  const placed = ALPHA_LAYERS.slice(0, s.layers).reduce((a, b) => a + b, 0) + s.active.length;
  let layers = 0;
  while (layerStart[layers + 1] <= placed) layers++;
  const active = Array.from({ length: placed - layerStart[layers] }, (_, i) => i);
  return { ...s, version: 2, layers, active, star: null, finishedAt: null };
}

/** Version 2 → 3: Der Turm steht woanders. Wer unterwegs war, beginnt wieder am Fluss. */
function migrateV2(s: OldSave): OldSave {
  const start = newPlayer('');
  const players = Object.fromEntries(Object.entries(s.players).map(([id, p]) =>
    [id, { ...p, x: start.x, y: start.y, z: start.z, vy: 0, grounded: true }]));
  let { shekel } = s;
  const machines = s.machines.filter((m) => {
    if (m.kind === 'golem') { Object.assign(m, { x: 0, z: start.z, phase: 'fetch', target: null, ramp: 0, timer: 0 }); return true; }
    // Wo jetzt der Turm steht, wird die Maschine zum vollen Preis erstattet
    if (towerDistance(TOWER, m.x, m.z) > TOWER.baseRadius + 3) return true;
    shekel += m.paid;
    return false;
  });
  return { ...s, version: 3, players, machines, shekel };
}

/** Version 3 → 4: Spieler haben trainierte Kraft. */
function migrateV3(s: OldSave): OldSave {
  const { training, lift } = newPlayer('');
  const players = Object.fromEntries(Object.entries(s.players).map(([id, p]) => [id, { ...p, training: { ...training }, lift }]));
  return { ...s, version: 4, players };
}

/** Version 7 → 8: Ziegelarten, Gold und viele neue Gebäude. Was es noch nicht gab, startet leer. */
function migrateV7(s: OldSave): OldSave {
  const fresh = emptyGame(0);
  const players = Object.fromEntries(Object.entries(s.players).map(([id, p]) => [id, { ...newPlayer(id), ...p }]));
  const machines = s.machines.map((m) => (m.kind === 'belt' ? { ...m, wares: m.items.map(() => 0) } : m));
  return {
    ...s, version: 8, players, machines, kinds: '', gold: 0, pep: fresh.pep,
    upgrades: { ...fresh.upgrades, ...s.upgrades }, stats: { ...fresh.stats, ...s.stats },
  };
}

/**
 * Version 5 → 6: Eine Hantelbank steht fest am Start. Version 6 → 7: Sie steht auf der anderen Seite.
 * Ist ihr Platz verbaut, kommt sie auf den nächsten freien.
 */
function placeBench(g: Game) {
  const id = g.machines.find(isFixed)?.id ?? g.nextId++;
  g.machines = g.machines.filter((m) => !isFixed(m));
  let { x, z } = BENCH_SPOT;
  search: for (let r = 0; r <= 40; r++) {
    for (let i = 0; i < Math.max(1, r * 6); i++) {
      const a = (i / Math.max(1, r * 6)) * Math.PI * 2;
      const tx = BENCH_SPOT.x + Math.cos(a) * r, tz = BENCH_SPOT.z + Math.sin(a) * r;
      if (canBuildAt(g, 'bench', tx, tz)) { x = tx; z = tz; break search; }
    }
  }
  g.machines.push(newMachine(id, 'bench', x, z, BENCH_SPOT.rot, 0));
}

/** Lädt einen Spielstand und hebt ältere Versionen an. */
export function deserialize(text: string): Game {
  let old = JSON.parse(text) as OldSave;
  if (old.version === 1) old = migrateV1(old);
  if (old.version === 2) old = migrateV2(old);
  if (old.version === 3) old = migrateV3(old);
  if (old.version === 4) old = { ...old, version: 5 }; // Bänder sind neu, sonst bleibt alles gleich
  const movesBench = old.version === 5 || old.version === 6; // braucht den fertigen Turm, deshalb erst unten
  if (movesBench) old = { ...old, version: 7 };
  if (old.version === 7) old = migrateV7(old);
  if (old.version !== SAVE_VERSION) throw new Error(`Unbekannte Version des Spielstands: ${old.version}`);
  const s = old as SaveV8;
  const g = emptyGame(s.seed);
  const { layerStart } = g.tower.blueprint, kinds = unpackKinds(s.kinds, g.tower.kinds.length);
  for (let id = 0; id < layerStart[s.layers]; id++) g.tower.place(id, kinds[id]);
  for (const i of s.active) g.tower.place(layerStart[s.layers] + i, kinds[layerStart[s.layers] + i]);
  Object.assign(g, {
    time: s.time, shekel: s.shekel, gold: s.gold, pep: s.pep, players: s.players, upgrades: s.upgrades,
    machines: s.machines, nextId: s.nextId, star: s.star, stats: s.stats, finishedAt: s.finishedAt,
  });
  if (movesBench) placeBench(g);
  return g;
}
