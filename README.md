# How They Built the Tower of Babel

Ein 3D-Incremental-Game im Browser: Du schöpfst Lehm am Euphrat, trocknest Ziegel und füllst damit Block für Block die Blaupause des Turms von Babel. Jeder Block bringt Geld, und nach und nach übernehmen Maschinen und Lehmlinge die Arbeit.

**Stand:** Die erste rohe Alpha ist spielbar, vom ersten Klumpen Lehm bis zur Turmspitze (23.034 Blöcke, 157,5 m). Bis zu acht Spieler bauen gemeinsam. Als Nächstes: die Startwerte anpassen ([Issue 2](../../issues/2)).

## Spiel starten

Braucht [Node.js](https://nodejs.org) ab Version 22.

```bash
npm install
npm run dev
```

Dann die angezeigte Adresse im Browser öffnen. Mit `?debug` am Ende der Adresse gibt es Tasten für Geld (M), zehnfaches Tempo (T), „Schicht füllen“ (L) und Gold (G).

Mit `?admin` am Ende der Adresse (oder dem Knopf „Admin-Welt“ im Hauptmenü auf localhost) startet eine Spielwiese mit unendlich Geld und Gold und allen Gebäuden. P öffnet das Admin-Panel. Sie hat einen eigenen Spielstand.

| Taste | Wirkung |
| --- | --- |
| WASD, Shift, Leertaste | laufen, rennen, springen (reicht auf einen Block) |
| Linksklick (auch halten) | Lehm schöpfen, Form füllen, Ziegel nehmen und setzen |
| Rechtsklick halten | Form trocken pusten, an einer Maschine arbeiten |
| Q | Baumenü, darin F für die Suche |
| E | Ziegel ins Lager legen, Karren oder Sänfte abstellen |
| U | angesehene Maschine ausbauen |
| R, Rechtsklick | beim Bauen: um 90° drehen, abbrechen |
| Linksklick, Leertaste, Rechtsklick | Hantelbank: hinlegen, Hantel drücken, aufstehen |
| Linksklick, W oder S tippen, Leertaste oder Q | Laufband: aufsteigen, laufen, absteigen |
| X | angesehene Maschine abreißen, halber Preis zurück |
| B halten | ganzen Turm als Geisterbild zeigen |
| Esc | Pause, Einstellungen, zurück ins Hauptmenü |

Der Spielstand liegt im Browser und wird automatisch gespeichert.

## Gemeinsam spielen

1. Einer wählt im Menü „Gemeinsam spielen“ und „Spiel hosten“ und gibt den sechsstelligen Code weiter.
2. Die anderen öffnen das Spiel, wählen ebenfalls „Gemeinsam spielen“, geben den Code ein und treten bei.

Alle brauchen dieselbe Fassung des Spiels. Der Spielstand liegt beim Host, der eigene Turm der Gäste bleibt unverändert. Schließt der Host das Spiel, ist die Runde vorbei.

Die Browser verbinden sich direkt miteinander (WebRTC). Den Aufbau vermittelt der öffentliche Dienst von [PeerJS](https://peerjs.com). Die Mitspieler können dabei gegenseitig ihre IP-Adresse sehen, und in streng abgeschirmten Netzwerken klappt die Verbindung unter Umständen nicht.

## Zusammen weiterbauen

Alle Todos sind [GitHub Issues](../../issues). Ein Todo erledigen:

1. Einmalig das Repo klonen und `gh auth login` ausführen.
2. Im Projektordner Claude Code starten und eingeben:

> Lies prompts/02-todo.md und erledige das nächste freie Todo.

Ein bestimmtes Todo geht auch: „… und erledige Issue 7.“

Claude trägt dich beim Issue ein, arbeitet auf einem eigenen Branch und öffnet einen Pull Request. Der jeweils andere probiert ihn kurz aus und merged. Neue Ideen kommen als neues Issue dazu.

## Was liegt wo

| Datei | Inhalt |
| --- | --- |
| [docs/GAME-DESIGN.md](docs/GAME-DESIGN.md) | Das Spiel: Vorbild, Mechaniken, eigene Ideen, Zahlen |
| [CLAUDE.md](CLAUDE.md) | Regeln für Code und Zusammenarbeit, liest Claude automatisch |
| [prompts/](prompts) | Fertige Prompts zum Starten |
| [src/data/balance.ts](src/data/balance.ts) | Preise, Zeiten und Werte der Grundlagen |
| [src/data/buildings.ts](src/data/buildings.ts) | Alle weiteren Gebäude: Preise, Zeiten, Freischaltung |
| [src/sim/blueprint.ts](src/sim/blueprint.ts) | Durchgerechnete Turmform |
| [src/sim/stairs.ts](src/sim/stairs.ts) | Wendeltreppe, die mit dem Turm mitwächst |
