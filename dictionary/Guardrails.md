---
description: Leitplanken, die festlegen, was ein Agent nie tun darf, technisch durch Sperren und Filter, organisatorisch durch Richtlinien
english: Guardrails
aliases: [Leitplanken, Schutzmaßnahmen]
---

Guardrails (Leitplanken) sind feste Grenzen, die ein [Agent](./Agent.md) nicht überschreiten kann oder darf, egal was im Prompt steht. Sie legen fest, was nie passieren soll: keine Mail an externe Adressen, kein Löschen in SharePoint, kein Zertifikat ohne einen Menschen, keine Weitergabe von Gehaltsdaten.

Technische Guardrails sind im System eingebaut. Die stärkste ist das fehlende Werkzeug: Ein Agent, der kein Werkzeug zum Löschen hat, kann nicht löschen, weder aus Versehen noch durch [Prompt Injection](./Prompt Injection.md). Dazu kommen Pflichtbestätigungen für bestimmte Werkzeuge, Filter für schädliche Inhalte, Limits wie eine maximale Schrittzahl oder ein Budget und das Ausprobieren mit Testdaten.

In der Microsoft-Welt liegen technische Guardrails auf drei Ebenen (Stand Dezember 2026). Der Admin legt im Power Platform Admin Center Datenrichtlinien fest: welche Connectors, Wissensquellen, Kanäle und Trigger überhaupt verwendet werden dürfen. Was eine Richtlinie sperrt, wird in Copilot Studio als nicht verfügbar angezeigt. Wer den Agenten baut, entscheidet, welche Werkzeuge und welches Wissen er bekommt, ob ein Werkzeug vor der Ausführung nachfragt und ob der Agent ohne Quelle antworten darf: Ist „Allow ungrounded responses“ ausgeschaltet, antwortet er nur, wenn er eine Wissensquelle oder ein Werkzeug verwendet hat. Und die Plattform selbst filtert schädliche Inhalte.

Organisatorische Guardrails sind Regeln für den Einsatz. Sie legen fest, welche Aufgaben ein Agent übernehmen darf, wer die Ergebnisse stichprobenartig prüft und was passiert, wenn etwas schiefgeht. Sie stehen in der [KI-Richtlinie](./KI-Richtlinie.md) oder in der Beschreibung des Agenten und werden von Menschen eingehalten, nicht von der Technik erzwungen.

Der Unterschied zur [Freigabe](./Freigabe.md): Eine Freigabe ist eine Entscheidung im Einzelfall. Eine Guardrail ist eine Entscheidung im Voraus, die für alle Fälle gilt. Gute Guardrails ersetzen viele Freigaben: Wenn der Agent gar nicht extern mailen kann, musst du auch nicht bei jeder Mail gefragt werden.

Guardrails sollten zur Aufgabe passen und mit dem [Autonomiegrad](./Autonomiegrad.md) wachsen. Ein Agent, der nur liest und zusammenfasst, braucht wenige. Ein Agent, der in Systeme schreibt oder von selbst startet, braucht enge. Beginne eng und lockere erst, wenn du dem Agenten über Wochen vertraut hast.

_Typischer Irrtum:_ Ein Satz in den Anweisungen wie „Lösche niemals Dateien“ ist keine Guardrail. Das Modell kann ihn ignorieren, oder er wird durch manipulierte Inhalte umgangen. Er lenkt das Verhalten, erzwingt aber nichts. Eine echte Guardrail nimmt dem Agenten das Werkzeug weg.

_Im Alltag:_

> „Ich habe dem Agenten in die Anweisungen geschrieben, dass er nie an Kunden mailt. Reicht das?“
>
> „Als Anweisung ja, als Guardrail nein. Ersetz das Werkzeug zum Mailversand durch eines, das nur einen Entwurf in unseren Teams-Kanal stellt. Dann kann er nichts verschicken, auch wenn er die Anweisung mal ignoriert.“
