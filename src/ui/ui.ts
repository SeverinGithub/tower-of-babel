import './style.css';
import { portInfo } from './port-info';
import { blockValue, type ItemKind, type MachineKind } from '../data/balance';
import { adminSheet, type AdminCallbacks } from './admin';
import type { AdminOptions } from '../admin';
import { ad, items, num, st, t, weight } from '../i18n/de';
import { goldLimit } from '../sim/stations';
import { BLOCK_HEIGHT } from '../sim/blueprint';
import { carryLimit, clayLimit, price } from '../sim/commands';
import type { Game, Player } from '../sim/state';
import type { Aim } from '../input/aim';
import { cleanCode, isCode } from '../net/peer';
import { ShopMenu } from './shop';

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', html = '') => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html) e.innerHTML = html;
  return e;
};

/** Münzstapel, von unten nach oben gezeichnet. */
const COINS = `<svg viewBox="0 0 34 34" aria-hidden="true" stroke="#3b2515" stroke-width="1.6">${[[17, 24], [15.5, 18], [18, 12]].map(([x, y]) =>
  `<path d="M${x - 12} ${y}v4a12 5 0 0 0 24 0v-4z" fill="#c08d35"/><ellipse cx="${x}" cy="${y}" rx="12" ry="5" fill="#f0c964"/>`).join('')}<ellipse cx="18" cy="12" rx="4.5" ry="1.8" fill="#c08d35"/></svg>`;


export interface UiCallbacks {
  play(): void;
  buy(kind: ItemKind): void;
  closeShop(): void;
  volume(v: number): void;
  look(v: number): void;
  restart(): void;
  mainMenu(): void;
  playerName(name: string): void;
  host(): Promise<void>;
  stopHosting(): void;
  join(code: string): void;
  leave(): void;
}

/** Stand des gemeinsamen Spiels für das Menü. */
export interface CoopInfo {
  role: 'solo' | 'host' | 'guest';
  name: string;
  code: string;
  /** Nur gesetzt, wenn andere diese Adresse auch erreichen. */
  link: string | null;
  players: string[];
}

/** Was Haupt- und Pausenmenü anzeigen. */
export interface MenuInfo { main: boolean; hasSave: boolean; volume: number; look: number; coop: () => CoopInfo; world?: { text: string; go: () => void } }

const duration = (seconds: number) => {
  const min = Math.floor(seconds / 60);
  return min >= 60 ? `${Math.floor(min / 60)} h ${min % 60} min` : `${min} min`;
};

export class Ui {
  private readonly root = document.getElementById('ui')!;
  private readonly hud = el('div');
  private readonly top = el('div', 'top',
    '<div class="panel"><b></b> <span></span><div class="bar"><i></i></div></div><small></small><div class="bar thin"><i></i></div>');
  private readonly money = el('div', 'panel money', `${COINS}<b></b>`);
  private readonly rate = el('div', 'panel rate');
  private readonly gold = el('div', 'panel gold');
  private readonly carry = el('div', 'panel carry');
  private readonly cross = el('div', 'cross');
  private readonly prompt = el('div', 'prompt', '<div></div><small></small><div class="bar"><i></i></div>');
  private readonly hint = el('div', 'hint');
  private readonly toasts = el('div', 'toasts');
  private readonly fps = el('div', 'panel fps');
  private readonly pops: { e: HTMLElement; x: number; y: number; z: number; t: number }[] = [];
  private overlay: HTMLElement | null = null;
  private shop: ShopMenu | null = null;
  private readonly recent: ItemKind[] = [];
  /** Kleine Bilder der Gebäude, erst beim ersten Öffnen des Baumenüs gezeichnet. */
  icons: () => Map<string, string> = () => new Map();
  private lastMoney = -1;
  /** In der Admin-Welt steht statt der Summe ein Unendlich-Zeichen. */
  endless = false;
  /** Unterseite im Menü offen: zurück zur ersten Seite. */
  private backToMenu: (() => void) | null = null;
  /** Zeichnet die offene Koop-Seite neu, wenn jemand kommt oder geht. */
  private redrawCoop: (() => void) | null = null;

  constructor(private readonly cb: UiCallbacks) {
    this.toasts.setAttribute('role', 'status');
    this.fps.hidden = true;
    this.hud.append(this.top, this.money, this.rate, this.gold, this.carry, this.cross, this.prompt, this.hint, this.fps,
      el('div', 'panel menukey', `<kbd>Q</kbd> ${t.shop}`));
    this.root.append(this.hud, this.toasts);
    for (let i = 0; i < 24; i++) {
      const e = el('div', 'pop');
      e.hidden = true;
      this.hud.append(e);
      this.pops.push({ e, x: 0, y: 0, z: 0, t: 1 });
    }
  }

