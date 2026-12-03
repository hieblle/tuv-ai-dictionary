---
description: Mehrere KI-Agenten mit verteilten Rollen, bei denen einer koordiniert und andere recherchieren, schreiben oder prüfen
english: Multi-agent system
aliases: [Orchestrator, Multi-Agent-Orchestrierung]
---

Ein Multi-Agent-System besteht aus mehreren [Agenten](./Agent.md), die sich eine Aufgabe teilen. Einer koordiniert, die anderen übernehmen Teilaufgaben wie Recherchieren, Schreiben oder Prüfen.

Der Orchestrator ist der Agent, der die Aufgabe entgegennimmt, sie in Teile zerlegt, diese Teile verteilt und am Ende die Ergebnisse zusammenführt. Ein [Subagent](./Subagent.md) ist ein Agent, der einen solchen Teil erledigt und sein Ergebnis an den Orchestrator zurückmeldet. Jeder Subagent hat eigene Anweisungen, oft eigene Werkzeuge und einen eigenen [Kontext](./Kontext.md). Der Orchestrator sieht nicht jeden Zwischenschritt, sondern nur den Bericht.

Ein Beispiel: „Bereite das Briefing für das Überwachungsaudit bei Huber Maschinenbau vor.“ Der Orchestrator schickt einen Subagenten in SharePoint zu den letzten Auditberichten und offenen Feststellungen, einen zweiten ins CRM zu Ansprechpersonen und Reklamationen, einen dritten zu den Änderungen der Norm seit dem letzten Audit. Ein vierter schreibt aus den drei Berichten das Briefing, ein fünfter prüft es auf Lücken und Widersprüche. Recherchefunktionen wie [Deep Research](./Deep Research.md) arbeiten intern oft so.

Die Aufteilung hilft aus zwei Gründen. Erstens bleibt jeder Agent bei seiner Sache, statt eine riesige Aufgabe in einem einzigen [Kontextfenster](./Kontextfenster.md) zu verwalten, in dem Wichtiges untergeht. Zweitens wählt ein Hauptagent mit weniger Möglichkeiten zuverlässiger aus. Microsofts Faustregel für Copilot Studio: Hat ein Agent mehr als etwa 30 bis 40 Tools, Topics und andere Agenten zur Auswahl, greift er häufiger daneben.

In Copilot Studio baust du ein solches System auf der Seite „Agents“ deines Agenten. Ein Child Agent lebt innerhalb deines Agenten und bündelt einen Bereich mit eigenen Anweisungen, eigenem Wissen und eigenen Tools. Ein Connected Agent ist ein eigenständiger Agent, an den dein Agent Aufgaben weitergibt ([Child Agents und Connected Agents](./Child Agents und Connected Agents.md)).

Unübersichtlich wird es, wenn niemand mehr nachvollziehen kann, wer was entschieden hat. Ein Subagent kann einen Fehler machen, den der Orchestrator ungeprüft übernimmt und der Schreiber ausformuliert. Dann steht das falsche Datum im fertigen Briefing. Prüfe in der [Activity Map](./Test Panel und Activity Map.md), welcher Agent wofür aufgerufen wurde, und kontrolliere das Endergebnis in Stichproben. Mehr Agenten bedeuten außerdem langsamere Antworten und mehr Aufwand beim Testen und Verwalten, oft ohne besseres Ergebnis, wenn sich die Aufgabe gar nicht sinnvoll teilen lässt.

_Typischer Irrtum:_ Mehrere Agenten sind nicht automatisch klüger als einer. Sie lohnen sich, wenn sich eine Aufgabe sauber in Teile zerlegen lässt, die unabhängig voneinander bearbeitet werden können.

_Im Alltag:_

> „Unser Zertifizierungsagent hat inzwischen über vierzig Tools und greift ständig zum falschen.“
>
> „Dann mach ein Multi-Agent-System daraus. Ein Child Agent für die Terminplanung, einer für Normenfragen, einer für Berichtsentwürfe. Der Hauptagent entscheidet nur noch, wer die Anfrage bekommt.“
