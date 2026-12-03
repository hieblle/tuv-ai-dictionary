---
description: Zugriff auf einen Copilot-Studio-Agenten für Personen oder Gruppen zum Chatten, Mitbearbeiten oder Prüfen
english: Sharing
aliases: [Agent teilen, Share agent, Chat access, Co-authoring, Collaborative authoring, Analytics viewer, Agent viewer]
---

Sharing legt in Copilot Studio fest, wer deinen Agenten nutzen, bearbeiten oder prüfen darf. Du öffnest es über die drei Punkte rechts oben im Agenten und „Share“. Verwechsle es nicht mit der [Freigabe](./Freigabe.md), bei der ein Mensch eine kritische Aktion des Agenten bestätigt. Beim Sharing geht es um die Zugriffsrechte auf den Agenten selbst.

Es gibt zwei Arten. Chat-Zugriff (chat access) geht an einzelne Personen, an Sicherheitsgruppen oder an alle im Unternehmen. Mitbearbeiten (co-authoring) geht nur an einzelne Maker. Sie dürfen den Agenten bearbeiten, konfigurieren, teilen und veröffentlichen, aber nicht löschen, und sie brauchen die Rolle Environment Maker in der Umgebung. Dazu kommen Rollen zum Zuschauen: „Analytics viewer“, nur für Einzelpersonen, darf die Nutzungsauswertung sehen. „Agent viewer“ darf [Agent Evaluations](./Agent Evaluations.md) ausführen, ohne den Agenten anzufassen. Wer Transkripte echter Gespräche lesen soll, braucht zusätzlich die Dataverse-Rolle „Bot Transcript Viewer“.

Wichtig ist der Zusammenhang mit der [Authentication](./Authentication.md). Chat-Zugriff wirkt nur dann als Grenze, wenn der Agent seine Nutzer kennt, also mit „Authenticate with Microsoft“ oder einer manuellen Entra-Anmeldung mit Anmeldepflicht. Bei einem Agenten ohne Authentifizierung kann jeder mit dem Link chatten, egal was im Sharing steht. Für Teams und Microsoft Copilot ist das Sharing die Voraussetzung: Jemand kann den Agenten über einen Link installieren und trotzdem nicht chatten, wenn er nicht mit ihm geteilt wurde. Und mit allen teilen heißt noch nicht, dass alle ihn sehen. Die Anzeige für das ganze Unternehmen braucht die Genehmigung des Admins im [Kanal](./Channels.md).

Drei Dinge wandern nicht automatisch mit. [Agent Flows](./Agent Flows.md) und Prompts werden getrennt geteilt. Verbindungen zu anderen Systemen hängen an Personen: Entweder meldet sich jeder Nutzer selbst an, oder die IT richtet eine gemeinsame Verbindung ein. Und das Sharing selbst richtest du neu ein, wenn der Agent in eine andere Umgebung wandert. In Managed Environments können Admins begrenzen, wer mit wem teilen darf, zum Beispiel keine Sicherheitsgruppen.

Eine Stolperfalle betrifft Agenten, deren Tools mit den Anmeldedaten des Erstellers laufen. Jede Person, mit der du teilst, handelt dann mit deinen Rechten. Prüfe vor einem breiten Sharing, welche Tools so eingerichtet sind.

_Typischer Irrtum:_ Ein Agent, den jemand in Teams findet oder installieren kann, ist für diese Person nicht automatisch nutzbar. Chatten können nur Personen, die im Sharing enthalten sind.

_Im Alltag:_

> „Kann ich den Audit-Assistenten einfach mit allen im Unternehmen teilen?“
>
> „Prüf vorher: Steht die Authentication auf Microsoft und laufen alle Tools mit End user credentials? Dann teile ihn zuerst mit der Sicherheitsgruppe der Abteilung und mach einen Piloten. Mitbearbeiten bleiben nur wir zwei.“