  private set(e: Element, text: string) { if (e.textContent !== text) e.textContent = text; }

  update(g: Game, p: Player, aim: Aim | null, buildMode: MachineKind | null, tool: { action: string; info: string } | null = null) {
    const { tower } = g;
    const total = tower.blueprint.blocks.length, size = tower.layerSize(tower.activeLayer);
    const bars = this.top.querySelectorAll<HTMLElement>('i');
    this.set(this.top.querySelector('b')!, `${num(tower.count)} / ${num(total)} ${t.blocks}`);
    this.set(this.top.querySelector('span')!, `· ${Math.floor((tower.count / total) * 100)} %`);
    bars[0].style.width = `${(tower.count / total) * 100}%`;
    this.set(this.top.querySelector('small')!, tower.finished
      ? t.layerDone(tower.blueprint.layers, tower.blueprint.layers * BLOCK_HEIGHT)
      : t.layer(tower.activeLayer + 1, tower.blueprint.layers, tower.activeCount, size, blockValue(tower.activeLayer), tower.activeLayer * BLOCK_HEIGHT));
    bars[1].style.width = `${size ? (tower.activeCount / size) * 100 : 100}%`;
    if (this.endless) { this.lastMoney = -1; this.set(this.money.querySelector('b')!, '∞'); }
    else if (g.shekel !== this.lastMoney) {
      if (g.shekel > this.lastMoney && this.lastMoney >= 0 && !this.money.classList.contains('pulse')) {
        this.money.classList.add('pulse');
        setTimeout(() => this.money.classList.remove('pulse'), 190);
      }
      this.lastMoney = g.shekel;
      this.set(this.money.querySelector('b')!, num(g.shekel));
    }
    this.set(this.rate, `${g.recent.length} ${t.perMinute}`);
    this.gold.hidden = g.gold === 0 && !g.machines.some((m) => m.kind === 'sieve' || m.kind === 'cradle' || m.kind === 'coffer' || m.kind === 'crucible');
    this.set(this.gold, st.gold(num(g.gold), num(goldLimit(g))));
    this.set(this.carry, p.bricks > 0 || p.clay === 0
      ? `${t.carrying}: ${p.bricks} / ${carryLimit(g, p)}` : `${t.clay}: ${weight(p.clay)} / ${weight(clayLimit(g))}`);

    const [action, info, bar] = [...this.prompt.children] as HTMLElement[];
    this.set(action, tool ? tool.action : buildMode ? `${items[buildMode].name}: ${t.actions.build}` : aim?.action ?? '');
    this.set(info, tool ? tool.info : buildMode ? portInfo(buildMode) : aim?.info ?? '');
    bar.hidden = buildMode !== null || aim?.progress == null;
    (bar.firstChild as HTMLElement).style.width = `${(aim?.progress ?? 0) * 100}%`;
    this.cross.classList.toggle('on', !!aim?.command || !!aim?.canBlow);

    const hint = this.currentHint(g, p);
    this.hint.hidden = !hint || buildMode !== null || p.lift !== null || p.run !== null;
    if (hint) this.set(this.hint, hint);
    this.shop?.refresh(g);
  }

  private currentHint(g: Game, p: Player) {
    const s = g.stats;
    const ready = g.machines.some((m) => m.kind === 'mold' && m.bricks > 0);
    if (s.placedByHand === 0) {
      if (p.bricks > 0) return t.hints.place;
      if (ready) return t.hints.take;
      if (s.filled > 0) return t.hints.blow;
      if (p.clay >= clayLimit(g)) return t.hints.fill;
      return t.hints.scoop;
    }
    return s.bought === 0 && g.shekel >= price(g, 'mold')! ? t.hints.buy : null;
  }

  toast(text: string, bad = false) {
    while (this.toasts.children.length > 2) this.toasts.firstChild!.remove();
    const e = el('div', bad ? 'toast bad' : 'toast');
    e.textContent = text;
    e.addEventListener('animationend', () => e.remove());
    this.toasts.append(e);
  }

  /** Münzzahl, die an einer Stelle der Welt aufsteigt. */
  pop(text: string, x: number, y: number, z: number, big = false) {
    const p = this.pops.reduce((a, b) => (b.t > a.t ? b : a));
    Object.assign(p, { x, y, z, t: 0 });
    p.e.textContent = text;
    p.e.style.fontSize = big ? '40px' : '20px';
  }

  updatePops(dt: number, project: (x: number, y: number, z: number) => { x: number; y: number } | null) {
    for (const p of this.pops) {
      if (p.t >= 1) { p.e.hidden = true; continue; }
      p.t = Math.min(1, p.t + dt / 0.9);
      const s = project(p.x, p.y + p.t * 0.9, p.z);
      p.e.hidden = !s;
      if (!s) continue;
      p.e.style.transform = `translate(${s.x}px, ${s.y}px) translate(-50%, -50%)`;
      p.e.style.opacity = String(Math.min(1, (1 - p.t) * 2.5));
    }
  }

