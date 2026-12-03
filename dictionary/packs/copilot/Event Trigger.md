---
description: Auslöser in Copilot Studio, der einen Agenten durch ein Ereignis startet, etwa eine neue E-Mail, eine neue Datei oder einen Zeitplan
aliases: [Event Triggers, Ereignistrigger, Ereignisauslöser, Event-Trigger, Wiederholungstrigger, Recurrence Trigger]
---

Ein Event Trigger (Ereignistrigger) ist ein Auslöser in [Copilot Studio](./Copilot Studio.md), mit dem ein Agent von selbst startet. Das Ereignis kommt von außerhalb des Chats: eine neue E-Mail, eine neu angelegte Datei in einer SharePoint-Bibliothek, ein neuer Eintrag in einer Liste oder ein Zeitplan, der Trigger „Recurrence“. Ein Agent mit einem solchen Trigger ist ein [autonomer Agent](./Autonomer Agent.md).

Verwechsle ihn nicht mit dem [Trigger](./Trigger.md) eines Topics. Ein Topic-Trigger entscheidet innerhalb eines Gesprächs, welches Topic als Nächstes dran ist. Der Event Trigger steht eine Ebene höher. Er startet den Agenten selbst.

So richtest du ihn im Standard-Harness ein. Auf der Seite „Overview“ des Agenten gehst du zu „Triggers“, wählst „Add trigger“, suchst das Ereignis aus, zum Beispiel „When a new email arrives (V3)“, und meldest dich an der Verbindung an. Dann grenzt du ihn ein, etwa auf einen Ordner, damit er nur bei den richtigen Ereignissen feuert. Die Trigger stammen aus den [Power Platform Connectors](./Power Platform Connectors.md), wie in Power Automate. Tritt das Ereignis ein, erhält der Agent eine Nachricht mit den Daten des Ereignisses, die Trigger-Payload. Du kannst der Payload Anweisungen mitgeben, die nur für diesen Trigger gelten. Allgemeine Regeln gehören in die [Instructions](./Instructions.md) des Agenten. Der Agent wählt dann selbst seine [Tools](./Tools.md) und Topics, was [Generative Orchestration](./Generative Orchestration.md) voraussetzt.

Zum Testen löst du das Ereignis einmal aus, klickst auf das Testsymbol neben dem Trigger und wählst die Instanz. Automatisch reagiert der Agent erst, wenn er veröffentlicht ist.

Ein paar Stolperfallen. Im Standard-Harness können Event Trigger nur die Zugangsdaten des [Makers](./Maker.md) nutzen, also der Person, die den Agenten gebaut hat. Copilot Studio warnt dich vor dem Veröffentlichen. Nutzer des Agenten können dann über dein Konto an Daten gelangen, halte heikle Aktionen deshalb heraus. Admins können das Teilen von Agenten mit eingebetteten Maker-Zugangsdaten sperren, und sie können Event Trigger über Datenrichtlinien blockieren. Jede Trigger-Payload wird wie eine Nutzernachricht in [Copilot Credits](./Copilot Credits.md) abgerechnet, mit oder ohne Microsoft 365 Copilot-Lizenz. Ein Recurrence-Trigger alle zehn Minuten erzeugt 144 Läufe am Tag.

Stand Dezember 2026 bietet auch der neuere Microsoft-Copilot-Harness Trigger, als Vorschau. Dort wählst du nach dem Veröffentlichen, ob der Agent nur für dich läuft oder so geteilt wird, dass jeder Nutzer sein eigenes Konto verbindet.

_Typischer Irrtum:_ Ein Event Trigger ist kein Power-Automate-Flow. Ein Flow führt feste Schritte aus. Der Agent entscheidet nach dem Auslösen selbst, was zu tun ist.

_Im Alltag:_

> „Ich habe dem Agenten einen Trigger auf unser Bewerbungspostfach gegeben. Jetzt kommt er an Dinge, die ich gar nicht wollte.“
>
> „Trigger laufen mit den Rechten der Person, die den Agenten gebaut hat. Grenz den Trigger auf einen Ordner ein, lass den Agenten nur Entwürfe schreiben und prüf, was dein Konto alles darf.“
