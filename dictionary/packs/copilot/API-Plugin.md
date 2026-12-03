---
description: Aktion für einen deklarativen Agenten, die die REST-API eines externen Systems aufruft, beschrieben in OpenAPI, damit er dort handelt
english: API Plugin
aliases: [API Plugin, API-Plugins, Plugin, Actions, Aktionen, Custom Actions, Plugin Actions, Message Extension Plugin]
---

Ein API-Plugin verbindet einen [deklarativen Agenten](./Deklarativer Agent.md) mit einem externen System, damit der Agent dort nicht nur nachlesen, sondern handeln kann. Grundlage ist eine API (Programmierschnittstelle) des Systems und eine Beschreibung davon im Format OpenAPI, die dem Agenten sagt, welche Funktionen es gibt und welche Angaben sie brauchen.

Ein Beispiel: Das Ticketsystem deiner Organisation hat eine Funktion „Ticket anlegen“, die Titel, Beschreibung und Priorität erwartet. Das API-Plugin bringt diese Funktion in den Agenten. Schreibt eine Kollegin „Leg ein Ticket an, der Drucker im dritten Stock druckt nicht“, erkennt das Modell, dass die Funktion passt, füllt die Felder aus und ruft sie auf. Das ist [Tool Use](./Tool Use.md).

Stand Dezember 2026 beschreibt Microsoft API-Plugins gemeinsam mit MCP-Plugins, als die zwei Arten eigener Aktionen („custom actions“) für deklarative Agenten. Ein MCP-Plugin erledigt dieselbe Aufgabe über einen [MCP](./MCP.md)-Server, der seine Werkzeuge selbst veröffentlicht, sodass der Agent die aktuelle Liste sieht.

Beim Wort „Plugin“ ist Vorsicht nötig. 2023 bis 2025 hieß so gut wie jede Erweiterung von Copilot Plugin. Dann sprach Microsoft von „Actions“. Seit 2026 meint „Plugin“ vor allem ein installierbares Paket, das Skills, Connectors, MCP-Server und Agenten bündeln kann und das du im Plugin-Store der Copilot-App findest. Ein API-Plugin ist kein solches Paket. Es ist eine Aktion in einem Agenten. Wenn jemand „Plugin“ sagt, frag nach, was gemeint ist.

Für dich als Maker ist das vor allem Hintergrund. Der [Agent Builder in Copilot](./Agent Builder in Copilot.md) kann keine Aktionen in externen Systemen hinzufügen. API- und MCP-Plugins bauen Entwickler. In [Copilot Studio](./Copilot Studio.md) erreichst du dasselbe Ziel mit [Tools](./Tools.md): einer Connector-Aktion, einem MCP-Server oder einem REST-API-Tool, Letzteres als Vorschau.

Zwei Punkte sind heikel. Erstens die Anmeldung: Das Plugin muss sich am Zielsystem ausweisen, möglichst im Namen des Nutzers, damit der Agent nicht mehr darf als die Person im Chat. Zweitens die Sicherheit: Copilot fragt, bevor es zum ersten Mal Daten an ein Plugin schickt, und standardmäßig noch einmal vor einem Aufruf, der Daten ändert. Entwickler können diese Vorgaben ändern. Was die API zurückgibt, landet außerdem im Kontext des Modells, und eingeschleuster Text in einem Datensatz kann zu einer [Prompt Injection](./Prompt Injection.md) führen.

_Typischer Irrtum:_ Ein API-Plugin ist kein [Copilot Connector](./Copilot Connectors.md). Ein Synced Connector holt Inhalte zum Nachschlagen in den Index. Das Plugin ruft Funktionen direkt im System auf.

_Im Alltag:_

> „Unser Agent kennt die Tickets, kann aber keins anlegen. Woran liegt das?“
>
> „Lesen geht über den Connector. Anlegen braucht eine Aktion: ein API- oder MCP-Plugin von der Entwicklung, oder wir bauen den Agenten in Copilot Studio nach und binden das Ticketsystem als Tool an.“