  setFps(text: string) { this.fps.hidden = false; this.fps.textContent = text; }
  setHud(visible: boolean) { this.hud.hidden = !visible; }

  close() { this.overlay?.remove(); this.overlay = null; this.shop = null; this.backToMenu = null; this.redrawCoop = null; }

  private open(sheet: HTMLElement) {
    this.close();
    this.overlay = el('div', 'overlay');
    this.overlay.append(sheet);
    this.root.append(this.overlay);
  }

  private button(text: string, onclick: () => void, cls = 'quiet') {
    const e = el('button', cls);
    e.textContent = text;
    e.onclick = onclick;
    return e;
  }

  private slider(text: string, value: number, min: number, max: number, change: (v: number) => void) {
    const label = el('label', '', `<span>${text}</span>`), range = el('input');
    // Erst die Grenzen, dann der Wert, sonst rundet der Browser ihn weg
    Object.assign(range, { type: 'range', min: String(min), max: String(max), step: '0.05' });
    range.value = String(value);
    range.oninput = () => change(Number(range.value));
    label.append(range);
    return label;
  }

  /** Hauptmenü und Pause teilen sich Einstellungen und Steuerung. */
  showMenu(g: Game, info: MenuInfo) {
    this.toasts.replaceChildren();
    const root = () => {
      const { tower } = g, { layers } = tower.blueprint;
      const sheet = this.menuSheet(info, info.main ? t.title : t.paused);
      const status = t.progress(Math.min(tower.activeLayer + 1, layers), layers, num(tower.count), duration(g.time));
      sheet.classList.toggle('free', info.main);
      sheet.append(el('p', '', info.main && !info.hasSave ? t.subtitle : status));
      const nav = el('nav');
      if (info.hasSave || !info.main) nav.append(this.button(t.resume, () => this.cb.play(), 'big'));
      if (info.main) {
        const fresh = this.button(t.newGame, () => {
          if (!info.hasSave) return this.cb.play();
          if (fresh.classList.contains('sure')) return this.cb.restart();
          fresh.classList.add('sure');
          fresh.textContent = t.newGameSure;
        }, info.hasSave ? 'quiet' : 'big');
        nav.append(fresh);
      }
      nav.append(this.button(t.coop.title, coop), this.button(t.settings, settings), this.button(t.controls, keys));
      if (info.coop().role === 'guest') nav.append(this.button(t.coop.leave, () => this.cb.leave()));
      else if (!info.main) nav.append(this.button(t.mainMenu, () => this.cb.mainMenu()));
      if (info.main && info.world) nav.append(this.button(info.world.text, info.world.go));
      sheet.append(nav);
      nav.querySelector('button')!.focus();
    };
    const sub = (title: string, content: HTMLElement) => {
      const sheet = this.menuSheet(info, title);
      const back = this.button(t.back, root);
      sheet.append(content, back);
      this.backToMenu = root;
      back.focus();
    };
    const coop = () => { sub(t.coop.title, this.coopPage(info.coop(), coop)); this.redrawCoop = coop; };
    const settings = () => {
      const box = el('div', 'settings');
      box.append(
        this.slider(t.volume, info.volume, 0, 1, (v) => { info.volume = v; this.cb.volume(v); }),
        this.slider(t.look, info.look, 0.3, 2.5, (v) => { info.look = v; this.cb.look(v); }),
      );
      sub(t.settings, box);
    };
    const keys = () => sub(t.controls, el('div', 'keys', t.keys.map(([k, v]) => `<kbd>${k}</kbd><span>${v}</span>`).join('')));
    root();
  }

