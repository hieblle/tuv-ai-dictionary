---
description: Fähigkeit eines Copilot-Studio-Agenten, Fragen direkt aus Wissensquellen zu beantworten, ohne dass ein Topic dafür existiert
aliases: [Generative Antworten, Generative Answers Node, Create generative answers, Conversational Boosting, Boost Conversations, Konversationsoptimierung]
---

Generative Answers (generative Antworten) sind die Fähigkeit eines [Agenten](./Agent.md) in [Copilot Studio](./Copilot Studio.md), eine Frage direkt aus seinen Wissensquellen zu beantworten, auch wenn niemand ein [Topic](./Topics.md) dafür gebaut hat. Der Agent durchsucht die unter [Knowledge](./Knowledge.md) angebundenen Quellen, fasst die Treffer zu einer Antwort zusammen und hängt Quellenangaben an. Stand Dezember 2026 verwendet Microsoft den Namen für die Fähigkeit, für einen Knoten in Topics und für eine Zeile in der Abrechnung.

Wie sie ins Spiel kommen, hängt von der Orchestrierung ab. Bei klassischer Orchestrierung sind generative Antworten die Rückfallebene. Jeder Agent hat ein System Topic namens „Conversational boosting“, benannt nach einem früheren Namen der Funktion. Darin sitzt ein Knoten „Create generative answers“, der läuft, wenn kein Topic zur Frage passt. Erst wenn auch die Suche nichts findet, landet die Nutzerin im Fallback-Topic. Bei [Generative Orchestration](./Generative Orchestration.md), der Voreinstellung für neue Agenten, wird dieses System Topic nicht verwendet. Der Agent durchsucht das Wissen selbst, sobald er meint, dass eine Frage es braucht. Änderungen an „Conversational boosting“ wirken dann nicht.

Du kannst den Knoten auch in eigene Topics setzen, unter „Advanced“ und dann „Generative answers“. Mit „Search only selected sources“ beschränkst du ihn auf die Quellen, die du anhakst. Ein Topic zu einer bestimmten Norm durchsucht dann zum Beispiel nur die freigegebene SharePoint-Bibliothek dazu. Liefern diese Quellen nichts, greift der Knoten nicht auf die übrigen Quellen des Agenten zurück. Du kannst die Antwort auch in einer Variablen speichern, statt sie zu senden, etwa um sie in einer Adaptive Card zu zeigen.

Die Qualität hängt an denselben Dingen wie beim [Grounding](./Grounding.md): gepflegte Quellen, [Instructions](./Instructions.md), die Quellenangaben verlangen, und die Entscheidung, ob der Agent ohne Quelle antworten darf. In Teams zeigt eine Antwort höchstens 20 Zitate. Gibst du die Antwort über eine eigene Karte aus, musst du die Zitate selbst darstellen. Quellenangaben verringern [Halluzinationen](./Halluzination.md), schließen sie aber nicht aus. Was Folgen hat, prüft deshalb ein Mensch.

In der Abrechnung zählt im Standard-[Harness](./Harness in Copilot Studio.md) eine generative Antwort zwei [Copilot Credits](./Copilot Credits.md), eine klassische, vorformulierte Antwort einen. In der Regel fällt nichts an für Nutzer mit Microsoft-365-Copilot-Lizenz, die den Agenten in Teams oder Copilot verwenden, und für Tests im Testbereich.

_Typischer Irrtum:_ Generative Antworten sind kein freies Chatten mit dem Modell. Sie sind an die Quellen gebunden. Antwortet der Agent trotzdem zu allgemein, ist meist „Allow ungrounded responses“ oder die Websuche aktiv.

_Im Alltag:_

> „Muss ich für jede Frage zu unserem Auditverfahren ein eigenes Topic anlegen?“
>
> „Nein. Füg das Verfahren als Wissensquelle hinzu, dann beantwortet der Agent diese Fragen mit generativen Antworten, samt Quellenangabe. Topics brauchst du nur für feste Abläufe.“
