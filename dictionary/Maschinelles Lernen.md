---
description: Programme lernen Muster aus Beispielen statt aus programmierten Regeln; die Grundlage von Spamfiltern bis Sprachmodellen
english: Machine Learning
aliases: [Machine Learning, ML]
---

Maschinelles Lernen (Machine Learning, ML) ist ein Teilgebiet der [Künstlichen Intelligenz](./Künstliche Intelligenz.md). Ein Programm bekommt dabei keine festen Regeln vorgegeben, sondern lernt aus Beispielen, welche Muster in den Daten stecken. Das Ergebnis dieses Lernens ist ein [Modell](./Modell.md).

Der Unterschied zu klassischer Software ist der Kern. Ein Makro in Excel oder eine Formel macht exakt das, was jemand hineingeschrieben hat. Wenn Rechnungsbetrag über 10.000 Euro, dann Freigabe durch die Leitung. Jede Regel stammt von einem Menschen. Beim maschinellen Lernen gibt es diese Regeln nicht. Stattdessen zeigt man dem Programm im [Training](./Training.md) viele Beispiele, etwa zehntausend Mails mit der Markierung „Spam“ oder „kein Spam“. Das Programm sucht selbst nach Merkmalen, die beide Gruppen unterscheiden, und stellt seine inneren Parameter so ein, dass die Vorhersage möglichst oft stimmt. Niemand hat die Regel „verdächtige Absender mit vielen Ausrufezeichen“ eingetippt, das Modell hat sie aus den Daten gezogen.

Beispiele kennst du aus dem Alltag, ohne sie so zu nennen. Der Spamfilter im Postfach. Die Empfehlungen im Online-Shop, die aus dem Kaufverhalten vieler Kunden lernen, was zusammenpasst. Die Prognose, welche Artikel im Lager nächste Woche knapp werden. Die Betrugserkennung bei der Bank, die ungewöhnliche Zahlungen markiert. Und das [Sprachmodell](./Sprachmodell.md) hinter ChatGPT, Microsoft 365 Copilot, Claude oder Gemini, das aus riesigen Textmengen gelernt hat, welches Wort wahrscheinlich als Nächstes folgt.

Aus dieser Arbeitsweise folgen zwei Dinge für den Büroalltag. Erstens: Ein gelerntes Modell kann sich irren, und zwar auf eine Art, die kein Programmierer vorhergesehen hat. Es gibt keine Regel, die man nachlesen und korrigieren könnte. Zweitens: Die Qualität hängt von den Beispielen ab. Lernt ein Modell aus Bewerbungsunterlagen der letzten zwanzig Jahre, übernimmt es auch die Schieflagen aus dieser Zeit. Die Daten bestimmen das Verhalten.

Innerhalb des maschinellen Lernens gibt es viele Verfahren. Das heute wichtigste für Text, Bild und Sprache ist [Deep Learning](./Deep Learning.md) mit neuronalen Netzen. Wenn in der Fachpresse von „KI“ die Rede ist, ist meistens ein Verfahren aus dieser Familie gemeint.

_Typischer Irrtum:_ Maschinelles Lernen bedeutet nicht, dass ein Programm im Betrieb laufend dazulernt. Das Lernen passiert in einer eigenen Phase vor der Auslieferung, danach ist das Modell fest.

_Im Alltag:_

> „Warum kann die IT dem Copilot nicht einfach beibringen, dass er unsere Kostenstellen nie falsch zuordnet?“
>
> „Weil da keine Regel drinsteht, die man ändern könnte. Das Modell hat aus Beispielen gelernt. Gib ihm die Kostenstellenliste mit, dann hat es die richtigen Beispiele vor sich.“
