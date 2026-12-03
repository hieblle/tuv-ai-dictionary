---
description: Verbindung der KI zu Systemen wie CRM, Ticketsystem oder Datenbank, über die sie Daten lesen und manchmal ändern kann
english: Connector
aliases: [Plugin, Integration, Konnektor, Copilot Connector, Power Platform Connector]
---

Ein Connector verbindet die KI mit einem System, in dem deine Daten liegen: dem CRM, dem Ticketsystem, der Dokumentenverwaltung, einer Datenbank, dem Wiki. Ohne Connector kennt die KI nur, was du eintippst oder hochlädst, und das, was ihr eigenes Produkt ohnehin erreicht. Mit Connector kann sie dort selbst nachschlagen.

Der Connector schickt eine Abfrage an das andere System und gibt die Antwort zurück. Fragst du Copilot „Welche offenen Tickets hat Kunde Huber?“, holt ein Connector zu ServiceNow oder Jira die Liste, und die KI formuliert daraus die Antwort.

In der Microsoft-Welt begegnen dir zwei Familien mit ähnlichen Namen (Stand Dezember 2026). Copilot Connectors bringen Inhalte von außen in Microsoft Copilot. Manche kopieren die Inhalte in den Suchindex von Microsoft 365, andere fragen die Quelle live ab, über einen offenen Standard namens MCP. Ein Admin schaltet sie frei. Danach findest du die Inhalte in Copilot Chat, im Researcher und als Wissen für Agenten. Power Platform Connectors sind die Bausteine in Copilot Studio und Power Automate. Sie bieten Aktionen wie „E-Mail senden“ oder „Element erstellen“, die ein Agent als Werkzeuge nutzt. Wenn du Agenten baust, arbeitest du vor allem mit dieser zweiten Familie.

Was die KI dann sieht, hängt davon ab, welche Systeme angebunden sind und welche Berechtigungen du dort hast. In der Regel arbeitet der Connector mit deinem Benutzerkonto. Die KI sieht also die Kundenakte, die du selbst öffnen könntest, und nicht die Gehaltsabrechnung. In Copilot Studio kommt ein Punkt dazu: Ein Werkzeug kann mit den Anmeldedaten der Person laufen, die den Agenten gebaut hat, statt mit denen der Nutzer. Dann erreicht jeder, der den Agenten nutzt, was diese Person erreicht.

Connectors, die schreiben, sind der Schritt vom Nachschlagen zum Handeln, siehe [Freigabe](./Freigabe.md). Ein weiteres Risiko: Inhalte aus angebundenen Systemen können Anweisungen enthalten, denen die KI folgt, etwa in einer Mail oder einem Ticket, siehe [Prompt Injection](./Prompt Injection.md).

Du merkst, dass ein Connector fehlt, wenn die KI sagt, sie habe keinen Zugriff, oder allgemein antwortet, obwohl die Daten im System stehen. In Copilot Studio wird ein Connector, den eine Richtlinie deiner Organisation sperrt, als nicht verfügbar angezeigt. Der Weg führt dann über die IT, nicht über einen Umweg.

_Typischer Irrtum:_ „Wenn die KI an SharePoint hängt, kann sie alles lesen.“ Nein, nur das, was dein Konto lesen darf. Die Frage ist, ob das wirklich nur das ist, was es sein soll.

_Im Alltag:_

> „Ich möchte, dass Copilot mir die Kundenhistorie aus dem CRM zusammenfasst, aber er kennt das CRM nicht.“
>
> „Dafür braucht es einen Connector, und den muss die IT freischalten. Frag nach, ob der Copilot Connector für Dynamics oder Salesforce bei uns schon eingerichtet ist.“
