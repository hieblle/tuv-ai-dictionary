---
description: Regler für den Zufall in Antworten; niedrig heißt nüchtern und wiederholbar, hoch heißt variabel und kreativ
aliases: [Temperatur, Sampling-Temperatur]
---

Temperature (Temperatur) ist eine Einstellung, die bestimmt, wie viel Zufall ein [Sprachmodell](./Sprachmodell.md) beim Schreiben zulässt. Ein niedriger Wert macht die Antworten nüchtern, vorhersehbar und bei gleicher Eingabe sehr ähnlich. Ein hoher Wert macht sie abwechslungsreicher, überraschender und manchmal unsauber.

Der Mechanismus dahinter ist einfach. Das Modell berechnet für jedes nächste Wort mehrere Kandidaten mit unterschiedlicher Wahrscheinlichkeit. Bei niedriger Temperature nimmt es fast immer den wahrscheinlichsten Kandidaten. Bei hoher Temperature kommen auch die weniger wahrscheinlichen häufiger zum Zug. Nach dem ersten anderen Wort läuft der Rest der Antwort in eine andere Richtung. Die Skala reicht meist von 0 bis 1, bei manchen Anbietern bis 2. Werte um 0 eignen sich für Aufgaben mit einer richtigen Antwort, etwa Daten aus einem Dokument herausziehen, klassifizieren oder übersetzen. Höhere Werte eignen sich, wenn du Varianten brauchst, etwa zehn Vorschläge für einen Kampagnentitel oder einen lockeren Social-Media-Text.

In den Chat-Produkten siehst du den Regler meist nicht. ChatGPT, Microsoft 365 Copilot, Claude und Gemini haben einen festen Wert, den der Anbieter gewählt hat. Sichtbar wird Temperature dort, wo man eigene Anwendungen baut. In Copilot Studio kannst du sie für generative Antworten einstellen, ebenso in Prompt-Werkzeugen wie dem Prompt Tool in Copilot Studio oder den Entwicklerkonsolen von OpenAI, Anthropic und Google. Wer eine [Workflow-Automatisierung](./Workflow-Automatisierung.md) baut, die Rechnungen einliest oder Tickets sortiert, stellt sie in der Regel niedrig ein. Wer einen Assistenten für Texte baut, lässt sie höher.

Wenn du den Regler nicht siehst, kannst du im [Prompt](./Prompt.md) etwas Ähnliches erreichen. „Antworte knapp und sachlich, keine Ausschmückungen“ zieht die Antwort in die nüchterne Richtung. „Mach mir fünf sehr verschiedene Vorschläge“ zieht sie in die variable Richtung. Das ersetzt den Regler nicht, hilft aber im Alltag.

Wichtig ist eine Grenze. Temperature 0 bedeutet nicht, dass die Antwort jedes Mal identisch ist. Die Anbieter führen die Berechnung auf vielen Rechnern parallel aus, und kleine Rundungsunterschiede reichen, damit ein anderes Wort gewählt wird. Dieser [Nicht-Determinismus](./Nicht-Determinismus.md) bleibt auch bei Temperature 0 bestehen, nur in geringerem Maß. Wer völlige Wiederholbarkeit braucht, bekommt sie von einem Sprachmodell nicht.

_Typischer Irrtum:_ Eine hohe Temperature macht das Modell nicht klüger oder kreativer im Sinn von besseren Ideen. Sie macht die Wortwahl zufälliger, mit allen Folgen, auch mehr Fehlern.

_Im Alltag:_

> „Unser Agent in Copilot Studio soll aus Bestellmails immer dieselben Felder herausholen, aber er formuliert jedes Mal anders.“
>
> „Stell die Temperature im Agenten runter, fast auf null. Dann wird es gleichmäßiger. Ganz identisch wird es trotzdem nicht, darum lieber ein festes Ausgabeformat vorgeben.“
