// Turmform: hoher Stufenturm aus geraden Quadern in einem quadratischen Raster. Die
// Terrasse läuft als durchgehende Spiralrampe nach oben, eine Stufe ist nie höher als ein Block.

export const BLOCK_HEIGHT = 2.5;
export const BLOCK_SIZE = 3;
const TAU = Math.PI * 2;

export interface TowerParams {
  /** Mitte des Turms auf der z-Achse. Der Fluss liegt bei +z. */
  z: number;
  baseRadius: number;
  terraceWidth: number;
  layersPerTurn: number;
  turns: number;
}

export const TOWER: TowerParams = { z: -92, baseRadius: 54, terraceWidth: 6, layersPerTurn: 9, turns: 7 };

/** Block in Schicht `layer` auf Rasterplatz `slot`. */
export interface Block {
  id: number;
  layer: number;
  slot: number;
  x: number;
  z: number;
}

export interface Blueprint {
  params: TowerParams;
  layers: number;
  /** Rasterplätze pro Seite. */
  grid: number;
  blocks: Block[];
  /** Erster Block jeder Schicht, am Ende zusätzlich die Gesamtzahl. */
  layerStart: number[];
}

/** Umdrehung 0 liegt zum Fluss hin (+z), damit die Rampe am Arbeitsplatz beginnt. */
export const turnToAngle = (turn: number) => turn * TAU + Math.PI / 2;

/** Winkel um die Turmmitte, `dx` und `dz` relativ zu ihr. */
export function pointToTurn(dx: number, dz: number) {
  const t = (Math.atan2(dz, dx) - Math.PI / 2) / TAU;
  return t - Math.floor(t);
}

export const towerDistance = (p: TowerParams, x: number, z: number) => Math.hypot(x, z - p.z);

/** Abstand der Rampenmitte von der Turmmitte nach `s` Umdrehungen. */
export const rampRadius = (p: TowerParams, s: number) =>
  Math.max(0, p.baseRadius - p.terraceWidth * (s + 0.5));

/** Punkt auf der Mitte der Spiralrampe nach `s` Umdrehungen. */
export function rampPoint(p: TowerParams, s: number) {
  const r = rampRadius(p, s), a = turnToAngle(s);
  return { x: Math.cos(a) * r, z: Math.sin(a) * r + p.z };
}

export function generateBlueprint(params: TowerParams): Blueprint {
  const { baseRadius, terraceWidth, layersPerTurn, turns } = params;
  const layers = layersPerTurn * turns;
  const half = Math.ceil(baseRadius / BLOCK_SIZE), grid = 2 * half + 1;
  const blocks: Block[] = [];
  const layerStart: number[] = [];
  for (let layer = 0; layer < layers; layer++) {
    layerStart.push(blocks.length);
    for (let slot = 0; slot < grid * grid; slot++) {
      const dx = (slot % grid - half) * BLOCK_SIZE, dz = (Math.floor(slot / grid) - half) * BLOCK_SIZE;
      const r = Math.hypot(dx, dz), turn = pointToTurn(dx, dz);
      const level = (layer + 0.5) / layersPerTurn - turn;
      const terrace = Math.max(0, Math.floor(level) + 1);
      if (r > BLOCK_SIZE && r > baseRadius - terraceWidth * (terrace + turn)) continue;
      blocks.push({ id: blocks.length, layer, slot, x: dx, z: dz + params.z });
    }
  }
  layerStart.push(blocks.length);
  return { params, layers, grid, blocks, layerStart };
}
