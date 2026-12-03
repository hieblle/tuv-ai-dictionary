---
description: Die Laufzeit, die du beim Anlegen eines Agenten in Copilot Studio wählst und die Bauweise, Funktionen und Abrechnung vorgibt
english: Harness in Copilot Studio
aliases: [Standard-Harness, Standard Harness, Microsoft Copilot Harness, GitHub Copilot Harness, Customer Conversation Harness, Classic Experience, New Experience, Harness wählen]
---

Der Harness in [Copilot Studio](./Copilot Studio.md) ist die Laufzeit, auf der dein Agent läuft. Du wählst ihn beim Anlegen des Agenten. Ein [Harness](./Harness.md) ist die Software um das Modell herum, die entscheidet, wann das Modell aufgerufen wird, was es zu sehen bekommt und welche Werkzeuge es nutzen darf.

Stand Dezember 2026 nennt Microsoft drei Harnesses. Der Standard-Harness ist die bewährte Laufzeit, in der Oberfläche heißt sie „classic experience“. Du setzt den Agenten aus Bausteinen zusammen: [Instructions](./Instructions.md), [Knowledge](./Knowledge.md), [Tools](./Tools.md), [Topics](./Topics.md) und Trigger. Dazu wählst du zwischen [Generative Orchestration](./Generative Orchestration.md) und klassischer Orchestrierung. Der Microsoft Copilot Harness ist die neuere Laufzeit für lange Aufgaben mit vielen Schritten. Bis Herbst 2026 hieß er GitHub Copilot Harness, und ältere Anleitungen und manche Bildschirme zeigen noch diesen Namen. Du beschreibst ein Ziel, der Agent plant die Schritte, erstellt und bearbeitet Word-, Excel-, PowerPoint- und PDF-Dateien und nutzt Skills und ein Gedächtnis. Der Customer Conversation Harness ist für den Kundenservice über Chat und Telefon gedacht.

Der Microsoft Copilot Harness hat keine Topics. An ihre Stelle treten Skills, Workflows und Hooks. Es gibt dort kein [Prompt Tool](./Prompt Tool.md) und weniger [Channels](./Channels.md): Teams, Microsoft Copilot und Websites gehen, SharePoint und WhatsApp nicht. Trigger, die den Agenten nach einem Ereignis starten, sind dort in der Vorschau.

Am stärksten unterscheidet sich die Abrechnung. Im Standard-Harness kosten Bauen und Testen nichts. [Copilot Credits](./Copilot Credits.md) werden erst gezählt, wenn der Agent veröffentlicht ist, und in der Regel nicht für Nutzer mit Microsoft-365-Copilot-Lizenz, die in Teams oder Copilot mit ihm chatten. In den beiden anderen Harnesses fallen Credits schon beim Bauen, Testen und Auswerten an, und die Copilot-Lizenz deckt diesen Verbrauch nicht ab.

Einen Agenten kannst du nicht von einem Harness in den anderen verschieben. Eine Vorschaufunktion kopiert einen Standard-Agenten auf den Microsoft Copilot Harness, lässt dabei aber Wissensquellen und Child Agents zurück und verbraucht Credits.

Die Startseite öffnet sich in der neuen Ansicht. Zum Standard-Harness kommst du über „Other ways to build“, wo du den Agenten mit der Kennzeichnung Standard wählst, oder über die drei Punkte unten in der linken Leiste und „Open classic experience“. Das gilt nur für die laufende Sitzung. Manche Mandanten zeigen zusätzlich den Schalter „New experience“, den du ausschaltest. Ältere Anleitungen nennen diesen Schritt „New classic agent“.

_Typischer Irrtum:_ Der neuere Harness ist nicht automatisch der bessere. Für einen Agenten, der aus Dokumenten antwortet und klaren Regeln folgt, ist der Standard-Harness vorhersehbarer und günstiger.

_Im Alltag:_

> „Copilot Studio bietet mir eine neue Art an, Agenten zu bauen. Soll ich die für meinen Agenten zur Audit-Checkliste nehmen?“
>
> „Nein, nimm den Standard-Harness. Öffne ‚Other ways to build‘ und wähl den Standard-Agenten. Dann hast du Topics und Trigger, und das Testen kostet keine Credits.“
