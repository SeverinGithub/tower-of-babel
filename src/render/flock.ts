// Verhalten der Vögel: laufen, picken, erschrecken, im Schwarm kreisen, landen. Nur Dekoration, deshalb
// nicht in der Simulation: Nichts davon wird gespeichert oder übertragen, jeder Mitspieler sieht eigene Vögel.

/** Was Vögel verscheucht. Unter `fly` fliegen sie auf, etwas weiter weg trippeln sie nur davon. */
export interface Threat { x: number; z: number; fly: number; player: boolean }
export interface Obstacle { x: number; z: number; r: number }

export type BirdState = 'idle' | 'peck' | 'walk' | 'takeoff' | 'fly' | 'land';

export interface Bird {
  flock: number;
  state: BirdState;
  x: number; y: number; z: number;
  /** Blickrichtung: 0 schaut nach +z, wächst nach +x. */
  heading: number;
  speed: number; vy: number;
  timer: number;
  /** Wartezeit bis zum Auffliegen, damit nicht alle im selben Moment starten. */
  alarm: number | null;
  goalX: number; goalZ: number; hurry: boolean;
  /** Eigener Platz im Schwarm. */
  offX: number; offY: number; offZ: number;
  size: number;
  // Ab hier nur Haltung, für die Anzeige
  /** Zurückgelegte Schritte. */
  steps: number;
  /** Flügelschlag: Phase, Stärke und wie weit die Flügel geöffnet sind. */
  flap: number; amp: number; open: number;
  /** Zeit bis zum Wechsel zwischen Schlagen und Gleiten. */
  beat: number; gliding: boolean;
  /** Nase nach unten ist positiv. */
  pitch: number; roll: number;
  peck: number; look: number; lookGoal: number;
}

interface Flock {
  mode: 'ground' | 'air' | 'landing';
  x: number; z: number;
  timer: number;
  /** Kreisbahn, der alle in der Luft folgen. */
  cx: number; angle: number; radius: number; turn: 1 | -1; height: number;
}

/** Hier laufen und landen sie: zwischen Turm und Lehmufer. Dort ist der Boden überall flach. */
export const BIRD_AREA = { minX: -34, maxX: 34, minZ: -11, maxZ: 28.6 };
const ORBIT_Z = 9;
const STEP_LENGTH = 0.13;
const SPREAD = 3;
const WALK = 0.5, HURRY = 1.5, CRUISE = 8;

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const ease = (rate: number, dt: number) => 1 - Math.exp(-rate * dt);
const wrap = (a: number) => a - Math.PI * 2 * Math.round(a / (Math.PI * 2));

export class Flocks {
  readonly birds: Bird[] = [];
  private readonly flocks: Flock[] = [];
  private threats: readonly Threat[] = [];
  private obstacles: readonly Obstacle[] = [];
  /** Wird gerufen, wenn ein Vogel abhebt. */
  onTakeoff: (b: Bird) => void = () => {};

  constructor(flocks: number, perFlock: number, private readonly rnd: () => number = Math.random) {
    for (let f = 0; f < flocks; f++) {
      this.flocks.push({
        mode: 'ground', x: (f - (flocks - 1) / 2) * 17, z: 9 + (f % 2) * 7, timer: this.range(20, 60),
        cx: 0, angle: 0, radius: 20, turn: 1, height: 10,
      });
      for (let i = 0; i < perFlock; i++) {
        const b: Bird = {
          flock: f, state: 'idle', x: 0, y: 0, z: 0, heading: this.range(-3, 3), speed: 0, vy: 0,
          timer: this.range(0, 2), alarm: null, goalX: 0, goalZ: 0, hurry: false,
          offX: this.range(-2.6, 2.6), offY: this.range(-1.2, 1.2), offZ: this.range(-2.6, 2.6),
          size: this.range(0.92, 1.1),
          steps: 0, flap: this.range(0, 6), amp: 0, open: 0, beat: 0, gliding: false,
          pitch: 0, roll: 0, peck: 0, look: 0, lookGoal: 0,
        };
        const at = this.spotNear(b);
        b.x = at.x; b.z = at.z;
        this.birds.push(b);
      }
    }
  }

