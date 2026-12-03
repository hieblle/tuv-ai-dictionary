---
description: Dauerhafte Vorgaben, die die KI vor jeder Antwort liest, in Copilot deine Custom instructions oder die Anweisungen eines Agenten
english: System prompt
aliases: [Anweisungen, System Prompt, Custom instructions, Instructions, Agentenanweisungen]
---

Ein Systemprompt ist ein Text mit dauerhaften Vorgaben, den die KI vor jeder Antwort im Hintergrund mitliest. Er gilt für das ganze Gespräch, und du siehst ihn im Chat nicht. Er legt fest, wie sich der Assistent verhält, was er nicht tun soll und wie er klingt.

Der Systemprompt hat mehrere Schichten. Den Grundstock schreibt der Anbieter, bei Copilot also Microsoft. Du kannst ihn weder lesen noch ändern. Darauf folgen Teile, die du gestalten kannst, und zwar an drei Stellen.

Die erste sind die Custom instructions in Copilot Chat. Öffne Settings and more, dann Chat settings, dann Personalization. Dort findest du die Kachel Custom instructions (in der deutschen Oberfläche können die Bezeichnungen abweichen). Hier schreibst du Sätze wie „Antworte auf Deutsch“, „Ich auditiere Managementsysteme, erkläre IT-Begriffe kurz“ oder „Besprechungen fasst du in Stichpunkten zusammen“. Copilot wendet sie in jedem neuen Chat an. Stand Dezember 2026 führt Microsoft die Personalisierung noch als Vorschau, und dein Administrator kann sie für die ganze Organisation abschalten.

Die zweite Stelle sind die Anweisungen eines [Agenten](./Agent.md) im [Agent Builder](./Agent Builder.md). Wenn du den Agenten in normaler Sprache beschreibst, schreibt Copilot die Anweisungen für dich, und du kannst sie auf der Registerkarte Configure bearbeiten. Die dritte Stelle ist der Abschnitt Instructions auf der Seite Overview eines Agenten in Copilot Studio. In beiden Werkzeugen dürfen die Anweisungen bis zu 8.000 Zeichen lang sein, meist reicht deutlich weniger. Sie sind der Systemprompt dieses Agenten: für wen er da ist, was er beantworten darf und was nicht, wie eine Antwort aussieht. Alle, die den Agenten nutzen, bekommen sie mit. Deshalb verdienen sie mehr Sorgfalt als ein einzelner [Prompt](./Prompt.md).

Dauerhafte Vorgaben sparen Arbeit, weil du den immer gleichen [Kontext](./Kontext.md) nicht in jeden Chat tippen musst. Für wiederkehrende Aufgaben mit vielen Details ist eine [Prompt-Vorlage](./Prompt-Vorlage.md) oft die bessere Wahl, weil sie nur dann greift, wenn du sie brauchst.

Ein Systemprompt ist kein Gesetz. Das Modell befolgt ihn meistens, aber nicht immer, besonders wenn der Chat lang wird oder ein Prompt etwas anderes verlangt. Wenn eine Vorgabe ignoriert wird, wiederhole sie im Chat. Und verlass dich nicht allein auf Anweisungen, um einen Agenten von sensiblen Daten fernzuhalten. Dafür sind Berechtigungen und [Guardrails](./Guardrails.md) da.

_Typischer Irrtum:_ Viele denken, einen Systemprompt schreiben nur Entwickler. Tatsächlich sind drei Sätze in deinen Custom instructions oder vier Zeilen Anweisungen für einen Agenten schon ein Systemprompt.

_Im Alltag:_

> „Ich muss Copilot jedes Mal neu sagen, dass er mich duzen und kurz antworten soll. Nervt.“
>
> „Trag das in deine Custom instructions ein, unter Chat settings und Personalization. Dann gilt das in jedem neuen Chat automatisch.“
