import { CLAY, TREADMILL, type ItemKind, type MachineKind } from '../data/balance';
import type { Category } from '../data/buildings';
import type { Stat, Stats3 } from '../data/crew';
import type { Sort } from '../data/stall';
import type { Task } from '../data/tasks';
import type { MonumentKind } from '../sim/monuments';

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
  treadmill: { name: 'Laufband', text: `Trainiere hier Tempo. Jede Stufe macht dich ${Math.round(TREADMILL.speedPerLevel * 100)} % schneller.` },
  belt: { name: 'Förderband', text: 'Fährt Ziegel vom orangen Ausgang zum blauen Eingang oder auf den Turm. Preis pro Meter.' },
  stall: { name: 'Schafti-Laden', text: 'Hier kaufst du Schaftis.' },
  golem: { name: 'Schafti', text: 'Trägt Ziegel auf den Turm. Mit C holst du ihn an eine Maschine.' },
  arms: { name: 'Lange Arme', text: 'Weiter greifen und setzen.' },
  breath: { name: 'Kräftige Lunge', text: 'Pusten trocknet noch schneller.' },
  gear: { name: 'Turnzeug', text: '25 % mehr XP beim Trainieren.' },
  lore: { name: 'Trockenkunde', text: 'Alle Formen trocknen 15 % schneller.' },
  spells: { name: 'Lehmzauber', text: 'Alle Schaftis laufen 15 % schneller.' },
  clayPile: { name: 'Lehmhaufen', text: 'Lagert Lehm. Hier kannst du auch weit weg vom Fluss schöpfen.' },
  oven: { name: 'Trockenofen', text: 'Formen dicht daneben trocknen viermal so schnell.' },
  mudWheel: { name: 'Schöpfwerk', text: 'Holt Lehm aus dem Fluss und verteilt ihn. Mit Welle schneller.' },
  press: { name: 'Ziegelpresse', text: 'Macht aus Lehm sofort Ziegel, ohne Form und ohne Trocknen.' },
  bellows: { name: 'Blasebalg', text: 'Braucht eine Welle. Trocknet Formen und bringt den Schmelztiegel zum Glühen.' },
  dredge: { name: 'Lehmbagger', text: 'Braucht eine Welle. Versorgt eine ganze Fabrik mit Lehm.' },
  walkway: { name: 'Laufteppich', text: 'Wer darauf geht, ist fast doppelt so schnell.' },
  cart: { name: 'Karren', text: 'Schiebe 30 Ziegel zusätzlich vor dir her.' },
  loader: { name: 'Verlader', text: 'Bringt Ziegel vom Lager in Maschinen und Fertiges zurück.' },
  store: { name: 'Lagerhaus', text: 'Platz für 800 Ziegel. Sammelt fertige Ziegel im Umkreis ein.' },
  quay: { name: 'Anleger', text: 'Hier macht ein Händler im Rundboot fest und bietet Tauschgeschäfte an.' },
  merger: { name: 'Zusammenführung', text: 'Macht aus bis zu drei Bändern eins. Einfach auf ein Band setzen.' },
  splitter: { name: 'Verteiler', text: 'Macht aus einem Band bis zu drei, immer reihum. Einfach auf ein Band setzen.' },
  sorter: { name: 'Sortierer', text: 'Vorn kommt eine Ziegelart heraus, an den Seiten der Rest.' },
  stacker: { name: 'Stapler', text: 'Sammelt 16 Ziegel und schickt sie als ganze Ladung weiter.' },
  shaft: { name: 'Welle', text: 'Leitet Drehung weiter. Stell sie zwischen Rad und Maschine.' },
  gearbox: { name: 'Getriebe', text: 'Wie eine Welle, aber mit fünf Anschlüssen.' },
  crank: { name: 'Handkurbel', text: 'Kleiner Antrieb. Jemand muss kurbeln.' },
  treadwheel: { name: 'Tretrad', text: 'Kräftiger Antrieb. Jemand muss darin laufen.' },
  cogs: { name: 'Zahnräder', text: 'Das Netz dreht schneller und wird dabei stärker belastet.' },
  waterWheel: { name: 'Wasserrad', text: 'Dreht sich von allein im Fluss.' },
  polishStone: { name: 'Schleifstein', text: 'Von Hand polieren: Ziegel zahlen das Doppelte.' },
  polishWheel: { name: 'Schleifrad', text: 'Poliert von allein. Mit Welle schneller.' },
  scribe: { name: 'Schreiberbank', text: 'Von Hand beschriften: noch einmal doppelt so viel wert.' },
  glazeKiln: { name: 'Glasurofen', text: 'Brennt polierte Ziegel blau: fünffacher Wert.' },
  sealPress: { name: 'Rollsiegel-Presse', text: 'Braucht eine Welle. Beschriftet Ziegel am laufenden Band.' },
  coffer: { name: 'Goldtruhe', text: 'Platz für 500 weitere Goldsplitter.' },
  sieve: { name: 'Goldsieb', text: 'Lehm hinein, von Hand rütteln, Goldsplitter heraus.' },
  crucible: { name: 'Schmelztiegel', text: 'Vergoldet Ziegel: 30-facher Wert. Je besser der Ziegel und je heißer, desto weniger Gold.' },
  cradle: { name: 'Goldwiege', text: 'Braucht eine Welle. Wäscht Gold ohne Handarbeit.' },
  table: { name: 'Architektentisch', text: 'Zeigt, wie viele Punkte der Turm gerade wert ist.' },
  chisel: { name: 'Steinmetzbank', text: 'Mit ihr tauschst du gesetzte Blöcke gegen bessere aus.' },
  lift: { name: 'Lastenaufzug', text: 'Zieht Ziegel am Turm hoch und setzt sie. Reicht bis Schicht 26.' },
  gate: { name: 'Ischtar-Tor', text: 'Fertig gebaut: Alles trocknet schneller.' },
  procession: { name: 'Prozessionsstraße', text: 'Fertig gebaut: Alle laufen schneller.' },
  gardens: { name: 'Hängende Gärten', text: 'Fertig gebaut: Veredeln und Gold laufen schneller.' },
  lion: { name: 'Löwe von Babylon', text: 'Fertig gebaut: Jeder Block zahlt mehr.' },
  ziggurat: { name: 'Zikkurat', text: 'Fertig gebaut: Alle tragen mehr Ziegel.' },
  awning: { name: 'Sonnensegel', text: 'Schatten für alle: Schaftis laufen 4 % schneller.' },
  hearth: { name: 'Garküche', text: 'Ein Teller Linsen: vier Minuten lang drei Ziegel mehr tragen.' },
  jar: { name: 'Wasserkrug', text: 'Kühles Wasser: eine Weile 15 % schneller.' },
  drum: { name: 'Trommel', text: 'Schwung für alle Schaftis, 25 Sekunden lang.' },
  goat: { name: 'Ziege', text: 'Gute Laune: Schaftis laufen 8 % schneller.' },
  horn: { name: 'Widderhorn', text: 'Lauter als jede Trommel: 50 Sekunden lang viel Schwung.' },
  flinger: { name: 'Spielerschleuder', text: 'Schießt dich hinauf zur aktuellen Schicht.' },
  catapult: { name: 'Katapult', text: 'Schießt vier Ziegel auf einmal. Muss nah am Turm stehen.' },
  trebuchet: { name: 'Ziegel-Trebuchet', text: 'Schleudert zehn Ziegel im hohen Bogen auf den Turm.' },
  storks: { name: 'Storchennest', text: 'Störche tragen Ziegel in jede Höhe.' },
};

