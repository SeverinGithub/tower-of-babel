import { CLAY, type ItemKind } from '../data/balance';

/** Lehm: unter einem Kilo in Gramm. */
export const weight = (g: number) => g < 1000 ? `${g} g` : `${(g / 1000).toLocaleString('de-DE', { maximumFractionDigits: 1 })} kg`;

export const items: Record<ItemKind, { name: string; text: string }> = {
  mold: { name: 'Form', text: `Macht aus ${weight(CLAY.perMold)} Lehm einen Ziegel.` },
  strength: { name: 'Kraft', text: 'Einen Ziegel mehr tragen.' },
  speed: { name: 'Tempo', text: '8 % schneller laufen.' },
  bowl: { name: 'Großer Eimer', text: `Fasst ${weight(CLAY.bigCapacity)} Lehm statt ${weight(CLAY.bowlCapacity)}. Das reicht für ${CLAY.bigCapacity / CLAY.perMold} Formen.` },
  fan: { name: 'Palmwedel-Fächer', text: 'Formen im Umkreis trocknen doppelt so schnell.' },
  crate: { name: 'Ziegelkiste', text: 'Sammelt fertige Ziegel aus Formen im Umkreis.' },
  hopper: { name: 'Lehmtrichter', text: 'Füllt Formen im Umkreis. Nur in Ufernähe.' },
  bench: { name: 'Hantelbank', text: 'Trainiere hier Kraft. Jede Stufe trägt einen Ziegel mehr.' },
  treadmill: { name: 'Laufband', text: 'Trainiere hier Tempo. Jede Stufe macht dich 10 % schneller.' },
  belt: { name: 'Förderband', text: 'Fährt Ziegel aus einer Kiste bis auf den Turm. Preis pro Meter.' },
  golem: { name: 'Lehmling', text: 'Trägt Ziegel aus der Kiste auf den Turm.' },
};

