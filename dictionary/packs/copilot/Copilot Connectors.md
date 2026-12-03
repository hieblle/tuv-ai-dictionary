---
description: Anbindungen, die Daten aus Systemen außerhalb von Microsoft 365 für Copilot verfügbar machen, indiziert oder live abgefragt
english: Microsoft 365 Copilot connectors
aliases: [Microsoft 365 Copilot Connectors, Copilot-Connectors, Graph Connectors, Microsoft Graph Connectors, Synced Connectors, Federated Connectors]
---

Copilot Connectors sind Anbindungen, die Inhalte aus Systemen außerhalb von Microsoft 365 für Copilot verfügbar machen. Ohne sie kennt Copilot nur, was in Microsoft 365 liegt. Mit einem Connector kommen Daten aus ServiceNow, Salesforce, Confluence oder einem Dateiserver dazu. Der volle Name lautet Microsoft 365 Copilot connectors. Bis 2025 hießen sie Microsoft Graph Connectors.

Es gibt zwei Modelle. Ein Synced Connector (synchronisiert) kopiert die Inhalte in den [Microsoft Graph](./Microsoft Graph.md), wo sie in den [semantischen Index](./Semantischer Index.md) aufgenommen werden. Copilot durchsucht sie dann wie eine SharePoint-Bibliothek, mit den Zugriffsrechten des Quellsystems. Ein Federated Connector (föderiert) kopiert nichts. Er fragt das Quellsystem in dem Moment ab, in dem du fragst, über [MCP](./MCP.md) und mit deiner eigenen Anmeldung. Das passt für Daten, die sich ständig ändern oder nicht kopiert werden dürfen.

Wer richtet sie ein? Synced Connectors sind Admin-Sache im Microsoft 365 Admin Center. Der Admin verbindet die Quelle und legt fest, was indiziert wird. In der Galerie stehen über hundert fertige Connectors. Federated Connectors schaltet der Admin frei. Danach verbindet jeder Nutzer die Quelle in Copilot Chat unter „Settings“ und „Sources“ mit dem eigenen Konto, wofür eine Microsoft 365 Copilot-Lizenz nötig ist. Ist ein Connector verfügbar, kannst du ihn im [Agent Builder in Copilot](./Agent Builder in Copilot.md) oder in [Copilot Studio](./Copilot Studio.md) als [Knowledge](./Knowledge.md) auswählen.

Eines hat sich Ende 2026 geändert. Ein Synced Connector liest und indiziert nur. Ein Federated Connector kann, Stand Dezember 2026, im Quellsystem auch Daten anlegen, ändern oder löschen, wenn er solche Werkzeuge mitbringt, in deinem Namen und mit deiner Zustimmung.

Verwechsle sie nicht mit [Power Platform Connectors](./Power Platform Connectors.md). Das sind die Bausteine, mit denen ein Agent oder ein Flow in Copilot Studio Aktionen ausführt, etwa eine E-Mail schicken. Beide sind ein [Connector](./Connector.md) im allgemeinen Sinn, gehören aber zu unterschiedlichen Produktwelten.

Zwei Punkte zu Kosten und Datenschutz. In Copilot Studio nutzt Wissen aus dem Graph-Index das „Tenant graph grounding“, das für Nutzer ohne Microsoft 365 Copilot-Lizenz [Copilot Credits](./Copilot Credits.md) verbraucht. Und es gilt die übliche Frage: Sind die Berechtigungen im Quellsystem sauber gepflegt? Ein Connector auf ein schlecht berechtigtes Wiki macht dessen Inhalte für alle leicht auffindbar, die dort Zugriff haben, siehe [Oversharing](./Oversharing.md).

_Typischer Irrtum:_ Ein Connector gibt Copilot nicht mehr Rechte, als du hast. Copilot zeigt nur, und ändert bei einem Federated Connector nur, was dein Konto im Quellsystem erlaubt.

_Im Alltag:_

> „Copilot findet unsere ServiceNow-Tickets nicht. Muss ich die exportieren?“
>
> „Nein, dafür gibt es einen Copilot Connector. Bitte die IT, ihn freizuschalten. Je nach Typ indiziert sie die Tickets einmal, oder du meldest dich in Copilot Chat unter ‚Sources‘ selbst bei ServiceNow an.“
