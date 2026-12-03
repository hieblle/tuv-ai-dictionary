---
description: Einstellung in Copilot Studio, ob und wie sich Nutzer am Agenten anmelden und mit wessen Rechten Tools laufen
english: Authentication
aliases: [Authentifizierung, Authenticate with Microsoft, No authentication, Authenticate manually, End user credentials, Maker-provided credentials]
---

Authentication (Authentifizierung) legt in Copilot Studio fest, ob und wie sich Nutzer am Agenten anmelden müssen. Davon hängt ab, welche Kanäle funktionieren, welche Wissensquellen und Tools der Agent nutzen darf und ob du steuern kannst, wer mit ihm spricht. Du findest die Einstellung unter Settings, Security, Authentication. Änderungen wirken erst nach dem nächsten Veröffentlichen.

Es gibt drei Optionen. „Authenticate with Microsoft“ ist der Standard für neue Agenten: Anmeldung über Microsoft Entra ID, ohne Einrichtung, in Teams, Microsoft Copilot, SharePoint und Power Apps. Nur damit kann der Agent [Knowledge](./Knowledge.md) aus SharePoint mit den Rechten der fragenden Person durchsuchen, und nur damit funktioniert das [Sharing](./Sharing.md) ohne Zusatzaufwand als Zugriffskontrolle. Für einen internen Agenten lässt du diese Option stehen. „No authentication“ heißt: Jeder mit dem Link kann chatten, und der Agent weiß nicht, wer vor ihm sitzt. Das passt zu einem öffentlichen Website-Agenten mit allgemeinem Wissen. SharePoint-Wissen und Tools mit Nutzerrechten gehen damit nicht, und Admins können die Option per Datenrichtlinie verbieten. „Authenticate manually“ ist für Sonderfälle wie eine eigene Website mit Login oder einen anderen Identitätsanbieter über OAuth 2.0. Nur dort gibt es den Schalter „Require users to sign in“. Diese Einrichtung ist Sache der IT.

Die zweite Ebene liegt bei den [Tools](./Tools.md). In den Einstellungen jedes Tools wählst du, mit wessen Zugang es arbeitet. „End user credentials“ ist der Standard: Jede Person verbindet beim ersten Mal ihr eigenes Konto, und der Agent sieht und tut nur, was diese Person darf. „Maker-provided credentials“ heißt: Alle Nutzer handeln mit dem Zugang der Person, die den Agenten gebaut hat. Das passt für reine Lesezugriffe auf eine gemeinsame Quelle, und es ist nötig, wenn niemand am Bildschirm sitzt, also bei einem [Event Trigger](./Event Trigger.md) oder meist bei [Computer Use](./Computer Use in Copilot Studio.md). Die Gefahr: Wer den Agenten nutzen darf, kann über ihn Dinge tun, für die er selbst keine Berechtigung hat, eine Form von [Oversharing](./Oversharing.md). Teile solche Agenten eng. Admins können Maker-provided credentials für eine Umgebung auch abschalten.

Auch der Agent selbst hat eine Identität: Seit Mai 2026 bekommt jeder neue Agent eine Microsoft Entra Agent ID. Sie ergänzt die Nutzeranmeldung, ersetzt sie aber nicht.

_Typischer Irrtum:_ „Authenticate with Microsoft“ bedeutet nicht, dass alle Mitarbeitenden den Agenten nutzen können. Das regelt das Sharing. Die Anmeldung sagt dem Agenten nur, wer da ist.

_Im Alltag:_

> „Kann ich die Verbindung zum Tool einfach mit meinem Konto anlegen? Dann muss sich niemand anmelden.“
>
> „Dann arbeiten alle mit deinen Rechten, auch in der Audit-Datenbank. Stell das Tool auf End user credentials, dann sieht jede Person nur, was sie sehen darf.“
