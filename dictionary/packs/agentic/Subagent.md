---
description: Ein Agent, den ein anderer Agent für eine Teilaufgabe startet, mit eigenem Kontextfenster und einem Bericht am Ende
english: Subagent
aliases: [Sub-Agent, Unteragent, Teilagent, Child Agent, Worker]
---

Ein Subagent ist ein [Agent](./Agent.md), den ein anderer Agent für eine Teilaufgabe startet. Der Hauptagent beschreibt die Aufgabe, der Subagent erledigt sie in einem eigenen [Kontextfenster](./Kontextfenster.md) und gibt am Ende einen Bericht zurück. Was dazwischen passiert, welche Dateien er gelesen und welche Suchen er gemacht hat, sieht der Hauptagent nicht.

Das eigene Kontextfenster ist der Kern. Stell dir vor, du bittest eine Kollegin, aus 40 Lieferantenverträgen die Kündigungsfristen herauszusuchen. Sie liest alle 40 Verträge, du bekommst eine Tabelle mit 40 Zeilen. Die Verträge selbst landen nicht auf deinem Schreibtisch. Genauso arbeitet ein Subagent: Er nimmt die langen Dokumente, die vielen Suchergebnisse und die Zwischenschritte in seinen eigenen Kontext auf, und beim Hauptagenten kommt nur das Ergebnis an. So bleibt dessen Kontext sauber und das Hauptziel geht nicht in Details unter.

Der zweite Vorteil ist Tempo. Mehrere Subagenten können gleichzeitig arbeiten: einer durchsucht das CRM, einer die Mails, einer die Ablage. Ein einzelner Agent würde das nacheinander tun. Der Hauptagent wartet, sammelt die Berichte ein und macht daraus das Endergebnis. Das ist die Arbeitsteilung, die ein [Multi-Agent-System](./Multi-Agent-System.md) ausmacht, und der Subagent ist das ausführende Teil darin. Anders als beim [Handoff](./Handoff.md) behält der Hauptagent die Kontrolle. Der Subagent übernimmt nicht das Gespräch, er liefert zu.

Genau daraus entstehen die Risiken. Der Hauptagent sieht nur die Zusammenfassung und kann nicht prüfen, ob der Subagent gründlich war oder nach der Hälfte aufgehört hat. Ein Fehler im Bericht pflanzt sich fort: Der Subagent liest eine falsche Frist, der Hauptagent übernimmt sie ungeprüft, und am Ende steht sie selbstbewusst im fertigen Dokument. Wer einen Subagenten losschickt, sollte deshalb den Auftrag genau formulieren, eine klare Rückgabe verlangen („Tabelle mit Vertrag, Frist, Fundstelle“) und bei wichtigen Zahlen stichprobenartig in den [Trace](./Trace.md) des Subagenten schauen, sofern das Werkzeug ihn zeigt.

In Produkten begegnet dir das unter verschiedenen Namen. Claude Code startet Subagents für Recherche oder Codeprüfung, jeder mit eigenem Kontext und eigenem Werkzeugsatz. In Copilot Studio heißen sie Child Agents und bündeln einen Teilbereich eines größeren Agenten. Im OpenAI Agents SDK kann ein Agent andere Agenten wie Werkzeuge aufrufen. Das Prinzip ist überall dasselbe: eine Teilaufgabe, ein eigener Kontext, ein Bericht zurück.

_Typischer Irrtum:_ Ein Subagent ist kein zweites Modell mit mehr Wissen. Er läuft meist auf demselben Modell wie der Hauptagent und weiß nur, was in seinem Auftrag steht.

_Im Alltag:_

> „Der Agent hat die Recherche an einen Subagenten gegeben. Warum sehe ich dann nicht, welche Seiten der gelesen hat?“
>
> „Weil der Subagent seinen eigenen Kontext hat und nur den Bericht zurückgibt. Wenn dir eine Zahl komisch vorkommt, klapp seine Schritte auf oder frag gezielt nach der Quelle.“