export const categories: Record<Category | 'recent' | 'self', string> = {
  recent: 'Zuletzt', clay: 'Lehm und Formen', haul: 'Transport', belts: 'Förderbänder', power: 'Antrieb', refine: 'Veredeln', gold: 'Gold',
  tower: 'Turm', monuments: 'Monumente', rest: 'Stärken', self: 'Du selbst',
};

const BASE = ['einfach', 'poliert', 'glasiert', 'golden'];
/** Name einer Ziegelart. */
export const brickName = (k: number) => BASE[k % 4] + (k >= 4 ? ' und beschriftet' : '');
const wait = (s: number) => (s >= 60 ? `${Math.ceil(s / 60)} min` : `${Math.ceil(s)} s`);
const percentOf = (v: number) => `+${Math.round(v * 100)} %`;

/** Texte für alles, was man an den Gebäuden sieht und tut. */
export const st = {
  clayIn: 'Lehm einfüllen', clayOut: 'Lehm nehmen', bricksIn: 'Ziegel hineinlegen', bricksOut: 'Ziegel nehmen',
  work: 'Rechtsklick halten: arbeiten', workVerb: { crank: 'Rechtsklick halten: kurbeln', treadwheel: 'Rechtsklick halten: laufen', crucible: 'Rechtsklick halten: anheizen' } as Partial<Record<string, string>>,
  use: { sorter: 'Ziegelart ändern', cart: 'Karren schieben', drum: 'Trommeln', horn: 'Ins Horn stoßen', jar: 'Wasser trinken', hearth: 'Essen (8 Schekel)', flinger: 'Abheben', quay: 'Handel annehmen' } as Partial<Record<string, string>>,
  store: 'E: Ziegel hineinlegen', dismount: 'E: abstellen', improve: (n: number, cost: string) => `U: Ausbau auf Stufe ${n} (${cost})`, level: (n: number) => `Stufe ${n}`,
  swap: 'Block austauschen',
  stock: (n: number, of: number) => `${n} von ${of} Ziegeln`, inOut: (a: number, b: number) => `${a} warten · ${b} fertig`,
  clay: (n: number, of: number) => `Lehm: ${weight(n)} von ${weight(of)}`, drying: (p: number) => `Trocknet: ${p} %`,
  gold: (n: string, of: string) => `Gold: ${n} von ${of}`, heat: (p: number) => `Hitze: ${p} %`, noGold: 'Zu wenig Gold',
  still: 'Steht still: keine Drehung', needsHand: 'Hier muss jemand arbeiten', power: (load: number, cap: number, rpm: number) => `${rpm} Umdrehungen · Belastung ${load} von ${cap}`,
  overload: 'überlastet', noSource: 'Kein Antrieb angeschlossen',
  sorter: (k: number) => `Vorn: ${BASE[k]} · an den Seiten: der Rest`,
  empty: 'Leer: Ziegel hineinlegen oder ein Lager daneben stellen', tooFar: 'Kommt nicht mehr bis zur aktuellen Schicht', takes: { polishStone: 'Nimmt einfache Ziegel', polishWheel: 'Nimmt einfache Ziegel', glazeKiln: 'Nimmt nur polierte Ziegel', scribe: 'Nimmt alles ohne Schrift', sealPress: 'Nimmt alles ohne Schrift', crucible: 'Nimmt alles außer Gold' } as Partial<Record<string, string>>,
  wait: (s: number) => `Wieder bereit in ${wait(s)}`,
  boat: (s: number) => `Das Rundboot kommt in ${wait(s)}`,
  offer: (give: string, get: string, s: number) => `${give} gegen ${get} · legt ab in ${wait(s)}`,
  goods: { shekel: (n: string) => `${n} Schekel`, gold: (n: string) => `${n} Goldsplitter`, pep: (n: string) => `${n} s Schwung für alle Schaftis`, polished: (n: string) => `${n} polierte Ziegel ins Lager`, glazed: (n: string) => `${n} glasierte Ziegel ins Lager` },
  score: (total: string, hand: number, gold: number) => `Wertung: ${total} Punkte · ${hand} % von Hand · ${gold} % golden`,
  monument: (n: number, of: number) => `${n} von ${of} Blöcken`, blessing: (kind: MonumentKind, v: number) => ({
    gate: `Segen: ${percentOf(v)} Trocknen`, procession: `Segen: ${percentOf(v)} Lauftempo`, gardens: `Segen: ${percentOf(v)} Veredeln`,
    lion: `Segen: ${percentOf(v)} Schekel pro Block`, ziggurat: `Segen: +${Math.floor(v)} Ziegel tragen`,
  })[kind],
  monumentDone: (name: string) => `${name} steht! Der Segen wirkt für alle.`,
  locked: (n: string) => `ab ${n} Blöcken`, search: 'Suchen … [F]', nothing: 'Nichts gefunden.', noRecent: 'Hier erscheint, was du zuletzt gebaut hast.',
  toast: { jar: 'Erfrischt: 15 % schneller', hearth: 'Satt: drei Ziegel mehr tragen', drum: 'Die Trommel gibt den Takt vor!', horn: 'Das Widderhorn dröhnt über die Ebene!', quay: 'Handel abgeschlossen' } as Partial<Record<string, string>>,
};

