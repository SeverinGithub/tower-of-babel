import { describe, expect, it } from 'vitest';
import { STATION_KINDS } from '../src/data/buildings';
import { bodyGeometry } from '../src/render/basic-models';
import { SURFACES } from '../src/render/shapes';
import { stationModel, stationMover } from '../src/render/station-models';

const BASIC = ['mold', 'fan', 'crate', 'hopper', 'golem', 'bench', 'treadmill', 'belt', 'stall'] as const;
const all = [
  ...BASIC.map((k) => [k, bodyGeometry(k)] as const),
  ...STATION_KINDS.flatMap((k) => { const m = stationMover(k); return [[k, stationModel(k)] as const, ...(m ? [[`${k} (beweglich)`, m.geo] as const] : [])]; }),
];

describe('Modelle', () => {
  it('bringen alles mit, was das Comic-Material braucht', () => {
    for (const [name, geo] of all) {
      for (const a of ['position', 'normal', 'uv', 'color', 'aLayer']) {
        expect(geo.attributes[a], `${name} ${a}`).toBeDefined();
        expect((geo.attributes[a].array as Float32Array).every(Number.isFinite), `${name} ${a}`).toBe(true);
      }
      expect((geo.attributes.aLayer.array as Float32Array).every((l) => Number.isInteger(l) && l >= 0 && l < SURFACES.length), name).toBe(true);
    }
  });

  it('bleiben klein genug für 60 FPS', () => {
    for (const [name, geo] of all) expect(geo.attributes.position.count / 3, name).toBeLessThan(10000);
    // Bis zu 200 Schaftis und 4.000 Bandfelder stehen gleichzeitig da
    expect(bodyGeometry('golem').attributes.position.count / 3).toBeLessThan(5000);
    expect(bodyGeometry('belt').attributes.position.count / 3).toBeLessThan(400);
  });
});
