---
description: Vorgefertigte oder eigene Verbindungen zu anderen Systemen, die Copilot Studio mit Power Automate und Power Apps teilt
aliases: [Konnektoren, Standard Connectors, Premium Connectors, Custom Connectors, Benutzerdefinierte Connectors, Real-time Connectors, Knowledge-Connectors]
---

Power Platform Connectors sind vorgefertigte Verbindungen zu Diensten wie Outlook, Teams, SharePoint, Dataverse, SAP oder ServiceNow. Sie gehören zur Microsoft Power Platform und sind dieselben Connectors, die auch [Power Automate](./Power Automate.md) und Power Apps nutzen. In [Copilot Studio](./Copilot Studio.md) bindest du ihre Aktionen als [Tools](./Tools.md) ein, damit dein [Agent](./Agent.md) Daten lesen oder etwas tun kann. Sie liefern auch die Ereignisse für einen [Event Trigger](./Event Trigger.md). Siehe auch [Connector](./Connector.md).

Es gibt weit über tausend Connectors in drei Klassen. Standard-Connectors decken die Microsoft-365-Welt ab und sind in jedem Copilot-Studio-Plan enthalten. Premium-Connectors verbinden mit Geschäftssystemen außerhalb, zum Beispiel SQL-Datenbanken, SAP oder Salesforce, und setzen eine passende Lizenz voraus. Custom Connectors baut eure IT selbst für ein internes System, das kein fertiger Connector abdeckt, etwa eine Labor- oder Zertifizierungsdatenbank. Bevor Maker einen nutzen können, muss er in der Organisation freigegeben sein.

Jeder Connector braucht eine Verbindung, also Zugangsdaten. Standardmäßig läuft ein Tool mit den Zugangsdaten der Person, die mit dem Agenten chattet. So sieht jeder nur, was er auch sonst sehen darf. Du kannst ein Tool auf „Maker-provided credentials“ umstellen. Dann handeln alle Nutzer über dein Konto und sehen, was du siehst. Nimm das nur für reine Leseabfragen von Daten, die alle kennen dürfen. Mehr dazu unter [Authentication](./Authentication.md).

Einige Connectors gibt es auch als Wissensquelle, Stand Dezember 2026 in der Vorschau, darunter Salesforce, ServiceNow, Azure SQL, Snowflake, Confluence, SAP OData und Google Sheets. Indiziert werden nur Metadaten wie Tabellen- und Spaltennamen. Die Daten bleiben im System, und der Agent fragt sie zur Laufzeit mit der Anmeldung der Nutzerin ab. Siehe [Knowledge](./Knowledge.md).

Die wichtigste Abgrenzung: Power Platform Connectors sind nicht [Copilot Connectors](./Copilot Connectors.md), die früher Microsoft Graph Connectors hießen. Copilot Connectors kopieren externe Inhalte in den Index von [Microsoft Graph](./Microsoft Graph.md), damit Microsoft Copilot und Agenten sie durchsuchen können. Power Platform Connectors rufen ein System live auf, um zu lesen, zu schreiben oder etwas auszulösen. Beide heißen „Connector“, werden aber an verschiedenen Stellen eingerichtet.

Über Datenrichtlinien im Power Platform Admin Center stufen Admins Connectors als Business, Non-Business oder Blocked ein. Ein blockierter Connector erscheint in Copilot Studio als nicht verfügbar, und ein Info-Symbol nennt die Richtlinie. Siehe [DLP](./DLP.md).

_Typischer Irrtum:_ „Wir haben den ServiceNow-Connector“ heißt nicht, dass der Agent weiß, was in ServiceNow steht. Als Tool schlägt er dort auf Anfrage etwas nach oder schreibt etwas. Als Wissensquelle musst du ihn gesondert hinzufügen.

_Im Alltag:_

> „Kann ich den Agenten einfach an unser Ticketsystem hängen?“
>
> „Wenn es einen fertigen Connector gibt, ja. Bei ServiceNow ist das ein Premium-Connector, klär also zuerst die Lizenz. Gibt es keinen, muss die IT einen Custom Connector bauen und freigeben.“