  update(dt: number, threats: readonly Threat[], obstacles: readonly Obstacle[]) {
    this.threats = threats;
    this.obstacles = obstacles;
    this.flocks.forEach((f, i) => this.updateFlock(f, i, dt));
    for (const b of this.birds) {
      if (b.alarm !== null && (b.alarm -= dt) <= 0) this.takeOff(b);
      if (b.state === 'takeoff' || b.state === 'fly' || b.state === 'land') this.updateAir(b, dt);
      else this.updateGround(b, dt);
    }
  }

  private range(a: number, b: number) { return a + (b - a) * this.rnd(); }

  private clear(x: number, z: number, margin: number) {
    const a = BIRD_AREA;
    if (x < a.minX || x > a.maxX || z < a.minZ || z > a.maxZ) return false;
    return !this.obstacles.some((o) => Math.hypot(o.x - x, o.z - z) < o.r + margin);
  }

  /** Freier Platz beim Schwarm, möglichst nicht auf einem anderen Vogel. */
  private spotNear(b: Bird) {
    const f = this.flocks[b.flock];
    for (let i = 0; i < 16; i++) {
      const a = this.range(0, Math.PI * 2), r = SPREAD * Math.sqrt(this.rnd());
      const x = f.x + Math.cos(a) * r, z = f.z + Math.sin(a) * r;
      if (!this.clear(x, z, 0.35)) continue;
      const taken = this.birds.some((o) => o !== b && o.flock === b.flock
        && Math.hypot((o.state === 'land' ? o.goalX : o.x) - x, (o.state === 'land' ? o.goalZ : o.z) - z) < 0.6);
      if (!taken || i > 11) return { x, z };
    }
    return { x: f.x, z: f.z };
  }

  /** Neuer Landeplatz: frei, weg von allem Beunruhigenden, aber gern in Sichtweite eines Spielers. */
  private findHome(f: Flock) {
    const a = BIRD_AREA, players = this.threats.filter((t) => t.player);
    let best: { x: number; z: number } | null = null, bestScore = Infinity;
    for (let i = 0, found = 0; i < 40 && found < 5; i++) {
      const x = this.range(a.minX + 4, a.maxX - 4), z = this.range(a.minZ + 3, a.maxZ - 3);
      if (!this.clear(x, z, 1.6)) continue;
      if (this.threats.some((t) => Math.hypot(t.x - x, t.z - z) < (t.player ? 9.5 : 5))) continue;
      if (this.flocks.some((o) => o !== f && Math.hypot(o.x - x, o.z - z) < 8)) continue;
      found++;
      const near = Math.min(...players.map((p) => Math.hypot(p.x - x, p.z - z)));
      const score = players.length ? Math.abs(near - 14) : 0;
      if (score < bestScore) { bestScore = score; best = { x, z }; }
    }
    return best;
  }

  private updateFlock(f: Flock, index: number, dt: number) {
    f.timer -= dt;
    if (f.mode === 'ground') {
      // Ab und zu ziehen sie von selbst weiter
      if (f.timer <= 0) this.scatter(f, index, 1.2);
      return;
    }
    f.angle += f.turn * (CRUISE / f.radius) * dt;
    const members = this.birds.filter((b) => b.flock === index);
    if (f.mode === 'air' && f.timer <= 0) {
      const home = members.every((b) => b.state === 'fly') ? this.findHome(f) : null;
      if (!home) { f.timer = 1.5; return; }
      f.x = home.x; f.z = home.z;
      f.mode = 'landing';
      for (const b of members) {
        const at = this.spotNear(b);
        b.goalX = at.x; b.goalZ = at.z;
        b.state = 'land';
      }
    } else if (f.mode === 'landing') {
      // Kommt jemand dem Landeplatz zu nahe, noch eine Runde drehen
      if (this.threats.some((t) => Math.hypot(t.x - f.x, t.z - f.z) < t.fly + 1.5)) this.scatter(f, index, 0.3);
      else if (members.every((b) => b.state !== 'land')) { f.mode = 'ground'; f.timer = this.range(30, 80); }
    }
  }

