import './shop.css';
import { UPGRADES, type ItemKind, type MachineKind } from '../data/balance';
import { CATEGORIES, STATIONS, STATION_KINDS, type Category } from '../data/buildings';
import { CREW } from '../data/crew';
import { TASKS } from '../data/tasks';
import { categories, crew, flows, items, num, st, t, tasks } from '../i18n/de';
import { owned, price, unlockAt, unlocked } from '../sim/commands';
import type { Game } from '../sim/state';

type Tab = Category | 'recent' | 'self';
const BASIC: Partial<Record<Category, ItemKind[]>> = { clay: ['mold', 'fan', 'hopper'], haul: ['crate', 'golem'], belts: ['belt'] };
const inTab = (c: Category): ItemKind[] => [...(BASIC[c] ?? []), ...STATION_KINDS.filter((k) => STATIONS[k].cat === c)];
/** Welches Gebäude eine Kategorie auf ihrem Knopf zeigt. */
const FACE: Record<Tab, MachineKind> = {
  recent: 'table', clay: 'mold', haul: 'cart', belts: 'belt', power: 'gearbox', refine: 'polishWheel', gold: 'crucible',
  tower: 'trebuchet', monuments: 'chisel', rest: 'drum', self: 'bench',
};
/** Nach „Q“ geht es dort weiter, wo man zuletzt war. */
let lastTab: Tab = 'clay';

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', text = '') => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
};

/** Baumenü: links die Kategorien, rechts die Karten. */
export class ShopMenu {
  readonly sheet = el('div', 'sheet shop');
  private readonly tabs = new Map<Tab, HTMLButtonElement>();
  private readonly title = el('h2');
  private readonly grid = el('div', 'cards');
  private readonly search = el('input');
  private cards: { kind: ItemKind; e: HTMLButtonElement }[] = [];
  private tab: Tab = lastTab;

  constructor(private g: Game, private readonly recent: readonly ItemKind[], private readonly icons: Map<string, string>,
    private readonly coins: string, private readonly buy: (kind: ItemKind) => void, close: () => void) {
    const side = el('div', 'shop-side'), main = el('div', 'shop-main'), nav = el('div', 'shop-tabs');
    const x = el('button', 'quiet shop-close', '✕');
    x.setAttribute('aria-label', t.shopHint);
    x.onclick = close;
    Object.assign(this.search, { type: 'text', placeholder: st.search, autocomplete: 'off', spellcheck: false });
    this.search.setAttribute('aria-label', st.search);
    this.search.oninput = () => this.show();
    for (const tab of ['recent', ...CATEGORIES, 'self'] as Tab[]) {
      const b = el('button', 'shop-tab');
      b.append(this.icon(FACE[tab]), el('span', '', categories[tab]), el('small'));
      b.onclick = () => { this.tab = lastTab = tab; this.search.value = ''; this.show(); };
      this.tabs.set(tab, b);
      nav.append(b);
    }
    const header = el('header');
    header.append(el('h1', '', t.shop), el('small', '', t.shopHint));
    side.append(x, this.search, nav);
    main.append(header, this.title, this.grid);
    this.sheet.append(side, main);
    // F springt in die Suche, Esc verlässt erst sie und dann das Menü
    this.sheet.addEventListener('keydown', (e) => {
      if (e.target === this.search && e.code === 'Escape') { e.stopPropagation(); this.search.blur(); this.sheet.focus(); }
    });
    this.sheet.tabIndex = -1;
    const focus = (e: KeyboardEvent) => {
      if (!this.sheet.isConnected) { removeEventListener('keydown', focus); return; }
      if (e.code !== 'KeyF' || e.target === this.search || e.metaKey || e.ctrlKey) return;
      e.preventDefault();
      this.search.focus();
    };
    addEventListener('keydown', focus);
    this.show();
  }

  private icon(kind: string) {
    const src = this.icons.get(kind), img = el('img');
    img.alt = '';
    if (src) img.src = src; else img.hidden = true;
    return img;
  }

  private kinds(tab: Tab): ItemKind[] {
    return tab === 'recent' ? [...this.recent] : tab === 'self' ? [...UPGRADES] : inTab(tab);
  }

  private show() {
    const query = this.search.value.trim().toLowerCase();
    const all = [...CATEGORIES.flatMap(inTab), ...UPGRADES];
    const kinds = query ? all.filter((k) => `${items[k].name} ${items[k].text} ${k in TASKS ? tasks[TASKS[k as MachineKind]] : ''}`.toLowerCase().includes(query)) : this.kinds(this.tab);
    // Was es schon gibt, steht vorn
    if (!query && this.tab !== 'recent') kinds.sort((a, b) => unlockAt(a) - unlockAt(b));
    this.title.textContent = query ? `„${this.search.value.trim()}“` : categories[this.tab];
    this.cards = kinds.map((kind) => {
      const e = el('button', 'card');
      const foot = el('footer'), cost = el('strong');
      cost.innerHTML = `${this.coins}<i></i>`;
      foot.append(cost, el('small'));
      const head = el('div', 'card-head');
      if (this.icons.has(kind)) head.append(this.icon(kind));
      const name = el('div');
      name.append(el('b', '', items[kind].name));
      head.append(name);
      e.append(head);
      if (kind in TASKS) {
        const machine = kind as MachineKind, slots = CREW[machine];
        name.append(el('em', 'task', tasks[TASKS[machine]]));
        const facts = [flows[machine], slots && crew.slots(slots.slots, slots.stat)].filter(Boolean).join(' · ');
        if (facts) e.append(el('small', 'flow', facts));
      }
      e.append(el('span', '', items[kind].text), foot);
      e.onclick = () => this.buy(kind);
      return { kind, e };
    });
    this.grid.replaceChildren(...this.cards.map((c) => c.e));
    if (kinds.length === 0) this.grid.append(el('p', '', query ? st.nothing : st.noRecent));
    this.refresh(this.g);
  }

  refresh(g: Game) {
    this.g = g;
    const set = (e: Element, text: string) => { if (e.textContent !== text) e.textContent = text; };
    const query = this.search.value.trim() !== '';
    for (const [tab, b] of this.tabs) {
      b.classList.toggle('on', !query && tab === this.tab);
      set(b.querySelector('small')!, String(this.kinds(tab).length));
    }
    for (const { kind, e } of this.cards) {
      const cost = price(g, kind), open = unlocked(g, kind);
      e.disabled = !open || cost === null || g.shekel < cost;
      e.classList.toggle('locked', !open);
      set(e.querySelector('strong i')!, !open ? st.locked(num(unlockAt(kind))) : cost === null ? t.soldOut : num(cost));
      e.querySelector('strong svg')!.toggleAttribute('hidden', cost === null || !open);
      const n = kind in g.upgrades ? owned(g, kind) : g.machines.filter((m) => m.kind === kind).length;
      set(e.querySelector('footer small')!, n ? t.owned(n) : '');
    }
  }
}
