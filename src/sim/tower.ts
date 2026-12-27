import { BLOCK_HEIGHT, BLOCK_SIZE, type Block, type Blueprint } from './blueprint';
import { stairAt } from './stairs';

/** Welche Blöcke stehen, dazu schnelle Höhen- und Kollisionsabfragen. */
export class Tower {
  readonly placed: Uint8Array;
  /** Ziegelart jedes gesetzten Blocks und wie oft es jede gibt. */
  readonly kinds: Uint8Array;
  readonly tally = new Array<number>(8).fill(0);
  count = 0;
  activeLayer = 0;
  activeCount = 0;
  private readonly lookup: Int32Array;
  private readonly columns: number;
  private readonly tops: Uint8Array;

  constructor(readonly blueprint: Blueprint) {
    this.placed = new Uint8Array(blueprint.blocks.length);
    this.kinds = new Uint8Array(blueprint.blocks.length);
    const columns = blueprint.grid ** 2;
    this.columns = columns;
    this.tops = new Uint8Array(columns);
    this.lookup = new Int32Array(columns * blueprint.layers).fill(-1);
    for (const b of blueprint.blocks) {
      this.lookup[b.layer * columns + b.slot] = b.id;
    }
  }

  get finished() { return this.activeLayer >= this.blueprint.layers; }

  layerSize(layer: number) {
    const s = this.blueprint.layerStart;
    return layer < this.blueprint.layers ? s[layer + 1] - s[layer] : 0;
  }

  canPlace(id: number) {
    const b = this.blueprint.blocks[id];
    return !!b && b.layer === this.activeLayer && !this.placed[id];
  }

  /** Setzt den Block. Gibt true zurück, wenn damit die Schicht fertig ist. */
  place(id: number, kind = 0): boolean {
    const b = this.blueprint.blocks[id];
    this.placed[id] = 1;
    this.kinds[id] = kind;
    this.tally[kind]++;
    this.count++;
    this.activeCount++;
    this.tops[b.slot] = Math.max(this.tops[b.slot], b.layer + 1);
    if (this.activeCount < this.layerSize(this.activeLayer)) return false;
    this.activeLayer++;
    this.activeCount = 0;
    return true;
  }

  /** Tauscht einen gesetzten Block gegen eine andere Ziegelart. */
  swap(id: number, kind: number) {
    this.tally[this.kinds[id]]--;
    this.tally[kind]++;
    this.kinds[id] = kind;
  }

  /** Gesetzter Block an diesem Punkt im Raum. */
  blockAt(x: number, y: number, z: number): Block | null {
    const col = this.column(x, z), layer = Math.floor(y / BLOCK_HEIGHT);
    return col >= 0 && this.solid(col, layer) ? this.blueprint.blocks[this.lookup[layer * this.columns + col]] : null;
  }

  /** Nächster freier Platz der aktiven Schicht. */
  nearestFree(x: number, z: number, maxDist = Infinity, skip?: (id: number) => boolean): Block | null {
    if (this.finished) return null;
    const { layerStart, blocks } = this.blueprint;
    let best: Block | null = null;
    let bestD = maxDist * maxDist;
    for (let id = layerStart[this.activeLayer]; id < layerStart[this.activeLayer + 1]; id++) {
      if (this.placed[id] || skip?.(id)) continue;
      const b = blocks[id];
      const d = (b.x - x) ** 2 + (b.z - z) ** 2;
      if (d <= bestD) { bestD = d; best = b; }
    }
    return best;
  }

  private column(x: number, z: number) {
    const { grid, params } = this.blueprint, half = (grid - 1) / 2;
    const i = Math.round(x / BLOCK_SIZE + half), j = Math.round((z - params.z) / BLOCK_SIZE + half);
    return i < 0 || j < 0 || i >= grid || j >= grid ? -1 : j * grid + i;
  }

  /** Steht hier ein Teil des Turms oder kommt noch einer hin? `margin` gilt nach allen Seiten. */
  footprint(x: number, z: number, margin: number) {
    return [-margin, margin].some((dx) => [-margin, margin].some((dz) => {
      const col = this.column(x + dx, z + dz);
      return col >= 0 && this.lookup[col] >= 0;
    }));
  }

  private stair(x: number, z: number, max?: number) {
    return stairAt(this.blueprint.params, this.activeLayer, x, z, max);
  }

  /** Höhe der obersten Fläche, Treppe eingeschlossen. */
  surface(x: number, z: number) {
    const col = this.column(x, z);
    return Math.max(col < 0 ? 0 : this.tops[col] * BLOCK_HEIGHT, this.stair(x, z));
  }

  private solid(col: number, layer: number) {
    if (layer < 0 || layer >= this.blueprint.layers) return false;
    const id = this.lookup[layer * this.columns + col];
    return id >= 0 && this.placed[id] === 1;
  }

  /** Höchster Boden, der von `feet` aus mit einer Stufe erreichbar ist. */
  ground(x: number, z: number, feet: number, stepUp: number) {
    const col = this.column(x, z), stair = this.stair(x, z, feet + stepUp);
    if (col < 0) return stair;
    let layer = Math.min(this.tops[col], Math.floor((feet + stepUp) / BLOCK_HEIGHT + 1e-6));
    while (layer > 0 && !this.solid(col, layer - 1)) layer--;
    return Math.max(layer * BLOCK_HEIGHT, stair);
  }

  /** Steht zwischen `from` und `to` (Höhe) ein Block im Weg? */
  blocked(x: number, z: number, from: number, to: number) {
    const stair = this.stair(x, z);
    if (stair > from && stair - 1.5 * BLOCK_HEIGHT < to) return true;
    const col = this.column(x, z);
    if (col < 0) return false;
    const last = Math.min(this.tops[col] - 1, Math.floor((to - 1e-6) / BLOCK_HEIGHT));
    for (let l = Math.max(0, Math.floor(from / BLOCK_HEIGHT + 1e-6)); l <= last; l++) {
      if (this.solid(col, l)) return true;
    }
    return false;
  }
}