/** Die eine Aufgabe jedes Gebäudes. */
export const tasks: Record<Task, string> = {
  dig: 'Lehm holen', form: 'Ziegel formen', dry: 'Trocknen', refine: 'Veredeln', gold: 'Gold waschen', store: 'Lagern', move: 'Transport', power: 'Antrieb',
  place: 'Am Turm setzen', bless: 'Segen', boost: 'Stärkung', train: 'Training', tool: 'Werkzeug',
};
/** Was hineingeht und was herauskommt. */
export const flows: Partial<Record<ItemKind, string>> = {
  hopper: 'Fluss → Lehm in Formen', mudWheel: 'Fluss → Lehm', dredge: 'Fluss → Lehm', mold: 'Lehm → Ziegel', press: 'Lehm → Ziegel',
  polishStone: 'einfach → poliert', polishWheel: 'einfach → poliert', glazeKiln: 'poliert → glasiert', crucible: 'Ziegel + Gold → golden',
  scribe: 'Ziegel → beschriftet', sealPress: 'Ziegel → beschriftet', sieve: 'Lehm → Gold', cradle: 'Lehm → Gold',
  crate: 'Ziegel ↔ Ziegel', store: 'Ziegel ↔ Ziegel', clayPile: 'Lehm ↔ Lehm', merger: '3 Bänder → 1', splitter: '1 Band → 3', sorter: 'nach Art trennen', stacker: 'einzeln → im Stapel',
  loader: 'Lager ↔ Maschinen', crank: 'Handarbeit → Drehung', treadwheel: 'Handarbeit → Drehung', waterWheel: 'Fluss → Drehung',
  lift: 'Ziegel → Turm', catapult: 'Ziegel → Turm', trebuchet: 'Ziegel → Turm', storks: 'Ziegel → Turm',
};

