---
description: Microsofts Schutzzusagen für Copilot und Copilot Chat, etwa kein Training mit Firmendaten und Speicherung im eigenen Tenant
english: Enterprise Data Protection
aliases: [EDP, Unternehmensdatenschutz, Commercial Data Protection, Bing Chat Enterprise]
---

Enterprise Data Protection (EDP, deutsch: Unternehmensdatenschutz) ist der Sammelbegriff für die Schutzzusagen, die Microsoft für Prompts und Antworten in [Microsoft Copilot](./Microsoft Copilot.md) und [Microsoft Copilot Chat](./Microsoft Copilot Chat.md) gibt. Kurz gesagt: Deine Eingaben in Copilot werden so behandelt wie deine E-Mails in Exchange und deine Dateien in SharePoint. Früher hieß das Ganze Commercial Data Protection.

EDP gilt automatisch, sobald du dich mit deinem Firmenkonto (Microsoft Entra) anmeldest. In Copilot Chat erkennst du es am grünen Schild oben im Fenster. Fehlt das Schild, bist du vermutlich mit einem privaten Konto angemeldet, und dann gelten die Verbraucherbedingungen, nicht EDP.

Microsoft fasst EDP in fünf Zusagen zusammen. Erstens: Die Daten sind gesichert, verschlüsselt bei der Übertragung und im Ruhezustand, und von anderen Kunden getrennt. Zweitens: Die Daten sind privat, es gelten das Data Protection Addendum, die DSGVO und die [EU Data Boundary](./EU Data Boundary.md). Drittens: Deine Zugriffsrechte und Richtlinien gelten auch in Copilot, also Berechtigungen, [Sensitivity Labels](./Sensitivity Labels.md), Aufbewahrung und Audit. Viertens: Du bist gegen KI-Risiken abgesichert, durch Filter für schädliche Inhalte, Schutz vor Prompt Injection und das Customer Copyright Commitment. Fünftens: Deine Prompts, Antworten und Arbeitsdaten werden nicht zum Training der Sprachmodelle verwendet. Das gilt auch für die Modelle von OpenAI und Anthropic, die Microsoft unter denselben Vertragsbedingungen betreibt.

Die Kehrseite: Mit EDP werden Prompts und Antworten im Tenant gespeichert und stehen für Audit, eDiscovery und Aufbewahrungsrichtlinien zur Verfügung. Deine Chats sind also vor Microsoft und vor Dritten geschützt, nicht aber vor den Compliance-Werkzeugen deiner eigenen Organisation. Hochgeladene Dateien liegen in deinem OneDrive.

Drei Fußnoten sind wichtig. Websuchanfragen, die Copilot an Bing schickt, fallen nicht unter das Data Protection Addendum und nicht unter die EU Data Boundary, auch wenn Microsoft für sie eigene Zusagen macht. Agenten können eigene Bedingungen mitbringen, etwa wenn ein Connector Daten an ein System außerhalb von Microsoft schickt. Und EDP schützt deine Daten gegenüber dem Anbieter. Es verhindert nicht, dass du selbst etwas aus einer Antwort kopierst und per Mail an die falsche Person schickst. Gegen diese Art von [Datenabfluss](./Datenabfluss.md) helfen [DLP](./DLP.md) und gesunder Menschenverstand.

_Typischer Irrtum:_ Viele glauben, EDP sei ein Zusatzprodukt oder an die Premium-Lizenz gebunden. Stand Dezember 2026 gilt es für jede [Lizenzstufe](./Copilot-Lizenzen.md), auch für Copilot Chat ohne Zusatzlizenz. Nur die verfügbaren Admin-Kontrollen hängen vom Abonnement ab.

_Im Alltag:_

> „Darf ich die Vertragsentwürfe in Copilot Chat einfügen? Ich habe Sorge, dass Microsoft damit trainiert.“
>
> „Solange das grüne Schild da ist, bist du mit dem Firmenkonto drin und EDP gilt: kein Training, die Daten bleiben im Tenant. Was du trotzdem nicht einfügen darfst, regelt unsere [KI-Richtlinie](./KI-Richtlinie.md), nicht Microsoft.“
