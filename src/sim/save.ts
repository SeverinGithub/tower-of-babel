import { generateBlueprint, TOWER, towerDistance } from './blueprint';
import { canBuildAt, clayLimit, isFixed } from './commands';
import { emptyGame, newMachine, newPlayer, type Game, type Mold, type Machine, type Player, type Stats } from './state';
import { BENCH_SPOT, CLAY, TREADMILL_SPOT, type UpgradeKind } from '../data/balance';

export const SAVE_VERSION = 9;

interface SaveV9 {
  version: 9;
  seed: number; time: number; shekel: number;
  /** Fertige Schichten und die Blöcke der angefangenen. */
  layers: number; active: number[];
  players: Record<string, Player>;
  upgrades: Record<UpgradeKind, number>;
  machines: Machine[];
  nextId: number;
  star: Game['star'];
  stats: Stats;
  finishedAt: number | null;
}

export function serialize(g: Game): string {
  const { tower } = g;
  const start = tower.blueprint.layerStart[tower.activeLayer];
  const active: number[] = [];
  for (let i = 0; i < tower.layerSize(tower.activeLayer); i++) if (tower.placed[start + i]) active.push(i);
  const save: SaveV9 = {
    version: SAVE_VERSION, seed: g.seed, time: g.time, shekel: g.shekel,
    layers: tower.activeLayer, active, players: g.players, upgrades: g.upgrades,
    machines: g.machines, nextId: g.nextId, star: g.star, stats: g.stats, finishedAt: g.finishedAt,
  };
  return JSON.stringify(save);
}

/** Blöcke pro Schicht im runden Alpha-Turm, den Version 1 noch kannte. */
const ALPHA_LAYERS = [438, 410, 383, 358, 334, 312, 287, 266, 244, 224, 203, 186, 168, 153, 134, 120, 106, 92, 81, 69, 61, 51, 43, 35, 28, 22, 17, 12, 9, 6, 3, 2];

type OldSave = Omit<SaveV9, 'version'> & { version: number };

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

/** Version 7 → 8: Spieler haben trainiertes Tempo. */
function migrateV7(s: OldSave): OldSave {
  const { tempo, run } = newPlayer('');
  const players = Object.fromEntries(Object.entries(s.players).map(([id, p]) => [id, { ...p, tempo: { ...tempo }, run }]));
  return { ...s, version: 8, players };
}

/**
 * Version 5 → 6: Eine Hantelbank steht fest am Start. Version 6 → 7: Sie steht auf der anderen Seite.
 * Version 7 → 8: Daneben steht ein Laufband. Ist der Platz verbaut, kommt das Gerät auf den nächsten freien.
 */
function placeFixed(g: Game, kind: 'bench' | 'treadmill', spot: { x: number; z: number; rot: number }) {
  const old = g.machines.find((m) => m.kind === kind && isFixed(m));
  const id = old?.id ?? g.nextId++;
  g.machines = g.machines.filter((m) => m !== old);
  let { x, z } = spot;
  search: for (let r = 0; r <= 40; r++) {
    for (let i = 0; i < Math.max(1, r * 6); i++) {
      const a = (i / Math.max(1, r * 6)) * Math.PI * 2;
      const tx = spot.x + Math.cos(a) * r, tz = spot.z + Math.sin(a) * r;
      if (canBuildAt(g, kind, tx, tz)) { x = tx; z = tz; break search; }
    }
  }
  g.machines.push(newMachine(id, kind, x, z, spot.rot, 0));
}

/**
 * Version 8 → 9: Lehm zählt in Gramm, und eine Form macht nur noch einen Ziegel.
 * Aus jeder alten Form mit drei Fächern werden deshalb drei, die sich Preis und Inhalt teilen.
 */
function splitMolds(g: Game) {
  for (const p of Object.values(g.players)) p.clay = Math.min(clayLimit(g), p.clay * CLAY.perMold);
  for (const m of g.machines.filter((o): o is Mold => o.kind === 'mold')) {
    const { clay, bricks, paid } = m;
    const spots: [number, number][] = [[0, 2.4], [0, -2.4]];
    for (let r = 2; r <= 40; r++) {
      for (let i = 0; i < r * 6; i++) spots.push([Math.cos((i / (r * 6)) * Math.PI * 2) * r, Math.sin((i / (r * 6)) * Math.PI * 2) * r]);
    }
    const parts = [m];
    for (const [dx, dz] of spots) {
      if (parts.length === 3) break;
      const x = m.x + Math.cos(m.rot) * dx + Math.sin(m.rot) * dz, z = m.z - Math.sin(m.rot) * dx + Math.cos(m.rot) * dz;
      if (!canBuildAt(g, 'mold', x, z)) continue;
      const part = newMachine(g.nextId++, 'mold', x, z, m.rot, 0) as Mold;
      part.dry = m.dry;
      parts.push(part);
      g.machines.push(part);
    }
    parts.forEach((o, i) => {
      o.clay = i < clay ? CLAY.perMold : 0;
      o.bricks = i < bricks ? 1 : 0;
      o.paid = Math.floor(paid / 3) + (i < paid % 3 ? 1 : 0);
    });
  }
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
  const addsTreadmill = old.version === 7;
  if (addsTreadmill) old = migrateV7(old);
  const splitsMolds = old.version === 8;
  if (splitsMolds) old = { ...old, version: 9 };
  if (old.version !== SAVE_VERSION) throw new Error(`Unbekannte Version des Spielstands: ${old.version}`);
  const s = old as SaveV9;
  const g = emptyGame(s.seed);
  const { layerStart } = g.tower.blueprint;
  for (let id = 0; id < layerStart[s.layers]; id++) g.tower.place(id);
  for (const i of s.active) g.tower.place(layerStart[s.layers] + i);
  Object.assign(g, {
    time: s.time, shekel: s.shekel, players: s.players, upgrades: s.upgrades,
    machines: s.machines, nextId: s.nextId, star: s.star, stats: s.stats, finishedAt: s.finishedAt,
  });
  if (movesBench) placeFixed(g, 'bench', BENCH_SPOT);
  if (addsTreadmill) placeFixed(g, 'treadmill', TREADMILL_SPOT);
  if (splitsMolds) splitMolds(g);
  return g;
}
