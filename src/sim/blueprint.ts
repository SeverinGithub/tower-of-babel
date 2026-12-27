// Turmform: runder Stufenturm aus konzentrischen Blockringen. Die Terrasse läuft als
// durchgehende Spiralrampe nach oben, eine Stufe ist nie höher als ein Block.

export const BLOCK_HEIGHT = 0.6;
const TAU = Math.PI * 2;

export interface TowerParams {
  baseRadius: number;
  terraceWidth: number;
  layersPerTurn: number;
  turns: number;
}

export const TOWERS = {
  alpha: { baseRadius: 14, terraceWidth: 3, layersPerTurn: 8, turns: 4 },
  gross: { baseRadius: 28, terraceWidth: 3.25, layersPerTurn: 8, turns: 8 },
} satisfies Record<string, TowerParams>;

/** Block in Schicht `layer`, Ring `ring` (0 = Mitte), Platz `slot` von ringSize(ring). */
export interface Block {
  id: number;
  layer: number;
  ring: number;
  slot: number;
  x: number;
  z: number;
  angle: number;
}

export interface Blueprint {
  params: TowerParams;
  layers: number;
  blocks: Block[];
  /** Erster Block jeder Schicht, am Ende zusätzlich die Gesamtzahl. */
  layerStart: number[];
}

export const ringSize = (ring: number) => (ring === 0 ? 1 : Math.round(TAU * ring));

/** Umdrehung 0 liegt zum Fluss hin (+z), damit die Rampe am Arbeitsplatz beginnt. */
export const turnToAngle = (turn: number) => turn * TAU + Math.PI / 2;

export function pointToTurn(x: number, z: number) {
  const t = (Math.atan2(z, x) - Math.PI / 2) / TAU;
  return t - Math.floor(t);
}

/** Punkt auf der Mitte der Spiralrampe nach `s` Umdrehungen. */
export function rampPoint(p: TowerParams, s: number) {
  const r = Math.max(0, p.baseRadius - p.terraceWidth * (s + 0.5));
  const a = turnToAngle(s);
  return { x: Math.cos(a) * r, z: Math.sin(a) * r };
}

export function generateBlueprint(params: TowerParams): Blueprint {
  const { baseRadius, terraceWidth, layersPerTurn, turns } = params;
  const layers = layersPerTurn * turns;
  const blocks: Block[] = [];
  const layerStart: number[] = [];
  for (let layer = 0; layer < layers; layer++) {
    layerStart.push(blocks.length);
    for (let ring = 0; ring < Math.ceil(baseRadius); ring++) {
      const n = ringSize(ring);
      for (let slot = 0; slot < n; slot++) {
        const turn = (slot + 0.5) / n;
        const level = (layer + 0.5) / layersPerTurn - turn;
        const terrace = Math.max(0, Math.floor(level) + 1);
        const radius = baseRadius - terraceWidth * (terrace + turn);
        if (ring > 0 && ring + 0.5 > radius) continue;

        // Bogenfenster: Nischen in der sichtbaren Außenwand
        const isOuter = ring + 1.5 > radius;
        const aboveRamp = (level - Math.floor(level)) * layersPerTurn;
        if (isOuter && ring > 2 && aboveRamp >= 2 && aboveRamp < 5 && slot % 5 === 2) continue;

        const angle = turnToAngle(turn);
        const r = ring === 0 ? 0 : ring + 0.5;
        blocks.push({
          id: blocks.length, layer, ring, slot, angle,
          x: Math.cos(angle) * r, z: Math.sin(angle) * r,
        });
      }
    }
  }
  layerStart.push(blocks.length);
  return { params, layers, blocks, layerStart };
}
