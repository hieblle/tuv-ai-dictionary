---
description: Bauweise, bei der ein großes Modell aus vielen Teilmodellen besteht und pro Anfrage nur wenige davon rechnen
aliases: [MoE, Expertenmodell]
---

Mixture of Experts (MoE) ist eine Bauweise für große Sprachmodelle. Statt eines einzigen riesigen Rechenblocks besteht das [Modell](./Modell.md) aus vielen Teilmodellen, den sogenannten Experten. Für jede Anfrage werden nur wenige davon aktiv. Das Modell ist dadurch insgesamt sehr groß, rechnet aber pro Antwort nur mit einem kleinen Teil seines Umfangs.

Ein Bild aus dem Büro hilft. Stell dir eine Fachabteilung mit vielen Spezialistinnen vor, für Vertragsrecht, Buchhaltung, Technik, Fremdsprachen. Kommt eine Anfrage herein, verteilt sie eine Person am Empfang an die zwei Leute, die am besten passen. Die anderen arbeiten derweil an anderen Anfragen. Genau so funktioniert MoE. Ein kleiner Verteiler, Router genannt, entscheidet für jeden [Token](./Token.md), welche Experten rechnen sollen. Die Experten sind dabei keine Fachgebiete im menschlichen Sinn. Welcher Experte was übernimmt, hat sich im Training von selbst ergeben, und oft lässt sich das nicht sauber benennen.

Der Nutzen liegt in Tempo und Kosten. Ein [Sprachmodell](./Sprachmodell.md) wird in der Regel besser, wenn es mehr Parameter hat, also mehr gelernte Zahlen. In der klassischen Bauweise muss aber jede Antwort durch alle Parameter laufen, und das kostet Zeit und Strom. Mit MoE kann ein Anbieter ein Modell mit sehr vielen Parametern bauen, von denen bei jeder Antwort nur ein Bruchteil arbeitet. Das Modell hat viel gelernt, antwortet aber annähernd so schnell wie ein kleineres.

Der Begriff begegnet dir in der Fachpresse und in Beschreibungen von Open-Source-Modellen. Wenn in einem Artikel Zahlen wie „Gesamtparameter“ und „aktive Parameter“ auftauchen, ist ein MoE-Modell gemeint, und die zweite Zahl ist die kleinere. Andere Anbieter schweigen über die Bauweise. Ob die Modelle in Microsoft Copilot so gebaut sind, ist nicht veröffentlicht. Übernimm solche Angaben nur aus der Dokumentation des Anbieters.

Verwechsle MoE nicht mit der Einstellung „Auto“ in Copilot Chat. Dort wählt Copilot bei jedem Prompt zwischen ganzen Modellen, einem schnellen oder einem mit [Reasoning](./Reasoning.md). MoE passiert innerhalb eines einzigen Modells. Für deine Arbeit ändert es nichts: Du schreibst denselben Prompt und bekommst dieselbe Art Antwort. Der Begriff hilft dir vor allem, Fachtexte und Ankündigungen einzuordnen.

_Typischer Irrtum:_ Ein MoE-Modell ist nicht mehrere Modelle, die du auswählen kannst. Es ist ein Modell, das intern verteilt, und von außen siehst du davon nichts.

_Im Alltag:_

> „In dem Artikel steht, das neue Modell hat ein paar hundert Milliarden Parameter, aber nur ein Bruchteil davon ist aktiv. Was heißt das?“
>
> „Das ist Mixture of Experts. Das Modell ist groß, aber pro Anfrage rechnet nur ein kleiner Teil. Darum ist es schnell, obwohl es viel gelernt hat.“
