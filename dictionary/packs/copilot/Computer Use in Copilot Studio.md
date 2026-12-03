---
description: Tool, mit dem ein Copilot-Studio-Agent Websites und Windows-Programme per virtueller Maus und Tastatur bedient
english: Computer use in Copilot Studio
aliases: [Computer use, Computernutzung, Computer-Using Agent, CUA]
---

Computer Use in Copilot Studio ist ein Tool-Typ, mit dem ein Agent eine Website oder ein Windows-Programm so bedient, wie ein Mensch es tun würde: Er sieht den Bildschirm, klickt auf Schaltflächen, wählt Menüs und tippt in Felder. Das Prinzip erklärt der Hauptbegriff [Computer Use](./Computer Use.md). In Copilot Studio ist die Funktion seit Mai 2026 allgemein verfügbar.

Du brauchst es, wenn ein System keine Schnittstelle hat, also weder einen Connector noch einen MCP-Server. Typische Fälle sind alte Fachanwendungen, Portale oder Formulare auf Websites. Du legst das Tool unter [Tools](./Tools.md) an (Add tool, New tool, Computer use) und gibst ihm einen Namen, eine Beschreibung, ein Modell und Anweisungen in normaler Sprache: „Öffne das Kundenportal, suche die Zertifikatsnummer, übertrage Ablaufdatum und Status in das Formular und sende es ab.“ Ein Modell mit Bildverständnis liest dann Bildschirmfotos und entscheidet Schritt für Schritt, was es als Nächstes anklickt. Über die eigene Schaltfläche „Test“ siehst du jeden Schritt neben einer Live-Ansicht der Maschine.

Das Tool läuft nicht in deinem Browser, sondern auf einem Windows-Rechner. Stand Dezember 2026 gibt es drei Möglichkeiten: einen von Microsoft bereitgestellten Hosted Browser für erste Versuche (Vorschau, nicht für den Produktivbetrieb gedacht), einen Cloud-PC-Pool (Vorschau) oder eine eigene Maschine, die die IT in Power Automate registriert. Microsoft empfiehlt eigene, abgeschottete Maschinen mit möglichst wenig Rechten. Access Control beschränkt das Tool auf eine Liste von Websites und Programmen. Enforce HTTPS sperrt unverschlüsselte Seiten. Stored Credentials halten Zugangsdaten für Portale aus den Anweisungen heraus. Human Supervision benennt eine Person, die per E-Mail gefragt wird, wenn das Tool auf einer Seite verdächtige Anweisungen findet, zum Beispiel einen Versuch von [Prompt Injection](./Prompt Injection.md). Antwortet niemand rechtzeitig, bricht der Lauf ab.

Wichtig ist die Frage, mit wessen Rechten das Tool arbeitet. Standard sind die Anmeldedaten des Erstellers (Maker-provided credentials), was zu einem [autonomen Agenten](./Autonomer Agent.md) passt. Teilst du einen solchen Agenten, handeln alle Nutzer mit deinem Zugang auf der Maschine. Mit End user credentials braucht jede Person selbst Zugriff auf die Maschine. Mehr dazu unter [Authentication](./Authentication.md).

Abgerechnet wird pro Schritt in [Copilot Credits](./Copilot Credits.md): fünf Credits pro Schritt, fünfzehn mit einem Premium-Modell. Computer Use ist nicht durch die Microsoft 365 Copilot-Lizenz abgedeckt. Vereinbare deshalb vorher ein Credit-Limit mit deinem Admin.

_Typischer Irrtum:_ Computer Use ist kein Ersatz für einen Connector, sondern die Notlösung, wenn es keinen gibt. Ein Connector ist schneller, billiger und zuverlässiger, weil er keine Bildschirme deuten muss.

_Im Alltag:_

> „Das Lieferantenportal des Kunden hat keine Schnittstelle. Können wir die Prüftermine trotzdem automatisch eintragen lassen?“
>
> „Ja, mit Computer Use auf einer eigenen Maschine. Beschränke das Tool auf die Portal-Adresse, hinterlege die Zugangsdaten in Stored Credentials und zähle die Schritte, denn jeder kostet Credits.“