export const t = {
  title: 'How They Built the Tower of Babel',
  subtitle: 'Ein Topf Lehm. Ein Fluss. 23.034 Blöcke.',
  resume: 'Weiterbauen', paused: 'Pause', newGame: 'Neues Spiel', newGameSure: 'Wirklich? Der Turm ist dann weg.',
  coop: {
    title: 'Gemeinsam spielen', name: 'Dein Name', namePlaceholder: 'Baumeister',
    host: 'Spiel hosten', hostInfo: 'Du öffnest deinen Turm für bis zu 7 Mitspieler. Sie treten mit einem Code bei.',
    opening: 'Öffne das Spiel …', stop: 'Hosten beenden', stopSure: 'Wirklich? Alle anderen fliegen raus.',
    join: 'Beitreten', codeLabel: 'Code vom Host', code: 'Code für Mitspieler', copy: 'Code kopieren', copyLink: 'Link kopieren', copied: 'Kopiert',
    players: 'Im Spiel', leave: 'Spiel verlassen', connecting: (code: string) => `Verbinde mit ${code} …`, cancel: 'Abbrechen',
    joined: (n: string) => `${n} baut jetzt mit`, left: (n: string) => `${n} ist gegangen`,
    guestSave: 'Der Spielstand liegt beim Host. Dein eigener Turm bleibt unverändert.',
    errors: {
      version: 'Der Host spielt eine andere Fassung. Bringt beide das Spiel auf denselben Stand.',
      full: 'Das Spiel ist voll.', missing: 'Unter diesem Code läuft gerade kein Spiel.',
      network: 'Die Verbindung kam nicht zustande. Manche Netzwerke lassen das nicht zu.',
      lost: 'Die Verbindung zum Host ist weg.',
    },
  },
  settings: 'Einstellungen', controls: 'Steuerung', mainMenu: 'Hauptmenü', back: 'Zurück',
  volume: 'Lautstärke', look: 'Mausempfindlichkeit',
  progress: (layer: number, of: number, blocks: string, time: string) => `Schicht ${layer} von ${of} · ${blocks} Blöcke · ${time}`,
  blocks: 'Ziegel',
  layer: (n: number, of: number, set: number, size: number, value: number, height: number) =>
    `Schicht ${n} von ${of} · ${num(set)} / ${num(size)} · Ziegel im Wert von ${value} · ${meters(height)} hoch`,
  layerDone: (of: number, height: number) => `Alle ${of} Schichten stehen · ${meters(height)} hoch`,
  perMinute: 'pro Minute', carrying: 'Ziegel', clay: 'Lehm',
  shop: 'Baumenü', shopHint: 'Q schließt das Menü',
  upgrades: 'Du selbst', machines: 'Bauen', soldOut: 'Maximal', owned: (n: number) => `${n} vorhanden`,
  actions: {
    scoop: 'Lehm schöpfen', fill: 'Form füllen', take: 'Ziegel nehmen', place: 'Ziegel setzen', train: 'Trainieren', run: 'Loslaufen',
    beltStart: 'Maustaste halten und Band ziehen · Rechtsklick: abbrechen', beltExtend: 'Maustaste halten: Band verlängern',
    beltDraw: (m: number, cost: string) => `${m} m · ${cost} Schekel · loslassen: bauen`,
    blow: 'Rechtsklick halten: trocken pusten', build: 'Klick: bauen · R: drehen · Rechtsklick: abbrechen',
  },
  info: {
    drying: (p: number) => `Trocknet: ${p} %`, clayNeeded: (n: number, of: number) => `Lehm: ${weight(n)} von ${weight(of)}`,
    crate: (n: number, of: number) => `${n} von ${of} Ziegeln`, full: 'Du trägst schon alles, was geht',
    handsFull: 'Erst die Ziegel verbauen', bowlFull: 'Mehr Lehm passt nicht hinein',
    fan: 'Trocknet alles im Umkreis', hopper: 'Füllt Formen im Umkreis',
    remove: (n: number) => `X: abreißen (+${n})`, tooLow: 'Weiter oben geht es weiter: die Treppe hinauf',
    belt: (n: number, jam: boolean) => jam ? `Stau · ${n} Ziegel auf dem Band` : `${n} Ziegel auf dem Band`,
    beltCut: (m: number, n: number) => `X: ab hier abreißen, ${m} m (+${n})`,
    beltBlocked: 'Hier geht es nicht weiter', beltCrate: 'Nimmt Ziegel aus der Kiste', beltNoCrate: 'Ohne Kiste am Anfang bleibt das Band leer',
    beltJoin: 'Verlängert das vorhandene Band', beltMoney: 'Für mehr reicht das Geld nicht',
    noSpot: 'Alle Plätze der Schicht sind belegt',
  },
  training: {
    title: 'Hanteltraining', keys: '<kbd>Leertaste</kbd> wenn die Nadel im Gold ist · <kbd>Rechtsklick</kbd> aufstehen',
    combo: (n: number) => `Combo ×${n}`,
    factor: (n: number) => `×${n.toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} XP`,
    level: (level: number, xp: number, of: number) => `Kraft ${level} · ${xp} / ${of} XP`,
    result: { perfect: 'Perfekt!', good: 'Gut!', miss: 'Daneben!' },
    levelUp: 'Stärker!', levelUpText: (level: number, bricks: number) => `Stufe ${level} · du trägst jetzt ${bricks} Ziegel`,
    info: (level: number, of: number) => `Kraft ${level} von ${of}`, max: 'Stärker geht es nicht',
  },
  treadmill: {
    title: 'Laufband', keys: '<kbd>W</kbd> oder <kbd>S</kbd> tippen · <kbd>Leertaste</kbd> oder <kbd>Q</kbd> absteigen',
    speed: (v: number) => `${v.toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} m/s`,
    slow: 'Tipp W, so schnell du kannst!', fast: 'Volles Tempo!', gain: (xp: number) => `+${xp} XP`,
    level: (level: number, xp: number, of: number) => `Tempo ${level} · ${xp} / ${of} XP`,
    levelUp: 'Schneller!', levelUpText: (level: number, percent: number) => `Stufe ${level} · du läufst jetzt ${percent} % schneller`,
    info: (level: number, of: number) => `Tempo ${level} von ${of}`, max: 'Schneller geht es nicht',
  },
  hints: {
    scoop: 'Geh ans Lehmufer am Fluss und schöpfe Lehm. Linke Maustaste, zweimal.',
    fill: `Bring den Lehm in die Holzformen. In jede passen genau ${weight(CLAY.perMold)}.`,
    blow: 'Schau auf die Form und halte die rechte Maustaste. Pusten trocknet schneller.',
    take: 'Fertig! Nimm den Ziegel mit der linken Maustaste.',
    place: 'Dreh dich um: Trag ihn zur blauen Blaupause und halte die linke Maustaste.',
    buy: 'Du hast genug für eine neue Form. Q öffnet das Baumenü.',
  },
  toast: {
    layer: (n: number) => `Schicht ${n} steht!`,
    star: 'Sternziegel! 90 Sekunden lang ist ein Platz 30-mal so viel wert.',
    starHit: (n: number) => `Sternziegel getroffen: +${n}`,
    saveBroken: 'Der alte Spielstand ließ sich nicht laden. Er liegt als Kopie im Browser.',
  },
  finish: {
    title: 'Der Turm steht.', time: 'Spielzeit', byHand: 'Von Hand gesetzt', byGolems: 'Von Lehmlingen gesetzt',
    earned: 'Schekel verdient', stars: 'Sternziegel', go: 'Oben umsehen',
  },
  keys: [
    ['WASD', 'laufen, auf dem Laufband W tippen'], ['Shift', 'rennen'], ['Leertaste', 'springen, Hantel drücken, vom Laufband absteigen'], ['Linksklick', 'schöpfen, füllen, nehmen, setzen'],
    ['Rechtsklick', 'trocken pusten, von der Hantelbank aufstehen'], ['Q', 'Baumenü'], ['B', 'ganzen Turm zeigen'], ['X', 'Maschine abreißen'], ['Esc', 'Pause'],
  ],
};

export const num = (n: number) => Math.floor(n).toLocaleString('de-DE');
const meters = (n: number) => `${n.toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} m`;
