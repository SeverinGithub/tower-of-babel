# Prompt: erste rohe Alpha

> Umgesetzt am 27.12.2026. Bleibt als Beschreibung der Alpha stehen.

Bau die erste spielbare Alpha von „How They Built the Tower of Babel“, einem 3D-Incremental-Game im Browser aus der Egoperspektive.

Lies zuerst `CLAUDE.md` (Technik, Aufbau, Regeln), `docs/GAME-DESIGN.md` (Konzept und Startwerte) und `src/sim/blueprint.ts` (Turmform).

Die Alpha soll eine Frage beantworten: Macht die Schleife aus Lehm, Trocknen, Setzen und Automatisieren Spaß? Deshalb zählt ein flüssiger, vollständiger Ablauf mehr als Inhalt oder Grafik. Einfache Formen aus Three.js-Geometrie genügen, das Spielgefühl beim Setzen eines Blocks aber nicht: Das passiert 4.857-mal und muss sich jedes Mal gut anfühlen.

## So spielt es sich

Ich stehe auf einer freien sandigen Ebene. Auf einer Seite fließt der Euphrat mit Lehm am Ufer, daneben stehen drei leere Holzformen, dahinter leuchtet am Boden die erste Schicht des Turms als Blaupause. Sonst ist da nichts.

Ich schöpfe Lehm, fülle eine Form, puste sie trocken, nehme die Ziegel und trage sie als sichtbaren Stapel zur Baustelle. Jeder Ziegel rastet mit Klack, Staubwolke und aufsteigender Münzzahl in die Blaupause ein. Vom Geld kaufe ich zuerst bessere Handarbeit, dann Maschinen. Am Ende stehe ich auf der Spiralrampe und sehe zu, wie unten alles von allein läuft.

## Umfang

**Welt und Steuerung**
- Ebene, Fluss, ein paar Palmen, warme Sonne mit Schatten, leichter Dunst.
- WASD, Maus mit Pointer Lock, Shift zum Rennen, Leertaste zum Springen, Esc für die Pause.
- Der Spieler steigt Stufen von einer Blockhöhe automatisch hoch, sonst ist die Spiralrampe nicht begehbar. Kollision über Höhenabfrage des Turms, ohne Physik-Engine.
- Wer einen Block an der eigenen Position setzt oder gesetzt bekommt, wird nach oben geschoben und steckt nie fest.

**Handarbeit**
- Linke Maustaste schöpft Lehm, füllt Formen, nimmt Ziegel und setzt sie. Welche Aktion gerade möglich ist, steht am Fadenkreuz.
- Rechte Maustaste gedrückt halten: Form anpusten, mit sichtbarem Trocknungsfortschritt.
- Beim Setzen rastet der Ziegel in den nächsten freien Platz der aktiven Schicht nahe dem Blickpunkt ein. Gedrückt halten setzt weiter, solange Ziegel da sind. Niemand soll einzelne Pixel treffen müssen.

**Turm**
- Den Alpha-Turm aus `src/sim/blueprint.ts` verwenden: 4.857 Blöcke, 32 Schichten.
- Nur die aktive Schicht leuchtet. Ist sie voll, gibt es einen kleinen Moment mit Ton und Lichtwelle, dann leuchtet die nächste.
- Gedrückte Taste B zeigt den ganzen Turm als Geisterbild.
- Gesetzte Ziegel unterscheiden sich leicht im Farbton, damit die Wand lebendig aussieht.
- Sternziegel: Nach je 200 gesetzten Blöcken leuchtet ein Platz der aktiven Schicht 90 Sekunden lang golden und bringt den 30-fachen Wert.

**Kaufen und Automatisieren**
- Taste Q öffnet das Baumenü mit allen Käufen aus der Tabelle in `docs/GAME-DESIGN.md`. Upgrades wirken sofort, Formen und Maschinen platziere ich mit einer Vorschau auf dem Boden, grün für erlaubt, rot für blockiert. Auf Turmfläche und Wasser darf nichts stehen.
- Mit X entferne ich die angesehene Maschine und bekomme den halben Preis zurück.
- Lehmtrichter, Fächer, Ziegelkiste und Lehmling ergeben zusammen eine Kette, die ohne mich läuft. Der Lehmtrichter zieht in der Alpha Lehm aus dem Nichts, wenn er in Ufernähe steht.
- Lehmlinge laufen sichtbar mit ihrem Ziegel zur Baustelle, die Rampe hinauf, und setzen ihn. Einfache Wegpunkte entlang der Spirale reichen als Wegfindung. Zwei Lehmlinge zielen nie auf denselben Platz.

**Drumherum**
- HUD: gesetzte Blöcke von 4.857, aktive Schicht mit Fortschritt, Schekel, getragene Ziegel, Blöcke pro Minute.
- Kurze Hinweise für die ersten Schritte, die verschwinden, sobald ich sie ausgeführt habe.
- Töne für Schöpfen, Füllen, Aufnehmen, Setzen, Kaufen und fertige Schicht, erzeugt mit der Web Audio API. Lautstärkeregler in der Pause.
- Automatisches Speichern alle 10 Sekunden und beim Verlassen der Seite in `localStorage`. Neustart in der Pause mit Rückfrage.
- Ist der letzte Block gesetzt, fährt die Kamera einmal um den Turm und zeigt Spielzeit und Statistik. Danach kann ich weiter herumlaufen.
- Mit `?debug` in der Adresse gibt es Tasten für Geld, zehnfache Geschwindigkeit und „Schicht füllen“ sowie eine FPS-Anzeige. Das brauchen wir zum Testen.

## Nicht in der Alpha

Förderbänder, Wellen und Antrieb, Katapulte, Glasieren und Gold, Monumente, Sprachverwirrung, Koop, Handysteuerung. Dafür gibt es Issues. Bau keine Platzhalter dafür ein.

## Prüfen

Tests für die Simulation:
- Die Blaupause hat 4.857 Blöcke in 32 Schichten, und entlang der Rampenmitte ist keine Stufe höher als ein Block.
- Handarbeit vom Schöpfen bis zum Setzen bringt das richtige Geld.
- Eine Kette aus Trichter, Form, Kiste und Lehmling setzt Blöcke ohne Spieler.
- Speichern und Laden ergibt denselben Zustand.
- Ein kompletter Turm lässt sich im Zeitraffer fertigstellen, ohne dass die Simulation hängen bleibt.

Danach spielst du im Browser selbst: die ersten zehn Minuten ohne Debug-Hilfen, dann mit `?debug` bis zum fertigen Turm. Schau dir Screenshots an und behebe, was hässlich, verwirrend oder zäh ist. Miss die FPS bei vollem Turm und mit 20 Lehmlingen.

## Abschluss

- GitHub-Workflow, der bei Pull Requests `npm test` und `npm run build` ausführt.
- README um „Spiel starten“ und die Steuerung ergänzen, den Stand aktualisieren.
- Startwerte im Design-Dokument anpassen, falls du sie beim Spielen geändert hast.
- Alles auf `main` committen und pushen. Das ist die einzige Ausnahme von der Branch-Regel.
- Das Issue „Erste rohe Alpha bauen“ schließen. Bekannte Schwächen als Issues anlegen.

Berichte am Ende kurz: was spielbar ist, was du beim Spielen geändert hast, die gemessenen FPS und was sich noch nicht gut anfühlt.
