---
description: Die Software um das Sprachmodell herum, die aus dem Modell einen Agenten macht, mit Systemprompt, Werkzeugen und Schleife
english: Harness
aliases: [Agent-Harness, Agenten-Umgebung, Laufzeitumgebung]
---

Ein Harness ist die Software um das Sprachmodell herum, die aus dem Modell einen [Agenten](./Agent.md) macht. Das Modell selbst kann nur Text lesen und Text schreiben. Alles andere, was ein Agent braucht, liefert der Harness: den Systemprompt, die Werkzeuge, die Verwaltung des Kontexts, die Freigaben und die Schleife, die das Ganze am Laufen hält.

Du kannst dir das wie das Verhältnis zwischen einer Fachkraft und ihrem Arbeitsplatz vorstellen. Das [Sprachmodell](./Sprachmodell.md) ist die Fachkraft, die denkt und formuliert. Der Harness ist der Arbeitsplatz: die Stellenbeschreibung ([Systemprompt](./Systemprompt.md)), der Zugang zu Programmen und Daten ([Tool Use](./Tool Use.md)), die Regel, wann vor einer Aktion eine [Freigabe](./Freigabe.md) nötig ist, und der Ablauf, der nach jedem Schritt entscheidet, was als Nächstes passiert. Der Harness ruft das Modell auf, führt aus, was das Modell vorschlägt, und zeigt dem Modell das Ergebnis. Dann geht es von vorn los, bis die Aufgabe erledigt ist.

Das erklärt, warum dasselbe Modell in verschiedenen Produkten unterschiedlich gut arbeitet. Microsoft Copilot Chat, ein Agent aus dem Agent Builder und ein Agent aus Copilot Studio können auf demselben Modell laufen und sich trotzdem anders verhalten, weil der Harness andere Werkzeuge, andere Anweisungen und andere Grenzen setzt. Wer einen Agenten verbessern will, dreht meist am Harness und nicht am Modell: bessere Anweisungen, passendere Werkzeuge, strengere Freigaben.

In [Copilot Studio](./Copilot Studio.md) steht das Wort direkt im Produkt. Stand Dezember 2026 nennt Microsoft drei Harnesses. Der Standard-Harness folgt den Topics und Regeln, die du festlegst, und passt für vorhersehbare, regelbasierte Agenten. Der Microsoft Copilot Harness, der in älteren Unterlagen noch GitHub Copilot Harness heißt, nimmt ein Ziel, zerlegt es in Schritte und versucht einen anderen Weg, wenn ein Schritt scheitert. Er arbeitet mit Dateien, unterstützt [Skills](./Skill.md) und ein Gedächtnis und führt jede Aufgabe in einer [Sandbox](./Sandbox.md) aus. Der Customer Conversation Harness ist für Kundengespräche über Chat und Telefon gebaut. Die Wahl entscheidet, welche Funktionen du bekommst und wie abgerechnet wird, und ein Agent auf dem Microsoft Copilot Harness lässt sich nicht auf den Standard-Harness zurückverschieben. Die Einzelheiten stehen unter [Harness in Copilot Studio](./Harness in Copilot Studio.md). Das Modell wählst du getrennt davon.

Auch was mit einem langen Gespräch passiert, ist Sache des Harness. Ob alte Nachrichten zusammengefasst ([Compaction](./Compaction.md)) oder einfach weggelassen werden, entscheidet der Harness und nicht das Modell.

_Typischer Irrtum:_ Wenn ein Agent schlecht arbeitet, liegt es selten am Modell. Meist fehlen im Harness die richtigen Werkzeuge oder klare Anweisungen.

_Im Alltag:_

> „Copilot Studio bietet mir für den neuen Agenten mehrere Harnesses an. Was ist das?“
>
> „Die Grundausstattung um das Modell herum: Werkzeuge, Regeln, die Schleife. Für einen Auskunftsagenten mit klaren Regeln reicht der Standard-Harness. Der Microsoft Copilot Harness ist für lange, mehrstufige Aufgaben gedacht, und dort kann schon das Testen Copilot Credits verbrauchen.“
