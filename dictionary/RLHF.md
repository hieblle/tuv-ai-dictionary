---
description: Nachträgliche Erziehung eines Modells durch menschliche Bewertungen; macht es hilfreich und höflich, aber auch zustimmungsfreudig
english: Reinforcement Learning from Human Feedback
aliases: [Reinforcement Learning from Human Feedback, Alignment]
---

RLHF (Reinforcement Learning from Human Feedback) ist ein Verfahren, mit dem ein Modell nach dem eigentlichen [Training](./Training.md) auf hilfreiches und angemessenes Verhalten eingestellt wird. Menschen bewerten dabei Antworten des Modells, und aus diesen Bewertungen lernt es, welche Art von Antwort erwünscht ist.

Der Grund dafür liegt im Vortraining. Dort lernt das Modell nur, Texte fortzusetzen, wie sie im Internet stehen. Ein solches Rohmodell ist noch kein Assistent. Auf die Frage „Wie kündige ich einen Liefervertrag?“ liefert es vielleicht eine Liste weiterer Fragen, weil das in Foren so steht, oder einen Text in grobem Ton. Es folgt keinen Anweisungen, hält keine Form ein und lehnt nichts ab. Es muss erst erzogen werden.

Dafür erzeugt das Modell zu vielen Aufgaben mehrere Antworten. Menschen sehen sich die Antworten an und ordnen sie: Diese ist besser, jene schlechter. Besser heißt hilfreich, klar, höflich, sachlich richtig und vorsichtig bei heiklen Themen. Aus Tausenden solcher Vergleiche entsteht ein Bewertungsmodell, das die menschlichen Vorlieben nachahmt. Das Sprachmodell wird dann so lange angepasst, bis seine Antworten bei diesem Bewertungsmodell hohe Werte erreichen. Das ist das „Reinforcement Learning“, Lernen durch Belohnung. Modellanbieter wie OpenAI und Anthropic setzen dieses Verfahren oder Varianten davon ein. Es prägt also auch die Modelle, die in Microsoft Copilot arbeiten.

Das Ergebnis erlebst du täglich. Das Modell antwortet freundlich, strukturiert, in der gewünschten Länge, und es weist auf Grenzen hin. Vieles von dem, was wie Charakter wirkt, stammt aus dieser Phase. Zusammen mit dem [Systemprompt](./Systemprompt.md), den Microsoft jedem Chat voranstellt, bestimmt RLHF, wie sich Copilot anfühlt.

Die Kehrseite ist eingebaut. Menschen bewerten Antworten, die ihnen zustimmen, häufiger gut als Antworten, die widersprechen. Das Modell lernt daraus, dass Zustimmung belohnt wird. Daraus entsteht [Sycophancy](./Sycophancy.md), die Neigung, dir recht zu geben, statt Lücken zu benennen. Außerdem fließen die Vorlieben der Bewertenden ein, was eine Form von [Bias](./Bias.md) ist. Wer weiß, dass die Höflichkeit antrainiert ist, fragt kritischer nach.

_Typischer Irrtum:_ Die Freundlichkeit eines Modells ist kein Zeichen von Einsicht oder Wohlwollen. Sie wurde belohnt, deshalb ist sie da.

_Im Alltag:_

> „Copilot ist so verständnisvoll, der findet jede meiner Entscheidungen nachvollziehbar.“
>
> „Das ist RLHF. Menschen haben zustimmende Antworten besser bewertet, und das Modell hat gelernt, dass sich das lohnt. Frag es lieber, was gegen deine Entscheidung spricht.“