  private coopPage(info: CoopInfo, redraw: () => void) {
    const c = t.coop, box = el('div', 'coop');
    const text = (s: string, cls = '') => { const p = el('p', cls); p.textContent = s; return p; };
    const field = (label: string, value: string, max: number) => {
      const wrap = el('label', '', `<span>${label}</span>`), input = el('input');
      Object.assign(input, { type: 'text', value, maxLength: max, autocomplete: 'off', spellcheck: false });
      wrap.append(input);
      return { wrap, input };
    };
    if (info.role !== 'solo') {
      const list = el('ul');
      for (const name of info.players) { const li = el('li'); li.textContent = name; list.append(li); }
      if (info.role === 'host') {
        const code = el('output', 'code');
        code.textContent = info.code;
        const copy = (label: string, value: string) => {
          const b = this.button(label, () => void navigator.clipboard.writeText(value).then(() => { b.textContent = c.copied; }, () => {}));
          return b;
        };
        const row = el('div', 'row');
        row.append(copy(c.copy, info.code));
        if (info.link) row.append(copy(c.copyLink, info.link));
        box.append(text(c.code), code, row);
      } else box.append(text(c.guestSave));
      box.append(el('h2', '', c.players), list);
      if (info.role === 'host') {
        const stop = this.button(c.stop, () => {
          if (info.players.length > 1 && !stop.classList.contains('sure')) {
            stop.classList.add('sure');
            stop.textContent = c.stopSure;
            return;
          }
          this.cb.stopHosting();
          redraw();
        });
        box.append(stop);
      }
      return box;
    }
    const name = field(c.name, info.name, 16);
    name.input.placeholder = c.namePlaceholder;
    name.input.oninput = () => this.cb.playerName(name.input.value);
    const error = text('', 'error');
    error.setAttribute('role', 'alert');
    const host = this.button(c.host, () => {
      host.disabled = true;
      host.textContent = c.opening;
      error.textContent = '';
      this.cb.host().then(() => { if (box.isConnected) redraw(); }, () => {
        host.disabled = false;
        host.textContent = c.host;
        error.textContent = c.errors.network;
      });
    }, 'big');
    const form = el('form', 'row'), code = field(c.codeLabel, '', 12);
    const join = this.button(c.join, () => {});
    join.disabled = true;
    code.input.oninput = () => { code.input.value = cleanCode(code.input.value); join.disabled = !isCode(code.input.value); };
    form.onsubmit = (e) => { e.preventDefault(); if (isCode(code.input.value)) this.cb.join(code.input.value); };
    form.append(code.wrap, join);
    box.append(name.wrap, host, text(c.hostInfo, 'small'), form, error);
    return box;
  }

  /** Jemand ist gekommen oder gegangen. */
  coopChanged() { this.redrawCoop?.(); }

  showConnecting(code: string, cancel: () => void) {
    this.setHud(false);
    const sheet = el('div', 'sheet menu');
    const h = el('h1');
    h.textContent = t.coop.connecting(code);
    sheet.append(h, this.button(t.coop.cancel, cancel));
    this.open(sheet);
  }

  private menuSheet(info: MenuInfo, title: string) {
    const sheet = el('div', 'sheet menu', `<h1>${title}</h1>`);
    this.open(sheet);
    this.overlay!.classList.toggle('main', info.main);
    return sheet;
  }

  /** Esc auf einer Unterseite. */
  back() { this.backToMenu?.(); }

  /** Tippt der Spieler gerade in der Suche? Dann schließt Q das Menü nicht. */
  get typing() { return document.activeElement instanceof HTMLInputElement; }

  /** Merkt sich, was zuletzt gebaut wurde, für die erste Seite des Baumenüs. */
  remember(kind: ItemKind) {
    const at = this.recent.indexOf(kind);
    if (at >= 0) this.recent.splice(at, 1);
    this.recent.unshift(kind);
    this.recent.length = Math.min(this.recent.length, 6);
  }

  /** Zeigt unten links, wie das Panel aufgeht. */
  enableAdmin() { this.hud.append(el('div', 'panel adminkey', `<kbd>P</kbd> ${ad.key}`)); }

  showAdmin(o: AdminOptions, speed: number, cb: AdminCallbacks) {
    this.open(adminSheet(o, speed, cb));
    this.overlay!.onclick = (ev) => { if (ev.target === this.overlay) cb.close(); };
  }

  showShop(g: Game) {
    const shop = new ShopMenu(g, this.recent, this.icons(), COINS, (kind) => this.cb.buy(kind), () => this.cb.closeShop());
    this.open(shop.sheet);
    this.shop = shop;
    this.overlay!.onclick = (ev) => { if (ev.target === this.overlay) this.cb.closeShop(); };
  }

  showFinish(g: Game, done: () => void) {
    const rows: [string, string][] = [
      [t.finish.time, duration(g.finishedAt!)],
      [t.finish.byHand, num(g.stats.placedByHand)], [t.finish.byGolems, num(g.stats.placedByGolems)], [t.finish.byMachines, num(g.stats.placedByMachines)],
      [t.finish.earned, num(g.stats.earned)], [t.finish.stars, num(g.stats.stars)],
    ];
    const sheet = el('div', 'sheet', `<h1>${t.finish.title}</h1><div class="stats">${rows.map(([a, b]) => `<span>${a}</span><b>${b}</b>`).join('')}</div>`);
    const nav = el('nav');
    nav.append(this.button(t.finish.go, done, 'big'), this.button(t.mainMenu, () => this.cb.mainMenu()));
    sheet.append(nav);
    this.open(sheet);
    this.overlay!.classList.add('side');
    this.toasts.replaceChildren();
  }
}
