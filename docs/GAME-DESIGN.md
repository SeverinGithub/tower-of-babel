# Game-Design

## Das Spiel in einem Satz

Du startest mit einem kleinen Topf Lehm auf einer leeren Ebene am Euphrat und baust Block für Block den Turm von Babel, erst von Hand, am Ende mit einer lärmenden Fabrik, die Ziegel durch die Luft schießt.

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
| Lehmschale am Nil | Kleiner Lehmtopf am Euphrat, später ein großer Eimer | Alpha |
| Formen, Trocknen, Anpusten mit rechter Maustaste | gleich | Alpha |
| Ziegel tragen und auf der leuchtenden Schicht setzen | gleich, Blaupause des Turms | Alpha |
| Münzen pro Stein, höhere Schichten zahlen mehr | gleich, Währung Schekel | Alpha |
| Goldener Stein: nach 200 Steinen, 90 Sekunden Zeit, 30-facher Wert | Sternziegel, gleiche Regel | Alpha |
| Hammer mit Blaupausen-Menü | gleich | Alpha |
| Ventilator, Lehmtrichter, Ziegelkiste | Palmwedel-Fächer, Lehmtrichter, Ziegelkiste | Alpha |
| Shabti mit Kraft, Tempo, Ausdauer, Geschick | Schaftis mit Kraft, Tempo und Geschick, zu kaufen im Laden am Fluss. Sie tragen Ziegel oder arbeiten an einer Maschine. Ausdauer gibt es nicht | Alpha |
| Fitnessgeräte für Kraft und Tempo | Hantelbank mit Minispiel für Kraft, Laufband mit schnellem Tippen für Tempo, beides zusätzlich zum Kauf-Upgrade | Alpha |
| Förderbänder, Rampen, Sortierer, Trolley | Bänder in einem Zug verlegt, auch die Treppe hinauf. Rest später, dazu Aufzug an der Rampe | Fabrik |
| Wasserrad, Tretrad, Kurbel, Wellen mit Drehzahl und Belastung | gleich | Fabrik |
| Schwimmbagger, Schlammrad | Lehmbagger, Schöpfwerk | Fabrik |
| Trebuchet, Katapult, Taubenschlag, Spielerschleuder | gleich, Störche statt Tauben | Chaos |
| Trommel, Peitsche, Horn, Katze | Trommel, Horn und Ziege. Eine Peitsche gibt es bei uns nicht. Dass die Ziege Ziegel klaut, kommt noch (Issue 14) | Chaos |
| Polieren, Glasieren, Vergolden | Brennen, blau Glasieren (Ischtar-Tor), Vergolden | Veredelung |
| Goldwäsche mit Sieb und Wiege, Schmelztiegel, Blasebalg | gleich | Veredelung |
| Schreiberbank, Druckerpresse | Keilschrift: Ziegel selbst beschriften, Rollsiegel als Presse | Veredelung |
| Fünf Monumente mit Segen für alle | siehe unten | Monumente |
| Händler auf dem Nil | Händler im Rundboot (Quffa) | Monumente |
| Abschluss, Punktewertung, Zeitbonus, größere Pyramide | Sprachverwirrung und größerer Turm | Endspiel |
| Koop für 1 bis 8 | gleich: einer hostet, bis zu 7 treten mit einem Code bei. Turm, Geld und Upgrades gehören allen, Lehm und Ziegel trägt jeder selbst | Alpha |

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

**Sprachverwirrung.** Je höher der Turm, desto mehr Sprachen sprechen die Schaftis. Gruppen mit verschiedenen Sprachen missverstehen Aufträge auf komische Weise, etwa Ziegel im Fluss statt auf dem Turm. Dolmetscher, Schilder und Trommelsignale helfen. Das ist ein Logistikrätsel, das die Fabrik im späten Spiel frisch hält.

**Der Neustart gehört zur Geschichte.** Ist der Turm fertig, kommt der Blitz, die Sprachen zerfallen und alle ziehen fort. Du behältst „Zungen“: dauerhafte Boni, je eine pro gemeisterter Sprache. Dann beginnt ein größerer Turm.

**Bitumen.** In der Geschichte dient Erdpech als Mörtel. Später gibt es Bitumenquellen: Mit Mörtel gesetzte Ziegel zählen mehr, kosten aber eine zweite Lieferkette.

## Das Raster