  /** Der ganze Schwarm fliegt auf, jeder mit eigener Schrecksekunde bis `delay`. */
  private scatter(f: Flock, index: number, delay: number) {
    if (f.mode !== 'air') {
      f.mode = 'air';
      f.timer = this.range(8, 16);
      f.cx = clamp(f.x * 0.5 + this.range(-8, 8), -16, 16);
      f.radius = this.range(14, 19);
      f.height = this.range(9, 16);
      f.turn = this.rnd() < 0.5 ? 1 : -1;
      f.angle = Math.atan2(f.z - ORBIT_Z, f.x - f.cx) + f.turn * 0.6;
    }
    for (const b of this.birds) {
      if (b.flock !== index) continue;
      if (b.state === 'land') b.state = 'fly';
      else if (b.state !== 'fly' && b.state !== 'takeoff') b.alarm = Math.min(b.alarm ?? Infinity, this.range(0.05, delay));
    }
  }

  private takeOff(b: Bird) {
    b.alarm = null;
    if (b.state === 'takeoff' || b.state === 'fly' || b.state === 'land') return;
    const t = this.nearestThreat(b);
    // Weg von der Gefahr, sonst einfach geradeaus
    const away = t && t.d < 8 ? Math.atan2(b.x - t.x, b.z - t.z) + this.range(-0.5, 0.5) : b.heading;
    b.goalX = b.x + Math.sin(away) * 5;
    b.goalZ = b.z + Math.cos(away) * 5;
    b.state = 'takeoff';
    b.timer = 0;
    b.flap = Math.PI / 2;
    this.onTakeoff(b);
  }

  private nearestThreat(b: Bird) {
    let best: (Threat & { d: number }) | null = null;
    for (const t of this.threats) {
      const d = Math.hypot(t.x - b.x, t.z - b.z);
      if (!best || d - t.fly < best.d - best.fly) best = { ...t, d };
    }
    return best;
  }

  private updateGround(b: Bird, dt: number) {
    const f = this.flocks[b.flock], t = this.nearestThreat(b);
    if ((t && t.d < t.fly) || !this.clear(b.x, b.z, 0)) {
      if (b.alarm === null) { this.scatter(f, b.flock, 0.55); b.alarm = 0.03; }
    } else if (t && t.d < t.fly * 1.8 && !b.hurry) {
      const away = Math.atan2(b.x - t.x, b.z - t.z) + this.range(-0.6, 0.6);
      this.walkTo(b, b.x + Math.sin(away) * 1.8, b.z + Math.cos(away) * 1.8, true);
    }

    b.timer -= dt;
    let speed = 0;
    if (b.state === 'walk') {
      const dx = b.goalX - b.x, dz = b.goalZ - b.z, d = Math.hypot(dx, dz);
      const off = wrap(Math.atan2(dx, dz) - b.heading);
      b.heading += clamp(off, -1, 1) * Math.min(1, (b.hurry ? 9 : 5) * dt);
      // Erst drehen, dann loslaufen
      speed = (b.hurry ? HURRY : WALK) * clamp(1.3 - Math.abs(off), 0.15, 1);
      if (d < 0.12 || b.timer <= 0) this.rest(b);
    } else if (b.timer <= 0) this.decide(b);

    b.speed += (speed - b.speed) * ease(10, dt);
    if (b.speed > 0.01) {
      const nx = b.x + Math.sin(b.heading) * b.speed * dt, nz = b.z + Math.cos(b.heading) * b.speed * dt;
      const crowded = this.birds.some((o) => o !== b && o.y < 0.3 && Math.hypot(o.x - nx, o.z - nz) < 0.38
        && Math.hypot(o.x - nx, o.z - nz) < Math.hypot(o.x - b.x, o.z - b.z));
      if (this.clear(nx, nz, 0.12) && !crowded) {
        b.x = nx; b.z = nz;
        b.steps += (b.speed * dt) / STEP_LENGTH;
      } else { b.speed = 0; if (b.state === 'walk') this.rest(b); }
    }

    // Beim Picken geht der Kopf mehrmals kurz hintereinander nach unten
    const down = b.state === 'peck' ? clamp(Math.sin(b.timer * 9) * 1.6 + 0.5, 0.25, 1) : 0;
    b.peck += (down - b.peck) * ease(18, dt);
    // Vögel drehen den Kopf ruckartig
    b.look += (b.lookGoal - b.look) * ease(22, dt);
    b.pitch += (0 - b.pitch) * ease(12, dt);
    b.roll += (0 - b.roll) * ease(12, dt);
    b.open += (0 - b.open) * ease(9, dt);
    b.amp += (0 - b.amp) * ease(12, dt);
    b.flap += dt * 30 * b.amp;
  }

