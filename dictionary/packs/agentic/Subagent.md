---
description: Ein Agent, den ein anderer Agent für eine Teilaufgabe startet, mit eigenem Kontext und einem Bericht am Ende
english: Subagent
aliases: [Sub-Agent, Unteragent, Teilagent, Child Agent, Worker]
---

Ein Subagent ist ein [Agent](./Agent.md), den ein anderer Agent startet, um eine Teilaufgabe zu erledigen. Der Hauptagent beschreibt den Auftrag, der Subagent arbeitet ihn in einem eigenen [Kontextfenster](./Kontextfenster.md) ab und gibt am Ende einen Bericht zurück. Was dazwischen passiert, sieht der Hauptagent nicht.

Der eigene Kontext ist der Kern. Stell dir vor, du bittest eine Kollegin, aus 40 Kalibrierscheinen die Ablaufdaten herauszusuchen. Sie liest alle 40 Scheine, du bekommst eine Tabelle mit 40 Zeilen. Genauso arbeitet ein Subagent: Die langen Dokumente, die vielen Suchergebnisse und die Zwischenschritte bleiben bei ihm, nur das Ergebnis kommt beim Hauptagenten an. Dessen Kontext bleibt sauber, und das eigentliche Ziel geht nicht in Details unter.

Der zweite Nutzen ist Ordnung. Jeder Subagent hat nur die Anweisungen, das Wissen und die Werkzeuge für seinen Bereich. Der Hauptagent wählt dann zwischen wenigen klar beschriebenen Spezialisten statt zwischen Dutzenden Tools. Das ist die Arbeitsteilung im [Multi-Agent-System](./Multi-Agent-System.md). Anders als bei einem vollständigen [Handoff](./Handoff.md) behält der Hauptagent die Kontrolle. Der Subagent übernimmt nicht, er liefert zu.

Genau daraus ergeben sich die Risiken. Der Hauptagent sieht nur die Zusammenfassung und kann nicht beurteilen, ob der Subagent gründlich war oder auf halbem Weg aufgehört hat. Ein Fehler im Bericht wandert weiter: Der Subagent liest ein Datum falsch, der Hauptagent übernimmt es, und es steht im fertigen Dokument. Formuliere den Auftrag deshalb präzise, verlange ein klares Rückgabeformat („Tabelle mit Kalibrierschein, Ablaufdatum, Seite“) und prüfe wichtige Zahlen stichprobenartig im [Trace](./Trace.md).

Microsoft verwendet Subagent als allgemeines Wort. In Copilot Studio heißt die eingebaute Form Child Agent: ein leichtgewichtiger Agent innerhalb deines Hauptagenten. Standardmäßig bekommt er seinen Auftrag vom Hauptagenten in normaler Sprache und gibt eine Zusammenfassung dessen zurück, was er getan hat. Brauchst du mehr Kontrolle, legst du feste Eingaben und Ausgaben fest. Die eigenständige Variante ist der Connected Agent, der eigene Einstellungen hat und getrennt veröffentlicht werden kann ([Child Agents und Connected Agents](./Child Agents und Connected Agents.md)). Eine dokumentierte Grenze, Stand Dezember 2026: Quellenangaben bleiben nicht immer erhalten, wenn ein Ergebnis an den aufrufenden Agenten zurückgegeben wird.

_Typischer Irrtum:_ Ein Subagent ist kein zweites Modell mit mehr Wissen. Er läuft meist auf demselben Modell wie der Hauptagent und kennt nur, was in seinem Auftrag und seinen eigenen Quellen steht.

_Im Alltag:_

> „Der Hauptagent hat die Frage an den Child Agent für Normen gegeben. Warum hat die Antwort keine Quellen?“
>
> „Weil nur die Zusammenfassung zurückkommt, und Quellenangaben können auf dem Weg verloren gehen. Öffne die Activity Map und schau nach, was der Child Agent tatsächlich durchsucht hat.“
