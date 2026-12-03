---
description: Modus in Copilot Studio, in dem der Agent pro Anfrage selbst wählt, welche Topics, Tools, Wissensquellen und Agenten er einsetzt
english: Generative orchestration
aliases: [Generative Orchestrierung, Classic Orchestration, Klassische Orchestrierung, Orchestrator, Planner, Generative Mode]
---

Generative Orchestration ist der Modus in [Copilot Studio](./Copilot Studio.md), in dem der Agent selbst herausfindet, wie er eine Anfrage bearbeitet. Ein Sprachmodell, oft Orchestrator genannt, liest die Nachricht und schaut sich Namen und Beschreibungen aller [Topics](./Topics.md), [Tools](./Tools.md), Wissensquellen und weiteren Agenten an. Es wählt eines oder mehrere aus, ruft sie nacheinander auf, fragt nach fehlenden Angaben und formuliert aus den Ergebnissen die Antwort. Stand Dezember 2026 verwendet Microsoft beide Namen, generative und klassische Orchestrierung. Beide gehören zum Standard-[Harness](./Harness in Copilot Studio.md). Der neuere Microsoft Copilot Harness nutzt immer seine eigene Orchestrierung und lässt keine Wahl.

Das Gegenstück ist die klassische Orchestrierung (classic orchestration). Dort startet der Agent das eine Topic, dessen Trigger Phrases am besten zur Nachricht passen. Tools laufen nur, wenn ein Topic sie aufruft. [Knowledge](./Knowledge.md) kommt nur als Rückfallebene zum Zug, wenn kein Topic passt. Das ist vorhersehbar, aber starr: Was kein Topic abdeckt, kann der Agent nicht.

Statt Trigger Phrases zu sammeln, schreibst du gute Namen und Beschreibungen: Wofür ist dieses Topic da, was tut dieses Tool, was steht in dieser Quelle. Danach wählt der Agent aus, nicht nach deinen [Instructions](./Instructions.md), die Rolle, Ton, Grenzen und Vorgehen vorgeben. Ignoriert der Agent ein Tool, verbessere deshalb zuerst Name und Beschreibung. „Create IT ticket: verwenden, wenn jemand ein technisches Problem meldet“ wird gewählt, „Flow1“ nicht. Die [Activity Map](./Test Panel und Activity Map.md) zeigt bei jedem Test, welche Bausteine der Agent gewählt hat.

Neue Agenten nutzen standardmäßig generative Orchestrierung. Umschalten kannst du unter Settings, Generative AI, Orchestration. Admins können den Modus für eine Umgebung abschalten. Viele Funktionen setzen ihn voraus: [Event Trigger](./Event Trigger.md), die Websuche, die Einstellung „Allow ungrounded responses“ und weitere Agenten als Helfer. Stellst du einen älteren Agenten mit vielen Topics um, entwirft Copilot Studio Beschreibungen aus den Trigger Phrases. Teste, bevor du veröffentlichst.

Bekannte Grenzen, Stand Dezember 2026: Eigene Entities funktionieren nicht als Eingaben für Tools und Topics. Passen zwei Topics, fragt der Agent nicht nach, welches gemeint ist, sondern wählt eines. Und er sieht nur einen begrenzten Teil des Gesprächsverlaufs. In der Abrechnung zählen Schritte auf der Activity Map wie Tool-Aufrufe und Topic-Wechsel als Agent Actions und kosten mehr Copilot Credits als eine klassische Antwort.

_Typischer Irrtum:_ Generative Orchestrierung macht Topics nicht überflüssig. Für feste Abläufe mit Pflichtfragen bleibt ein Topic das richtige Mittel. Der Agent entscheidet nur, wann es startet.

_Im Alltag:_

> „Unser Agent hat auf die Frage nach dem Urlaubsantrag das Reisekosten-Topic gestartet. Woran liegt das?“
>
> „Schau dir die Beschreibungen der beiden Topics an. Bei generativer Orchestrierung wählt der Agent nach der Beschreibung, nicht nach Trigger Phrases. Wenn beide nur ‚Anträge‘ erwähnen, verwechselt er sie.“
