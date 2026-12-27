import { generateBlueprint, TOWER, towerDistance } from './blueprint';
import { canBuildAt, clayLimit, isFixed } from './commands';
import { freeSpot, giveBack, regrid } from './regrid';
import { listKinds } from './stock';
import { emptyGame, newMachine, newPlayer, type Game, type Golem, type Mold, type Machine, type Player, type Station, type Stats } from './state';
import { xpForNext } from './training';
import { tempoXpForNext } from './treadmill';
import { BENCH_SPOT, CLAY, TREADMILL_SPOT, type UpgradeKind } from '../data/balance';
import { isStationKind } from '../data/buildings';
import { GRID } from '../data/grid';
import { nameFor, sortFor, STALL_SPOT } from '../data/stall';

export const SAVE_VERSION = 13;

interface SaveV13 {
  version: 13;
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
  const save: SaveV13 = {
    version: SAVE_VERSION, seed: g.seed, time: g.time, shekel: g.shekel,
    layers: tower.activeLayer, active, kinds: packKinds(tower.kinds), gold: g.gold, pep: g.pep, players: g.players, upgrades: g.upgrades,
    machines: g.machines, nextId: g.nextId, star: g.star, stats: g.stats, finishedAt: g.finishedAt,
  };
  return JSON.stringify(save);
}

/** Blöcke pro Schicht im runden Alpha-Turm, den Version 1 noch kannte. */
const ALPHA_LAYERS = [438, 410, 383, 358, 334, 312, 287, 266, 244, 224, 203, 186, 168, 153, 134, 120, 106, 92, 81, 69, 61, 51, 43, 35, 28, 22, 17, 12, 9, 6, 3, 2];

type OldSave = Omit<SaveV13, 'version'> & { version: number };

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

/** Stände ohne die vielen Gebäude: Was es noch nicht gab, startet leer. */
function addBuildings(s: OldSave): OldSave {
  const fresh = emptyGame(0);
  const players = Object.fromEntries(Object.entries(s.players).map(([id, p]) => [id, { ...newPlayer(id), ...p }]));
  const machines = s.machines.map((m) => (m.kind === 'belt' ? { ...m, wares: m.items.map(() => 0) } : m));
  return {
    ...s, players, machines, kinds: '', gold: 0, pep: fresh.pep,
    upgrades: { ...fresh.upgrades, ...s.upgrades }, stats: { ...fresh.stats, ...s.stats },
  };
}

/**
 * Version 8 mit den vielen Gebäuden: Deren Lehm zählte noch in Klumpen, das Tempo hieß `pace`,
 * und Laufbänder kamen aus dem Baumenü. Gekaufte bleiben stehen und lassen sich weiter abreißen.
 */
function convertBuildings(s: OldSave): OldSave {
  const players = Object.fromEntries(Object.entries(s.players).map(([id, p]) => {
    const { pace, ...rest } = p as Player & { pace: Player['tempo'] };
    const xp = Math.floor((pace.xp / xpForNext(pace.level)) * tempoXpForNext(pace.level));
    return [id, { ...rest, lift: null, tempo: { level: pace.level, xp }, run: null }];
  }));
  const machines = s.machines.map((m) => {
    // Noch nicht einrasten, das macht `regrid` für alle zusammen
    if (m.kind === 'treadmill') return { ...newMachine(m.id, 'treadmill', 0, 0, 0, Math.max(1, m.paid)), x: m.x, z: m.z, rot: m.rot };
    return isStationKind(m.kind) ? { ...m, clay: (m as Station).clay * CLAY.perMold } as Station : m;
  });
  return { ...s, players, machines };
}

/**
 * Version 5 → 6: Eine Hantelbank steht fest am Start. Version 6 → 7: Sie steht auf der anderen Seite.
 * Version 7 → 10: Daneben steht ein Laufband. Ist der Platz verbaut, kommt das Gerät auf den nächsten freien.
 */
function placeFixed(g: Game, kind: 'bench' | 'treadmill' | 'stall', spot: { x: number; z: number; rot: number }) {
  const old = g.machines.find((m) => m.kind === kind && isFixed(m));
  const id = old?.id ?? g.nextId++;
  g.machines = g.machines.filter((m) => m !== old);
  const { x, z } = freeSpot(g, kind, spot.x, spot.z, spot.rot) ?? spot;
  g.machines.push(newMachine(id, kind, x, z, spot.rot, 0));
}