  private walkTo(b: Bird, x: number, z: number, hurry: boolean) {
    b.state = 'walk';
    b.goalX = x; b.goalZ = z;
    b.hurry = hurry;
    b.timer = hurry ? 1.6 : 6;
    b.lookGoal = 0;
  }

  private rest(b: Bird) {
    b.state = 'idle';
    b.hurry = false;
    b.timer = this.range(0.3, 1.2);
  }

  private decide(b: Bird) {
    b.hurry = false;
    b.lookGoal = 0;
    const r = this.rnd();
    if (r < 0.4) { b.state = 'peck'; b.timer = this.range(0.8, 2.6); return; }
    if (r < 0.75) { const at = this.spotNear(b); this.walkTo(b, at.x, at.z, false); return; }
    b.state = 'idle';
    b.timer = this.range(0.4, 1.5);
    b.lookGoal = this.range(-1.2, 1.2);
  }

  private updateAir(b: Bird, dt: number) {
    const f = this.flocks[b.flock];
    b.timer += dt;
    b.peck += (0 - b.peck) * ease(18, dt);
    b.look += (0 - b.look) * ease(10, dt);

    let tx = b.goalX, tz = b.goalZ, speed: number, climb: number, turn = 2.2, beating = true, pitch: number;
    if (b.state === 'takeoff') {
      // Absprung und steiler Steigflug mit kräftigen Schlägen
      speed = 5.5; climb = 3.6; turn = 5; pitch = -0.65;
      if (b.timer > 0.9) b.state = 'fly';
    } else if (b.state === 'fly') {
      const c = Math.cos(f.angle), s = Math.sin(f.angle);
      tx = f.cx + c * f.radius + b.offX;
      tz = ORBIT_Z + s * f.radius + b.offZ;
      speed = clamp(Math.hypot(tx - b.x, tz - b.z) * 1.2, 5.5, 11);
      climb = clamp((f.height + b.offY - b.y) * 0.9, -2.5, 3);
      // Im Steigflug wird geschlagen, sonst wechseln Schlagen und Gleiten
      if ((b.beat -= dt) <= 0) { b.gliding = !b.gliding; b.beat = b.gliding ? this.range(0.5, 1.6) : this.range(0.6, 1.8); }
      beating = !b.gliding || climb > 1;
      pitch = -climb * 0.1;
    } else {
      const d = Math.hypot(tx - b.x, tz - b.z);
      speed = clamp(d * 0.95, 0.5, CRUISE);
      climb = clamp((Math.max(0, d - 0.35) * 0.42 - b.y) * 2.2, -3.2, 1.5);
      turn = d < 6 ? 5 : 2.6;
      // Weit weg gleiten, zum Schluss aufrichten und mit schnellen Schlägen bremsen
      const flare = clamp(1 - d / 4.5, 0, 1);
      beating = flare > 0.05 || climb > 0;
      pitch = 0.12 - flare * 0.95;
      if (d < 0.4 && b.y < 0.08) { this.touchDown(b); return; }
    }

    const off = wrap(Math.atan2(tx - b.x, tz - b.z) - b.heading);
    const rate = clamp(off * 3, -turn, turn);
    b.heading += rate * dt;
    b.speed += clamp(speed - b.speed, -9 * dt, 7 * dt);
    b.vy += (climb - b.vy) * ease(b.state === 'takeoff' ? 9 : 4, dt);
    b.x += Math.sin(b.heading) * b.speed * dt;
    b.z += Math.cos(b.heading) * b.speed * dt;
    b.y = Math.max(0, b.y + b.vy * dt);

    b.pitch += (pitch - b.pitch) * ease(6, dt);
    // In die Kurve legen, je schneller desto stärker
    b.roll += (-rate * clamp(b.speed / CRUISE, 0, 1) * 0.42 - b.roll) * ease(5, dt);
    b.open += (1 - b.open) * ease(16, dt);
    const strong = b.state !== 'fly';
    b.amp += ((beating ? (strong ? 1 : 0.72) : 0) - b.amp) * ease(9, dt);
    b.flap += dt * Math.PI * 2 * (strong ? 7.5 : 5) * (0.25 + 0.75 * b.amp);
  }

  private touchDown(b: Bird) {
    b.y = 0;
    b.vy = 0;
    b.speed = Math.min(b.speed, 0.5);
    b.state = 'idle';
    b.timer = this.range(0.5, 1.5);
    b.hurry = false;
  }
}
