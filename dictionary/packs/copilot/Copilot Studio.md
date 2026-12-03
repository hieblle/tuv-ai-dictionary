---
description: Microsofts Low-Code-Werkzeug zum Bauen, Testen und Veröffentlichen von Agenten und Workflows, früher Power Virtual Agents
english: Microsoft Copilot Studio
aliases: [Microsoft Copilot Studio, Power Virtual Agents, PVA]
---

Copilot Studio ist Microsofts Werkzeug für [Agenten](./Agent.md), die mehr können als Fragen beantworten. Du arbeitest in einer grafischen Oberfläche unter copilotstudio.microsoft.com, weitgehend ohne Code, und legst fest, was der Agent weiß, was er tun darf, wie er sich verhält und wo man ihn erreicht. Bis 2023 hieß das Produkt Power Virtual Agents.

Ein Agent besteht aus wenigen Bausteinen. [Instructions](./Instructions.md) beschreiben seine Aufgabe in normaler Sprache. [Knowledge](./Knowledge.md) sind die Quellen, aus denen er antwortet: SharePoint, Dateien, Websites, angebundene Fachsysteme. [Tools](./Tools.md) sind das, womit er handelt: einen Datensatz nachschlagen, ein Ticket anlegen, eine Mail senden, einen [Agent Flow](./Agent Flows.md) starten. Ein [Trigger](./Trigger.md) lässt ihn von selbst loslegen, zum Beispiel wenn eine Mail eintrifft. [Topics](./Topics.md) sind fest gebaute Gesprächsabläufe für die wenigen Fälle, die immer gleich laufen müssen. Und [Channels](./Channels.md) sind die Orte, an denen der fertige Agent läuft: Teams und Microsoft Copilot, SharePoint, eine Website.

Der Ablauf im Alltag: Agent anlegen, Anweisungen schreiben, Wissen und Tools hinzufügen, im Testbereich ausprobieren, veröffentlichen und einen Kanal anbinden.

Stand Dezember 2026 läuft alles, was du baust, auf einer von drei Laufzeitumgebungen, den Harnesses ([Harness in Copilot Studio](./Harness in Copilot Studio.md)). Der Standard-Harness ist der etablierte Weg mit Topics, Triggern und Agent Flows. Der Microsoft-Copilot-Harness ist der neuere für lange, mehrstufige Aufgaben mit Dateien. In älteren Unterlagen heißt er auch GitHub-Copilot-Harness. Der Customer-Conversation-Harness ist für Kundenservice per Chat und Telefon gedacht. Die Wahl wirkt sich auf die Kosten aus: Auf dem Microsoft-Copilot-Harness verbrauchen schon Bauen und Testen [Copilot Credits](./Copilot Credits.md). Um auf dem Standard-Harness zu arbeiten, schaltest du in der Oberfläche „New experience“ aus.

Der [Agent Builder in Copilot](./Agent Builder in Copilot.md) reicht für Frage-Antwort-Agenten für dich und dein Team. Copilot Studio nimmst du, wenn der Agent in anderen Systemen handeln, eine Abteilung oder Kunden bedienen oder von selbst starten soll, oder wenn er einen geregelten Weg vom Test in den Betrieb braucht.

Zur Lizenz: Mit der kostenpflichtigen Copilot-Lizenz kannst du in Copilot Studio bauen. Für lizenzierte Nutzer sind Agenten auf dem Standard-Harness in Copilot Chat, Teams und SharePoint enthalten. Alles andere wird in Copilot Credits abgerechnet. Mit einer Testlizenz kannst du bauen und testen, aber nicht veröffentlichen.

_Typischer Irrtum:_ „No Code“ heißt nicht „kein Aufwand“. Ein Agent mit Tools braucht klare Anforderungen, Tests mit echten Fällen, Berechtigungen und jemanden, der für den Betrieb verantwortlich ist, wie jede andere Software.

_Im Alltag:_

> „Warum soll unser Zertifikats-Agent in Copilot Studio gebaut werden und nicht im Agent Builder?“
>
> „Weil er den Zertifikatsstatus in unserem System nachschlagen und eine Aufgabe anlegen soll, wenn eines abläuft. Dafür braucht er Tools und einen Trigger, und die gibt es nur in Copilot Studio.“