Alles, was man platziert, liegt auf einem Raster aus 1 m großen Zellen. Man sieht es nur beim Bauen. Ein Turmblock belegt genau 3 × 3 Zellen, ein kleiner Block eines Monuments genau eine. Größen und Anschlüsse aller Gebäude stehen in `src/data/grid.ts`.

- Jedes Gebäude belegt ein festes Rechteck aus Zellen, sein Modell passt hinein. Gedreht wird in 90-Grad-Schritten.
- Bänder laufen von Zelle zu Zelle, auch auf der Treppe.
- Ziegel gehen nur an festen Anschlüssen hinein und heraus. Blau heißt hinein, orange heißt heraus, braun heißt Lehm. Ein Pfeil auf der Zelle davor zeigt, wo noch kein Band anliegt.
- Veredler und Werfer haben für Eingang und Ausgang je eine eigene Zelle mit Ablage, auf der die Ziegel liegen.
- Lehm fließt nicht über Bänder. Er kommt von Hand oder aus Trichter und Schöpfwerk im Umkreis. Auch Verlader, Lager, Öfen und Wellen wirken weiter im Umkreis.
- Karren und Schaftis bewegen sich frei.
- Vor fast jeder Maschine liegt ein Platz für Schaftis. Er belegt keine Zelle.

## Die Turmform

`src/sim/blueprint.ts` erzeugt die Blaupause: ein hoher, schlanker Rundturm aus geraden Quadern in einem quadratischen Raster, ohne Fenster, mit einer Terrasse, die als durchgehende Spirale nach oben läuft. Er steht rund 47 m hinter dem Arbeitsplatz am Fluss.

| Blöcke | Schichten | Umrundungen | Höhe | Durchmesser unten |
| --- | --- | --- | --- | --- |
| 23.034 | 63 | 7 | 157,5 m | 108 m |

Ein Quader misst 3 × 3 × 2,5 m, ungefähr wie im Vorbild. Dessen Höhe ergibt sich aus 65 m und 26 Schichten, die Breite ist aus Screenshots geschätzt.

Auf der Terrasse liegt innen eine flache Wendeltreppe (`src/sim/stairs.ts`), weil eine Blockstufe zu hoch zum Gehen ist. Sie beginnt vor dem Turm auf dem Boden, endet immer an der aktiven Schicht und wächst mit jeder fertigen Schicht. Ein Sprung reicht genau auf einen Block, so kommt man auch aus Baulücken heraus.

Gebaut wird Schicht für Schicht. Nur die aktive Schicht leuchtet, der Rest der Blaupause ist unsichtbar. Mit gedrückter Taste B sieht man den ganzen Turm als schwaches Geisterbild.

Die Terrasse ist nur begehbar, wenn die Schichten darunter fertig sind. Die Treppe führt deshalb immer genau bis zur aktiven Schicht.

## Der Look

Warm und gemalt, wie ein Aquarell in der Mittagssonne: goldgelbe Blöcke, jeder in einem eigenen Ton, glattes Holz in Ocker, blasser Himmel mit flachen Pinselwolken. Schatten sind weich und warm, schwarze Konturen gibt es nicht. Der Humor steckt in den Modellen. Öfen haben ein Gesicht und das Feuer im Maul, die Ziegelpresse kaut, der Blasebalg pustet mit vollen Backen, und auf manchen Turmblöcken haben Maurer herumgekritzelt.

- Alle Texturen malt `src/render/comic-textures.ts` beim Start selbst. Es gibt keine Bilddateien.
- Modelle entstehen aus `shapes.ts` und `parts.ts`. Die Farbe bestimmt das Material, Holzfarben werden also von selbst zu Holz.
- Ein gemeinsames Material (`comic-material.ts`) zeichnet alles Feste. Kontaktschatten, feine braune Kanten, Leuchten und Farbstimmung legt `comic-pipeline.ts` in einem Durchgang über das fertige Bild, deshalb kosten sie bei 23.034 Blöcken nicht mehr als bei einem.
- Himmel und Wolken stehen in `sky.ts`, Sonne und Dunst in `world.ts`.
- Anschlüsse behalten ihre Signalfarben, damit man sie auf einen Blick erkennt.

## Startwerte

Die Werte stehen in `src/data/balance.ts` und `src/data/buildings.ts`, nur dort. Hier steht, was sie bewirken sollen und was wir dazu gemessen haben.

