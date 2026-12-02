---
description: Entscheiden, welche Aufgabe du der KI gibst und welche nicht, je nach Prüfbarkeit, möglichem Schaden und Vertraulichkeit
english: Delegating
aliases: [Delegation, Aufgaben an KI abgeben]
---

Delegieren heißt, eine Aufgabe bewusst an die KI zu geben, statt sie selbst zu machen. Das klingt selbstverständlich, ist aber eine eigene Entscheidung. Nicht jede Aufgabe eignet sich dafür, und die Verantwortung für das Ergebnis bleibt bei dir, egal wer oder was es erzeugt hat.

Anthropic beschreibt in seinem Rahmen für den Umgang mit KI vier Fähigkeiten, die im Englischen alle mit D beginnen: Delegation (entscheiden, was die KI übernimmt), Description (die Aufgabe gut beschreiben), Discernment (das Ergebnis kritisch beurteilen) und Diligence (die Verantwortung dafür tragen). Delegation steht bewusst am Anfang, weil sie vor dem ersten Prompt kommt. Beratungen wie BCG beschreiben die Zusammenarbeit mit KI in Stufen: Bei der Assistenz hilft die KI dir bei einem einzelnen Schritt, etwa einer Formulierung. Dazwischen arbeitet ihr abwechselnd an derselben Sache. Bei der Delegation erledigt die KI die ganze Aufgabe, und du prüfst nur das Ergebnis. Je weiter du in Richtung Delegation gehst, desto wichtiger wird die Frage, ob du das bei dieser Aufgabe tun solltest.

Drei Fragen helfen bei der Entscheidung. Erstens: Wie gut kann ich das Ergebnis prüfen? Eine Zusammenfassung eines Protokolls hältst du gegen das Original. Eine Auskunft zu einer Kündigungsfrist kannst du ohne Fachwissen nicht prüfen, und die KI kann eine [Halluzination](./Halluzination.md) liefern, die überzeugend klingt. Zweitens: Wie hoch ist der Schaden, wenn etwas falsch ist? Ein holpriger Satz in einer internen Notiz kostet nichts. Eine falsche Zahl im Angebot an den Kunden kostet viel. Drittens: Sind vertrauliche Daten im Spiel? Personalakten, Kalkulationen und Kundendaten gehören nur in Werkzeuge, die dein Unternehmen dafür freigegeben hat. Das regelt die [Vertraulichkeit](./Vertraulichkeit.md).

Gut delegieren lassen sich Entwürfe, Zusammenfassungen, Übersetzungen, Umformulierungen, Tabellen aus Fließtext und erste Recherchen, also alles, was du schnell prüfen kannst und was intern bleibt. Nicht oder nur eng begleitet delegierst du Entscheidungen über Menschen, rechtlich wirksame Zusagen, Zahlen, die du nicht nachrechnen kannst, und alles, was in deinem Namen nach außen geht. Dort gilt [Human-in-the-Loop](./Human-in-the-Loop.md): Die KI schlägt vor, du entscheidest.

Mit [Agenten](./Agent.md) wird Delegieren größer. Ein Agent bekommt nicht einen Text, sondern eine ganze Aufgabe mit mehreren Schritten, etwa „Sammle die Angebote aus dem Postfach und erstelle eine Vergleichstabelle“. Die drei Fragen bleiben dieselben, nur die Antworten wiegen mehr, weil weniger Zwischenschritte durch deine Hände gehen.

_Typischer Irrtum:_ Delegieren heißt nicht Abgeben; wer eine Aufgabe an die KI gibt, verantwortet das Ergebnis genauso wie bei einer Aufgabe an eine Kollegin.

_Im Alltag:_

> „Ich lasse Copilot ab jetzt die Antworten auf Reklamationen schreiben und schicke sie direkt raus. Das spart enorm Zeit.“
>
> „Den Entwurf, gern. Aber Reklamationsantworten gehen nach außen und können Zusagen enthalten. Lies jede, bevor sie rausgeht. Delegier die Zusammenfassung und den Vorschlag, nicht den Versand.“
