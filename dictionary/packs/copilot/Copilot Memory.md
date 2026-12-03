---
description: Personalisierung in Microsoft Copilot über gespeicherte Erinnerungen, Chatverlauf, Work Insights und eigene Anweisungen
aliases: [Memory in Copilot, Memory in Work IQ, Copilot personalization and memory, Saved Memories, Custom Instructions, Enhanced Personalization, Personalisierung in Copilot]
---

Copilot Memory ist die Personalisierung in [Microsoft Copilot](./Microsoft Copilot.md). Copilot merkt sich Dinge über dich, die über einen einzelnen Chat hinaus gelten: deine Rolle, deine bevorzugte Sprache, wie du Zusammenfassungen gern hast. Im nächsten Gespräch nutzt er sie, ohne dass du dich wiederholst. Das allgemeine Prinzip steht unter [Memory](./Memory.md). Microsofts Hilfeseiten nennen die Funktion auch „Memory in Work IQ“.

Die Personalisierung hat mehrere Teile. Saved Memories sind einzelne Fakten. Copilot schlägt vor, etwas zu speichern, das wichtig wirkt, oder du sagst es ausdrücklich: „Merk dir, dass ich Managementsysteme auditiere und Feststellungen mit Normkapitel brauche.“ Der Hinweis „Memory updated“ bestätigt das. Custom Instructions sind Regeln für jede Antwort, etwa „Antworte kurz und auf Deutsch“. Aus deinem Chatverlauf leitet Copilot ab, was dir wichtig ist. Work Insights stammen aus deinen Arbeitsinhalten, zum Beispiel dein Schreibstil in Mails. Mit der Frage „Was weißt du über mich?“ bekommst du eine Übersicht.

Du verwaltest das alles in der Copilot-App unter „Settings and more“, dann „Chat settings“, dann „Personalization“. Dort siehst und löschst du gespeicherte Erinnerungen oder schaltest die Teile ab. Einen Chat zu löschen löscht nicht die Erinnerungen, die daraus entstanden sind. Ein temporärer Chat nutzt und verändert das Memory nicht. Die Aufbewahrungsregeln deiner Organisation können für ihn trotzdem gelten.

Laut Microsoft liegen die Erinnerungen in einem verborgenen Ordner deines Exchange-Postfachs, also im Microsoft 365 deiner Organisation. Admins steuern die Funktion über die Einstellung „Enhanced personalization“. Sie ist standardmäßig an. Ist sie aus, kannst du Memory nicht einschalten. Stand Dezember 2026 führt Microsofts Admin-Dokumentation Personalisierung und Memory weiterhin als Preview. Verfügbar ist die Funktion in [Microsoft Copilot Chat](./Microsoft Copilot Chat.md) mit und ohne kostenpflichtige Lizenz.

Im Alltag spart Memory Wiederholungen. Es sammelt aber auch, was du nebenbei erwähnst: Kundennamen, eine Krankmeldung, einen Konflikt im Team. Schau regelmäßig in die Liste und lösch, was dort nicht hingehört ([personenbezogene Daten](./Personenbezogene Daten.md)).

Ein Detail für die Compliance: Laut Microsoft gelten die üblichen Aufbewahrungsrichtlinien nicht für Erinnerungen, und Memory-Aktionen erzeugen keine Einträge im Audit-Protokoll. Admins können gespeicherte Erinnerungen trotzdem über eDiscovery finden und löschen. Wer für Datenschutz zuständig ist, sollte das wissen.

_Typischer Irrtum:_ Memory ist kein Grounding. Was Copilot in deinem Postfach und deinen Dateien findet, holt er jedes Mal frisch über [Microsoft Graph](./Microsoft Graph.md). Im Memory stehen nur ausgewählte Fakten über dich und deine Vorlieben.

_Im Alltag:_

> „Copilot schreibt meine Mail-Entwürfe plötzlich auf Englisch, das wollte ich nie.“
>
> „Schau in den Chat-Einstellungen unter Personalization nach. Wahrscheinlich hat er sich etwas aus einem englischen Projekt gemerkt. Lösch die Erinnerung oder schreib in deine Custom Instructions, dass Mails auf Deutsch sein sollen.“
