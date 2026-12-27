import './style.css';
import { type ItemKind, type MachineKind } from '../data/balance';
import { items, num, t } from '../i18n/de';
import { carryLimit, clayLimit, owned, price } from '../sim/commands';
import type { Game, Player } from '../sim/state';
import type { Aim } from '../input/aim';

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', html = '') => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html) e.innerHTML = html;
  return e;
};

const UPGRADES: ItemKind[] = ['strength', 'speed', 'bowl'];
const MACHINES: ItemKind[] = ['mold', 'fan', 'crate', 'hopper', 'bench', 'golem'];

export interface UiCallbacks {
  play(): void;
  buy(kind: ItemKind): void;
  closeShop(): void;
  volume(v: number): void;
  restart(): void;
}

export class Ui {
  private readonly root = document.getElementById('ui')!;
  private readonly hud = el('div');
  private readonly top = el('div', 'panel top',
    `<b></b> <span>${t.blocks}</span><div class="bar"><i></i></div><small></small><div class="bar thin"><i></i></div>`);
  private readonly money = el('div', 'panel money');
  private readonly rate = el('div', 'panel rate');
  private readonly carry = el('div', 'panel carry');
  private readonly cross = el('div', 'cross');
  private readonly prompt = el('div', 'prompt', '<div></div><small></small><div class="bar"><i></i></div>');
  private readonly hint = el('div', 'hint');
  private readonly toasts = el('div', 'toasts');
  private readonly fps = el('div', 'panel fps');
  private readonly pops: { e: HTMLElement; x: number; y: number; z: number; t: number }[] = [];
  private overlay: HTMLElement | null = null;
  private cards: { kind: ItemKind; e: HTMLButtonElement }[] = [];
  private lastMoney = -1;

