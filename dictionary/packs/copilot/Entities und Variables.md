---
description: Entities erkennen Angaben wie Datum oder E-Mail in Nutzerantworten, Variables speichern Werte für den Gesprächsverlauf
english: Entities and variables
aliases: [Entitäten und Variablen, Entities, Variables, Slot Filling, Power Fx]
---

Entities und Variables sind die beiden Bausteine, mit denen ein Agent in [Copilot Studio](./Copilot Studio.md) Angaben aus einem Gespräch erkennt und festhält. Eine Entity (Entität) beschreibt eine Art von Information, etwa ein Datum, eine E-Mail-Adresse, einen Geldbetrag oder eine Auswahl aus einer Liste. Eine Variable ist der Behälter, in dem der erkannte Wert landet und später wiederverwendet wird.

Entities arbeiten in den Frage-Knoten eines [Topics](./Topics.md). Fragst du „Wann soll das Audit stattfinden?“, erkennt die vorgefertigte Entity für Datum auch Antworten wie „nächsten Montag“ und wandelt sie in ein echtes Datum um. Copilot Studio bringt viele solcher Prebuilt Entities mit: Alter, Datum und Uhrzeit, Dauer, E-Mail, Geld, Stadt, Telefonnummer und weitere. Eigene Custom Entities legst du unter Settings › Entities an, als geschlossene Liste, zum Beispiel die Standorte deiner Organisation mit ihren Schreibvarianten, oder als regulären Ausdruck, etwa für das Format eurer Zertifikatsnummern. Nennt die Person mehrere Angaben in einem Satz, füllt der Agent die passenden Variablen auf einmal. Das heißt Slot Filling.

Variables gibt es in vier Reichweiten. Topic-Variablen gelten nur innerhalb eines Topics. Globale Variablen gelten im ganzen Gespräch, zum Beispiel die gewählte Kostenstelle, die mehrere Topics brauchen. Systemvariablen füllt Copilot Studio selbst: den Text der letzten Nachricht, die Gesprächs-ID, Name und E-Mail der angemeldeten Person oder die Information, ob gerade im Test Panel getestet wird. Umgebungsvariablen kommen aus der Power Platform. Sie sind in Copilot Studio nur lesbar und werden über [Environments und Solutions](./Environments und Solutions.md) gepflegt. Jede Variable hat einen Typ wie Text, Zahl, Ja/Nein, Datum oder Tabelle.

Mit Variablen rechnest und vergleichst du über Power Fx, die Formelsprache der Power Platform. Eine Bedingung wie „Wenn Betrag größer 500, dann Freigabe-Topic“ ist so eine Formel. Variablen fließen auch als Eingaben in [Tools](./Tools.md) und [Agent Flows](./Agent Flows.md) und nehmen deren Ergebnisse entgegen. Beim Testen zeigt das Variables-Panel die aktuellen Werte.

Eine Einschränkung, Stand Dezember 2026: Bei [generativer Orchestration](./Generative Orchestration.md) kannst du Custom Entities nicht als Eingaben für Tools und Topics nutzen. Dort beschreibst du die Eingabe in Worten, und der Agent füllt sie per KI. Brauchst du die Custom Entity, frag sie in einem Frage-Knoten ab.

_Typischer Irrtum:_ Eine Variable ist kein [Memory](./Memory.md). Eine globale Variable hält bis zum Ende des Gesprächs. Wer Werte dauerhaft speichern will, braucht einen Agent Flow oder eine Datenquelle.

_Im Alltag:_

> „Der Agent fragt dreimal nach der Kostenstelle, in jedem Topic neu. Das nervt die Leute.“
>
> „Mach aus der Topic-Variable eine globale Variable. Dann gilt die Kostenstelle für das ganze Gespräch, und die anderen Topics lesen sie einfach aus.“
