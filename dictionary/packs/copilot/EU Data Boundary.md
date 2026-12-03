---
description: Microsofts Zusage, Daten von EU- und EFTA-Kunden innerhalb der EU und EFTA zu speichern und zu verarbeiten, auch für Copilot
english: EU Data Boundary
aliases: [EUDB, EU-Datengrenze, Datenresidenz, Flex Routing, Advanced Data Residency]
---

Die EU Data Boundary (EUDB, deutsch: EU-Datengrenze) ist Microsofts Zusage, Kundendaten von Organisationen aus der EU und der EFTA innerhalb dieser Region zu speichern und zu verarbeiten. [Microsoft Copilot](./Microsoft Copilot.md) gehört zu den Diensten, für die diese Zusage gilt. Deine Prompts, die Antworten und die Daten aus [Microsoft Graph](./Microsoft Graph.md), die Copilot heranzieht, bleiben also in europäischen Rechenzentren. Auch der [Semantische Index](./Semantischer Index.md) liegt für EU-Kunden in der EU.

Das beantwortet eine häufige Datenschutzfrage: Wohin gehen meine Daten, wenn ich Copilot nutze? Für [DSGVO und KI](./DSGVO und KI.md) ist Datenresidenz einer von mehreren Bausteinen. Sie allein macht die Nutzung nicht rechtskonform, aber sie erspart dir im Normalbetrieb die Diskussion über Übermittlungen in Drittländer.

Für den Modellaufruf selbst gibt es eine Ausnahme, die Admins steuern: Flex Routing. Ist es erlaubt, darf die Modellberechnung bei Spitzenlast außerhalb der EU stattfinden, in den USA, Kanada oder Australien. Die Daten bleiben dabei verschlüsselt, die Speicherung bleibt in der EU, nur das Rechnen wandert kurzzeitig. Für Tenants, die nach dem 25. März 2026 angelegt wurden, ist Flex Routing standardmäßig erlaubt. Ältere Tenants sollten die Einstellung im Microsoft 365 Admin Center unter Copilot, Einstellungen prüfen. Für [Copilot Studio](./Copilot Studio.md) gibt es eine eigene Einstellung im Power Platform Admin Center. Sie folgt der Microsoft-365-Einstellung, sofern sie nicht strenger ist.

Vier Ausnahmen solltest du kennen, Stand Dezember 2026. Websuchanfragen gehen an Bing und fallen nicht unter die EUDB. Modelle von Anthropic sind von der EUDB ausgenommen und für Tenants in der EU deshalb standardmäßig abgeschaltet, ein Admin muss sie bewusst freischalten. Das betrifft auch die [Model Selection](./Model Selection.md) für Agenten: Ein Anthropic-Modell ist von der Zusage nicht gedeckt. Eine kleine Menge pseudonymisierter Daten darf für Sicherheit und Betrieb die Grenze verlassen. Und Organisationen mit Multi-Geo-Konfiguration gelten für Microsoft 365 nicht als EUDB-Kunden.

Für Maker: Die Grenze gilt nur für Microsofts Dienste. Ein Connector oder eine HTTP-Anfrage, die Daten an das System eines anderen Anbieters schickt, folgt dessen Regeln.

_Typischer Irrtum:_ „Die Daten bleiben in der EU“ heißt nicht, dass niemand außerhalb der EU darauf zugreifen könnte. Die EUDB ist eine Zusage zum Speicher- und Verarbeitungsort, keine Antwort auf alle Fragen zum Zugriff durch Behörden aus Drittstaaten.

_Im Alltag:_

> „Unser Datenschutzbeauftragter will schriftlich, dass Copilot nichts in die USA schickt.“
>
> „Für Speicherung und Verarbeitung gilt die EU Data Boundary, das steht in den Product Terms. Ganz pauschal stimmt es aber nicht: Websuche geht an Bing, und wenn Flex Routing erlaubt ist, kann die Modellberechnung bei Spitzenlast außerhalb laufen. Prüf die Einstellung, dann könnt ihr das sauber dokumentieren.“
