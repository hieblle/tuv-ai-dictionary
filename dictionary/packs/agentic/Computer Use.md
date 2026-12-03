---
description: Agent, der Websites und Programme wie ein Mensch bedient, also klickt, tippt und den Bildschirm liest
english: Computer use
aliases: [Computer-Agent, Computer-Using Agent, CUA, Browser-Agent]
---

Computer Use bedeutet, dass ein [Agent](./Agent.md) Websites und Programme so bedient, wie ein Mensch es tun würde: Er sieht den Bildschirm, klickt auf Schaltflächen, tippt in Felder und liest, was danach erscheint.

Die Mechanik läuft in einer Schleife aus Sehen und Handeln. Der Agent nimmt ein Bildschirmfoto auf, überlegt, welcher Schritt als nächster sinnvoll ist, und führt ihn aus, etwa „Klick auf Anmelden“ oder „Tippe die Zertifikatsnummer ins Suchfeld“. Danach schaut er wieder hin und prüft, ob passiert ist, was er erwartet hat. Technisch ist das eine besondere Form von [Tool Use](./Tool Use.md), bei der Maus, Tastatur und Bildschirm die Werkzeuge sind.

Der große Vorteil liegt bei Systemen ohne technische Schnittstelle. Viele Organisationen haben alte Programme, ein Lieferantenportal oder eine Behördenwebsite, die sich nur über die Oberfläche bedienen lassen. Beispiele: Lieferscheine aus einem Portal herunterladen, Messwerte aus einem alten Laborsystem nach Excel übertragen, ein Webformular mit Daten aus einem Prüfbericht ausfüllen.

In Copilot Studio ist Computer Use ein Tool, das du einem Agenten hinzufügst. Stand Dezember 2026 ist es auf dem Standard-Harness verfügbar und für den Microsoft Copilot Harness geplant. Du beschreibst die Aufgabe in normaler Sprache, und das Tool führt sie mit virtueller Maus und Tastatur auf einem Windows-Rechner aus, der dafür eingerichtet wurde, nicht in deinem eigenen Browser. Es arbeitet mit Websites und Desktop-Programmen, und seine Schritte werden in [Copilot Credits](./Copilot Credits.md) abgerechnet. Die Einrichtung steht unter [Computer Use in Copilot Studio](./Computer Use in Copilot Studio.md).

Die Risiken sind größer als beim Chat. Der Agent bedient echte Systeme. Klickt er falsch, hat er etwas bestellt, gelöscht oder abgeschickt. Er liest außerdem alles, was auf dem Bildschirm steht, auch versteckte Anweisungen auf einer fremden Website, und ist damit anfällig für [Prompt Injection](./Prompt Injection.md). Deshalb gilt: Gib ihm einen eigenen Rechner und ein Konto mit möglichst wenigen Rechten, beschränke ihn auf die Websites und Programme, die er braucht, lege Passwörter im Anmeldedatenspeicher des Tools ab und nie in den Anweisungen, und sichere kritische Aktionen über eine [Freigabe](./Freigabe.md) ab. Schau bei den ersten Durchläufen zu, bevor du den Agenten allein lässt. Computer Use ist außerdem langsam und kann abbrechen, wenn sich eine Website anders verhält als erwartet.

_Typischer Irrtum:_ Computer Use ist kein Makro. Ein Desktop Flow in [Power Automate](./Power Automate.md) wiederholt dieselben aufgezeichneten Klicks. Computer Use entscheidet bei jedem Schritt neu anhand dessen, was es sieht.

_Im Alltag:_

> „Unser Lieferantenportal hat keine technische Schnittstelle. Könnte ein Agent die Lieferscheine für uns holen?“
>
> „Ja, mit dem Computer-Use-Tool in Copilot Studio. Gib ihm aber einen eigenen Rechner und ein eigenes Konto mit Leserechten, beschränke es auf die Adresse des Portals und schau beim ersten Durchlauf zu.“
