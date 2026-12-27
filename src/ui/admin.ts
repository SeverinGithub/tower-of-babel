import './admin.css';
import type { AdminOptions } from '../admin';
import { ad } from '../i18n/de';

export interface AdminCallbacks {
  change(): void;
  speed(v: number): void;
  layers(n: number): void;
  hands(kind: number): void;
  upgrades(): void; supply(): void; buildAll(): void; golems(): void;
  teleport(up: boolean): void;
  close(): void;
}

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', text = '') => {
  const e = document.createElement(tag);
  e.className = cls;
  e.textContent = text;
  return e;
};

/** Panel mit allen Schaltern der Admin-Welt. */
export function adminSheet(o: AdminOptions, speed: number, cb: AdminCallbacks) {
  const sheet = el('div', 'sheet admin'), head = el('header');
  head.append(el('h1', '', ad.title), el('small', '', ad.close));
  sheet.append(head);
  const row = (title: string, ...items: HTMLElement[]) => {
    const r = el('div', 'row');
    r.append(...items);
    sheet.append(el('h2', '', title), r);
  };
  const button = (text: string, act: () => void) => { const b = el('button', 'quiet', text); b.onclick = act; return b; };

  row(ad.endless, ...(['money', 'gold', 'unlock'] as const).map((k) => {
    const b = button(ad[k], () => { o[k] = !o[k]; b.setAttribute('aria-pressed', String(o[k])); cb.change(); });
    b.setAttribute('aria-pressed', String(o[k]));
    return b;
  }));
  const speeds = [1, 3, 10].map((v) => {
    const b = button(`×${v}`, () => { cb.speed(v); for (const q of speeds) q.setAttribute('aria-pressed', String(q === b)); });
    b.setAttribute('aria-pressed', String(v === speed));
    return b;
  });
  row(ad.speed, ...speeds);
  row(ad.tower, button(ad.layer, () => cb.layers(1)), button(ad.layers, () => cb.layers(5)), button(ad.up, () => cb.teleport(true)), button(ad.down, () => cb.teleport(false)));
  row(ad.hands, ...ad.bricks.map((name, kind) => button(name, () => cb.hands(kind))), button(ad.carved, () => cb.hands(7)));
  row(ad.factory, button(ad.buildAll, () => cb.buildAll()), button(ad.golems, () => cb.golems()), button(ad.supply, () => cb.supply()), button(ad.upgrades, () => cb.upgrades()));
  const back = el('button', 'big', ad.play);
  back.onclick = () => cb.close();
  sheet.append(back);
  return sheet;
}
