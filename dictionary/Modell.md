---
description: Eine konkrete, fertig trainierte Version eines Sprachmodells mit eigener Qualität und eigenem Tempo; in Copilot arbeiten mehrere
english: Model
aliases: [KI-Modell, AI model]
---

Ein Modell ist eine konkrete, fertig trainierte Version eines [Sprachmodells](./Sprachmodell.md). Die GPT-Modelle von OpenAI und die Claude-Modelle von Anthropic sind Beispiele. Jedes hat sein eigenes [Training](./Training.md), seinen eigenen [Knowledge Cutoff](./Knowledge Cutoff.md) und sein eigenes Verhalten.

Das Produkt und das Modell sind nicht dasselbe. Microsoft Copilot ist das Produkt: der Chat, die Verbindung zu Outlook, Teams und SharePoint, der Datenschutz drumherum. Die Modelle darin kommen von OpenAI und, wenn deine Organisation es erlaubt, von Anthropic. Wenn Microsoft ein neues Modell einsetzt, bleibt die Oberfläche meist gleich, aber die Antworten werden anders.

Modelle unterscheiden sich in Qualität, Tempo und Kosten. Große Modelle schreiben genauer, halten sich besser an Anweisungen und machen weniger Fehler bei komplexen Aufgaben. Kleine Modelle antworten schneller und sind im Betrieb günstiger. Dazu kommt bei manchen Modellen [Reasoning](./Reasoning.md), ein Modus, in dem das Modell vor der Antwort länger rechnet.

In Copilot Chat wählst du über die Modellauswahl (Model selector). Stand Dezember 2026 bietet sie „Auto“, „Quick response“ und „Think deeper“. Bei „Auto“, der Voreinstellung, entscheidet Copilot bei jedem Prompt selbst, ob ein schnelles Modell reicht oder ein Reasoning-Modell nötig ist. Die Auswahl kann außerdem Modelle beim Namen nennen, darunter Claude. Ob du Claude siehst, hängt von einer Einstellung ab, die eure Administratoren steuern. Für Organisationen in der EU ändert Microsoft im Dezember 2026 die Voreinstellung dafür, frag also die IT, was bei euch gilt. Eine einfache Regel: Für Mails, Zusammenfassungen und Übersetzungen bleibst du bei „Auto“. Für eine Analyse über mehrere Dokumente oder eine Rechnung mit vielen Bedingungen nimmst du „Think deeper“.

Baust du einen [Agenten](./Agent.md) in Copilot Studio, wählst du das Modell selbst. Jeder Agent hat ein primäres Modell, das die Schritte plant und die Antworten schreibt. Die Liste enthält Modelle von OpenAI und, wenn eure Administratoren externe Modelle zulassen, auch Modelle von Anthropic und weiteren Anbietern. Modelle mit der Kennzeichnung Preview oder Experimental sind zum Ausprobieren gedacht, nicht für Agenten, auf die sich Kolleginnen und Kollegen verlassen. Microsoft erneuert das Standardmodell von Zeit zu Zeit. Teste deinen Agenten deshalb nach jedem Modellwechsel mit denselben Fragen.

_Typischer Irrtum:_ „Copilot“ ist kein Modell, sondern ein Produkt. Dasselbe Produkt kann heute ein anderes Modell nutzen als vor drei Monaten, ohne dass du etwas umgestellt hast.

_Im Alltag:_

> „Warum sind die Zusammenfassungen von Copilot seit letzter Woche anders aufgebaut?“
>
> „Microsoft hat wahrscheinlich das Modell dahinter gewechselt. Die Oberfläche bleibt, das Modell nicht. Prüf einmal, ob deine Prompt-Vorlage noch passt.“