const STAT: Record<Stat, string> = { strength: 'Kraft', speed: 'Tempo', skill: 'Geschick' };
/** Texte rund um die Schaftis. */
export const crew = {
  stats: (s: Stats3) => `Kraft ${s.strength} · Tempo ${s.speed} · Geschick ${s.skill}`,
  carries: 'Trägt Ziegel zum Turm', worksAt: (name: string) => `Arbeitet hier: ${name}`,
  state: (n: number, of: number, stat: Stat, points: number[]) => `Schaftis: ${n} von ${of} · ${STAT[stat]} ${points.length ? points.join(' und ') : 'zählt'}`,
  gain: (v: number) => `+${Math.round(v * 100)} % Tempo`, hands: (v: number) => `${Math.round(v * 100)} % Handarbeit`,
  call: 'C: Schafti holen', send: 'V: wegschicken', none: 'Kein freier Schafti da: neue gibt es im Laden am Fluss',
  slots: (n: number, stat: Stat) => `${n === 1 ? '1 Schafti' : `${n} Schaftis`} (${STAT[stat]})`,
};

const SORT_NAME: Record<Sort, string> = { blue: 'Blauer', orange: 'Oranger', red: 'Roter', gold: 'Goldener' };
/** Texte am Schafti-Laden. */
export const stallText = {
  sign: 'SCHAFTI-LADEN',
  buy: (name: string, cost: number) => `${name} kaufen: ${num(cost)} Schekel`,
  sort: (s: Sort) => `${SORT_NAME[s]} Schafti`, short: (n: number) => `Dir fehlen ${num(n)} Schekel`,
  look: 'Schau einen Schafti an, um ihn zu kaufen', soldOut: 'Alle verkauft',
  next: (s: number) => `Neue Schaftis in ${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`,
  hired: (name: string) => `${name} arbeitet jetzt für euch`,
};

/** Schilder an den Anschlüssen der Maschinen. */
export const ports = {
  color: { in: 'Blau', out: 'Orange', clay: 'Braun' },
  clay: 'Lehm hinein', sorted: 'Eingestellte Art heraus', rest: 'Rest heraus',
  into: (what = 'Ziegel') => `${what} hinein`, from: (what = 'Ziegel') => `${what} heraus`,
  takes: { polishStone: 'Einfache Ziegel', polishWheel: 'Einfache Ziegel', glazeKiln: 'Polierte Ziegel', scribe: 'Unbeschriftete Ziegel', sealPress: 'Unbeschriftete Ziegel' } as Partial<Record<MachineKind, string>>,
  gives: { polishStone: 'Polierte Ziegel', polishWheel: 'Polierte Ziegel', glazeKiln: 'Glasierte Ziegel', scribe: 'Beschriftete Ziegel', sealPress: 'Beschriftete Ziegel', crucible: 'Goldene Ziegel' } as Partial<Record<MachineKind, string>>,
  size: (w: number, d: number) => `${w} × ${d} Felder`,
};

