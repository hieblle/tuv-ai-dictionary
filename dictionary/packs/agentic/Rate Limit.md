---
description: Obergrenze, wie viel du in einem Zeitraum nutzen darfst, etwa Nachrichten, Token oder Credits; Agenten erreichen sie schneller
english: Rate limit
aliases: [Nutzungslimit, Kontingent, Nachrichtenlimit, Quota, Kapazität, Fair-Use-Limit]
---

Ein Rate Limit ist eine Obergrenze dafür, wie viel du von einem KI-Dienst in einem bestimmten Zeitraum nutzen darfst: Nachrichten pro Tag, [Token](./Token.md) pro Minute oder Credits pro Monat. Erreichst du sie, bekommst du eine Meldung wie „Versuch es später noch einmal“.

Was gezählt wird, unterscheidet sich je nach Produkt. In Microsoft Copilot Chat gelten für einige Funktionen Fair-Use-Limits, die von deiner Lizenz abhängen (siehe [Copilot-Lizenzen](./Copilot-Lizenzen.md)). Für Agenten aus Copilot Studio gibt es Stand Dezember 2026 drei Arten von Grenzen. Quotas begrenzen die Anfragen pro Minute und pro Stunde in einer Umgebung. Ist eine erreicht, sieht die Person im Chat eine Fehlermeldung. Kapazität ist die Menge an [Copilot Credits](./Copilot Credits.md), die eure Organisation gekauft hat. Ist sie aufgebraucht und keine Abrechnung nach Verbrauch eingerichtet, werden die Agenten dieser Umgebung gesperrt, und Nutzer lesen: „This agent is currently unavailable. It has reached its usage limit.“ Ein Admin kann außerdem ein Monatslimit für einen einzelnen Agenten setzen. Und Laufzeitgrenzen auf dem Microsoft Copilot Harness beenden einen einzelnen Durchgang nach 90 Minuten oder 200 Werkzeugaufrufen.

Ein [Agent](./Agent.md) stellt nicht eine Anfrage, sondern viele: Jeder Schritt seiner Schleife ist ein eigener Aufruf an das Modell, und jede gelesene Datei zählt als Eingabe. Eine Aufgabe, die für dich wie eine einzige Frage aussieht, kann im Hintergrund aus 30 oder 50 Anfragen bestehen. Ein [Multi-Agent-System](./Multi-Agent-System.md) vervielfacht das noch einmal. Deshalb stoßen Agenten an eine Grenze, die du im Chat nie bemerkt hast.

Du merkst eine Grenze daran, dass der Agent mitten in der Aufgabe stehen bleibt, eine Fehlermeldung zeigt oder gar nicht mehr antwortet. Prüfe, was schon erledigt wurde, bevor du den Lauf neu startest, sonst wiederholt der Agent die ersten Schritte.

Was du tun kannst: Bündle mehrere kleine Fragen zu einem Auftrag, statt den Agenten zehnmal einzeln loszuschicken. Gib ihm die richtigen Dateien direkt mit, statt ihn suchen zu lassen, denn jede Suche kostet Anfragen. Und bevor du einen Agenten veröffentlichst, vereinbare mit eurem Admin ein Credit-Limit. Stößt ein Team regelmäßig an Grenzen, ist das ein Signal, dass Kapazität oder Lizenzen nicht mehr zur Arbeitsweise passen.

_Typischer Irrtum:_ Ein Rate Limit sagt nichts über die Qualität des Modells. Es ist eine Mengenregel des Anbieters oder eures eigenen Admins, keine Schwäche der KI.

_Im Alltag:_

> „Unser Agent in Teams meldet nur, er sei derzeit nicht verfügbar und habe sein Nutzungslimit erreicht. Gestern lief er noch.“
>
> „Dann sind die Copilot Credits der Umgebung aufgebraucht, oder der Agent hat sein Monatslimit erreicht. Bitte den Admin, im Power Platform Admin Center nach der Kapazität zu sehen.“
