# How They Built the Tower of Babel

Ein 3D-Incremental-Game im Browser: Du schöpfst Lehm am Euphrat, trocknest Ziegel und füllst damit Block für Block die Blaupause des Turms von Babel. Jeder Block bringt Geld, und nach und nach übernehmen Maschinen und Lehmlinge die Arbeit.

**Stand:** Konzept fertig, noch kein Spielcode. Der nächste Schritt ist die Alpha.

## Die Alpha bauen

Das macht **einer** von uns, bevor die Todos verteilt werden. Im Projektordner Claude Code starten und eingeben:

> Lies prompts/01-alpha.md und setze es vollständig um.

## Danach zusammen weiterbauen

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
| [reference/blueprint.mjs](reference/blueprint.mjs) | Durchgerechnete Turmform |
