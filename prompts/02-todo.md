# Prompt: ein Todo erledigen

Erledige genau ein GitHub Issue aus diesem Repo, von der Auswahl bis zum Pull Request. Es gelten die Regeln in `CLAUDE.md`.

1. **Stand holen.** Auf `main` wechseln und pullen. Liegen lokal nicht committete Änderungen, frag mich, bevor du etwas anfasst.
2. **Issue wählen.** Habe ich eine Nummer genannt, nimm diese. Sonst das offene, niemandem zugewiesene Issue aus dem frühesten Meilenstein, darin die kleinste Nummer. Nennt ein Issue unter „Braucht“ ein anderes, das noch offen ist, überspring es. Solange das Alpha-Issue offen ist, gibt es noch nichts anderes zu tun; sag mir das dann.
3. **Reservieren.** Weise das Issue mir zu (`gh issue edit <nr> --add-assignee @me`) und leg den Branch `issue-<nr>-<stichwort>` an.
4. **Verstehen.** Lies das Issue samt Kommentaren und den passenden Abschnitt in `docs/GAME-DESIGN.md`. Issues beschreiben das Ziel, den Weg wählst du. Frag nur, wenn eine Spielentscheidung offen ist, die das Ergebnis deutlich ändert.
5. **Bauen und prüfen.** Umsetzen, Tests für neue Spiellogik ergänzen, im Browser selbst ausprobieren.
6. **Pull Request öffnen.** Vorher den aktuellen Stand von `main` einmergen und erneut testen. In den Text gehören `Closes #<nr>`, was sich für Spieler ändert, wie man es in einer Minute ausprobiert, und was noch offen ist. Bei sichtbaren Änderungen beschreib, was man sehen sollte.

Merge den Pull Request nicht selbst. Nenn mir am Ende den Link und in zwei Sätzen, was neu ist.
