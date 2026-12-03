---
description: Entscheiden, welche Aufgabe du der KI gibst und welche nicht, je nach Prüfbarkeit, möglichem Schaden und Vertraulichkeit
english: Delegating
aliases: [Delegation, Aufgaben an KI abgeben]
---

Delegieren heißt, eine Aufgabe bewusst an die KI zu geben, statt sie selbst zu erledigen. Nicht jede Aufgabe eignet sich dafür, und die Verantwortung für das Ergebnis bleibt bei dir.

Ein Rahmen für KI-Kompetenzen, den Anthropic mit Forschenden von Hochschulen entwickelt hat, nennt vier Fähigkeiten, die im Englischen alle mit D beginnen: Delegation (entscheiden, was die KI übernimmt), Description (die Aufgabe gut beschreiben), Discernment (das Ergebnis kritisch beurteilen) und Diligence (Verantwortung dafür übernehmen). Delegation steht vorn, weil sie vor dem ersten Prompt passiert. Copilot zeigt die Bandbreite. Im Chat hilft dir die KI Schritt für Schritt, und du siehst jede Antwort. Ein [Agent](./Agent.md) übernimmt eine ganze Aufgabe mit mehreren Schritten, und du prüfst nur noch das Ergebnis. Je mehr du abgibst, desto wichtiger wird die Frage, ob sich die Aufgabe dafür eignet.

Drei Fragen helfen bei der Entscheidung. Erstens: Wie gut kann ich das Ergebnis prüfen? Eine Zusammenfassung eines Protokolls kannst du gegen das Original halten. Eine Aussage zu einer Kündigungsfrist oder zu einer Anforderung aus einer Norm kannst du ohne Fachwissen nicht prüfen, und die KI liefert dort womöglich eine [Halluzination](./Halluzination.md), die überzeugend klingt. Zweitens: Wie groß ist der Schaden bei einem Fehler? Ein holpriger Satz in einer internen Notiz kostet nichts. Eine falsche Zahl in einem Angebot oder ein falscher Wert in einem Prüfbericht kostet viel. Drittens: Sind vertrauliche Daten im Spiel? Personalakten, Kalkulationen und Kundendaten gehören nur in Werkzeuge, die deine Organisation freigegeben hat, also in Copilot mit deinem Arbeitskonto, und auch dort nur im Rahmen der Regeln zur [Vertraulichkeit](./Vertraulichkeit.md).

Gute Kandidaten sind Entwürfe, Zusammenfassungen, Übersetzungen, Umformulierungen, Tabellen aus Fließtext und erste Recherchen: alles, was du schnell prüfen kannst und was intern bleibt. Nicht oder nur mit enger Kontrolle delegierst du Entscheidungen über Menschen, rechtlich verbindliche Zusagen, Zahlen, die du nicht nachrechnen kannst, und alles, was unter deinem Namen nach außen geht. Dort gilt [Human-in-the-Loop](./Human-in-the-Loop.md): Die KI schlägt vor, du entscheidest.

Mit Agenten wird Delegieren größer. Ein Agent aus Copilot Studio kann von selbst starten, etwa wenn eine E-Mail eintrifft, und mehrere Schritte abarbeiten, bevor jemand hinsieht. Die drei Fragen bleiben dieselben, wiegen aber schwerer, weil weniger Schritte durch deine Hände gehen. Lege vorher fest, an welcher Stelle ein Mensch die [Freigabe](./Freigabe.md) gibt.

_Typischer Irrtum:_ Delegieren heißt nicht Abgeben; wer eine Aufgabe an die KI gibt, verantwortet das Ergebnis genauso wie bei einer Aufgabe an eine Kollegin.

_Im Alltag:_

> „Ich lasse Copilot ab jetzt die Antworten auf Reklamationen schreiben und schicke sie direkt raus.“
>
> „Den Entwurf, gern. Aber Reklamationsantworten gehen nach außen und können Zusagen enthalten. Lies jede, bevor sie rausgeht. Delegier die Zusammenfassung und den Vorschlag, nicht den Versand.“
