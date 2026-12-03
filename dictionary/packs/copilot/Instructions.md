---
description: Der Anweisungstext eines Agenten in Copilot Studio, der Rolle, Grenzen, Antwortformat und Vorgehen festlegt
english: Instructions
aliases: [Anweisungen, Agent Instructions, Agentenanweisungen]
---

Instructions (Anweisungen) sind der Text, mit dem du einem Agenten in [Copilot Studio](./Copilot Studio.md) sagst, wer er ist, was er tun soll und was nicht. Technisch ist das der [Systemprompt](./Systemprompt.md) des Agenten: Er wird dem Sprachmodell bei jeder Anfrage unsichtbar vorangestellt. Du findest das Feld auf der Seite „Overview“ des Agenten unter „Instructions“. Es fasst bis zu 8.000 Zeichen.

Bei [generativer Orchestration](./Generative Orchestration.md) nutzt der Agent die Instructions für drei Dinge: Er entscheidet, welche [Tools](./Tools.md), [Topics](./Topics.md) und Quellen aus [Knowledge](./Knowledge.md) er aufruft, er füllt die Eingaben eines Tools, und er formuliert die Antwort. Der Orchestrator wählt Tools, Topics und Quellen zuerst nach ihren Namen und Beschreibungen aus. Ein Tool namens „IT-Ticket anlegen“ mit der Beschreibung „Verwenden, wenn jemand ein technisches Problem meldet“ wird gewählt. „Flow1“ nicht. Bring also zuerst Namen und Beschreibungen in Ordnung und nutze die Instructions für Fälle, die mehrdeutig sind oder eine feste Reihenfolge brauchen.

Microsoft empfiehlt drei kurze Teile, geschrieben als Markdown-Abschnitte: Constraints (was der Agent beantwortet und was er ablehnt), Response format (Länge, Aufbau, was immer enthalten sein muss) und Guidance (welche Quelle oder welches Tool wann). Tippst du im Feld einen Schrägstrich „/“, wählst du ein Tool, ein Topic, eine Wissensquelle, einen anderen Agenten, eine Variable oder eine Power-Fx-Formel aus einem Menü, statt den Namen frei zu tippen. Eine Anweisung zu einem Tool oder einer Quelle, die der Agent gar nicht hat, kann er nicht befolgen, und er sagt dir das auch nicht.

Manches lässt sich hier nicht steuern. Microsoft rät von Anweisungen ab, die die Darstellung von Quellenangaben ändern, weil der Agent dann gültige Antworten verwerfen kann. Auch das Suchverhalten und die Fallback-Nachricht erreichst du so nicht: Diesen Text änderst du im System-Topic „Fallback“. Und Instructions sind keine Sicherheitsmaßnahme. „Gib keine Gehaltsdaten heraus“ ist ein Wunsch an das Modell, keine Zugriffskontrolle, und gegen [Prompt Injection](./Prompt Injection.md) schützt der Satz nur begrenzt. Was der Agent nicht sehen soll, darf nicht in seinen Wissensquellen liegen.

Füge immer nur eine Regel hinzu und stell danach im [Test Panel](./Test Panel und Activity Map.md) dieselben Fragen wie vorher. Trigger und Prompts haben eigene Anweisungsfelder, siehe [Event Trigger](./Event Trigger.md) und [Prompt Tool](./Prompt Tool.md). All das beschreibt den Standard-[Harness](./Harness in Copilot Studio.md), Stand Dezember 2026.

_Typischer Irrtum:_ Längere Instructions sind nicht automatisch bessere. Microsoft empfiehlt, sie so kurz und einfach wie möglich zu halten, weil widersprüchliche Regeln den Agenten unberechenbarer machen.

_Im Alltag:_

> „Der Agent erfindet Antworten, wenn in der Audit-Checkliste nichts dazu steht. Kann ich das in den Instructions verbieten?“
>
> „Ein Satz hilft, aber der Schalter sitzt in den Einstellungen: Schalte unter Generative AI ‚Allow ungrounded responses‘ aus. Dann trägst du im Fallback-Topic die Ansprechperson ein und testest mit deinen Standardfragen.“
