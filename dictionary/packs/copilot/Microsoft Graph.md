---
description: Datenschicht von Microsoft 365 mit Mails, Dateien, Chats, Kalendern und Personen, aus der Copilot seine Antworten holt
aliases: [Graph, Microsoft Graph API, Work IQ]
---

Microsoft Graph ist die Datenschicht von Microsoft 365. Dort liegen die Inhalte deiner Organisation und die Verbindungen zwischen ihnen: E-Mails, Dateien in OneDrive und SharePoint, Teams-Chats, Kalender, Besprechungen, Kontakte und die Information, wer mit wem woran arbeitet. [Microsoft Copilot](./Microsoft Copilot.md) holt sich über den Graph Inhalt und Kontext, um Antworten in deinen Arbeitsdaten zu verankern.

Der Graph speichert nicht nur Dokumente, sondern auch Beziehungen. Er weiß, wer mit wem in einer Besprechung war und welche Datei danach verschickt wurde. Diese Verknüpfungen machen Copilot nützlich. Wenn du fragst „Was habe ich zum Audit bei Huber verpasst?“, sucht Copilot im Graph nach Mails, Chats und Dateien zu diesem Audit und setzt daraus eine Antwort zusammen. Das ist [Grounding](./Grounding.md): Das Sprachmodell bekommt deine echten Daten mit, statt zu raten.

Wichtig ist, was der Graph nicht tut. Er hebt keine Rechte auf. Jede Anfrage läuft im Namen der Person, die sie stellt, und liefert nur Inhalte, die diese Person ohnehin öffnen dürfte. Das heißt [Security Trimming](./Security Trimming.md). Copilot sieht also nicht mehr als du, aber es findet schneller, was du theoretisch sehen könntest. Warum das zum Problem werden kann, erklärt der Eintrag [Oversharing](./Oversharing.md).

Drei Begriffe werden oft vermischt. Der Graph ist der Datenbestand. Der [Semantische Index](./Semantischer Index.md) ist die Suchschicht darüber, die nach Bedeutung statt nur nach Wörtern sucht. Work IQ nennt Microsoft die Intelligenzschicht über beiden. Sie verbindet den Graph mit Geschäftsdaten aus Dynamics 365 und Power Platform und mit angebundenen Systemen, und Copilot und Agenten nutzen sie, um aus deinen Arbeitsdaten Schlüsse zu ziehen. Stand Dezember 2026 spricht Microsofts Dokumentation von „Microsoft Graph und Work IQ“ in einem Atemzug, und im Chat gibt es eine Work-IQ-Schaltfläche, siehe [Work-Grounding und Web-Grounding](./Work-Grounding und Web-Grounding.md).

Das Grounding im Graph ist an die Lizenz gebunden. Stand Dezember 2026 gibt nur die Lizenz Microsoft 365 Copilot (Premium) Copilot automatischen Zugriff auf deine Arbeitsdaten. Ohne sie lädst du Dateien selbst hoch, arbeitest mit dem gerade geöffneten Inhalt oder nutzt einen Agenten, den deine Organisation nach Verbrauch bezahlt, siehe [Copilot-Lizenzen](./Copilot-Lizenzen.md). Daten aus anderen Systemen, etwa einem Ticketsystem oder einem Wiki, kommen über [Copilot Connectors](./Copilot Connectors.md) in den Graph und werden dort mit ihren Zugriffsrechten indexiert.

_Typischer Irrtum:_ Viele glauben, Copilot durchsuche „das Internet der Firma“ und finde dort alles. Tatsächlich sieht es nur den Graph, und darin nur das, was für dich freigegeben ist.

_Im Alltag:_

> „Copilot hat mir eben eine Zusammenfassung der Lieferantenverhandlung geliefert. Woher weiß es das alles?“
>
> „Aus dem Graph. Deine Mails, der Teams-Chat mit dem Einkauf und die Protokolldatei auf SharePoint hängen alle an diesem Thema. Copilot liest nur, was du selbst öffnen dürftest.“
