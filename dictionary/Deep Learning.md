---
description: Maschinelles Lernen mit neuronalen Netzen aus vielen Schichten; die Technik hinter heutigen Sprach- und Bildmodellen
aliases: [Neuronales Netz, Neural Network, Tiefes Lernen]
---

Deep Learning ist eine Form des [maschinellen Lernens](./Maschinelles Lernen.md), die mit künstlichen neuronalen Netzen arbeitet. Ein solches Netz besteht aus vielen Schichten einfacher Rechenknoten, die hintereinander geschaltet sind. „Deep“ meint diese Tiefe, also die große Zahl der Schichten. Praktisch jedes [Sprachmodell](./Sprachmodell.md) und jedes Bildmodell, mit dem du heute arbeitest, beruht darauf.

Das Prinzip ist von Nervenzellen inspiriert, aber viel einfacher. Jeder Knoten nimmt Zahlen entgegen, gewichtet sie und gibt das Ergebnis an die nächste Schicht weiter. Die ersten Schichten erkennen grobe Merkmale, etwa Kanten in einem Bild oder häufige Wortteile in einem Text. Spätere Schichten setzen daraus komplexere Muster zusammen, ein Gesicht, einen Satzbau, einen Tonfall. Im [Training](./Training.md) werden die Gewichte Schritt für Schritt so angepasst, dass das Netz bei den Beispielen immer besser liegt. Bei großen Sprachmodellen sind das Milliarden von Gewichten. Niemand legt sie von Hand fest, und niemand kann im Nachhinein genau sagen, welches Gewicht wofür steht.

Die Idee ist alt, der Durchbruch kam erst etwa 2012. Damals gewann ein tiefes Netz einen bekannten Wettbewerb zur Bilderkennung mit großem Vorsprung. Zwei Dinge waren dafür nötig, die vorher fehlten. Erstens genug Daten: Durch das Internet gab es plötzlich Millionen beschrifteter Bilder und riesige Textmengen. Zweitens genug Rechenleistung: Grafikkarten, ursprünglich für Spiele gebaut, konnten die vielen gleichartigen Rechenschritte parallel ausführen. Seitdem gilt eine einfache Beobachtung: Mehr Daten, mehr Rechenleistung und größere Netze liefern meist bessere Ergebnisse. Darum sind die Modelle hinter ChatGPT, Microsoft 365 Copilot, Claude oder Gemini so groß geworden.

Für den Arbeitsalltag erklärt Deep Learning zwei Erfahrungen. Erstens, warum die Werkzeuge so viel können, was sich nicht in Regeln fassen lässt, etwa einen Tonfall treffen oder ein Foto beschreiben. Zweitens, warum sie sich manchmal auf unerklärliche Weise irren. Das Netz hat Muster gelernt, keine Regeln. Wenn ein Fehler auftritt, kann der Anbieter nicht einfach eine Zeile im Code korrigieren.

_Typischer Irrtum:_ Ein neuronales Netz ist kein Nachbau eines Gehirns. Es ist eine sehr große Rechenvorschrift mit Zahlen, die aus Beispielen eingestellt wurden.

_Im Alltag:_

> „Wie kann Copilot ein Foto vom Flipchart lesen und daraus Aufgaben machen? Das hat doch keiner programmiert.“
>
> „Programmiert nicht, gelernt. Das ist Deep Learning. Das Netz hat aus Millionen Bildern und Texten gelernt, was Schrift ist und was eine Aufgabe. Darum klappt es meistens, und manchmal liest es sich etwas Falsches zusammen.“
