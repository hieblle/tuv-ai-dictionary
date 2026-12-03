---
description: Ziel, Kontext, Quelle und Erwartungen, der einfache Rahmen, nach dem Microsoft das Schreiben von Prompts für Copilot lehrt
english: Prompt structure
aliases: [Prompt-Struktur, Prompt-Formel, Anatomie eines Prompts]
---

Der Prompt-Aufbau ist ein einfacher Rahmen dafür, was in einen guten [Prompt](./Prompt.md) gehört. Microsoft lehrt ihn für Copilot in vier Teilen: Ziel, Kontext, Quelle und Erwartungen (goal, context, source, expectations). Pflicht ist nur das Ziel. Ein Prompt mit einem klaren Ziel und sonst nichts funktioniert, nur eben grob. Meist brauchst du mehr als das Ziel, damit ein brauchbares Ergebnis herauskommt.

Jeder Teil beantwortet eine Frage. Was soll Copilot tun? Das ist das Ziel. Wofür brauchst du es, und wer ist beteiligt? Das ist der [Kontext](./Kontext.md), also die Vorgeschichte, die du einer neuen Kollegin auch erzählen würdest. Welche Informationen oder Muster soll Copilot verwenden? Das ist die Quelle: ein eingefügter Text, eine angehängte Datei, eine Webseite oder, je nach Lizenz, E-Mails, Chats und Dateien aus deinen Arbeitsdaten. In Copilot Chat verweist du auf eine Quelle, indem du einen Schrägstrich (/) tippst und sie aus der Liste auswählst. Wie soll Copilot antworten? Das sind die Erwartungen, also das [Ausgabeformat](./Ausgabeformat.md): Länge, Form, Sprache und Ton.

Die Namen wechseln, die Fragen bleiben. Stand Dezember 2026 nennt eine andere Hilfeseite von Microsoft die vier Teile Ziel, Kontext, Details und Daten. Viele Anleitungen ergänzen eine [Persona](./Persona.md) wie „Du bist eine erfahrene leitende Auditorin“ als optionalen Teil, der Blickwinkel und Tiefe steuert. Es reicht, einen Rahmen zu lernen.

Ein Beispiel. Vorher: „Fass das Audit zusammen.“ Copilot liefert einen allgemeinen Text, vermutlich zu lang, und greift vielleicht zum falschen Dokument. Nachher: „Fass die Feststellungen aus dem internen Audit im Lager von letzter Woche zusammen (Ziel). Die Leser sind die Abteilungsleitungen. Sie waren nicht dabei und müssen über Korrekturmaßnahmen entscheiden (Kontext). Verwende nur den angehängten Auditbericht (Quelle). Höchstens eine Seite, als Tabelle mit Feststellung, Normabschnitt, Schweregrad und Verantwortlichen, sachlicher Ton (Erwartungen).“ Der zweite Prompt ist länger, spart aber drei Runden Korrektur.

Du musst die Teile nicht beschriften und nicht in dieser Reihenfolge schreiben. Es reicht, dass sie vorkommen. Nach ein paar Wochen wird der Rahmen zur Gewohnheit, und diese Gewohnheit ist der Kern von [Prompt Engineering](./Prompt Engineering.md). Wenn das Ergebnis beim ersten Mal nicht passt, fang nicht von vorn an. Ergänze im Chat den Teil, der gefehlt hat, und lass die Antwort überarbeiten. Das ist [Iterieren](./Iterieren.md).

_Typischer Irrtum:_ Ein guter Prompt braucht keine feste Formel und nicht alle Teile; er braucht ein klares Ziel und so viel Kontext, wie du auch einem Menschen geben würdest.

_Im Alltag:_

> „Copilot schreibt mir immer so allgemeine Texte. Ich habe doch genau gesagt, dass ich eine Zusammenfassung will.“
>
> „Das war nur das Ziel. Sag ihm auch, für wen die Zusammenfassung ist, aus welcher Datei sie kommen soll und wie lang. Dann passt sie meist beim ersten Mal.“
