import { moveBelt } from '../sim/belts';
import { execute, type Command } from '../sim/commands';
import { deserialize } from '../sim/save';
import { launch } from '../sim/use';
import { newPlayer, type Game, type Golem, type Player } from '../sim/state';
import { PROTOCOL, unpackMachine, type GuestMessage, type HostMessage, type Link, type Position, type StateMessage } from './protocol';

const INTERVAL = 0.08;
/** Kommt so lange nichts mehr, ist der Host weg. */
const SILENCE = 12_000;

export type JoinError = 'version' | 'full' | 'lost' | 'missing' | 'network';
export class JoinFailed extends Error {
  constructor(readonly reason: JoinError) { super(reason); }
}

/** Spiegelt den Spielstand des Hosts. Nur die eigene Bewegung rechnet der Gast selbst. */
export class GuestSession {
  readonly names: Map<string, string>;
  readonly player: Player;
  private readonly targets = new Map<number, { x: number; z: number }>();
  private timer = 0;
  private lastHeard = Date.now();
  private readonly alive: ReturnType<typeof setInterval>;
  private ended = false;
  /** Seit wann der Gast glaubt zu trainieren. */
  private liftSince = 0;
  onEnd: () => void = () => {};

  private constructor(private readonly link: Link, readonly game: Game, id: string, names: [string, string][]) {
    this.player = game.players[id];
    this.names = new Map(names);
    link.onMessage = (raw) => this.receive(raw as HostMessage);
    link.onClose = () => this.end();
    // Läuft auch weiter, wenn der Tab im Hintergrund ist
    this.alive = setInterval(() => {
      if (Date.now() - this.lastHeard > SILENCE) this.end(); else this.send({ t: 'ping' });
    }, 2000);
  }

  static join(link: Link, name: string, timeout = 15_000) {
    return new Promise<GuestSession>((resolve, reject) => {
      const fail = (reason: JoinError) => { clearTimeout(timer); link.onClose = () => {}; link.close(); reject(new JoinFailed(reason)); };
      const timer = setTimeout(() => fail('network'), timeout);
      link.onClose = () => fail('lost');
      link.onMessage = (raw) => {
        const msg = raw as HostMessage;
        if (msg.t === 'refused') return fail(msg.reason);
        if (msg.t !== 'welcome') return;
        try {
          const session = new GuestSession(link, deserialize(msg.save), msg.id, msg.names);
          clearTimeout(timer);
          resolve(session);
        } catch (e) { console.error(e); fail('version'); }
      };
      link.send({ t: 'hello', protocol: PROTOCOL, name } satisfies GuestMessage);
    });
  }

  private send(msg: GuestMessage) { if (!this.ended) this.link.send(msg); }

  private position(): Position {
    const { x, y, z, yaw, pitch } = this.player;
    return [x, y, z, yaw, pitch];
  }

  /** Schickt den Befehl an den Host. Das Ergebnis kommt mit dem nächsten Stand zurück. */
  run(cmd: Command) {
    if (cmd.type === 'blow') this.player.blowing = cmd.machineId;
    // Das Training läuft sofort hier, sonst käme die Nadel der Verzögerung hinterher
    if (cmd.type === 'startTraining' || cmd.type === 'lift' || cmd.type === 'stride' || cmd.type === 'stopTraining') {
      if (!execute(this.game, cmd)) return false;
      if (cmd.type === 'startTraining') this.liftSince = Date.now();
    }
    // Fliegen rechnet jeder für sich, wie das Laufen
    if (cmd.type === 'use' && this.game.machines.some((m) => m.id === cmd.machineId && m.kind === 'flinger')) launch(this.game, this.player);
    this.send({ t: 'cmd', pos: this.position(), cmd });
    return true;
  }

  private receive(msg: HostMessage) {
    this.lastHeard = Date.now();
    if (msg.t === 'bye') this.end();
    else if (msg.t === 'state') this.apply(msg);
  }

  private apply(s: StateMessage) {
    const { game: g, player } = this;
    Object.assign(g, { time: s.time, shekel: s.shekel, gold: s.gold, pep: s.pep, upgrades: s.upgrades, star: s.star, stats: s.stats, finishedAt: s.finishedAt });
    g.recent = new Array<number>(s.rate).fill(s.time);

    const online = new Set<string>();
    for (const [id, name, [x, y, z, yaw, pitch], clay, bricks, training, lift, { tempo, run, fine, ...rest }] of s.players) {
      online.add(id);
      this.names.set(id, name);
      const p = (g.players[id] ??= newPlayer(id));
      Object.assign(p, { clay, bricks, fine, ...rest });
      if (p !== player) Object.assign(p, { x, y, z, yaw, pitch, training, lift, tempo, run });
      // Der Host hat abgelehnt, etwa weil jemand schneller auf dem Gerät war
      else if (Date.now() - this.liftSince > 1500) {
        if (!lift) player.lift = null;
        if (!run) player.run = null;
      }
      if (p === player && !player.lift) p.training = training;
      if (p === player && !player.run) p.tempo = tempo;
    }
    for (const id of Object.keys(g.players)) {
      if (online.has(id) || id === player.id) continue;
      delete g.players[id];
      this.names.delete(id);
    }

    for (const row of s.machines) {
      const m = unpackMachine(row), i = g.machines.findIndex((o) => o.id === m.id);
      const known = g.machines[i];
      if (m.kind === 'belt' && m.path.length === 0 && known?.kind === 'belt') m.path = known.path;
      if (m.kind === 'golem') {
        this.targets.set(m.id, { x: m.x, z: m.z });
        if (i >= 0) { m.x = g.machines[i].x; m.z = g.machines[i].z; }
      }
      // Was ich selbst schiebe, bewegt sich ohne Umweg über den Host
      if (i >= 0 && m.id === player.ride) Object.assign(m, { x: known.x, z: known.z, rot: known.rot });
      if (i >= 0) g.machines[i] = m; else g.machines.push(m);
    }
    if (s.gone.length) {
      g.machines = g.machines.filter((m) => !s.gone.includes(m.id));
      for (const id of s.gone) this.targets.delete(id);
    }
    for (const e of s.events) {
      if (e.type === 'place') {
        // Steht der Block schon im übergebenen Stand, ist nichts mehr zu tun
        if (g.tower.placed[e.blockId]) continue;
        g.tower.place(e.blockId, e.kind);
      }
      if (e.type === 'swap') g.tower.swap(e.blockId, e.kind);
      // Eigene Züge und Schritte sind hier schon gewertet
      if ((e.type === 'lift' || e.type === 'strengthUp' || e.type === 'stride' || e.type === 'tempoUp') && e.by === player.id) continue;
      g.events.push(e);
    }
  }

  /** Einmal pro Bild: Lehmlinge weich nachziehen, eigene Position melden. */
  update(dt: number) {
    const k = Math.min(1, dt * 11);
    for (const m of this.game.machines) {
      if (m.kind === 'belt') moveBelt(m, dt);
      const to = m.kind === 'golem' ? this.targets.get(m.id) : undefined;
      if (!to) continue;
      const golem = m as Golem;
      golem.x += (to.x - golem.x) * k;
      golem.z += (to.z - golem.z) * k;
    }
    this.timer += dt;
    if (this.timer < INTERVAL) return;
    this.timer = 0;
    this.send({ t: 'pos', pos: this.position() });
  }

  private end() {
    if (this.ended) return;
    this.leave();
    this.onEnd();
  }

  leave() {
    this.ended = true;
    clearInterval(this.alive);
    this.link.close();
  }
}
