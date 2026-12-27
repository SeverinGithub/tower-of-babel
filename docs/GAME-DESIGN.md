# Game-Design

## Das Spiel in einem Satz

Du startest mit einer Lehmschale auf einer leeren Ebene am Euphrat und baust Block für Block den Turm von Babel, erst von Hand, am Ende mit einer lärmenden Fabrik, die Ziegel durch die Luft schießt.

## Was das Vorbild gut macht

Vorbild ist [How They Built the Pyramids](https://store.steampowered.com/app/5458210/) (Pattez Games, erschienen am 13.11.2026, Koop für 1 bis 8 Spieler, nur Windows). Diese Punkte tragen das Spiel und sollen bei uns genauso funktionieren:

1. **Ein riesiges Ziel, das man immer sieht.** 23.426 Steine in 26 Schichten. Jeder Handgriff ist als Fortschritt am Bauwerk sichtbar.
2. **Egoperspektive.** Man trägt den absurd hohen Ziegelstapel selbst vor der Nase.
3. **Jede Handarbeit nervt genau dann, wenn die Maschine dafür bezahlbar wird.**
4. **Der Engpass wandert:** erst Lehm, dann Trocknen, dann Tragen, dann der Weg nach oben.
5. **Alberne Lösungen sind echte Lösungen.** Katapulte, Tauben und Trommeln sind Teil der Logistik.

## Elemente des Vorbilds und unsere Version

Die Angaben zum Vorbild stammen von der Steam-Seite, deren Screenshots und Fan-Guides (Stand November/Dezember 2026). Einzelne Zahlen können durch Patches überholt sein.

| Vorbild | Bei uns | Phase |
| --- | --- | --- |
| Lehmschale am Nil | Lehmschale am Euphrat | Alpha |
| Formen, Trocknen, Anpusten mit rechter Maustaste | gleich | Alpha |
| Ziegel tragen und auf der leuchtenden Schicht setzen | gleich, Blaupause des Turms | Alpha |
| Münzen pro Stein, höhere Schichten zahlen mehr | gleich, Währung Schekel | Alpha |
| Goldener Stein: nach 200 Steinen, 90 Sekunden Zeit, 30-facher Wert | Sternziegel, gleiche Regel | Alpha |
| Hammer mit Blaupausen-Menü | gleich | Alpha |
| Ventilator, Lehmtrichter, Ziegelkiste | Palmwedel-Fächer, Lehmtrichter, Ziegelkiste | Alpha |
| Shabti mit Kraft, Tempo, Ausdauer, Geschick | Lehmlinge: kleine Golems, die du selbst aus Lehm formst | Alpha: einfacher Träger, später Werte und Berufe |
| Fitnessgeräte für Kraft und Tempo | Trainingsplatz | Alpha: nur Kauf-Upgrades |
| Förderbänder, Rampen, Sortierer, Trolley | gleich, dazu Aufzug an der Rampe | Fabrik |
| Wasserrad, Tretrad, Kurbel, Wellen mit Drehzahl und Belastung | gleich | Fabrik |
| Schwimmbagger, Schlammrad | Lehmbagger, Schöpfwerk | Fabrik |
| Trebuchet, Katapult, Taubenschlag, Spielerschleuder | gleich, Störche statt Tauben | Chaos |
| Trommel, Peitsche, Horn, Katze | Trommel, Horn, Ziege, die Ziegel klaut | Chaos |
| Polieren, Glasieren, Vergolden | Brennen, blau Glasieren (Ischtar-Tor), Vergolden | Veredelung |
| Goldwäsche mit Sieb und Wiege, Schmelztiegel, Blasebalg | gleich | Veredelung |
| Schreiberbank, Druckerpresse | Keilschrift: Ziegel selbst beschriften, Rollsiegel als Presse | Veredelung |
| Fünf Monumente mit Segen für alle | siehe unten | Monumente |
| Händler auf dem Nil | Händler im Rundboot (Quffa) | Monumente |
| Abschluss, Punktewertung, Zeitbonus, größere Pyramide | Sprachverwirrung und größerer Turm | Endspiel |
| Koop für 1 bis 8 | Koop | Endspiel |

### Monumente

| Monument | Segen |
| --- | --- |
| Ischtar-Tor | schnelleres Trocknen |
| Prozessionsstraße | schneller laufen und klettern |
| Hängende Gärten | bessere Veredelung |
| Löwe von Babylon | mehr Schekel pro Block |
| Zikkurat | mehr Ziegel pro Stapel |

Ein Monument wirkt erst, wenn es ganz steht. Besseres Material macht den Segen stärker.

## Was unseres cooler macht

**Der Turm ist sein eigener Weg.** Die Pyramide braucht Leitern. Unser Turm hat eine Spiralrampe, die beim Bauen mitwächst. Man läuft, karrt und legt Förderbänder auf dem, was man gerade gebaut hat, und sieht dabei die Fabrik unter sich kleiner werden.

**Der Turm lebt.** Fertige Umrundungen bekommen Bögen mit Licht, Stoffbahnen, Marktstände, Gärten und Bewohner. Ab einer gewissen Höhe baut man durch die Wolken.

**Sprachverwirrung.** Je höher der Turm, desto mehr Sprachen sprechen die Lehmlinge. Gruppen mit verschiedenen Sprachen missverstehen Aufträge auf komische Weise, etwa Ziegel im Fluss statt auf dem Turm. Dolmetscher, Schilder und Trommelsignale helfen. Das ist ein Logistikrätsel, das die Fabrik im späten Spiel frisch hält.

**Der Neustart gehört zur Geschichte.** Ist der Turm fertig, kommt der Blitz, die Sprachen zerfallen und alle ziehen fort. Du behältst „Zungen“: dauerhafte Boni, je eine pro gemeisterter Sprache. Dann beginnt ein größerer Turm.

**Bitumen.** In der Geschichte dient Erdpech als Mörtel. Später gibt es Bitumenquellen: Mit Mörtel gesetzte Ziegel zählen mehr, kosten aber eine zweite Lieferkette.

## Die Turmform

`reference/blueprint.mjs` erzeugt die Blaupause: konzentrische Blockringe, ein sich verjüngender Rundturm, Bogenfenster und eine Terrasse, die als durchgehende Spirale nach oben läuft.

| Turm | Blöcke | Schichten | Umrundungen | Höhe |
| --- | --- | --- | --- | --- |
| Alpha | 4.857 | 32 | 4 | 19,2 m |
| Groß | 44.521 | 64 | 8 | 38,4 m |

Gebaut wird Schicht für Schicht. Nur die aktive Schicht leuchtet, der Rest der Blaupause ist unsichtbar. Mit gedrückter Taste B sieht man den ganzen Turm als schwaches Geisterbild.

Die Terrasse ist nur begehbar, wenn die Schichten darunter fertig sind. Wo die aktive Schicht gerade liegt, führt die Rampe also immer bis knapp darunter.

## Startwerte

Das sind Schätzungen zum Losspielen, noch nicht erprobt. Sie gehören in `src/data/`.

| Wert | Start |
| --- | --- |
| Schaufeln pro Form | 3 |
| Ziegel pro Form | 2 |
| Trockenzeit | 20 s, beim Anpusten dreimal so schnell |
| Tragen | 2 Ziegel |
| Formen am Anfang | 3 |
| Schekel pro Block | 1 + Schichtnummer / 4, abgerundet (erste Schicht = 0) |

| Kauf | Preis | Preis je weiterem | Wirkung |
| --- | --- | --- | --- |
| Weitere Form | 15 | +15 % | mehr Ziegel gleichzeitig |
| Kraft | 25 | +60 % | +1 Ziegel tragen |
| Tempo | 30 | +60 % | +8 % Laufgeschwindigkeit |
| Größere Schale | 40 | einmalig | eine Schaufel füllt eine Form |
| Palmwedel-Fächer | 80 | +25 % | Formen im Umkreis trocknen doppelt so schnell |
| Ziegelkiste | 120 | +25 % | sammelt fertige Ziegel im Umkreis ein |
| Lehmtrichter | 200 | +30 % | füllt Formen im Umkreis von selbst |
| Lehmling | 250 | +20 % | trägt Ziegel aus der Kiste zum Turm und setzt sie |

Zielgefühl: erster Kauf nach etwa 2 Minuten, erste Maschine nach etwa 5, erster Lehmling nach etwa 15. Der Alpha-Turm soll in 2 bis 3 Stunden fertig sein.

## Name

Der Titel ist ein Arbeitstitel. Er liegt sehr nah am Vorbild. Vor einer Veröffentlichung braucht das Spiel einen eigenständigen Namen.
