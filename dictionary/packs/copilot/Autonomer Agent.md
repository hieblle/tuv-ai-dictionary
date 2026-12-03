---
description: Agent in Copilot Studio, der durch ein Ereignis startet, etwa eine neue E-Mail oder einen Zeitplan, statt durch eine Chat-Eingabe
english: Autonomous Agent
aliases: [Autonomous Agent, Autonome Agenten, Ereignisgesteuerter Agent]
---

Ein autonomer Agent ist ein [Agent](./Agent.md) in [Copilot Studio](./Copilot Studio.md), der ohne Chat-Eingabe zu arbeiten beginnt. Niemand tippt. Ein Ereignis startet die Arbeit, und ein Mensch prüft das Ergebnis. Typische Ereignisse sind eine neue E-Mail in einem Postfach, eine neue Datei in einer SharePoint-Bibliothek, ein neuer Eintrag in einer Liste oder ein Zeitplan.

Technisch macht ein [Event Trigger](./Event Trigger.md) den Unterschied. Der Trigger schickt dem Agenten eine Nachricht mit den Daten des Ereignisses, zum Beispiel Absender, Betreff und Text der E-Mail. Der Agent liest sie, folgt seinen [Instructions](./Instructions.md) und wählt mit [Generative Orchestration](./Generative Orchestration.md) die [Tools](./Tools.md), die er braucht. Am Ende steht etwas, das niemand im Chat angefordert hat: ein Antwortentwurf, ein ausgefüllter Listeneintrag, ein zur Prüfung vorbereiteter Bericht.

Ein Beispiel aus dem Labor: Ein Laborbericht trifft in einem gemeinsamen Postfach ein. Der Agent liest die Messwerte aus, vergleicht sie mit den Grenzwerten der Norm und legt den Entwurf eines Prüfberichts zur Freigabe in einen Teams-Kanal.

Damit steigt der [Autonomiegrad](./Autonomiegrad.md) deutlich, denn niemand liest mit, während der Agent arbeitet. Das Muster heißt deshalb Agent plus Trigger plus [Human-in-the-Loop](./Human-in-the-Loop.md). Lass den Agenten vorbereiten und einen Menschen abschicken. Schritte mit Außenwirkung, etwa eine E-Mail an einen Kunden oder eine Änderung an Stammdaten, brauchen eine [Freigabe](./Freigabe.md).

Drei Punkte sind in der Praxis wichtig, Stand Dezember 2026. Erstens arbeitet ein autonomer Agent im Standard-Harness mit den Verbindungen seines [Makers](./Maker.md), weil es keinen angemeldeten Nutzer gibt. Was dein Konto darf, darf der Agent, also grenze ihn eng ein. Der neuere Microsoft-Copilot-Harness bietet Trigger als Vorschau, und dort kann ein geteilter Agent mit den Zugangsdaten des jeweiligen Nutzers laufen, siehe [Harness in Copilot Studio](./Harness in Copilot Studio.md). Zweitens verbraucht jeder Lauf [Copilot Credits](./Copilot Credits.md), auch wenn alle Kolleginnen und Kollegen eine Microsoft 365 Copilot-Lizenz haben, denn die Lizenz deckt keinen Lauf ohne Nutzer ab. Drittens solltest du die Läufe nach dem Start prüfen. Die Seite „Activity“ zeigt jeden automatischen Lauf Schritt für Schritt, die Seite „Monitor“ zeigt Ergebnisse und Trigger-Nutzung über die Zeit.

Agenten aus dem Agent Builder können nicht autonom laufen. Sie sind deklarative Agenten und warten immer auf einen Nutzer.

_Typischer Irrtum:_ Autonom heißt nicht unkontrolliert. Mit Anweisungen, engen Berechtigungen und Freigabeschritten legst du fest, wie weit der Agent allein gehen darf.

_Im Alltag:_

> „Kann unser Rechnungs-Agent nicht einfach loslegen, wenn eine E-Mail reinkommt?“
>
> „Ja, mit einem Trigger auf das Postfach wird er ein autonomer Agent. Lass ihn die Buchung aber nur vorbereiten, die Freigabe bleibt bei dir. Und denk dran: Er arbeitet mit deinen Rechten und verbraucht bei jedem Lauf Credits.“
