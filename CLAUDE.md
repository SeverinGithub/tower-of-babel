# Tower of Babel

3D-Incremental-Game im Browser. Zwei Leute arbeiten hier parallel, jeder mit eigenem Claude Code. Was das Spiel sein soll, steht in `docs/GAME-DESIGN.md`.

## Technik

- TypeScript (strict), Vite, Three.js, Vitest. Kein UI-Framework, keine Physik-Engine, kein Backend. Neue Abhängigkeiten nur, wenn das Issue sie verlangt.
- `npm run dev` startet das Spiel, `npm test` die Tests, `npm run build` prüft Typen und baut.

## Aufbau

- `src/sim/`: die Spiellogik. Importiert nie Three.js und nie das DOM, läuft mit festem Zeitschritt und ist in Vitest testbar.
- `src/render/`: zeichnet den Zustand der Simulation und ändert ihn nie.
- `src/ui/`: HUD und Menüs als HTML/CSS über dem Canvas.
- `src/net/`: gemeinsames Spielen. Der Host rechnet die Simulation, Gäste spiegeln sie.
- `src/input/`: übersetzt Tasten und Maus in Befehle.
- `src/data/`: Preise, Zeiten, Maschinen, Upgrades. Balancing-Zahlen stehen nur hier.
- `src/i18n/de.ts`: alle sichtbaren Texte.

Spieler und UI verändern die Simulation nur über Befehle wie `{ type: 'placeBlock', playerId, blockId }`. Zufall kommt aus einem gespeicherten Seed. Der Grund ist Koop: Gäste schicken ihre Befehle übers Netz an den Host. Jeder neue Befehl braucht deshalb eine Prüfung in `parseCommand`, jeder neue Maschinentyp und jedes neue Feld einen Platz in `packMachine` oder `StateMessage` (`src/net/protocol.ts`). Passen alte und neue Fassung nicht mehr zusammen, `PROTOCOL` erhöhen.

## Leistung

- Ziel sind 60 FPS auf einem MacBook, auch mit allen 23.034 gesetzten Blöcken.
- Blöcke, Ziegel, Blaupause und Lehmlinge laufen über `InstancedMesh`. Nie ein Mesh pro Block.
- Beim Setzen eines Blocks nur dessen Instanz aktualisieren.

## Spielstand

Der Spielstand hat eine `version`. Wer sein Format ändert, erhöht sie und schreibt eine Migration mit Test. Alte Stände müssen weiter laden.

## Zusammenarbeit

- GitHub Issues sind die einzige Todo-Liste. Keine zweite Liste in Dateien führen.
- Ein Issue, ein Branch (`issue-12-foerderband`), ein Pull Request mit `Closes #12` im Text. Nach dem Alpha-Commit nie direkt auf `main` arbeiten.
- Vor dem Start das Issue zuweisen. Ist es schon jemandem zugewiesen, ein anderes nehmen.
- Klein bleiben: nur ändern, was das Issue braucht. Große Umbauten stören die Arbeit des anderen und bekommen ein eigenes Issue.
- Neue Systeme als eigene Datei anlegen, damit sich zwei Branches selten berühren.
- Fällt unterwegs ein anderer Fehler oder eine Idee auf: Issue anlegen, nicht nebenbei einbauen.
- Pull Requests merged ein Mensch, nicht Claude.
- Commits, Issues und Doku auf Deutsch, Code und Bezeichner auf Englisch.

## Fertig heißt

`npm test` und `npm run build` laufen durch, und die Änderung wurde im laufenden Spiel im Browser ausprobiert. Wenn etwas davon nicht ging, steht das im Pull Request. Ändert sich das Spielkonzept, wird `docs/GAME-DESIGN.md` mit angepasst.

## Eigenes Material

Mechaniken des Vorbilds dürfen Vorlage sein. Modelle, Texturen, Sounds, Texte, Icons und Code daraus werden nicht übernommen. Fremde Assets nur mit freier Lizenz, Quelle und Lizenz in `docs/CREDITS.md` eintragen.
