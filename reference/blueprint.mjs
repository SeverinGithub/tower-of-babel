// Referenz für die Turmform. Start: node reference/blueprint.mjs
// Runder Stufenturm aus konzentrischen Blockringen. Die Terrasse läuft als
// durchgehende Spiralrampe nach oben, eine Stufe ist nie höher als ein Block.
//
// Ein Block: Schicht y, Ring j (0 = Mitte), Index i von n Blöcken im Ring.
// Position:  Winkel = (i + 0.5) / n * 2π, Radius = j + 0.5 (Ring 0: Radius 0),
//            Höhe = (y + 0.5) * BLOCK_HEIGHT

export const BLOCK_HEIGHT = 0.6; // Meter; Breite und Tiefe sind rund 1 m

export const TOWERS = {
  alpha: { baseRadius: 14, terraceWidth: 3, layersPerTurn: 8, turns: 4 },
  gross: { baseRadius: 28, terraceWidth: 3.25, layersPerTurn: 8, turns: 8 },
};

export function generateBlueprint({ baseRadius, terraceWidth, layersPerTurn, turns }) {
  const blocks = [];
  for (let y = 0; y < layersPerTurn * turns; y++) {
    for (let j = 0; j < Math.ceil(baseRadius); j++) {
      const n = j === 0 ? 1 : Math.round(2 * Math.PI * j);
      for (let i = 0; i < n; i++) {
        const turn = (i + 0.5) / n; // Winkel als Anteil einer Umdrehung
        const level = (y + 0.5) / layersPerTurn - turn;
        const terrace = Math.max(0, Math.floor(level) + 1);
        const radius = baseRadius - terraceWidth * (terrace + turn);
        if (j > 0 && j + 0.5 > radius) continue;

        // Bogenfenster: Nischen in der sichtbaren Außenwand
        const isOuter = j + 1.5 > radius;
        const aboveRamp = (level - Math.floor(level)) * layersPerTurn;
        if (isOuter && j > 2 && aboveRamp >= 2 && aboveRamp < 5 && i % 5 === 2) continue;

        blocks.push({ y, j, i, n });
      }
    }
  }
  return blocks; // bereits nach Schichten sortiert
}

if (process.argv[1]?.endsWith('blueprint.mjs')) {
  for (const [name, params] of Object.entries(TOWERS)) {
    const layers = params.layersPerTurn * params.turns;
    console.log(name, generateBlueprint(params).length, 'Blöcke,', layers, 'Schichten');
  }
}