Zielgefühl: erster Kauf nach etwa 2 Minuten, erste Maschine nach etwa 5, erster Schafti nach etwa 15. Der Turm soll in rund 4 Stunden fertig sein.

Mit den aktuellen Werten braucht ein simulierter Spieler:

| Moment | Spielzeit |
| --- | --- |
| Erster Kauf | 1,2 min |
| Erste Maschine (Fächer) | 5 min |
| Ziegelkiste, Lehmtrichter | 8 min, 11 min |
| Erster Schafti | 14 min |
| Halber Turm | 120 min |
| Turm fertig, mit 50 Schaftis | 230 min |

Die Handarbeit ist dabei nur als Zeitmodell gerechnet, nicht Schritt für Schritt gespielt.

Echte Menschen spielen anders. Diese Zahlen ersetzen das Ausprobieren nicht.

Die Tabelle stammt aus der Zeit vor den Einzelformen und muss neu gemessen werden.

### Lehm und Formen

Lehm wird in Gramm gerechnet. In eine Form passen genau 600 g, daraus wird ein Ziegel. Am Anfang stehen neun Formen da, drei mal drei. Der kleine Topf fasst 1,2 kg, also zwei Formen. Das Upgrade „Großer Eimer“ ersetzt ihn durch einen sichtbar größeren Eimer mit 6 kg für zehn Formen. Beide sind mit zwei Schaufeln voll. Fächer, Kiste und Trichter reichen so weit, dass jeder von ihnen alle neun Formen vom Start erreichen kann.

### Förderbänder

Ein Band ist eine Linie, die man mit gehaltener Maustaste zieht, auch im Laufen. Es kostet pro Meter. Am Anfang nimmt es Ziegel aus einer Kiste im Umkreis, am Ende füllt es eine Kiste oder bleibt offen. An offenen Enden bedienen sich Spieler und Schaftis. Auf der Wendeltreppe wächst das Band mit dem Turm mit, indem man es verlängert. Schaftis bleiben dann oben, solange dort Ziegel ankommen. Rot heißt Stau.

X nimmt das angesehene Feld heraus, gedrückt halten eins nach dem anderen, Umschalt+X das ganze Band. Der Rest bleibt stehen. Eine Lücke schließt man, indem man das vordere Band bis zum Anfang des hinteren zieht, dann ist es wieder ein Band.

Zusammenführung, Verteiler, Sortierer und Stapler setzt man einfach auf ein Band. Sie ersetzen es an dieser Stelle, drehen sich in Laufrichtung und übernehmen die Ziegel, die dort lagen. Direkt an einer Maschine muss ein Feld Band stehen bleiben, und der Stapler passt nicht in eine Kurve.

### Gebäude

Alle Gebäudearten sind in einer ersten Fassung im Spiel. Preise, Zeiten und Freischaltungen stehen in `src/data/buildings.ts`. Sie sind geschätzt und noch nicht in einem ganzen Durchlauf erprobt.

- **Eine Aufgabe pro Gebäude:** Sie steht in `src/data/tasks.ts` und erscheint im Baumenü und beim Ansehen, dazu, was hineingeht und herauskommt. Ein neues Gebäude braucht eine Aufgabe, die noch keins auf dieselbe Weise erfüllt. Deshalb sind in Produktion V2 sechzehn Gebäude weggefallen, darunter Formenregal, Greifarm, Arbeitsposten und Affe.
- **Baumenü:** neun Kategorien, dazu „Zuletzt“ und „Du selbst“ für die eigenen Upgrades. F springt in die Suche. Gebäude schalten sich mit der Zahl gesetzter Blöcke frei.
- **Ziegelarten:** einfach, poliert, glasiert, golden, jede auch beschriftet. Bessere Ziegel zahlen mehr (×1, ×2, ×5, ×30, beschriftet noch einmal ×2), zählen in der Wertung mehr und sind am Turm zu sehen.
- **Handarbeit:** An Schleifstein, Schreiberbank, Goldsieb, Schmelztiegel, Kurbel und Tretrad hält man die rechte Maustaste. Ein Schafti an der Maschine übernimmt das.
- **Antrieb:** Quellen, Wellen und Maschinen verbinden sich von allein, wenn sie nah genug stehen. Jede Quelle trägt eine bestimmte Belastung. Ein überlastetes Netz wird langsamer, bleibt aber nicht stehen.
- **Der Weg nach oben:** Der Aufzug reicht bis Schicht 26, Katapult und Trebuchet je nach Abstand, die Störche überallhin. Neben einem Lager laden diese Maschinen selbst nach.
- **Gold:** ein gemeinsamer Vorrat aller Spieler. Goldtruhen vergrößern ihn.
- **Ausbau:** Viele Maschinen lassen sich mit U dreimal verbessern.
- **Rundboot:** Es legt regelmäßig am Anleger an und bringt jedes Mal ein anderes Angebot.

