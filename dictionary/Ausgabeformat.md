---
description: Der KI sagen, wie das Ergebnis aussehen soll, etwa Tabelle, Liste, E-Mail, Länge, Sprache oder Tonalität
english: Output format
aliases: [Format, Antwortformat, Erwartungen]
---

Das Ausgabeformat ist die Form, in der die KI ihr Ergebnis liefern soll. Tabelle oder Fließtext, Stichpunkte oder ganze Sätze, drei Sätze oder eine Seite, E-Mail oder Aktennotiz, Deutsch oder Englisch, förmlich oder locker. Wenn du nichts sagst, entscheidet die KI selbst, und ihre Standardwahl ist oft länger und allgemeiner, als du es brauchst. In dem Rahmen, den Microsoft für Copilot-Prompts lehrt, heißt dieser Teil Erwartungen (expectations).

Das Format gehört in den [Prompt](./Prompt.md), am besten als eigener Satz am Ende. „Antworte als Tabelle mit den Spalten Lieferant, Preis, Lieferzeit.“ „Schreib eine E-Mail mit höchstens 120 Wörtern, Betreff inklusive.“ „Fass das Protokoll in fünf Stichpunkten zusammen, jeder höchstens eine Zeile.“ Das Modell hält sich meist genau daran, weil Formatvorgaben eindeutig sind. Bei der Länge ist es weniger genau: „etwa 100 Wörter“ wird eher eingehalten als eine exakte Zahl.

Das Format bestimmt auch, was du mit dem Ergebnis anfangen kannst. Eine Tabelle lässt sich nach Excel kopieren. Eine fertige E-Mail mit Betreff kannst du in Outlook einfügen. In Copilot Chat kannst du auch gleich die Datei verlangen, zum Beispiel „leg das in einem Word-Dokument ab“ oder „erstelle daraus eine Excel-Tabelle“. Wer vorher sagt, wofür das Ergebnis gedacht ist, spart sich das Umbauen danach. „Ich brauche das für eine PowerPoint-Folie, also höchstens fünf Stichpunkte mit je acht Wörtern“ liefert etwas, das auf die Folie passt.

Der Ton gehört zum Format. „Sachlich“, „freundlich, aber bestimmt“, „für Kolleginnen und Kollegen ohne Vorwissen“, solche Vorgaben wirken. Wo Worte nicht reichen, hilft [Few-Shot Prompting](./Few-Shot Prompting.md): Ein Mustertext zeigt den Ton genauer als jede Beschreibung. Und wenn das Ergebnis die Form trotzdem verfehlt, sagst du es im nächsten Schritt und lässt [nachschärfen](./Iterieren.md).

Für Aufgaben, die oft vorkommen, lohnt es sich, das Format einmal festzuhalten, in einer [Prompt-Vorlage](./Prompt-Vorlage.md) oder im [Systemprompt](./Systemprompt.md). Wenn du einen Agenten baust, ist das Antwortformat ein fester Teil seiner Anweisungen, zum Beispiel Feststellung, Nachweis, Normabschnitt, Schweregrad, empfohlene Maßnahme. Dann bekommt das ganze Team Protokolle, Feststellungen oder Statusberichte im selben Aufbau.

_Typischer Irrtum:_ Viele nehmen die erste Form hin, die die KI wählt, und bauen dann selbst um. Ein Satz zum Format im Prompt erspart genau diese Arbeit.

_Im Alltag:_

> „Copilot liefert mir zur Lieferantenübersicht immer einen Riesentext. Ich brauch das aber für Excel.“
>
> „Dann sag ihm das Ausgabeformat. Schreib dazu: als Tabelle, Spalten Name, Preis, Lieferzeit, Bewertung. Oder lass ihn gleich die Excel-Datei erstellen.“
