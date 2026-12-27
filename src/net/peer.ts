// Direkte Verbindung zwischen zwei Browsern über WebRTC. Der öffentliche PeerJS-Dienst
// vermittelt nur den Aufbau, danach laufen die Spieldaten direkt.
import type { DataConnection, Peer } from 'peerjs';
import { JoinFailed } from './guest';
import type { Link } from './protocol';

const PREFIX = 'babelturm-';
/** Ohne leicht verwechselbare Zeichen. */
const LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const CODE_LENGTH = 6;
const OPTIONS = { reliable: true, serialization: 'binary' } as const;

const randomCode = () => [...crypto.getRandomValues(new Uint8Array(CODE_LENGTH))].map((b) => LETTERS[b % LETTERS.length]).join('');
export const cleanCode = (text: string) => text.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, CODE_LENGTH);
export const isCode = (text: string) => text.length === CODE_LENGTH;

function toLink(c: DataConnection): Link {
  const link: Link = {
    send(msg) { if (c.open) void c.send(msg); },
    close() { c.close(); },
    onMessage: () => {},
    onClose: () => {},
  };
  c.on('data', (d) => link.onMessage(d));
  c.on('close', () => link.onClose());
  c.on('error', () => link.onClose());
  return link;
}

/** Öffnet ein Spiel und liefert den Code zum Beitreten. */
export async function openRoom(onGuest: (link: Link) => void): Promise<{ code: string; close(): void }> {
  const { Peer } = await import('peerjs');
  const attempt = (tries: number) => new Promise<{ code: string; close(): void }>((resolve, reject) => {
    const code = randomCode(), peer: Peer = new Peer(PREFIX + code);
    let open = false, closed = false;
    const timer = setTimeout(() => { peer.destroy(); reject(new JoinFailed('network')); }, 15_000);
    peer.on('open', () => {
      if (open) return;
      open = true;
      clearTimeout(timer);
      resolve({ code, close() { closed = true; setTimeout(() => peer.destroy(), 500); } });
    });
    peer.on('connection', (c) => { const link = toLink(c); c.on('open', () => onGuest(link)); });
    // Bricht nur die Vermittlung ab, spielen verbundene Gäste weiter
    peer.on('disconnected', () => { if (open && !closed) setTimeout(() => { if (!closed && !peer.destroyed && peer.disconnected) peer.reconnect(); }, 2000); });
    peer.on('error', (e) => {
      if (open) return;
      clearTimeout(timer);
      peer.destroy();
      if (e.type === 'unavailable-id' && tries > 0) attempt(tries - 1).then(resolve, reject);
      else reject(new JoinFailed('network'));
    });
  });
  return attempt(3);
}

export async function connectTo(code: string): Promise<Link> {
  const { Peer } = await import('peerjs');
  return new Promise((resolve, reject) => {
    const peer: Peer = new Peer();
    let done = false;
    const fail = (reason: 'missing' | 'network') => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      peer.destroy();
      reject(new JoinFailed(reason));
    };
    const timer = setTimeout(() => fail('network'), 20_000);
    peer.on('error', (e) => fail(e.type === 'peer-unavailable' ? 'missing' : 'network'));
    peer.on('open', () => {
      if (done) return;
      const c = peer.connect(PREFIX + code, OPTIONS), link = toLink(c);
      const close = link.close;
      link.close = () => { close(); setTimeout(() => peer.destroy(), 500); };
      c.on('open', () => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        resolve(link);
      });
      c.on('error', () => fail('network'));
    });
  });
}
