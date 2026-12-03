---
description: Tool in Copilot Studio, das einen einzelnen Modellaufruf mit festen Anweisungen, Eingaben und wählbarem Modell ausführt
english: Prompt tool
aliases: [Prompt, Prompt Builder, Prompt-Builder, Prompt Assistant, Custom Prompt, AI Builder Prompts, Run a prompt]
---

Das Prompt Tool ist ein [Tool](./Tools.md) in [Copilot Studio](./Copilot Studio.md), das genau einen Aufruf eines Sprachmodells ausführt: feste Anweisungen, dazu Eingaben aus dem Gespräch, heraus kommt ein Text oder eine strukturierte Antwort. In der Oberfläche heißt der Tool-Typ schlicht „Prompt“. Du legst es im Agenten unter Tools › Add a tool › Prompt an. Dann öffnet sich der Prompt Builder, ein Editor, in dem du die Anweisung schreibst, mit „+ Add content“ Eingaben hinzufügst, Beispielwerte einträgst und auf Test klickst.

Typische Einsätze sind klar umrissene Teilaufgaben. Aus einer Audit-Feststellung Norm, Abschnitt und Schweregrad herausziehen. Eine eingehende Anfrage in eine von fünf Kategorien einordnen. Die Messwerte aus einem Laborbericht auslesen. Eingaben sind Text. Bilder und PDFs funktionieren, wenn du einen Prompt für sich testest, laut Microsoft aber noch nicht, wenn er als Tool in einem Agenten läuft (Stand Dezember 2026). Optional hängst du Dataverse-Tabellen als Wissen an, damit der Prompt mit [Grounding](./Grounding.md) auf Daten deiner Organisation antwortet. Derselbe Prompt kann auch in einem Topic sitzen oder als Aktion „Run a prompt“ in einem [Agent Flow](./Agent Flows.md) laufen. Denselben Baustein gibt es in [Power Automate](./Power Automate.md) und Power Apps.

Eine Besonderheit ist die Modellwahl je Prompt. Oben im Prompt Builder wählst du ein Modell. Voreingestellt ist ein kleines, schnelles. Daneben stehen größere Allzweckmodelle und Reasoning-Modelle und, wenn eure Administration externe Modelle erlaubt, Modelle von Anthropic. Du kannst auch ein Modell anbinden, das du selbst in [Microsoft Foundry](./Microsoft Foundry.md), früher Azure AI Foundry, bereitgestellt hast. Das gilt nur für Prompts, nicht für das primäre Modell des Agenten, das über [Model Selection](./Model Selection.md) eingestellt wird. In Copilot Studio werden Prompts in [Copilot Credits](./Copilot Credits.md) abgerechnet, und der Satz hängt von der Stufe des gewählten Modells ab.

Der Unterschied zu den [Instructions](./Instructions.md) des Agenten: Die Instructions steuern das ganze Gespräch, ein Prompt Tool erledigt einen abgegrenzten Schritt mit immer gleicher Anweisung. Das macht es gut testbar, bevor der Agent es nutzt. Zwei Dinge solltest du Stand Dezember 2026 wissen. Das Prompt Tool gibt es nur im Standard-[Harness](./Harness in Copilot Studio.md). Der Microsoft Copilot Harness kennt keine eigenen Prompts und arbeitet stattdessen mit Skills. Und wenn du einen Agenten zum gemeinsamen Bearbeiten teilst, wird der Prompt nicht automatisch mitgeteilt: Teile ihn mit dem anderen [Maker](./Maker.md) eigens.

_Typischer Irrtum:_ Ein Prompt Tool ist kein Chat. Es hat kein Gedächtnis zwischen zwei Aufrufen und sieht nur, was du ihm als Eingabe übergibst.

_Im Alltag:_

> „Unser Agent soll aus eingehenden E-Mails die Zertifikatsnummer und das Ablaufdatum herausziehen. Muss das ins Instructions-Feld?“
>
> „Besser als eigenes Prompt Tool. Da schreibst du die Anweisung einmal, testest sie mit echten E-Mails und gibst ihr einen klaren Namen und eine Beschreibung. Der Agent ruft es dann auf.“
