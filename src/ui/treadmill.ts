import './treadmill.css';
import { TREADMILL } from '../data/balance';
import { t } from '../i18n/de';
import { strideXp, tempoXpForNext } from '../sim/treadmill';
import type { Game, Player } from '../sim/state';

/** Anzeige auf dem Laufband: Tempo, Marke für doppelte XP und Fortschritt der Stufe. */
export class TreadmillPanel {
  private readonly root = document.createElement('div');
  private readonly parts: Record<string, HTMLElement> = {};

  constructor() {
    this.root.className = 'training treadmill';
    this.root.hidden = true;
    this.root.innerHTML = `
      <div class="panel t-box">
        <header><b>${t.treadmill.title}</b><b class="r-speed" data-p="speed"></b></header>
        <div class="t-track"><i class="r-zone"></i><i class="r-fill" data-p="fill"></i><i class="needle"></i></div>
        <div class="r-call"><b data-p="call"></b><b data-p="gain"></b></div>
        <p>${t.treadmill.keys}</p>
        <footer><span data-p="level"></span><div class="bar"><i data-p="xp"></i></div></footer>
      </div>`;
    this.root.querySelectorAll<HTMLElement>('[data-p]').forEach((e) => { this.parts[e.dataset.p!] = e; });
    this.root.style.setProperty('--fast', `${(TREADMILL.fast / TREADMILL.maxSpeed) * 100}%`);
    document.getElementById('ui')!.append(this.root);
  }

  private set(part: string, text: string) {
    const e = this.parts[part];
    if (e.textContent !== text) e.textContent = text;
  }

  update(g: Game, p: Player) {
    const r = p.run;
    this.root.hidden = !r;
    if (!r) return;
    const fast = r.speed >= TREADMILL.fast, { level, xp } = p.tempo, need = tempoXpForNext(level);
    this.root.classList.toggle('fast', fast);
    this.set('speed', t.treadmill.speed(r.speed));
    this.parts.fill.style.width = `${(r.speed / TREADMILL.maxSpeed) * 100}%`;
    this.set('call', fast ? t.treadmill.fast : t.treadmill.slow);
    this.set('gain', t.treadmill.gain(strideXp(g, p, fast)));
    this.set('level', t.treadmill.level(level, xp, need));
    this.parts.xp.style.width = `${(xp / need) * 100}%`;
  }
}
