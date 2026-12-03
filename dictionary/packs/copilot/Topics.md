---
description: Vorgezeichnete Gesprächsabläufe in Copilot Studio, aus Knoten gebaut, für alles, was jedes Mal gleich ablaufen muss
aliases: [Themen, Thema, Topic, System Topics, Systemthemen, Custom Topics, Conversation Start, Fallback-Topic]
---

Ein Topic ist ein vorgezeichneter Weg durch einen Teil der Unterhaltung in [Copilot Studio](./Copilot Studio.md). Du legst damit Schritt für Schritt fest, was der [Agent](./Agent.md) in einer bestimmten Situation sagt, fragt und tut. In der deutschen Oberfläche heißt es „Thema“.

Ein Topic baust du auf der Authoring-Leinwand (authoring canvas) aus Knoten (nodes). Es gibt Knoten für eine Nachricht, eine Frage, eine Adaptive Card, eine Bedingung, das Setzen einer Variablen, den Aufruf eines [Tools](./Tools.md), den Wechsel in ein anderes Topic und unter „Advanced“ für [Generative Answers](./Generative Answers.md). Verbunden ergeben sie ein Flussdiagramm. Ein Topic „Abweichung melden“ fragt zum Beispiel nach Standort, Normabschnitt und Schweregrad und legt dann über ein Tool den Eintrag an.

Jedes Topic beginnt mit einem Knoten für den [Trigger](./Trigger.md), der bestimmt, wann es startet. Bei [Generative Orchestration](./Generative Orchestration.md) wählt der Agent das Topic nach Name und Beschreibung. Bei klassischer Orchestrierung startet es, wenn eine Nachricht den hinterlegten Trigger Phrases ähnelt. Topics können Eingaben annehmen und Ergebnisse zurückgeben. Bei generativer Orchestrierung füllt der Agent fehlende Eingaben aus dem Gespräch oder fragt nach.

Es gibt zwei Arten. Custom Topics legst du selbst an, leer oder über „Add a topic“ und „Add from description with Copilot“. Dabei beschreibst du den Ablauf, und Copilot baut die Knoten. System Topics bringt jeder Agent mit: „Conversation Start“ für die Begrüßung, „Fallback“, wenn nichts passt, „Escalate“ für die Übergabe an einen Menschen und weitere. System Topics kannst du anpassen und abschalten, aber nicht löschen. Zwei Änderungen lohnen sich früh: Schreib in Conversation Start, für wen der Agent da ist, und ersetze den Standardsatz im Fallback durch einen Ansprechpartner.

Ein Topic brauchst du, wenn eine Antwort Wort für Wort gleich sein muss, wenn ein Thema gesperrt werden soll oder wenn Angaben in fester Reihenfolge abgefragt werden müssen. Für einfache Fragen zu Dokumenten reichen [Knowledge](./Knowledge.md) und gute [Instructions](./Instructions.md).

Ein paar Stolperfallen: Vermeide Punkte in Topic-Namen, sonst lässt sich eine Solution mit diesem Topic nicht exportieren. Bei klassischer Orchestrierung fragt der Agent bei zwei Topics mit ähnlichen Trigger Phrases nach, welches gemeint ist. Bei generativer Orchestrierung wählt er eines aus, und überlappende Beschreibungen machen diese Wahl unvorhersehbar. Topics gehören zum Standard-[Harness](./Harness in Copilot Studio.md). Der neuere Microsoft Copilot Harness arbeitet Stand Dezember 2026 ohne sie.

_Typischer Irrtum:_ Ein Copilot-Studio-Agent besteht nicht aus Topics. Bei generativer Orchestrierung sind Topics ein Baustein neben Instructions, Knowledge und Tools, und vielen Agenten reichen die System Topics.

_Im Alltag:_

> „Unser Agent soll bei Störungsmeldungen immer erst nach Standort, Gerät und Dringlichkeit fragen. Reicht dafür eine Anweisung?“
>
> „Dafür würde ich ein Topic bauen. Drei Frageknoten in fester Reihenfolge, dann ein Tool, das das Ticket anlegt. So fragt er jedes Mal alles ab.“
