---
description: Verpackte Anleitung mit Beispielen und Regeln, die ein Agent bei Bedarf lädt, um eine Aufgabe so zu erledigen, wie ihr es macht
english: Skill
aliases: [Fähigkeit, Agent Skill, Skills]
---

Ein Skill (Fähigkeit) ist eine verpackte Anleitung, die ein [Agent](./Agent.md) bei Bedarf lädt: eine Schrittfolge, Beispiele, Regeln, oft auch Vorlagen oder kleine Hilfsprogramme. Ein Skill „Auditfeststellung formulieren“ enthält zum Beispiel den Aufbau einer Feststellung, die Bewertungsskala, zwei gelungene Musterfeststellungen und die Regel, dass eine Hauptabweichung die [Freigabe](./Freigabe.md) der leitenden Auditorin braucht.

Der Unterschied zur [Prompt-Vorlage](./Prompt-Vorlage.md) liegt im Zeitpunkt. Eine Prompt-Vorlage ist ein statischer Text, den du selbst kopierst und einfügst. Ein Skill liegt in einer Bibliothek, und der Agent entscheidet selbst, wann er ihn braucht: Erkennt er, dass du eine Feststellung formulieren willst, lädt er den Skill und arbeitet danach. Der Unterschied zum Werkzeug ([Tool Use](./Tool Use.md)) liegt in der Art: Ein Tool gibt Zugriff auf ein System, etwa SharePoint oder das CRM. Ein Skill sagt dem Agenten, wie er eine konkrete Aufgabe richtig erledigt. Tools sind die Hände, Skills das Wissen, wie man sie benutzt.

Das Format stammt von Anthropic und ist inzwischen eine offene Spezifikation, die auch Microsoft verwendet. In Copilot Studio gibt es Skills für Agenten auf dem Microsoft Copilot Harness und dem Customer Conversation Harness (Stand Dezember 2026, siehe [Harness in Copilot Studio](./Harness in Copilot Studio.md)). Ein Skill hat einen Namen, eine Beschreibung und Anweisungen in Markdown. Du schreibst ihn selbst, lässt ihn von KI erzeugen oder lädst eine Datei hoch. Der Agent aktiviert ihn, wenn eine Anfrage zur Beschreibung passt. Für Regeln, die jedes Mal gelten müssen, kennt dieser Harness zusätzlich Hooks: Ein Hook startet an einer festen Stelle einen Workflow, zum Beispiel vor jedem Werkzeugaufruf.

Agenten auf dem Standard-Harness haben solche Skills nicht. Dort schreibst du das Wissen in die [Instructions](./Instructions.md), baust feste Abläufe als [Topics](./Topics.md) und legst wiederkehrende Umformungen im [Prompt Tool](./Prompt Tool.md) ab. Im [Agent Builder](./Agent Builder.md) übernehmen Anweisungen und Wissensquellen diese Rolle.

Skills schreibt, wer die Aufgabe am besten kennt, nicht die IT. Der Auditor, der seit Jahren Feststellungen formuliert, beschreibt den Ablauf, hängt zwei gelungene Beispiele an und testet mit einem echten Fall. Ein Skill braucht einen Verantwortlichen, der ihn pflegt. Ändert sich die Vorlage, muss der Skill nachziehen, sonst liefert der Agent monatelang das alte Format.

_Typischer Irrtum:_ Ein Skill macht den Agenten nicht klüger. Er gibt ihm nur das Wissen, das bisher nur in den Köpfen der Kolleginnen und Kollegen lag.

_Im Alltag:_

> „Ich erkläre dem Agenten jedes Mal neu, wie unsere Auditfeststellungen aufgebaut sind.“
>
> „Auf dem Microsoft Copilot Harness packst du das in einen Skill: Aufbau, zwei Beispiele, die Bewertungsregel. Auf dem Standard-Harness schreibst du es in die Instructions.“
