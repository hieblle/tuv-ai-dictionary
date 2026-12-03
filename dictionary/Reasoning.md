---
description: Betriebsart, in der das Modell vor der Antwort länger rechnet; besser bei kniffligen Aufgaben, langsamer, nicht immer nötig
aliases: [Reasoning-Modus, Denkmodus, Thinking, Think deeper, Deep reasoning, Reasoning-Modell]
---

Reasoning (auf Deutsch Denkmodus, in manchen Werkzeugen Thinking) heißt, dass ein [Modell](./Modell.md) vor der eigentlichen Antwort einen Zwischenschritt abarbeitet. Es erzeugt zuerst einen inneren Entwurf, in dem es die Aufgabe zerlegt, Varianten durchgeht und sich selbst korrigiert, und formuliert dann erst die Antwort.

In Copilot Chat findest du Reasoning in der Modellauswahl unter dem Namen „Think deeper“. In der Voreinstellung „Auto“ entscheidet Copilot selbst, ob ein Prompt es braucht. Die eingebauten Agenten Researcher und Analyst sind für diese gründlichere Arbeitsweise gemacht und brauchen deshalb Minuten. Während das Modell nachdenkt, siehst du meist einen Hinweis und manchmal eine Zusammenfassung der Zwischenschritte.

Technisch ist der Zwischenschritt nichts anderes als zusätzlicher Text, den das [Sprachmodell](./Sprachmodell.md) für sich selbst erzeugt. Weil es Wort für Wort arbeitet, hilft es ihm, Teilergebnisse aufzuschreiben, bevor es das Endergebnis nennt. Das ist dasselbe Prinzip wie beim Prompting-Kniff [Chain of Thought](./Chain of Thought.md), nur dass das Modell es von sich aus tut.

Der Nutzen zeigt sich bei Aufgaben mit mehreren Abhängigkeiten: eine Angebotskalkulation mit Rabattstaffeln, die Prüfung, ob ein Prüfbericht drei Anforderungen einer Norm gleichzeitig erfüllt, oder die Analyse widersprüchlicher Angaben in mehreren Dokumenten. Hier findet Reasoning Flüchtigkeitsfehler, die einem schnellen Modell unterlaufen.

Der Preis ist Zeit. Eine Antwort dauert statt Sekunden gern eine halbe Minute oder länger. Eine einfache Regel: Wenn du die Aufgabe selbst auf einem Zettel vorrechnen müsstest, lohnt sich Reasoning. Wenn du sie aus dem Stand beantworten könntest, nicht.

In Copilot Studio begegnet dir Reasoning Stand Dezember 2026 an zwei Stellen. Modelle mit der Kennzeichnung „Deep“ in der Modellliste sind Reasoning-Modelle. Und mit der Einstellung „Deep reasoning“, noch eine Preview, zieht ein Agent für einzelne schwierige Schritte ein Reasoning-Modell hinzu, von sich aus oder dort, wo in deinen Anweisungen das Wort „reason“ steht. Beides kostet mehr, weil Reasoning-Modelle zusätzlich zu den normalen Sätzen nach Tokens in Copilot Credits abgerechnet werden.

Auch mit Reasoning bleibt das Ergebnis ein Entwurf. Das Modell kann sich in den Zwischenschritten genauso irren wie in der Antwort. Die Prüfung durch dich entfällt nicht, siehe [Human-in-the-Loop](./Human-in-the-Loop.md).

_Typischer Irrtum:_ Reasoning macht das Modell nicht klüger im Sinne von mehr Wissen. Es hat dasselbe Trainingswissen und denselben [Knowledge Cutoff](./Knowledge Cutoff.md), es nutzt nur mehr Rechenzeit, um das vorhandene Wissen sauberer zu kombinieren.

_Im Alltag:_

> „Soll ich für die Staffelpreise im Angebot Think deeper nehmen?“
>
> „Ja, das ist genau der Fall für Reasoning. Mehrere Bedingungen, die zusammenpassen müssen. Für die Begleitmail danach brauchst du es nicht.“
