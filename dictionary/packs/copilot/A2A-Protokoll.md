---
description: Offener Standard, über den ein Copilot-Studio-Agent Aufgaben an fremde Agenten auf anderen Plattformen übergibt
english: A2A protocol
aliases: [Agent2Agent, Agent-to-Agent-Protokoll, A2A-Agent, A2A, A2A client channel]
---

Das A2A-Protokoll (Agent2Agent) ist ein offener Standard dafür, wie ein Agent mit einem anderen Agenten spricht. Er beschreibt, wie ein Agent eine Aufgabe sendet und wie der andere sie annimmt, Rückfragen stellt und das Ergebnis liefert. Google hat den Standard gestartet, heute wird er bei der Linux Foundation gepflegt. In Copilot Studio nutzt du ihn, um einen Agenten auf einer fremden Plattform als [Connected Agent](./Child Agents und Connected Agents.md) anzubinden.

[MCP](./MCP.md) verbindet einen Agenten mit Werkzeugen: Datenbank abfragen, Ticket anlegen, Datei lesen. A2A verbindet einen Agenten mit einem anderen Agenten, der selbst denkt, plant und Werkzeuge nutzt. Bei MCP bekommt dein Agent eine Liste von Funktionen, bei A2A einen Ansprechpartner, dem er eine ganze Aufgabe übergibt. Microsoft fasst die Auswahl so zusammen: Für eine Schnittstelle nimmst du einen Custom Connector, für Werkzeuge einen MCP-Server, für einen fremden Agenten A2A.

Jeder A2A-Agent veröffentlicht eine Agent Card, eine kleine Datei unter einer festen Adresse, in der steht, was der Agent kann. In Copilot Studio wählst du unter Agents „Add agent“ und dann „A2A agent“, trägst die Endpunkt-Adresse des Agenten ein und legst die Anmeldung fest: keine, ein API-Schlüssel oder OAuth 2.0. Name und Beschreibung liest Copilot Studio aus der Karte. Die Verbindung läuft über die Connector-Infrastruktur, deshalb greifen Datenrichtlinien. Bei jeder Anfrage schickt Copilot Studio eine Kontext-ID und den bisherigen Chatverlauf mit, damit der fremde Agent dem Gespräch folgen kann. Das Ergebnis kommt als [Handoff](./Handoff.md) zurück an deinen Hauptagenten.

Diese Richtung, Copilot Studio als der Agent, der anfragt, ist im Standard-Harness seit April 2026 allgemein verfügbar. Die Gegenrichtung ist neu: Stand Dezember 2026 lassen sich Agenten im neueren Microsoft Copilot Harness über einen Kanal „A2A client“ für Aufrufer von außen anbieten. Das ist eine Vorschau und nur in Umgebungen mit frühem Zugang zu neuen Funktionen sichtbar. Auch Agenten aus [Microsoft Foundry](./Microsoft Foundry.md) können einen A2A-Endpunkt anbieten.

Für dein Unternehmen heißt das: Prüfe vor der Anbindung, wem der fremde Agent gehört, welche Daten du ihm schickst und mit welcher [Agent-Identität](./Agent-Identität.md) er auftritt. Der Chatverlauf reist mit der Aufgabe mit, und der fremde Agent arbeitet außerhalb deiner Kontrolle. Microsoft hält fest, dass die Verantwortung für einen angebundenen fremden Agenten bei dir liegt.

_Typischer Irrtum:_ A2A ersetzt MCP nicht und MCP ersetzt A2A nicht. Die beiden Standards lösen verschiedene Aufgaben und werden oft gemeinsam genutzt.

_Im Alltag:_

> „Unser Partner für Kalibrierungen bietet seinen Termin-Agenten per A2A an. Ist das dasselbe wie ein MCP-Server?“
>
> „Nein. Über MCP würdest du seine Funktionen bekommen, über A2A übergibst du ihm die ganze Frage und er antwortet wie ein Kollege. Kläre aber vorher mit der IT, welche Daten das Haus verlassen dürfen.“
