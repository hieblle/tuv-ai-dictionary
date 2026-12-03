---
description: Die Einheit, in der Microsoft Agenten und andere nutzungsbasierte Copilot-Funktionen zählt und abrechnet, früher Messages
aliases: [Copilot-Credits, Copilot Credit, Messages, Copilot Studio Messages, Message Packs, Nachrichtenpakete, Pay-as-you-go, Usage-based Billing, Nutzungsbasierte Abrechnung]
---

Copilot Credits sind die Einheit, in der Microsoft die Nutzung von Agenten und anderen nutzungsbasierten Copilot-Funktionen zählt und abrechnet. In [Copilot Studio](./Copilot Studio.md) hießen sie bis September 2025 „Messages“. Heute ist der Credit die gemeinsame Währung, auch für Cowork und andere Funktionen, die nach Verbrauch abgerechnet werden ([Copilot-Lizenzen](./Copilot-Lizenzen.md)).

Auf dem Standard-Harness zählt Microsoft pro Aktivität. Stand November 2026 sind diese Sätze dokumentiert:

| Was der Agent tut | Credits |
|---|---|
| Klassische Antwort aus einem fest gebauten [Topic](./Topics.md) | 1 |
| [Generative Antwort](./Generative Answers.md) | 2 |
| Agent-Aktion, etwa ein Tool-Aufruf oder [Trigger](./Trigger.md) | 5 |
| Grounding in Arbeitsdaten (Tenant Graph Grounding) | 10 |
| Aktionen in einem [Agent Flow](./Agent Flows.md), je 100 | 13 |

Eine Anfrage kann mehrere Sätze zugleich auslösen. Eine generative Antwort aus SharePoint-Wissen kostet 12 Credits: 2 für die Antwort und 10 für das Grounding. Prompt-Tools, Dokumentverarbeitung, Reasoning-Modelle und Sprache haben eigene Sätze. Beim Entwurf eines Agenten entscheidest du also mit, was er verbraucht. Für eine grobe Rechnung bietet Microsoft einen Schätzrechner an.

Die wichtigste Regel ist, was die Lizenz abdeckt. Spricht ein Nutzer mit kostenpflichtiger Copilot-Lizenz in Copilot Chat, Teams oder SharePoint mit einem Agenten, und der Agent läuft unter der Anmeldung dieses Nutzers, werden diese Aktivitäten nicht berechnet. Es gelten Fair-Use-Grenzen. Drei Ausnahmen sind wichtig. Erstens verbrauchen Nutzer ohne Lizenz und Agenten auf einer Website Credits. Zweitens hat ein Lauf, den ein Trigger startet, keinen angemeldeten Nutzer. Er verbraucht deshalb immer Credits, egal welche Lizenzen die Leute haben. Drittens deckt die Lizenz den Microsoft-Copilot-Harness und Computer Use nicht ab. Auf diesem Harness wird nach Tokens und Tools gezählt, und zwar schon beim Bauen ([Harness in Copilot Studio](./Harness in Copilot Studio.md)).

Eine Organisation bekommt Credits als monatliches Prepaid-Paket, als Pay-as-you-go über ein Azure-Abo oder als Vorauskauf für ein Jahr. Ungenutzte Credits aus einem Monatspaket verfallen. Erreicht der Verbrauch 125 Prozent der Prepaid-Kapazität und ist kein Pay-as-you-go eingerichtet, werden die Agenten im betroffenen [Environment](./Environments und Solutions.md) gesperrt. Admins können pro Agent ein Monatslimit setzen, ein [Rate Limit](./Rate Limit.md) der eigenen Organisation.

_Typischer Irrtum:_ „Wir haben Copilot-Lizenzen, also kosten unsere Agenten nichts.“ Das gilt für lizenzierte Nutzer, die in Copilot Chat, Teams oder SharePoint mit dem Agenten sprechen. Es gilt nicht für Trigger, Websites oder Kolleginnen und Kollegen ohne Lizenz.

_Im Alltag:_

> „Unser Zertifikats-Agent ist für das Team kostenlos. Warum kostet die Variante, die auf eingehende Mails reagiert, Credits?“
>
> „Weil niemand angemeldet ist, wenn ein Trigger sie startet. Jeder Lauf zählt: 2 pro generativem Schritt und 5 pro Aktion. Schätz die Läufe pro Monat und vereinbar mit den Admins ein Limit.“
