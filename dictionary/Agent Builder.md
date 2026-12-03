---
description: Werkzeuge, mit denen Fachabteilungen eigene Agenten ohne Programmieren zusammenstellen, in Microsoft Copilot oder Copilot Studio
english: Agent builder
aliases: [No-Code-Agent, Low-Code-Agent, Agenten-Baukasten]
---

Ein Agent Builder ist ein Werkzeug, mit dem du einen eigenen [Agenten](./Agent.md) zusammenstellst, ohne Code zu schreiben. Du beschreibst in normaler Sprache, was er tun soll, hängst Wissen an und wählst aus, worauf er zugreifen darf.

Microsoft bietet zwei davon, und die Wahl zwischen ihnen ist die erste Entscheidung (Stand Dezember 2026). Der Agent Builder sitzt direkt in Microsoft Copilot: „New agent“ („Neuer Agent“) wählen, im Gespräch beschreiben, was du brauchst, oder die Registerkarte Configure („Konfigurieren“) ausfüllen, ausprobieren und teilen. Er ist für Assistenten über ein paar Dokumente oder Websites gedacht, für dich oder dein Team. In anderen Systemen handeln kann er nicht: keine Tickets, keine Flows, keine Trigger. Copilot Studio ist die größere Werkstatt. Dort bekommt ein Agent Werkzeuge, kann bei einem Ereignis starten und wird in Teams oder Microsoft Copilot veröffentlicht. Ein sinnvoller Weg: Probier die Aufgabe zuerst als Prompt in Copilot Chat. Wenn du sie jede Woche mit denselben Dokumenten wiederholst, nimm den Agent Builder. Wechsle zu Copilot Studio, wenn der Agent handeln, von selbst starten oder eine ganze Abteilung bedienen soll.

Egal in welchem Werkzeug, eingestellt wird dasselbe. Erstens die Anweisungen, also der [Systemprompt](./Systemprompt.md): für wen der Agent da ist, was seine Aufgabe ist, wie er antwortet, was er bei Unsicherheit tut. Zweitens das Wissen: Dateien, ein SharePoint-Ordner, eine Website, aus denen der Agent seine Antworten zieht. Drittens, in Copilot Studio, die Werkzeuge ([Tool Use](./Tool Use.md)): was der Agent tun darf, vom Nachschlagen eines Datensatzes bis zum Start eines [Workflows](./Workflow-Automatisierung.md). Viertens [Freigaben](./Freigabe.md) und Teilen: wo er erst fragt und wer ihn nutzen darf.

Typische erste Agenten sind Auskunftsagenten: einer für Fragen zur Audit-Checkliste, einer für die Reisekostenrichtlinie, einer fürs Onboarding. Sie brauchen nur Anweisungen und Wissen und sind an einem Nachmittag fertig.

Auch die typischen Fehler wiederholen sich. Zu viel Wissen auf einmal, sodass der Agent veraltete und aktuelle Dokumente mischt. Keine Anweisung für den Fall, dass er unsicher ist, sodass er lieber [halluziniert](./Halluzination.md), als zu sagen: „Das steht nicht in meinen Unterlagen.“ Und niemand, der den Agenten pflegt, wenn sich die Checkliste ändert. Teste vor dem Teilen mit echten Fragen, auch mit einer, die außerhalb seines Themas liegt.

_Typischer Irrtum:_ Ein Agent aus dem Baukasten ist nicht automatisch sicher, nur weil die IT das Produkt freigegeben hat. Wer ihn baut, entscheidet über Wissen und Teilen und verantwortet das.

_Im Alltag:_

> „Ich möchte einen Agenten für die häufigsten Fragen zu unserer Audit-Checkliste bauen. Brauche ich dafür Copilot Studio?“
>
> „Für den Anfang nicht. Nimm den Agent Builder in Copilot, füg die Checkliste aus SharePoint hinzu und schreib rein, dass er bei Unsicherheit an die leitende Auditorin verweisen soll. Teste ihn mit den Fragen der letzten Woche.“
