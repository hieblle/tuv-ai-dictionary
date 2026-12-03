---
description: Einstellung in Copilot Studio, mit der du das primäre Sprachmodell eines Agenten wählst, auch Modelle externer Anbieter
english: Model selection
aliases: [Modellauswahl, Primäres KI-Modell, Primary AI Model, Orchestration Model, External Models, Externe Modelle, Deep Reasoning]
---

Model Selection (Modellauswahl) ist die Einstellung in [Copilot Studio](./Copilot Studio.md), mit der du festlegst, welches [Sprachmodell](./Sprachmodell.md) dein Agent im Kern verwendet. Du findest sie auf der Seite „Overview“ des Agenten im Abschnitt „Model“. Das gewählte Modell heißt primäres KI-Modell: Es plant bei [generativer Orchestration](./Generative Orchestration.md), welche Topics und Tools dran sind, und formuliert die Antworten.

Ein neuer Agent startet mit dem Default-Modell. Stand Dezember 2026 ist das im Standard-[Harness](./Harness in Copilot Studio.md) ein Eintrag namens „GPT Chat Latest“. Er hält den Agenten ohne dein Zutun auf dem aktuellen GPT-Chat-Modell von OpenAI. Andere Modelle in der Liste tragen Schlagworte. General steht für schnelle Alltagsmodelle, Deep für Modelle, die auf mehrstufiges [Reasoning](./Reasoning.md) ausgelegt sind, Auto für Modelle, die selbst zwischen beidem wechseln. Preview und Experimental kennzeichnen Modelle, die nicht für den Produktivbetrieb gedacht sind. Cross-geo heißt, dass Daten außerhalb deiner Region verarbeitet werden können.

Modelle von Anthropic, xAI und Mistral gelten als externe Modelle. Administratoren müssen sie zweimal erlauben: im Power Platform Admin Center („Turn on external models“) und je Anbieter im Microsoft 365 Admin Center. Anthropic beschreibt Microsoft als seinen Unterauftragsverarbeiter, der unter Microsofts Aufsicht arbeitet. Modelle von xAI und Mistral laufen außerhalb von Microsoft unter den Bedingungen des jeweiligen Anbieters. Wer in der EU arbeitet, schaut genau auf die Schlagworte: Stand Dezember 2026 ist das Default-Modell für Europa ohne Cross-geo gelistet, die Anthropic-Modelle mit. Ob das in Ordnung ist, entscheiden IT und Datenschutz.

Drei weitere Modelleinstellungen werden oft mit dem primären Modell verwechselt. Deep Reasoning ist eine Vorschaufunktion, die du in den Einstellungen des Agenten einschaltest. Der Agent zieht dann für einzelne schwierige Schritte ein Reasoning-Modell hinzu, entweder selbst oder weil in den [Instructions](./Instructions.md) das Wort „reason“ steht. Laut Microsoft gibt es sie nur in den USA und in der EU, ohne Zusage zum Ort der Datenverarbeitung, und sie kostet zusätzliche [Copilot Credits](./Copilot Credits.md). Das [Prompt Tool](./Prompt Tool.md) hat seine eigene Modellwahl. Und Agenten auf dem Microsoft Copilot Harness haben eine eigene Modellliste.

Ein Modellwechsel verändert das Verhalten des Agenten. Teste nach jedem Wechsel mit denselben Fragen wie vorher, zum Beispiel mit [Agent Evaluations](./Agent Evaluations.md), bevor der Agent für alle sichtbar ist.

_Typischer Irrtum:_ Ein größeres oder neueres Modell ist nicht automatisch die bessere Wahl. Für einen Nachschlage-Agenten mit klaren Wissensquellen reicht oft das Default-Modell, und es antwortet schneller.

_Im Alltag:_

> „Ich sehe bei uns keine Anthropic-Modelle in der Liste. Haben wir die nicht?“
>
> „Externe Modelle muss die IT erst erlauben, im Power Platform Admin Center und im Microsoft 365 Admin Center. Frag dort nach, ob das für eure Umgebung gewollt ist.“
