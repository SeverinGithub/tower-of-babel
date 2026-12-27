import './training.css';
import { TRAINING } from '../data/balance';
import { st, t } from '../i18n/de';
import type { Game } from '../sim/state';
import { comboFactor, statOf, xpForNext, type LiftQuality } from '../sim/training';
import type { Player } from '../sim/state';

const percent = (n: number) => `${n * 100}%`;

/** Anzeige beim Hanteltraining: Nadel, Combo, XP und der Jubel bei einer neuen Stufe. */
export class TrainingPanel {
  private readonly root = document.createElement('div');
  private readonly cheer = document.createElement('div');
  private readonly parts: Record<string, HTMLElement> = {};

  constructor() {
    this.root.className = 'training';
    this.root.hidden = true;
    this.root.innerHTML = `
      <div class="t-result" data-p="result"></div>
      <div class="panel t-box">
        <header><b data-p="combo"></b><b data-p="factor"></b></header>
        <div class="t-track" data-p="track"><i class="good" data-p="good"></i><i class="perfect" data-p="perfect"></i><i class="needle" data-p="needle"></i></div>
        <p>${t.training.keys}</p>
        <footer><span data-p="level"></span><div class="bar"><i data-p="xp"></i></div></footer>
      </div>`;
    this.root.querySelectorAll<HTMLElement>('[data-p]').forEach((e) => { this.parts[e.dataset.p!] = e; });
    this.cheer.className = 't-cheer';
    this.cheer.setAttribute('role', 'status');
    document.getElementById('ui')!.append(this.root, this.cheer);
  }

  private set(part: string, text: string) {
    const e = this.parts[part];
    if (e.textContent !== text) e.textContent = text;
  }

  private zone(part: string, center: number, half: number) {
    this.parts[part].style.left = percent(center - half);
    this.parts[part].style.width = percent(half * 2);
  }

  update(g: Game, p: Player) {
    const l = p.lift;
    this.root.hidden = !l;
    if (!l) { this.set('result', ''); return; }
    const stat = statOf(g.machines.find((m) => m.id === l.machineId)?.kind) ?? 'training';
    this.set('combo', l.combo > 0 ? t.training.combo(l.combo) : stat === 'pace' ? st.pace.title : t.training.title);
    this.set('factor', t.training.factor(comboFactor(l.combo)));
    this.zone('good', l.target, TRAINING.good);
    this.zone('perfect', l.target, TRAINING.perfect);
    this.parts.needle.style.left = percent(l.pos);
    const { level, xp } = p[stat], need = xpForNext(level);
    this.set('level', (stat === 'pace' ? st.pace : t.training).level(level, xp, need));
    this.parts.xp.style.width = percent(xp / need);
  }

  /** Startet die Animation neu, auch wenn sie noch läuft. */
  private replay(e: HTMLElement, cls: string) {
    e.classList.remove(cls);
    void e.offsetWidth;
    e.classList.add(cls);
  }

  result(quality: LiftQuality, xp: number) {
    const e = this.parts.result;
    e.textContent = t.training.result[quality] + (xp > 0 ? ` +${xp}` : '');
    e.dataset.quality = quality;
    this.replay(e, 'show');
  }

  levelUp(level: number, bricks: number, stat: 'training' | 'pace') {
    this.cheer.innerHTML = stat === 'pace' ? `<b>${st.pace.up}</b><span>${st.pace.upText(level)}</span>`
      : `<b>${t.training.levelUp}</b><span>${t.training.levelUpText(level, bricks)}</span>`;
    this.replay(this.cheer, 'show');
  }
}