/** Texte der Admin-Welt. */
export const ad = {
  title: 'Admin-Panel', close: 'P schließt das Panel', key: 'Admin', play: 'Weiterspielen', open: 'Admin-Welt', leave: 'Zum normalen Spiel',
  endless: 'Ohne Grenzen', money: 'Unendlich Geld', gold: 'Unendlich Gold', unlock: 'Alles freigeschaltet',
  speed: 'Tempo der Fabrik',
  tower: 'Turm', layer: '1 Schicht füllen', layers: '5 Schichten füllen', up: 'Nach oben', down: 'Zum Fluss',
  hands: 'Hände füllen', bricks: ['Einfach', 'Poliert', 'Glasiert', 'Golden'], carved: 'Golden, beschriftet',
  factory: 'Fabrik', buildAll: 'Alle Gebäude aufstellen', golems: '10 Schaftis', supply: 'Alle Maschinen füllen', upgrades: 'Alle Upgrades',
  built: (n: number) => (n ? `${n} Gebäude aufgestellt` : 'Es steht schon alles'),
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
    blow: 'Rechtsklick halten: trocken pusten', build: 'Klick: bauen · R: um 90° drehen · Rechtsklick: abbrechen',
  },
  info: {
    drying: (p: number) => `Trocknet: ${p} %`, clayNeeded: (n: number, of: number) => `Lehm: ${weight(n)} von ${weight(of)}`,
    crate: (n: number, of: number) => `${n} von ${of} Ziegeln`, full: 'Du trägst schon alles, was geht',
    handsFull: 'Erst die Ziegel verbauen', bowlFull: 'Mehr Lehm passt nicht hinein',
    fan: 'Trocknet alles im Umkreis', hopper: 'Füllt Formen im Umkreis',
    remove: (n: number) => `X: abreißen (+${n})`, tooLow: 'Weiter oben geht es weiter: die Treppe hinauf',
    belt: (n: number, jam: boolean) => jam ? `Stau · ${n} Ziegel auf dem Band` : `${n} Ziegel auf dem Band`,
    beltRemove: (n: number) => `X: dieses Feld abreißen · Umschalt+X: ganzes Band (+${n})`,
    hubSwap: 'Ersetzt das Förderband an dieser Stelle', beltClose: 'Verbindet beide Bänder',
    beltBlocked: 'Hier geht es nicht weiter', beltCrate: 'Beginnt an einem Ausgang', beltNoCrate: 'Hier kommt nichts heraus: Beginne an einem orangen Pfeil',
    beltInto: 'Endet an einem Eingang',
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
    slow: 'Tipp W, so schnell du kannst!', fast: 'Volles Tempo!', gain: (xp: number) => `+${xp.toLocaleString('de-DE', { maximumFractionDigits: 1 })} XP`,
    level: (level: number, xp: number, of: number) => `Tempo ${level} · ${Math.floor(xp)} / ${of} XP`,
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
    title: 'Der Turm steht.', time: 'Spielzeit', byHand: 'Von Hand gesetzt', byGolems: 'Von Schaftis gesetzt', byMachines: 'Von Maschinen gesetzt',
    earned: 'Schekel verdient', stars: 'Sternziegel', go: 'Oben umsehen',
  },
  keys: [
    ['WASD', 'laufen, auf dem Laufband W tippen'], ['Shift', 'rennen'], ['Leertaste', 'springen, Hantel drücken, vom Laufband absteigen'], ['Linksklick', 'schöpfen, füllen, nehmen, setzen, Schaftis kaufen'],
    ['Rechtsklick', 'trocken pusten, an Maschinen arbeiten, vom Trainingsgerät aufstehen'], ['Q', 'Baumenü'], ['B', 'ganzen Turm zeigen'], ['X', 'Maschine oder Bandfeld abreißen, gedrückt halten für mehrere Felder'], ['Umschalt+X', 'ganzes Band abreißen'], ['C / V', 'Schafti an die Maschine holen / wegschicken'], ['U', 'Maschine ausbauen'], ['E', 'Ziegel einlagern, Karren abstellen'], ['Esc', 'Pause'],
  ],
};

export const num = (n: number) => Math.floor(n).toLocaleString('de-DE');
const meters = (n: number) => `${n.toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} m`;
