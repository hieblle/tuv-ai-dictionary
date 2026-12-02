---
description: Ziel, Kontext, Quelle und Erwartung, der einfache Rahmen, nach dem die großen Anbieter das Schreiben von Prompts lehren
english: Prompt structure
aliases: [Prompt-Struktur, Prompt-Formel, Anatomie eines Prompts]
---

Der Prompt-Aufbau ist ein einfacher Rahmen dafür, was in einen guten [Prompt](./Prompt.md) gehört. Die großen Anbieter lehren ihn fast gleich, nur die Namen der Teile unterscheiden sich. Microsoft nennt für Copilot vier Teile: Ziel, Kontext, Quelle und Erwartung. Google nennt für Gemini Persona, Aufgabe, Kontext und Format. OpenAI und Anthropic formulieren es als Regeln: klar sagen, was du willst, Kontext und den Grund dahinter geben, die gewünschte Ausgabe festlegen und bei Bedarf nachfassen.

Dahinter stecken immer dieselben Fragen. Was soll die KI tun? Das ist das Ziel, und es ist der einzige Pflichtteil. Ein Prompt mit einem klaren Ziel und sonst nichts funktioniert, nur eben grob. Wofür und für wen ist das Ergebnis? Das ist der [Kontext](./Kontext.md), also die Vorgeschichte, die du einer neuen Kollegin auch erzählen würdest. Womit soll die KI arbeiten? Das ist die Quelle: ein eingefügter Text, eine angehängte Datei, bei Copilot eine Mail oder ein Dokument aus deinem Postfach. Wie soll das Ergebnis aussehen? Das ist das [Ausgabeformat](./Ausgabeformat.md), etwa Länge, Form, Sprache und Ton. Eine [Persona](./Persona.md) wie „Du bist eine erfahrene Einkäuferin“ ist ein optionaler fünfter Teil, der Blickwinkel und Tiefe steuert.

Ein Beispiel aus dem Büro. Vorher: „Schreib eine Absage an den Bewerber.“ Die KI liefert einen allgemeinen Text, der zu jeder Firma passen könnte, vermutlich zu lang und zu förmlich. Nachher: „Schreib eine Absage an einen Bewerber für die Stelle als Sachbearbeiter Einkauf (Ziel). Er war im zweiten Gespräch, wir haben uns für eine Kandidatin mit mehr SAP-Erfahrung entschieden, wir möchten ihn für künftige Stellen im Kontakt behalten (Kontext). Nimm Ton und Aufbau aus der angehängten Absage vom März (Quelle). Höchstens 120 Wörter, freundlich, ohne Floskeln wie ‚leider müssen wir Ihnen mitteilen‘ (Erwartung).“ Der zweite Prompt ist länger, spart aber drei Runden Korrektur.

Du musst die Teile nicht beschriften und nicht in dieser Reihenfolge schreiben. Es reicht, dass sie vorkommen. Wer den Rahmen ein paar Wochen bewusst anwendet, braucht ihn danach nicht mehr, weil er zur Gewohnheit wird. Das ist der Kern von [Prompt Engineering](./Prompt Engineering.md). Und wenn das Ergebnis beim ersten Mal nicht passt, musst du nicht von vorn anfangen: Ergänze im Chat den Teil, der gefehlt hat, und lass die Antwort überarbeiten. Das ist [Iterieren](./Iterieren.md).

_Typischer Irrtum:_ Ein guter Prompt braucht keine feste Formel und nicht alle Teile; er braucht ein klares Ziel und so viel Kontext, wie du auch einem Menschen geben würdest.

_Im Alltag:_

> „Copilot schreibt mir immer so allgemeine Texte. Ich habe doch genau gesagt, dass ich eine Zusammenfassung will.“
>
> „Das war nur das Ziel. Sag ihm auch, für wen die Zusammenfassung ist, aus welcher Datei sie kommen soll und wie lang. Dann passt sie meist beim ersten Mal.“