  constructor(private readonly cb: UiCallbacks) {
    this.toasts.setAttribute('role', 'status');
    this.fps.hidden = true;
    this.hud.append(this.top, this.money, this.rate, this.carry, this.cross, this.prompt, this.hint, this.fps,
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

  update(g: Game, p: Player, aim: Aim | null, buildMode: MachineKind | null) {
    const { tower } = g;
    const total = tower.blueprint.blocks.length, size = tower.layerSize(tower.activeLayer);
    const bars = this.top.querySelectorAll<HTMLElement>('i');
    this.set(this.top.querySelector('b')!, `${num(tower.count)} / ${num(total)}`);
    bars[0].style.width = `${(tower.count / total) * 100}%`;
    this.set(this.top.querySelector('small')!, t.layer(Math.min(tower.activeLayer + 1, tower.blueprint.layers), tower.blueprint.layers));
    bars[1].style.width = `${size ? (tower.activeCount / size) * 100 : 100}%`;
    if (g.shekel !== this.lastMoney) {
      if (g.shekel > this.lastMoney && this.lastMoney >= 0 && !this.money.classList.contains('pulse')) {
        this.money.classList.add('pulse');
        setTimeout(() => this.money.classList.remove('pulse'), 190);
      }
      this.lastMoney = g.shekel;
      this.set(this.money, num(g.shekel));
    }
    this.set(this.rate, `${g.recent.length} ${t.perMinute}`);
    this.set(this.carry, p.bricks > 0 || p.clay === 0
      ? `${t.carrying}: ${p.bricks} / ${carryLimit(g, p)}` : `${t.clay}: ${p.clay} / ${clayLimit(g)}`);

    const [action, info, bar] = [...this.prompt.children] as HTMLElement[];
    this.set(action, buildMode ? `${items[buildMode].name}: ${t.actions.build}` : aim?.action ?? '');
    this.set(info, buildMode ? '' : aim?.info ?? '');
    bar.hidden = buildMode !== null || aim?.progress == null;
    (bar.firstChild as HTMLElement).style.width = `${(aim?.progress ?? 0) * 100}%`;
    this.cross.classList.toggle('on', !!aim?.command || !!aim?.canBlow);

    const hint = this.currentHint(g, p);
    this.hint.hidden = !hint || buildMode !== null || p.lift !== null;
    if (hint) this.set(this.hint, hint);
    if (this.cards.length) this.refreshShop(g);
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

  close() { this.overlay?.remove(); this.overlay = null; this.cards = []; }

  private open(sheet: HTMLElement) {
    this.close();
    this.overlay = el('div', 'overlay');
    this.overlay.append(sheet);
    this.root.append(this.overlay);
  }

  showPause(first: boolean, hasSave: boolean, volume: number) {
    const sheet = el('div', 'sheet', first ? `<h1>${t.title}</h1><p>${t.subtitle}</p>` : `<h1>${t.paused}</h1>`);
    const play = el('button', 'big');
    play.textContent = first && !hasSave ? t.play : t.resume;
    play.onclick = () => this.cb.play();
    const row = el('div', 'row');
    const label = el('label', '', t.volume);
    const range = el('input');
    Object.assign(range, { type: 'range', min: '0', max: '1', step: '0.05', value: String(volume) });
    range.oninput = () => this.cb.volume(Number(range.value));
    label.append(range);
    row.append(label);
    if (hasSave) {
      const reset = el('button', 'quiet');
      reset.textContent = t.restart;
      reset.onclick = () => {
        if (reset.classList.contains('sure')) return this.cb.restart();
        reset.classList.add('sure');
        reset.textContent = t.restartSure;
      };
      row.append(reset);
    }
    const keys = el('div', 'keys', t.keys.map(([k, v]) => `<kbd>${k}</kbd><span>${v}</span>`).join(''));
    sheet.append(play, row, keys);
    this.open(sheet);
    play.focus();
  }

  showShop(g: Game) {
    const sheet = el('div', 'sheet shop', `<header><h1>${t.shop}</h1><small>${t.shopHint}</small></header>`);
    this.open(sheet);
    for (const [title, kinds] of [[t.machines, MACHINES], [t.upgrades, UPGRADES]] as const) {
      const grid = el('div', 'cards');
      for (const kind of kinds) {
        const e = el('button', 'card', `<b>${items[kind].name}</b><span>${items[kind].text}</span><footer><strong></strong><small></small></footer>`);
        e.onclick = () => this.cb.buy(kind);
        this.cards.push({ kind, e });
        grid.append(e);
      }
      sheet.append(el('h2', '', title), grid);
    }
    this.overlay!.onclick = (ev) => { if (ev.target === this.overlay) this.cb.closeShop(); };
    this.refreshShop(g);
  }

  private refreshShop(g: Game) {
    for (const { kind, e } of this.cards) {
      const cost = price(g, kind);
      e.disabled = cost === null || g.shekel < cost;
      this.set(e.querySelector('strong')!, cost === null ? t.soldOut : num(cost));
      const n = kind in g.upgrades ? owned(g, kind) : g.machines.filter((m) => m.kind === kind).length;
      this.set(e.querySelector('small')!, n ? t.owned(n) : '');
    }
  }

  showFinish(g: Game, done: () => void) {
    const min = Math.floor(g.finishedAt! / 60);
    const rows: [string, string][] = [
      [t.finish.time, min >= 60 ? `${Math.floor(min / 60)} h ${min % 60} min` : `${min} min`],
      [t.finish.byHand, num(g.stats.placedByHand)], [t.finish.byGolems, num(g.stats.placedByGolems)],
      [t.finish.earned, num(g.stats.earned)], [t.finish.stars, num(g.stats.stars)],
    ];
    const sheet = el('div', 'sheet', `<h1>${t.finish.title}</h1><div class="stats">${rows.map(([a, b]) => `<span>${a}</span><b>${b}</b>`).join('')}</div>`);
    const go = el('button', 'big');
    go.textContent = t.finish.go;
    go.onclick = done;
    sheet.append(go);
    this.open(sheet);
    this.overlay!.classList.add('side');
    this.toasts.replaceChildren();
  }
}
