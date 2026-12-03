---
description: Bausteine in Copilot Studio, mit denen ein Agent in anderen Systemen handelt, etwa Konnektoren, Agent Flows, Prompts und MCP-Server
aliases: [Actions, Aktionen, Plugin Actions, Add a tool, Tool Nodes, Werkzeuge]
---

Tools sind in [Copilot Studio](./Copilot Studio.md) die Bausteine, mit denen ein [Agent](./Agent.md) über das Antworten hinaus etwas tut: Daten abfragen, einen Datensatz anlegen, eine E-Mail schicken, einen Ablauf starten. Das allgemeine Prinzip beschreibt der Eintrag [Tool Use](./Tool Use.md).

Auf der Seite Tools eines Agenten wählst du „Add a tool“. Stand Dezember 2026 nennt Microsoft sieben Arten: einen fertigen [Power Platform Connector](./Power Platform Connectors.md) mit Aktionen wie „Send an email (V2)“, einen Custom Connector, einen [Agent Flow](./Agent Flows.md) für mehrere Schritte in fester Reihenfolge, einen [Prompt](./Prompt Tool.md) für eine wiederkehrende Textaufgabe, eine REST-API, einen MCP-Server (siehe [MCP in Copilot Studio](./MCP in Copilot Studio.md)) und [Computer Use](./Computer Use in Copilot Studio.md). Im selben Dialog wählst du ein vorhandenes Tool aus oder legst ein neues an.

Jedes Tool hat eine Konfigurationsseite. Unter Details vergibst du Name und Beschreibung. Die Beschreibung ist wichtig: Bei [Generative Orchestration](./Generative Orchestration.md) entscheidet der Agent anhand von Name, Beschreibung und Gespräch, ob er das Tool aufruft. „Hilft bei Bestellungen“ führt zu falschen Aufrufen. Besser: „Legt eine Bestellanforderung an. Nicht für Statusabfragen.“ Mit „Allow agent to decide dynamically when to use the tool“ darf der Agent das Tool selbst wählen. Ohne diese Option ruft es nur ein [Topic](./Topics.md) auf. „Ask the end user before running“ holt vorher eine Bestätigung ein und ist standardmäßig aus. Schalte es für alles ein, was etwas versendet oder ändert. Das ist deine [Freigabe](./Freigabe.md). Unter Authentication legst du fest, ob das Tool mit den Zugangsdaten der Nutzerin läuft, das ist die Voreinstellung, oder mit deinen eigenen als Maker.

Eingaben füllt das Modell standardmäßig aus dem Gespräch, und der Agent fragt nach, was fehlt. Unter Completion legst du fest, was danach passiert: Der Agent verwendet das Ergebnis in seiner eigenen Antwort, schreibt eine Antwort mit generativer KI oder sendet einen festen Text oder eine Adaptive Card.

Grenzen: Ein Agent darf bis zu 128 Tools haben, Microsoft empfiehlt aber 25 bis 30, weil die Auswahl mit mehr Tools ungenauer wird. Tools, die eine Datenrichtlinie blockiert, erscheinen als nicht verfügbar, und ein Info-Symbol nennt die Richtlinie.

Ältere Unterlagen nennen Tools „Actions“ oder „Plugins“. Stand Dezember 2026 meint Microsoft mit „Plugin“ etwas anderes: ein Paket aus Skills, Tools und Agenten, das Admins in Microsoft Copilot bereitstellen.

_Typischer Irrtum:_ Ein Tool ist kein Zugriff auf alles in einem System. Es ist eine konkrete Fähigkeit, etwa „E-Mail senden“, mit genau den Rechten der hinterlegten Verbindung.

_Im Alltag:_

> „Ich habe ‚Send an email‘ als Tool hinzugefügt, aber der Agent nutzt es nie.“
>
> „Benenn es nach dem, was es tut, zum Beispiel ‚Entwurf an Lead-Auditor senden‘, und beschreib, wann es dran ist. Der Agent wählt nach Name und Beschreibung. Und schalte die Bestätigung vor dem Senden ein.“
