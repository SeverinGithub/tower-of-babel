import { BLOCK_HEIGHT, pointToTurn, ringSize, type Block, type Blueprint } from './blueprint';

/** Welche Blöcke stehen, dazu schnelle Höhen- und Kollisionsabfragen. */
export class Tower {
  readonly placed: Uint8Array;
  count = 0;
  activeLayer = 0;
  activeCount = 0;
  private readonly lookup: Int32Array;
  private readonly ringOffset: number[] = [];
  private readonly columns: number;
  private readonly tops: Uint8Array;

  constructor(readonly blueprint: Blueprint) {
    this.placed = new Uint8Array(blueprint.blocks.length);
    let columns = 0;
    for (let ring = 0; ring < Math.ceil(blueprint.params.baseRadius); ring++) {
      this.ringOffset.push(columns);
      columns += ringSize(ring);
    }
    this.columns = columns;
    this.tops = new Uint8Array(columns);
    this.lookup = new Int32Array(columns * blueprint.layers).fill(-1);
    for (const b of blueprint.blocks) {
      this.lookup[b.layer * columns + this.ringOffset[b.ring] + b.slot] = b.id;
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
  place(id: number): boolean {
    const b = this.blueprint.blocks[id];
    this.placed[id] = 1;
    this.count++;
    this.activeCount++;
    const col = this.ringOffset[b.ring] + b.slot;
    this.tops[col] = Math.max(this.tops[col], b.layer + 1);
    if (this.activeCount < this.layerSize(this.activeLayer)) return false;
    this.activeLayer++;
    this.activeCount = 0;
    return true;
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
    const ring = Math.floor(Math.hypot(x, z));
    if (ring >= this.ringOffset.length) return -1;
    const n = ringSize(ring);
    return this.ringOffset[ring] + Math.min(n - 1, Math.floor(pointToTurn(x, z) * n));
  }

  /** Höhe der obersten gesetzten Fläche. */
  surface(x: number, z: number) {
    const col = this.column(x, z);
    return col < 0 ? 0 : this.tops[col] * BLOCK_HEIGHT;
  }

  private solid(col: number, layer: number) {
    if (layer < 0 || layer >= this.blueprint.layers) return false;
    const id = this.lookup[layer * this.columns + col];
    return id >= 0 && this.placed[id] === 1;
  }

  /** Höchster Boden, der von `feet` aus mit einer Stufe erreichbar ist. */
  ground(x: number, z: number, feet: number, stepUp: number) {
    const col = this.column(x, z);
    if (col < 0) return 0;
    let layer = Math.min(this.tops[col], Math.floor((feet + stepUp) / BLOCK_HEIGHT + 1e-6));
    while (layer > 0 && !this.solid(col, layer - 1)) layer--;
    return layer * BLOCK_HEIGHT;
  }

  /** Steht zwischen `from` und `to` (Höhe) ein Block im Weg? */
  blocked(x: number, z: number, from: number, to: number) {
    const col = this.column(x, z);
    if (col < 0) return false;
    const last = Math.min(this.tops[col] - 1, Math.floor((to - 1e-6) / BLOCK_HEIGHT));
    for (let l = Math.max(0, Math.floor(from / BLOCK_HEIGHT + 1e-6)); l <= last; l++) {
      if (this.solid(col, l)) return true;
    }
    return false;
  }
}
