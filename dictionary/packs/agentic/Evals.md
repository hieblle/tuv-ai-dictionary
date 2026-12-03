---
description: Systematische Tests mit festen Beispielaufgaben, die zeigen, ob ein Agent oder Prompt zuverlässig gute Ergebnisse liefert
english: Evals
aliases: [Evaluation, Agent Evaluation, Testset, Qualitätsprüfung]
---

Evals (kurz für Evaluations) sind systematische Tests für einen [Agenten](./Agent.md) oder einen Prompt. Du stellst eine feste Sammlung von Beispielaufgaben zusammen, legst fest, wie eine gute Antwort aussieht, und lässt den Agenten alle Aufgaben durcharbeiten. Am Ende steht eine Zahl: Wie viele der 50 Testfälle hat er richtig gelöst? Diesen Durchlauf wiederholst du vor und nach jeder Änderung.

Ohne Evals bleibt die Qualitätsprüfung ein Gefühl: „Ich habe es dreimal ausprobiert, es hat funktioniert.“ Das reicht wegen des [Nicht-Determinismus](./Nicht-Determinismus.md) nicht. Dieselbe Aufgabe kann beim vierten Mal anders ausgehen, und drei Versuche sagen wenig über 500 echte Anfragen im Monat. Ein Testset mit 30 bis 100 typischen Fällen, darunter schwierige und Grenzfälle, zeigt das deutlicher.

Ein Beispiel: Ein Agent beantwortet Fragen zur Audit-Checkliste. Das Testset enthält 40 Fragen von Auditorinnen und Auditoren, jeweils mit der richtigen Antwort aus der Checkliste. Dazu fünf Fragen, die die Checkliste nicht beantwortet und bei denen der Agent sagen soll, dass er es nicht weiß, statt zu raten ([Halluzination](./Halluzination.md)). Nach jeder Änderung an den Anweisungen oder den Wissensquellen läuft das Testset erneut. Sinkt die Erfolgsquote, hat die Änderung geschadet, auch wenn sie sich beim Ausprobieren gut angefühlt hat.

Die Bewertung übernimmt entweder ein Mensch, der die Antworten durchsieht, oder ein zweites Modell, das nach Kriterien prüft. Das zweite ist schneller, braucht aber Stichproben durch Menschen.

In Copilot Studio ist das die Seite „Evaluation“ deines Agenten (siehe [Agent Evaluations](./Agent Evaluations.md)). Ein Testset fasst bis zu 100 Testfälle. Du schreibst sie selbst, importierst sie aus einer Tabelle oder lässt sie aus dem Wissen des Agenten erzeugen. Dann wählst du Testmethoden: „General quality“ lässt ein Modell Relevanz, Quellenbezug und Vollständigkeit bewerten, „Compare meaning“ vergleicht mit deiner erwarteten Antwort. Ein dokumentierter Stolperstein: General quality kann ein berechtigtes „Das weiß ich nicht“ als Schwäche werten. Für solche Fälle empfiehlt Microsoft die Methode „Classification“ mit eigenen Kriterien. Auf dem Microsoft Copilot Harness ist die Evaluation Stand Dezember 2026 in der Vorschau.

Beim [Iterieren](./Iterieren.md) an einem Agenten zeigen Evals, ob eine Änderung wirklich eine Verbesserung ist. Das Testset bauen am besten die Leute, die die Aufgabe kennen: echte Fälle sammeln, die richtige Antwort festhalten und das Set pflegen, wenn sich die Checkliste ändert.

_Typischer Irrtum:_ Evals sind kein einmaliger Abnahmetest. Sie laufen bei jeder Änderung erneut, sonst merkt niemand, wenn der Agent schleichend schlechter wird.

_Im Alltag:_

> „Wir haben die Anweisungen für den Checklisten-Agenten umgeschrieben. Fühlt sich besser an.“
>
> „Lass vor dem Veröffentlichen das Testset auf der Seite Evaluation laufen. Beim letzten Mal hat sich die Änderung auch gut angefühlt, und die Erfolgsquote ist von 90 auf 70 Prozent gefallen.“