Bewusst einfacher als im Vorbild: Niemand ermüdet durch Hitze. Schatten, Wasser und Essen geben stattdessen Boni.

### Schaftis

Schaftis gibt es nur im Schafti-Laden. Er steht fest am Fluss, vom Start aus neben den ersten Formen. Auf der Theke stehen vier, alle fünf Minuten kommen neue. Man schaut einen an, sieht Name, Sorte, Werte und Preis und kauft ihn mit einem Klick. Wer weg ist, ist weg, bis das Angebot wechselt.

Jeder hat drei Werte von 1 bis 5. Die Sorte bestimmt den Bereich: Blau 1 bis 3, Orange 2 bis 4, Rot 3 bis 5, Gold 4 bis 5. Je besser, desto seltener. Der Preis steigt mit der Summe der Werte und mit jedem gekauften Schafti. Die Zahlen stehen in `src/data/stall.ts` und sind geschätzt.

Ohne Platz an einer Maschine trägt er Ziegel zum Turm: Kraft heißt mehr Ziegel, Tempo schneller laufen, Geschick schneller setzen. Mit C holt man den passendsten freien an die Maschine, die man ansieht, mit V schickt man ihn zurück zum Tragen.

An jeder Maschine zählt genau ein Wert. Jeder Punkt macht sie 10 % schneller. Bei Handarbeit ersetzt der Schafti den Spieler, mit 50 bis 90 % von dessen Tempo. Welche Maschine wie viele Plätze hat und welcher Wert dort zählt, steht in `src/data/crew.ts`. Freie Plätze zeigt ein durchsichtiger Platzhalter. Die Werte sind geschätzt und noch nicht in einem ganzen Durchlauf erprobt.

### Hantelbank

Eine Bank steht von Anfang an fest neben den ersten Formen, rechts, wenn man vom Fluss zum Turm schaut. Sie kostet nichts, lässt sich nicht abreißen und ist nicht im Baumenü. Früher gekaufte Bänke bleiben stehen. Eine Nadel läuft über eine Leiste. Linksklick legt den Spieler rücklings auf die Bank, Rechtsklick lässt ihn aufstehen. Die Leertaste im goldenen Feld zählt als Zug, die Mitte gibt doppelt so viele XP wie der Rand. Treffer in Folge erhöhen Combo und XP, machen die Nadel aber schneller. Daneben setzt die Combo auf null. Zwischen den Zügen gibt es keine Pause, das goldene Feld springt sofort weiter. Jede der 10 Stufen trägt einen Ziegel mehr, zusätzlich zum Kauf-Upgrade „Kraft“. Ohne Training trägt man nur einen Ziegel, damit sich die Bank von Anfang an lohnt. Die Kraft gehört dem Spieler, nicht der Gruppe. Die Werte sind geschätzt und noch nicht im Spielverlauf erprobt.

### Laufband

Ein Laufband steht fest neben der Hantelbank und ist wie sie weder zu kaufen noch abzureißen. Linksklick stellt den Spieler aufs Band. Jeder Tastendruck auf W oder S ist ein Schritt und beschleunigt es, ohne Schritte wird es langsamer. Ein Schritt gibt 1 XP, ab 4 m/s sind es 2. Gedrückt halten zählt nicht. Leertaste, Q oder Rechtsklick steigen ab. Jede der 10 Stufen macht den Spieler 10 % schneller, zusätzlich zum Kauf-Upgrade „Tempo“. Ohne Training ist man bewusst langsam. Auch das Tempo gehört dem Spieler, nicht der Gruppe. Die Werte sind geschätzt und noch nicht im Spielverlauf erprobt. Turnzeug erhöht die XP wie an der Bank.

## Name

Der Titel ist ein Arbeitstitel. Er liegt sehr nah am Vorbild. Vor einer Veröffentlichung braucht das Spiel einen eigenständigen Namen.
