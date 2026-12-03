---
description: Regler für den Zufall in Antworten; niedrig heißt nüchtern und wiederholbar, hoch heißt variabel und kreativ
aliases: [Temperatur, Sampling-Temperatur]
---

Temperature (Temperatur) ist eine Einstellung, die bestimmt, wie viel Zufall ein [Sprachmodell](./Sprachmodell.md) beim Schreiben zulässt. Ein niedriger Wert macht die Antworten nüchtern, vorhersehbar und bei gleicher Eingabe sehr ähnlich. Ein hoher Wert macht sie abwechslungsreicher, überraschender und manchmal unsauber.

Der Mechanismus dahinter ist einfach. Das Modell berechnet für jedes nächste Wort mehrere Kandidaten mit unterschiedlicher Wahrscheinlichkeit. Bei niedriger Temperature nimmt es fast immer den wahrscheinlichsten Kandidaten. Bei hoher Temperature kommen auch die weniger wahrscheinlichen häufiger zum Zug. Nach dem ersten anderen Wort läuft der Rest der Antwort in eine andere Richtung. Werte um 0 eignen sich für Aufgaben mit einer richtigen Antwort, etwa Daten aus einem Dokument herausziehen, klassifizieren oder übersetzen. Höhere Werte eignen sich, wenn du Varianten brauchst, etwa zehn Vorschläge für den Titel eines Seminars.

In Microsoft Copilot siehst du den Regler nicht. Der Chat arbeitet mit einem Wert, den Microsoft gewählt hat. Sichtbar wird Temperature in Copilot Studio, im Prompt Tool. Im Prompt Builder öffnest du oben die drei Punkte, dann „Settings“, und findest einen Schieberegler von 0 bis 1. Voreingestellt ist 0, also das vorhersehbare Ende. Bei einem Reasoning-Modell kann der Regler ausgegraut sein. Der Agent selbst, also sein primäres Modell, hat Stand Dezember 2026 keine Einstellung für Temperature. Baust du eine [Workflow-Automatisierung](./Workflow-Automatisierung.md), die Lieferscheine einliest oder Anfragen sortiert, lässt du den Prompt auf 0. Für einen Prompt, der abwechslungsreiche Formulierungen vorschlagen soll, kann ein höherer Wert sinnvoll sein.

Wo du den Regler nicht siehst, kannst du im [Prompt](./Prompt.md) etwas Ähnliches erreichen. „Antworte knapp und sachlich, keine Ausschmückungen“ zieht die Antwort in die nüchterne Richtung. „Mach mir fünf sehr verschiedene Vorschläge“ zieht sie in die variable Richtung.

Wichtig ist eine Grenze. Temperature 0 bedeutet nicht, dass die Antwort jedes Mal identisch ist. Kleinste Unterschiede in der Berechnung reichen, damit ein anderes Wort gewählt wird, und auch Microsoft schreibt in der Dokumentation, dass Antworten bei gleicher Einstellung abweichen können. Dieser [Nicht-Determinismus](./Nicht-Determinismus.md) bleibt auch bei 0 bestehen, nur in geringerem Maß. Wer völlige Wiederholbarkeit braucht, bekommt sie von einem Sprachmodell nicht.

_Typischer Irrtum:_ Eine hohe Temperature macht das Modell nicht klüger oder kreativer im Sinn von besseren Ideen. Sie macht die Wortwahl zufälliger, mit allen Folgen, auch mehr Fehlern.

_Im Alltag:_

> „Unser Agent in Copilot Studio soll aus jedem Prüfbericht dieselben Felder herausholen, aber der Prompt formuliert sie jedes Mal anders.“
>
> „Öffne die Einstellungen des Prompts und schau auf die Temperature, sie sollte auf 0 stehen. Ganz identisch wird es trotzdem nicht, gib ihm darum auch ein festes Ausgabeformat vor.“
