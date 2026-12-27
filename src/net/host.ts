import { execute } from '../sim/commands';
import { serialize } from '../sim/save';
import { newPlayer, type Game, type GameEvent } from '../sim/state';
import {
  cleanName, MAX_PLAYERS, packMachine, parseCommand, parsePosition, playerExtra, PROTOCOL,
  type HostMessage, type Link, type Position, type StateMessage,
} from './protocol';

const INTERVAL = 0.1;
/** So lange darf ein Gast schweigen, bevor er als weg gilt. */
const SILENCE = 20;

interface Guest { id: string; link: Link; silent: number }

/** Nimmt Gäste auf, führt ihre Befehle aus und verschickt den Spielstand. */
export class HostSession {
  readonly names = new Map<string, string>();
  private readonly guests = new Map<string, Guest>();
  private readonly sent = new Map<number, string>();
  private readonly sentPaths = new Map<number, number>();
  private events: GameEvent[] = [];
  private timer = 0;
  private dirty = false;
  private nextPlayer = 2;
  onJoin: (name: string) => void = () => {};
  onLeave: (name: string) => void = () => {};

  constructor(private readonly game: Game, ownId: string, name: string) {
    this.names.set(ownId, cleanName(name));
  }

  get guestCount() { return this.guests.size; }

  accept(link: Link) {
    let guest: Guest | null = null;
    link.onMessage = (raw) => {
      if (typeof raw !== 'object' || raw === null) return;
      const msg = raw as Record<string, unknown>;
      if (!guest) { if (msg.t === 'hello') guest = this.join(link, msg); return; }
      if (!this.guests.has(guest.id)) return;
      guest.silent = 0;
      if (msg.t !== 'pos' && msg.t !== 'cmd') return;
      const pos = parsePosition(msg.pos), player = this.game.players[guest.id];
      if (!pos) return;
      [player.x, player.y, player.z, player.yaw, player.pitch] = pos;
      if (msg.t !== 'cmd') return;
      const cmd = parseCommand(msg.cmd, guest.id);
      if (cmd) { execute(this.game, cmd); this.dirty = true; }
    };
    link.onClose = () => { if (guest) this.drop(guest); };
  }

  private join(link: Link, hello: Record<string, unknown>): Guest | null {
    const refuse = (reason: 'version' | 'full') => { link.send({ t: 'refused', reason } satisfies HostMessage); return null; };
    if (hello.protocol !== PROTOCOL) return refuse('version');
    if (this.guests.size + 1 >= MAX_PLAYERS) return refuse('full');
    // Erst alle anderen auf denselben Stand bringen, dann passt die Liste der Änderungen für alle
    this.broadcast();
    const id = `p${this.nextPlayer++}`, name = cleanName(hello.name);
    this.game.players[id] = newPlayer(id);
    this.names.set(id, name);
    const guest: Guest = { id, link, silent: 0 };
    this.guests.set(id, guest);
    link.send({ t: 'welcome', id, save: serialize(this.game), names: [...this.names] } satisfies HostMessage);
    this.dirty = true;
    this.onJoin(name);
    return guest;
  }

  private drop(guest: Guest) {
    if (!this.guests.delete(guest.id)) return;
    const name = this.names.get(guest.id)!;
    this.names.delete(guest.id);
    delete this.game.players[guest.id];
    guest.link.close();
    this.dirty = true;
    this.onLeave(name);
  }

  /** Einmal pro Bild, nachdem die Simulation gelaufen ist. `events` sind die neuen Ereignisse. */
  update(dt: number, events: readonly GameEvent[]) {
    if (this.guests.size === 0) return;
    this.events.push(...events);
    for (const g of [...this.guests.values()]) if ((g.silent += dt) > SILENCE) this.drop(g);
    this.timer += dt;
    if (this.timer >= INTERVAL || this.dirty) this.broadcast();
  }

  private broadcast() {
    const { game: g, sent } = this;
    this.timer = 0;
    this.dirty = false;
    const machines: StateMessage['machines'] = [], alive = new Set<number>();
    for (const m of g.machines) {
      alive.add(m.id);
      // Auf Bändern fährt ständig etwas. Das rechnet der Gast selbst, nur Zu- und Abgänge gehen übers Netz.
      if (m.kind === 'belt' && sent.get(m.id) === String(m.rev)) continue;
      const row = packMachine(m), key = m.kind === 'belt' ? String(m.rev) : JSON.stringify(row);
      if (sent.get(m.id) === key) continue;
      sent.set(m.id, key);
      if (m.kind === 'belt') {
        if (this.sentPaths.get(m.id) === m.pathRev) row[6] = '';
        this.sentPaths.set(m.id, m.pathRev);
      }
      machines.push(row);
    }
    const gone = [...sent.keys()].filter((id) => !alive.has(id));
    for (const id of gone) { sent.delete(id); this.sentPaths.delete(id); }
    const msg: StateMessage = {
      t: 'state', time: g.time, shekel: g.shekel, gold: g.gold, pep: g.pep, upgrades: g.upgrades, star: g.star, stats: g.stats,
      finishedAt: g.finishedAt, rate: g.recent.length, machines, gone, events: this.events,
      players: Object.values(g.players).map((p) =>
        [p.id, this.names.get(p.id) ?? '', [p.x, p.y, p.z, p.yaw, p.pitch] as Position, p.clay, p.bricks, p.training, p.lift, playerExtra(p)]),
    };
    this.events = [];
    for (const guest of this.guests.values()) guest.link.send(msg);
  }

  close() {
    for (const g of [...this.guests.values()]) {
      g.link.send({ t: 'bye' } satisfies HostMessage);
      this.guests.delete(g.id);
      this.names.delete(g.id);
      delete this.game.players[g.id];
      // Kurz warten, damit der Abschied noch ankommt
      setTimeout(() => g.link.close(), 300);
    }
  }
}
