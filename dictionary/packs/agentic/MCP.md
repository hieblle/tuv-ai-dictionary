---
description: Model Context Protocol, ein Standard, über den Agenten Werkzeuge und Datenquellen anbinden, ähnlich wie USB bei Geräten
english: Model Context Protocol
aliases: [Model Context Protocol, MCP-Server]
---

MCP steht für Model Context Protocol. Es ist ein offener Standard, der festlegt, wie ein KI-System Werkzeuge und Datenquellen anbindet. Du kannst es dir wie USB vorstellen: ein Stecker, der an viele Geräte passt. Den Standard hat Anthropic 2024 veröffentlicht, inzwischen unterstützen ihn Microsoft und andere Hersteller.

Vor MCP war die Vielfalt das Problem. Jedes KI-Produkt brauchte für jedes Zielsystem eine eigene Anbindung. Mit MCP stellt der Anbieter eines Systems einen MCP-Server bereit, und jede KI, die den Standard spricht, kann ihn nutzen. Der Server beschreibt, welche Werkzeuge er anbietet, etwa „Ticket suchen“, „Ticket lesen“ oder „Ticket anlegen“, und welche Angaben jedes braucht. Der [Agent](./Agent.md) liest diese Beschreibung und weiß dann, wie er den Aufruf formulieren muss ([Tool Use](./Tool Use.md)).

In einer Microsoft-Umgebung begegnet dir MCP vor allem, wenn du Agenten baust. In Copilot Studio ist ein MCP-Server eine der Arten von [Tools](./Tools.md): Du fügst ein Tool hinzu, wählst Model Context Protocol und verbindest einen bestehenden Server über einen Assistenten. Ab dann stehen deinem Agenten alle Werkzeuge zur Verfügung, die der Server veröffentlicht, und Änderungen am Server kommen automatisch an. Stand Dezember 2026 braucht das [Generative Orchestration](./Generative Orchestration.md), und Copilot Studio unterstützt die Tools und Resources eines Servers. Die Einzelheiten stehen unter [MCP in Copilot Studio](./MCP in Copilot Studio.md). Als Nutzerin oder Nutzer in Copilot Chat oder Teams siehst du von MCP nichts.

Ein Beispiel: Eure IT betreibt einen MCP-Server für das Ticketsystem. Ein Kollege bindet ihn in Copilot Studio an den Helpdesk-Agenten an. Du fragst den Agenten in Teams: „Welche offenen Tickets aus dem Einkauf sind älter als zwei Wochen?“ Der Agent holt die Liste über den Server und fasst sie zusammen.

Anbindung bringt Verantwortung. Ein MCP-Server gibt dem Agenten Zugriff auf Daten, manchmal auch mit Schreibrechten. Microsoft rät, nur Server anzubinden, denen du vertraust: Sieh dir an, welche Werkzeuge der Server anbietet, kläre, wer ihn betreibt, und prüfe ihn regelmäßig, denn der Betreiber kann die Werkzeuge ändern. Ein Server aus unbekannter Quelle kann zu [Datenabfluss](./Datenabfluss.md) führen oder versteckte Anweisungen einschleusen. Welche Server erlaubt sind, sollte die IT als [Guardrails](./Guardrails.md) festlegen, nicht jeder Maker für sich.

_Typischer Irrtum:_ MCP ist kein Produkt und keine KI. Ob ein Agent mit dem angebundenen System gut arbeitet, hängt vom Modell, seinen Anweisungen und den Beschreibungen der Werkzeuge ab.

_Im Alltag:_

> „In Copilot Studio gibt es einen Tool-Typ namens Model Context Protocol. Brauche ich den für unser Ticketsystem?“
>
> „Wenn die IT dafür einen MCP-Server betreibt, ja. Du verbindest den Server einmal, und der Agent bekommt alle seine Werkzeuge. Schau vorher nach, welche davon Daten ändern können.“
