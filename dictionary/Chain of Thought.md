---
description: Die KI bitten, erst zu überlegen und dann zu antworten, damit weniger Flüchtigkeitsfehler passieren
aliases: [Schritt für Schritt, CoT, Gedankenkette]
---

Chain of Thought heißt, die KI zu bitten, eine Aufgabe nicht in einem Zug zu beantworten, sondern Schritt für Schritt: erst die Überlegungen aufschreiben, dann das Ergebnis nennen. In Anleitungen steht oft die Abkürzung CoT. Ein Satz im [Prompt](./Prompt.md) reicht: „Geh Schritt für Schritt vor und erkläre deine Überlegungen, bevor du die Antwort gibst.“

Der Nutzen ergibt sich daraus, wie ein [Sprachmodell](./Sprachmodell.md) arbeitet. Es erzeugt Text Wort für Wort, und jedes Wort baut auf dem vorigen auf. Muss es sofort mit „Die Antwort ist“ beginnen, bleibt kein Raum zum Überlegen. Schreibt es zuerst die Zwischenschritte auf, kann es sich bei jedem nächsten Schritt auf die vorigen beziehen. Bei Rechnungen, beim Abwägen von Optionen und bei Aufgaben mit mehreren Bedingungen sinkt die Zahl der Flüchtigkeitsfehler dadurch spürbar.

Ein Beispiel aus dem Einkauf. Du fragst: „Welcher der drei Lieferanten ist günstiger, wenn wir 800 Stück bestellen und Lieferant B ab 500 Stück fünf Prozent Rabatt gibt?“ Ohne Aufforderung nennt die KI vielleicht sofort einen Lieferanten und liegt daneben. Mit „Rechne jeden Lieferanten einzeln durch“ listet sie die Rechnung auf, und du kannst sie prüfen. Das ist der zweite Vorteil: Du siehst, wie die Antwort zustande kam, und findest Fehler, bevor du damit weiterarbeitest.

Neuere Modelle haben diese Technik eingebaut. Beim [Reasoning](./Reasoning.md) überlegt das Modell von sich aus, oft länger und gründlicher, bevor es antwortet. In Copilot Chat findest du das in der Modellauswahl als Think deeper. In der Standardeinstellung Auto entscheidet Copilot selbst, ob eine Frage das braucht (Stand Dezember 2026). Für einfache Aufgaben brauchst du es nicht. Eine Übersetzung oder eine kurze Zusammenfassung wird durch Überlegen nicht besser, nur langsamer.

Chain of Thought ersetzt keine Kontrolle. Die Überlegungen klingen auch dann überzeugend, wenn ein Zwischenschritt falsch ist. Lies die Kette mit, besonders bei Zahlen. Wenn ein Schritt nicht stimmt, sag das und lass neu rechnen. Das gehört zum [Iterieren](./Iterieren.md).

_Typischer Irrtum:_ „Wenn die KI ihre Schritte zeigt, ist das Ergebnis sicher richtig.“ Die Fehlerquote sinkt, aber sie wird nicht null. Sichtbare Schritte machen Fehler nur leichter auffindbar.

_Im Alltag:_

> „Copilot hat mir bei der Urlaubsberechnung für die Teilzeitkräfte einfach eine Zahl hingeworfen, und die war falsch.“
>
> „Schreib dazu, dass er Schritt für Schritt rechnen soll, erst die Wochentage, dann den Anteil, dann die Tage. Dann siehst du, wo er sich verrechnet, und meistens verrechnet er sich dann gar nicht mehr.“
