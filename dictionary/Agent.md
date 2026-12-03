---
description: KI-System, das eine Aufgabe in mehreren Schritten selbstständig erledigt, aus Sprachmodell, Werkzeugen, Anweisungen und Schleife
english: Agent
aliases: [KI-Agent, Copilot-Agent]
---

Ein Agent ist ein KI-System, das eine Aufgabe in mehreren Schritten selbstständig erledigt. Er besteht aus vier Teilen: einem Sprachmodell, Werkzeugen, Anweisungen und einer Schleife, die alles zusammenhält.

Das [Sprachmodell](./Sprachmodell.md) ist der Teil, der denkt und formuliert. Es liest die Aufgabe und entscheidet, welches Werkzeug als Nächstes dran ist. Über die Werkzeuge greift der Agent nach außen: Suche, Dateien, Kalender, Mail oder ein Firmensystem, siehe [Tool Use](./Tool Use.md). Die Anweisungen legen fest, wofür der Agent da ist, wie er sich verhalten soll und wann er fertig ist. Sie kommen von der Person, die ihn gebaut hat, ergänzt durch deinen eigenen [Prompt](./Prompt.md) und, wo das Produkt es bietet, durch das, was der Agent in seinem [Memory](./Memory.md) gespeichert hat. Die meisten Agenten bekommen außerdem Wissen: Dokumente oder Websites, die sie durchsuchen, bevor sie antworten.

Die Schleife macht aus einem [Chatbot](./Chatbot.md) einen Agenten. Der Ablauf wiederholt sich: Das Modell überlegt, ruft ein Werkzeug auf, bekommt das Ergebnis zurück, überlegt wieder. Das geht so lange, bis die Aufgabe erledigt oder eine Grenze erreicht ist. Du musst nicht nach jedem Schritt neu prompten.

In Microsoft Copilot begegnen dir Agenten in drei Formen (Stand Dezember 2026). Agenten von Microsoft, etwa Researcher für Recherchen und Analyst für Datenauswertungen. Agenten, die du oder eine Kollegin im Agent Builder direkt in Copilot zusammenstellt: Anweisungen plus Wissen, für Fragen und Antworten. Und Agenten aus Copilot Studio, die auch handeln können: in einem System nachschlagen, einen Entwurf erstellen, ein Dokument ablegen oder von selbst starten, wenn eine Mail eintrifft. Ein Beispiel: „Wenn ein Laborbericht im Gruppenpostfach eintrifft, lies die Messwerte aus, vergleiche sie mit den Grenzwerten in der Liste und bereite einen Berichtsentwurf zur Freigabe vor.“ Der Agent liest, vergleicht, entwirft und übergibt an einen Menschen.

Denk an eine neue Kollegin am ersten Tag. Du sagst ihr, was ihre Aufgabe ist (Anweisungen), gibst ihr die nötigen Unterlagen (Wissen), verschaffst ihr Zugang zu den Systemen (Werkzeuge) und vereinbarst, wann sie loslegt (Trigger). Ein Agent ist nur so gut wie diese vier. Ohne Zugriff auf SharePoint kann er dort nichts ablegen, und bei einer unklaren Aufgabe arbeitet er mehrere Schritte lang am Falschen.

_Typischer Irrtum:_ „Agent“ ist kein geschützter Begriff. Manche Produkte nennen einen Chatbot mit festem Skript so, andere einen gespeicherten Prompt mit ein paar Dokumenten. Frag, was er tatsächlich kann: nur antworten oder auch handeln.

_Im Alltag:_

> „Was ist eigentlich der Unterschied zwischen Copilot Chat und einem Copilot-Agenten?“
>
> „Der Chat beantwortet, was immer du fragst. Ein Agent hat eine feste Aufgabe, eigene Anweisungen und eigenes Wissen und, wenn er dafür gebaut wurde, Werkzeuge zum Handeln.“
