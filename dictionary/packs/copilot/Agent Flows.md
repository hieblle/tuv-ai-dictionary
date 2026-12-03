---
description: Feste Automatisierungen in Copilot Studio aus Auslöser und Aktionen, die ein Agent als Tool aufruft oder die allein laufen
english: Agent flows
aliases: [Agent-Flows, Agentenflüsse, Flows in Copilot Studio, When an agent calls the flow, Workflows in Copilot Studio]
---

Agent Flows sind feste Abläufe in [Copilot Studio](./Copilot Studio.md): ein Auslöser, dann eine Kette von Aktionen, die jedes Mal gleich durchläuft. Ein Beispiel: Der Agent nimmt eine Zertifizierungsanfrage entgegen, und der Flow trägt sie in eine SharePoint-Liste ein, holt die Freigabe der Teamleitung ein und meldet das Ergebnis zurück. Das ist [Workflow-Automatisierung](./Workflow-Automatisierung.md), direkt im Agenten.

Agent Flows sind gebaut wie die Cloud Flows von [Power Automate](./Power Automate.md), du erstellst und verwaltest sie aber in Copilot Studio. Die Aktionen kommen aus denselben [Power Platform Connectors](./Power Platform Connectors.md). Dazu kommen KI-Aktionen, etwa einen Prompt ausführen, und Schritte, die auf einen Menschen warten: Genehmigungen und „Request information“. Damit baust du [Human-in-the-Loop](./Human-in-the-Loop.md) direkt in den Ablauf ein.

Der Unterschied zum Agenten selbst liegt in der Vorhersehbarkeit. Der Agent entscheidet mit [generativer Orchestration](./Generative Orchestration.md) von Fall zu Fall, was er tut. Ein Flow geht immer denselben Weg. Deshalb gehört alles, bei dem die Reihenfolge zählt, in einen Flow: Datensätze anlegen, Genehmigungen einholen, Berechnungen, Weiterleitungen. Der Agent übernimmt das Verstehen und Nachfragen und ruft den Flow als [Tool](./Tools.md) auf.

Damit der Agent ihn als Tool aufrufen kann, beginnt der Flow mit dem Auslöser „When an agent calls the flow“ und gibt seine Antwort mit der Aktion „Respond to the agent“ zurück. Er ist veröffentlicht. Und er antwortet innerhalb von 100 Sekunden. Legst du den Flow aus dem Agenten heraus an (Tools › Add tool › Agent flow), sind Auslöser und Antwort schon vorbereitet. Gib ihm danach einen Namen und eine Beschreibung, die sagen, wann er zu verwenden ist, denn danach wählt der Agent aus.

Abgerechnet werden Agent Flows in [Copilot Credits](./Copilot Credits.md) je ausgeführter Aktion, nicht über Power-Automate-Lizenzen. Testläufe im Designer und im Test-Chat des Agenten kosten nichts. Stand Dezember 2026 kostet ein Flow, der über „When an agent calls the flow“ aufgerufen wird, nichts, solange eine angemeldete Person mit der Lizenz Microsoft 365 Copilot (Premium) mit dem Agenten chattet. Läuft der Agent von selbst, etwa nach einem [Event Trigger](./Event Trigger.md), verbraucht der Flow Credits, egal welche Lizenzen die Leute haben. Ein bestehender Cloud Flow lässt sich in einen Agent Flow umwandeln, einen Weg zurück gibt es nicht.

Agent Flows gehören zum Standard-[Harness](./Harness in Copilot Studio.md), der neuere Microsoft Copilot Harness hat ein eigenes Format namens Workflows.

_Typischer Irrtum:_ Ein Agent Flow ist nicht „KI“, nur weil er in Copilot Studio liegt. Die KI steckt in einzelnen Aktionen oder im aufrufenden Agenten, der Flow selbst ist eine feste Abfolge.

_Im Alltag:_

> „Soll der Agent den Prüfauftrag direkt im System anlegen, oder lieber ein Flow?“
>
> „Ein Flow. Der Agent sammelt die Angaben und fragt nach, der Flow legt den Datensatz an und holt vorher die Freigabe der Teamleitung. So passiert das jedes Mal gleich.“
