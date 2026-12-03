---
description: Tool-Typ in Copilot Studio, mit dem ein Agent alle Werkzeuge eines MCP-Servers auf einmal anbindet
english: MCP in Copilot Studio
aliases: [Model Context Protocol in Copilot Studio, MCP-Server, MCP Connector, MCP-Tool, MCP onboarding wizard]
---

MCP in Copilot Studio ist ein Tool-Typ, mit dem du einen Agenten an einen MCP-Server anschließt. Das [Model Context Protocol](./MCP.md) ist ein offener Standard, über den Agenten die Werkzeuge und Datenquellen eines fremden Systems finden und aufrufen. In Copilot Studio fügst du den Server einmal als [Tool](./Tools.md) hinzu, und alle Werkzeuge, die er anbietet, stehen dem Agenten zur Verfügung.

Der Unterschied zu einem einzelnen Tool aus den [Power Platform Connectors](./Power Platform Connectors.md) liegt in der Menge und in der Pflege. Ein Connector-Tool ist eine Aktion, etwa „Ticket anlegen“. Ein MCP-Server bringt oft ein ganzes Bündel mit: Tickets suchen, anlegen, kommentieren, schließen. Copilot Studio liest diese Liste vom Server und aktualisiert sie, wenn der Betreiber etwas ändert. Unterstützt werden MCP-Tools und MCP-Ressourcen, also Funktionen und Dateninhalte. MCP-Prompts, die vorgefertigten Prompt-Vorlagen des Servers, werden nicht unterstützt.

Du verbindest einen Server auf der Seite Tools: Add a tool, New tool, Model Context Protocol. Ein Assistent fragt nach Name, Beschreibung, Adresse des Servers und Art der Anmeldung (keine, API-Schlüssel oder OAuth 2.0). Zunächst sind alle Werkzeuge des Servers eingeschaltet. Schalte „Allow all“ aus, wenn der Agent nur einzelne davon nutzen soll. MCP setzt [Generative Orchestration](./Generative Orchestration.md) voraus, weil der Agent anhand der Beschreibungen selbst entscheidet, welches Werkzeug er wann aufruft.

Die Verbindung läuft über die Connector-Infrastruktur. Deshalb gelten dieselben Datenrichtlinien ([DLP](./DLP.md)): Admins können einen MCP-Server wie jeden anderen Connector erlauben oder sperren. Jeder Aufruf nutzt Anmeldedaten, die vom Ersteller oder vom jeweiligen Nutzer stammen (siehe [Authentication](./Authentication.md)).

Woher kommen die Server? Microsoft liefert eigene, zum Beispiel für Dataverse. Softwarehersteller und deine eigene IT können weitere bereitstellen. Hersteller können ihren Server bei Microsoft zur Zertifizierung einreichen. Dieses Programm läuft seit Juli 2026 und ist Stand Dezember 2026 noch in der Vorschau. In jedem Fall gilt: Verbinde nur Server, denen du vertraust. Kläre, wer sie betreibt und welche Werkzeuge sie anbieten, denn Änderungen am Server kommen automatisch bei deinem Agenten an.

Eine Stolperfalle: Ein Server bringt viele Werkzeuge auf einmal mit. Prüfe mit der [Activity Map](./Test Panel und Activity Map.md), welche der Agent wirklich aufruft, und aktiviere für Werkzeuge, die Daten verändern, die Option „Ask the end user before running“, also eine [Freigabe](./Freigabe.md) durch den Nutzer.

_Typischer Irrtum:_ MCP ist kein Microsoft-Produkt und kein Ersatz für Connectors. Es ist ein Standard, der neben den Power Platform Connectors steht, und beides lebt in Copilot Studio nebeneinander.

_Im Alltag:_

> „Unser Laborinformationssystem hat jetzt einen MCP-Server. Muss ich trotzdem für jede Aktion ein eigenes Tool bauen?“
>
> „Nein. Du fügst den Server einmal hinzu, dann kennt der Agent alle Aktionen daraus. Schalte ab, was er nicht nutzen soll, und schau danach in die Activity Map.“
