---
description: Wissensquellen eines Copilot-Studio-Agenten, etwa Dateien, SharePoint, Websites oder Dataverse, auf die er Antworten stützt
aliases: [Wissensquellen, Knowledge Sources, Wissen, Add knowledge, Allow ungrounded responses, Web Search]
---

Knowledge (in der deutschen Oberfläche „Wissen“) ist der Bereich in [Copilot Studio](./Copilot Studio.md), in dem du festlegst, woraus dein [Agent](./Agent.md) seine Antworten holt. Technisch ist das [Grounding](./Grounding.md): Der Agent durchsucht die Quellen, wählt die besten Textstellen aus und schreibt daraus eine Antwort mit Quellenangaben. Das Verfahren dahinter ist [RAG](./RAG.md). Es eignet sich gut für „Was sagt die Verfahrensanweisung dazu“ und weniger gut, um zwei lange Dokumente zu vergleichen.

Über „Add knowledge“ kannst du im Standard-[Harness](./Harness in Copilot Studio.md) anbinden: hochgeladene Dateien, SharePoint-Sites, Dateien und Ordner, OneDrive, öffentliche Websites, Dataverse-Tabellen, Azure AI Search, Unternehmensdaten über [Copilot Connectors](./Copilot Connectors.md) und in der Vorschau Geschäftssysteme über [Power Platform Connectors](./Power Platform Connectors.md). Jede Quelle bekommt einen Namen und eine Beschreibung. Bei [Generative Orchestration](./Generative Orchestration.md) entscheidet die Beschreibung, wann der Agent dort sucht. „Audit-Checkliste: unsere Fragen je Normabschnitt“ ist deshalb besser als „Checkliste“.

Grenzen, Stand Dezember 2026: Eine hochgeladene Datei darf bis zu 512 MB groß sein, ein Agent kann bis zu 500 Dateien halten. Dateien mit [Sensitivity Label](./Sensitivity Labels.md) oder Kennwortschutz werden nicht unterstützt. Aus SharePoint oder OneDrive hinzugefügt, können sie den Status „Ready“ zeigen und trotzdem keine Antworten liefern. Eine öffentliche Website muss von Bing indiziert sein, und ihre URL darf höchstens zwei Ebenen tief sein. Auf einer SharePoint-Site werden nur Dateien unter 7 MB genutzt, solange es im Mandanten keine Microsoft-365-Copilot-Lizenz gibt.

Die Rechte unterscheiden sich je Quelle. Bei SharePoint, OneDrive, Dataverse und Connectors meldet sich die Nutzerin an, und der Agent antwortet nur aus Inhalten, die sie selbst öffnen darf. Hochgeladene Dateien werden zum Agenten kopiert und antworten allen, die ihn nutzen dürfen. Das ist der häufigste Grund für ungewollte Weitergabe. Klär mit der IT, bevor du etwas Vertrauliches hochlädst.

Zwei Einstellungen unter Settings, Generative AI entscheiden viel. Ist „Allow ungrounded responses“ aus, blockiert der Agent jede Antwort, für die er weder eine Wissensquelle noch ein Tool genutzt hat, und das Fallback-Topic antwortet stattdessen. Das kann auch eine harmlose Folgefrage treffen. „Use information from the web“, auf der Overview-Seite als „Web Search“ zu sehen, durchsucht über Bing alle öffentlichen Websites. Schalte es aus, wenn der Agent nicht im offenen Web recherchieren soll. Beide Einstellungen setzen generative Orchestrierung voraus. Bei klassischer Orchestrierung greift Wissen nur als Rückfallebene über [Generative Answers](./Generative Answers.md), wenn kein [Topic](./Topics.md) passt.

_Typischer Irrtum:_ Wissen wird nicht ins Modell „eingelernt“. Der Agent schlägt zur Laufzeit nach. Änderst du ein SharePoint-Dokument, ändert sich die Antwort. Eine hochgeladene Datei lädst du neu hoch.

_Im Alltag:_

> „Der Agent erfindet Fristen, die so nicht in unserer Reiserichtlinie stehen.“
>
> „Prüf, ob ‚Allow ungrounded responses‘ und ‚Web Search‘ an sind. Schalte beides aus. Dann antwortet er nur, wenn er in deinen Quellen etwas gefunden hat.“