/**
 * Nach Version 8: Lehm zählt in Gramm, und eine Form macht nur noch einen Ziegel.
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
      if (!canBuildAt(g, 'mold', x, z, m.rot)) continue;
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

/**
 * Version 11 → 12: Einige Gebäude gibt es nicht mehr, ihr voller Preis kommt zurück. Schaftis haben Werte,
 * und zwar überall den Durchschnitt, damit alte Fabriken gleich schnell weiterlaufen.
 */
function retire(s: OldSave) {
  let { shekel } = s;
  const loose: number[] = [], base = newMachine(0, 'golem', 0, 0, 0, 0) as Golem;
  const machines = s.machines.filter((m) => {
    if (m.kind in GRID) return true;
    const { paid, bricks, fine, out } = m as Station;
    shekel += paid;
    loose.push(...listKinds({ bricks, fine }, bricks), ...listKinds(out, out.bricks));
    return false;
  }).map((m) => (m.kind === 'golem' ? { ...m, stats: { ...base.stats }, job: null } : m));
  const has = (id: number | undefined) => machines.some((m) => m.id === id);
  const players = Object.fromEntries(Object.entries(s.players).map(([id, old]) => {
    const { outfit: _, ...p } = old as Player & { outfit?: number };
    return [id, { ...p, boost: { jar: p.boost.jar, hearth: p.boost.hearth }, ride: has(p.ride ?? undefined) ? p.ride : null, run: has(p.run?.machineId) ? p.run : null }];
  }));
  return { save: { ...s, version: 12, shekel, machines, players }, loose };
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
  // Version 8 und 9 entstanden doppelt: einmal mit den Gebäuden, einmal mit Laufband und Einzelformen.
  // Nur der Stand mit den Gebäuden kennt Ziegelarten.
  const { version } = old, hasBuildings = version === 8 && old.kinds !== undefined;
  const addsTreadmill = version === 7 || hasBuildings, splitsMolds = version === 7 || version === 8;
  if (version >= 7 && version <= 9) old = { ...(hasBuildings ? convertBuildings(old) : addBuildings(old)), version: 10 };
  const offGrid = old.version === 10; // braucht ebenfalls den fertigen Turm
  if (offGrid) old = { ...old, version: 11 };
  let loose: number[] = [];
  if (old.version === 11) ({ save: old, loose } = retire(old));
  // Version 12 → 13: Am Fluss steht der Schafti-Laden, und jeder Schafti hat Sorte und Namen
  const addsStall = old.version === 12;
  if (addsStall) old = { ...old, version: 13, machines: old.machines.map((m) => (m.kind === 'golem' ? { ...m, sort: sortFor(m.stats), name: nameFor(m.id) } : m)) };
  if (old.version !== SAVE_VERSION) throw new Error(`Unbekannte Version des Spielstands: ${old.version}`);
  const s = old as SaveV13;
  const g = emptyGame(s.seed);
  const { layerStart } = g.tower.blueprint, kinds = unpackKinds(s.kinds, g.tower.kinds.length);
  for (let id = 0; id < layerStart[s.layers]; id++) g.tower.place(id, kinds[id]);
  for (const i of s.active) g.tower.place(layerStart[s.layers] + i, kinds[layerStart[s.layers] + i]);
  Object.assign(g, {
    time: s.time, shekel: s.shekel, gold: s.gold, pep: s.pep, players: s.players, upgrades: s.upgrades,
    machines: s.machines, nextId: s.nextId, star: s.star, stats: s.stats, finishedAt: s.finishedAt,
  });
  if (offGrid) regrid(g);
  giveBack(g, loose);
  if (movesBench) placeFixed(g, 'bench', BENCH_SPOT);
  if (addsTreadmill) placeFixed(g, 'treadmill', TREADMILL_SPOT);
  if (splitsMolds) splitMolds(g);
  if (addsStall) placeFixed(g, 'stall', STALL_SPOT);
  return g;
}
