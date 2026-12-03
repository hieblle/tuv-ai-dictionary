---
description: Microsofts Werkzeug für automatisierte Abläufe mit Flows: Ein Auslöser startet eine feste Kette von Aktionen über Apps und Dienste
aliases: [Microsoft Power Automate, Microsoft Flow, Cloud Flows, Cloud-Flows, Desktop Flows, Flow]
---

Power Automate ist Microsofts Werkzeug für [Workflow-Automatisierung](./Workflow-Automatisierung.md). Du baust damit Flows: Ein Auslöser (Trigger) startet den Flow, dann läuft eine feste Kette von Aktionen über deine Apps und Dienste. Wenn ein Formular abgeschickt wird, speichere die Antworten in einer Liste, hol die Freigabe der Teamleitung ein und schick eine Bestätigung. Power Automate gehört wie [Copilot Studio](./Copilot Studio.md) zur Power Platform, und beide nutzen dieselben [Power Platform Connectors](./Power Platform Connectors.md).

Die häufigste Art ist der Cloud Flow. Er startet automatisch bei einem Ereignis wie einer eingehenden E-Mail, sofort auf Knopfdruck oder nach Zeitplan. Die zweite Art sind Desktop Flows: Sie bedienen Websites und Desktop-Programme über die Benutzeroberfläche.

In Copilot Studio begegnet dir dasselbe Prinzip unter dem Namen [Agent Flows](./Agent Flows.md). Sie werden in Copilot Studio erstellt und verwaltet und in Copilot Credits abgerechnet. Ein Cloud Flow läuft dagegen über die Lizenzierung von Power Automate. Einen Cloud Flow kannst du in einen Agent Flow umwandeln, zurück geht es nicht. Und wenn du einem Agenten einen [Event Trigger](./Event Trigger.md) gibst, bearbeitest du dessen Details in Power Automate.

Wann schlägt ein Flow einen Agenten? Wenn jeder Durchlauf denselben Schritten folgt und die Reihenfolge zählt: Genehmigungen, Berechnungen, Weiterleitungen, Dateneingabe. Eine Zertifizierungsanfrage, die auf Vollständigkeit geprüft, in ein Angebot überführt und auf eine Planungsliste gesetzt wird, ist ein Workflow. Ein Flow erledigt das jedes Mal gleich, und du kannst jeden Lauf nachvollziehen. Ein Agent entscheidet von Fall zu Fall.

Die meisten echten Fälle sind gemischt, und dann arbeiten beide zusammen. Die festen Teile liegen im Flow. Das Modell versteht, ordnet ein und formuliert, zum Beispiel über eine Prompt-Aktion im Flow oder über einen Agenten, der den Flow als Tool aufruft. Ein Mensch gibt frei, bevor etwas nach außen wirkt ([Human-in-the-Loop](./Human-in-the-Loop.md)). Der Agent ist die Eingangstür, der Flow ist der Motor.

Zur Lizenz, Stand Dezember 2026: In der Regel deckt eine Microsoft-365-Lizenz Cloud Flows mit Standard-Connectors wie Outlook, SharePoint, Teams und Forms ab, Premium-Connectors brauchen eine Lizenz Power Automate Premium. Frag also eure Administration, bevor du damit planst.

_Typischer Irrtum:_ Nicht jede Automatisierung braucht einen Agenten. Sind die Schritte immer gleich, ist ein Flow einfacher zu bauen, leichter zu prüfen und berechenbarer.

_Im Alltag:_

> „Ich möchte einen Agenten, der jede eingehende Zertifizierungsanfrage auf Vollständigkeit prüft und auf die Planungsliste setzt.“
>
> „Das läuft jedes Mal gleich, also bau es als Flow. Wenn freier Text gelesen werden muss, nimm dafür einen KI-Schritt dazu, und lass einen Menschen freigeben, bevor etwas an den Kunden geht.“
