---
description: Die Laufzeit, die du beim Anlegen eines Agenten in Copilot Studio wählst und die Orchestrierung, Funktionen und Abrechnung vorgibt
english: Harness in Copilot Studio
aliases: [Standard Harness, GitHub Copilot Harness, Customer Conversation Harness, Harness wählen, Copilot Studio Harness]
---

Der Harness in [Copilot Studio](./Copilot Studio.md) ist die Laufzeit, auf der dein Agent läuft, und du wählst ihn beim Anlegen des Agenten. Ein [Harness](./Harness.md) allgemein ist die Software um das Modell herum, die entscheidet, wann das Modell aufgerufen wird, was es zu sehen bekommt und welche Werkzeuge es nutzen darf. Seit 2026 ist das in Copilot Studio eine Entscheidung, die du vor dem ersten Klick triffst.

Stand November 2026 nennt Microsoft drei Harnesses. Der Standard-Harness ist die klassische Laufzeit mit Topics, Trigger Phrases und Agent Flows. Er passt für klar umrissene Fälle mit vorhersehbaren Antworten, etwa einen internen Helpdesk-Agenten. Der GitHub Copilot Harness ist die neuere Laufzeit für lange, mehrstufige Aufgaben. Der Agent nimmt ein Ziel, zerlegt es in Schritte, ruft Werkzeuge auf und versucht bei einem Fehler einen anderen Weg. Er kann Word-, Excel-, PowerPoint- und PDF-Dateien anlegen und bearbeiten, unterstützt Skills und ein Gedächtnis und arbeitet in einer Sandbox. Microsoft betont, dass trotz des Namens keine Daten an den GitHub-Copilot-Dienst gehen. Der Customer Conversation Harness ist für Kundengespräche über Chat und Telefon gedacht, mit mehreren Teilagenten und einem festen Weg zur Übergabe an einen Menschen.

Die Unterschiede merkst du beim Bauen. Im Standard-Harness steuerst du mit [generativer Orchestration](./Generative Orchestration.md) oder klassisch über Topics, und das [Prompt Tool](./Prompt Tool.md) steht zur Verfügung. Im GitHub Copilot Harness beschreibst du den Agenten vor allem in natürlicher Sprache über die [Instructions](./Instructions.md), Topics werden durch Skills und Hooks ersetzt, das Prompt Tool entfällt, und einige Kanäle wie SharePoint oder WhatsApp fehlen noch. Auch die [Model Selection](./Model Selection.md) bietet je Harness eine eigene Liste. Und die Abrechnung ist anders: Der GitHub Copilot Harness und der Customer Conversation Harness rechnen nach Verbrauch in Copilot Credits ab, schon beim Bauen und Testen. Beim Standard-Harness gilt die bisherige Lizenzlogik.

Wie wählst du? Soll der Agent Fragen aus einem Handbuch beantworten und einfache Anfragen weiterleiten, reicht der Standard-Harness. Soll er einen Geschäftsprozess von Anfang bis Ende abarbeiten, etwa Rechnungen lesen, mit Bestellungen abgleichen und Abweichungen zur Freigabe weitergeben, ist der GitHub Copilot Harness gedacht. Soll er Kunden am Telefon oder auf der Website bedienen, der Customer Conversation Harness. Die Wahl ist nicht einfach umkehrbar: Ein Agent lässt sich nicht zwischen Harnesses verschieben. Eine Vorschaufunktion kopiert einen Standard-Agenten auf den GitHub Copilot Harness, lässt dabei aber Wissensquellen und Child Agents zurück.

_Typischer Irrtum:_ Der neuere Harness ist nicht automatisch der bessere. Für einen Nachschlage-Agenten mit klaren Regeln ist der Standard-Harness vorhersehbarer und günstiger.

_Im Alltag:_

> „Beim Anlegen des Agenten soll ich einen Harness wählen. Nehme ich einfach den neuen?“
>
> „Kommt drauf an. Soll er nur Fragen aus dem HR-Handbuch beantworten, nimm den Standard-Harness. Soll er Rechnungen prüfen und Dateien erzeugen, dann den GitHub Copilot Harness, aber rechne mit Credits.“
