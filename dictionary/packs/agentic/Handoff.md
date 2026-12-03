---
description: Übergabe einer Aufgabe samt bisherigem Kontext von einem Agenten an einen anderen Agenten oder an einen Menschen
english: Handoff
aliases: [Übergabe, Eskalation, Escalation, Weiterleitung an einen Menschen, Transfer conversation]
---

Ein Handoff (Übergabe) ist der Moment, in dem ein [Agent](./Agent.md) eine Aufgabe oder ein Gespräch weitergibt: an einen spezialisierten Agenten oder an einen Menschen, wenn der Agent nicht weiterkommt oder nicht entscheiden darf. Mitgegeben wird der bisherige [Kontext](./Kontext.md): was die Person wollte, was schon geklärt ist und was noch offen ist.

Den Handoff an einen Menschen nennt man oft Eskalation. Ein Service-Agent beantwortet Fragen zu Rechnungen, erkennt eine Beschwerde und übergibt das Gespräch an eine Kollegin. Gut gemacht, sieht die Kollegin den Verlauf und eine kurze Zusammenfassung und muss nicht von vorn anfangen. Schlecht gemacht, erklärt der Kunde sein Anliegen zum dritten Mal.

In Copilot Studio haben Agenten auf dem Standard-Harness ein System-Topic namens Escalate (siehe [Topics](./Topics.md)). Dorthin geht der Agent, wenn jemand nach einem Menschen fragt oder wenn er nicht erkennt, was die Person will. Von Haus aus schickt es nur eine kurze Nachricht, die du so anpassen kannst, dass sie eine Ansprechperson nennt oder auf ein Ticketformular verweist. Für eine echte Übergabe fügst du einen Knoten „Transfer conversation“ ein. Er gibt das ganze Gespräch, seine Variablen und auf Wunsch eine private Nachricht an einen Engagement Hub wie Dynamics 365 Customer Service weiter, wo ein Mensch übernimmt. Der Customer Conversation Harness gibt jedem seiner Sub-Agenten einen eigenen Eskalationsweg (Stand Dezember 2026). Hinter den meisten internen Agenten in Teams steht kein solcher Hub. Dort heißt Handoff, dass der Agent sagt, an wen man sich wendet, oder mit einem Tool seine Zusammenfassung an das zuständige Team schickt.

Übergibt ein Agent an einen anderen, wechselt in der reinen Form die Kontrolle: Der neue Agent führt das Gespräch weiter, der alte ist raus. In einem [Multi-Agent-System](./Multi-Agent-System.md) mit Orchestrator behält der Hauptagent die Kontrolle und sammelt die Ergebnisse ein. Copilot Studio arbeitet auf die zweite Art: Dein Agent gibt eine Aufgabe an einen Child Agent oder Connected Agent und macht weiter, sobald sie erledigt ist ([Child Agents und Connected Agents](./Child Agents und Connected Agents.md)).

Ein Handoff ist etwas anderes als eine [Freigabe](./Freigabe.md). Bei der Freigabe fragt der Agent dich kurz und arbeitet dann selbst weiter. Beim Handoff gibt er die Aufgabe ab. Beides sind Formen von [Human-in-the-Loop](./Human-in-the-Loop.md). Lege außerdem fest, wer übernimmt, wenn gerade niemand da ist.

_Typischer Irrtum:_ Ein Handoff ist kein Versagen des Agenten. Ein Agent, der im richtigen Moment übergibt, ist besser als einer, der jede Frage selbst beantwortet.

_Im Alltag:_

> „Der Service-Agent hat mir das Gespräch rübergeschoben, aber ich sehe nur die letzte Nachricht des Kunden.“
>
> „Dann fehlt beim Handoff der Kontext. Der Knoten Transfer conversation kann das ganze Gespräch und eine private Notiz für dich mitgeben.“
