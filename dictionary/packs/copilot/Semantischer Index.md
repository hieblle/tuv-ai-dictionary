---
description: Automatisch erzeugter Index über die Microsoft-365-Daten, mit dem Copilot nach Bedeutung statt nur nach Wörtern sucht
english: Semantic Index
aliases: [Semantic Indexing, Semantische Indizierung, Semantic Index for Copilot, Tenant graph grounding with semantic search]
---

Der semantische Index ist eine Suchschicht, die Microsoft automatisch über die Daten in [Microsoft Graph](./Microsoft Graph.md) legt. Er sorgt dafür, dass [Microsoft Copilot](./Microsoft Copilot.md) Inhalte nach Bedeutung findet und nicht nur nach exakten Wörtern. Fragst du nach „Kündigungsfrist“, findet er auch ein Dokument, in dem nur „Vertragsende nach drei Monaten“ steht. Microsofts Dokumentation spricht inzwischen meist von „Semantic Indexing“.

Technisch arbeitet der Index mit [Embeddings](./Embeddings.md): Texte werden in Zahlenreihen übersetzt, und ähnliche Inhalte liegen in diesem Zahlenraum nahe beieinander. Dazu kommt die klassische Wortsuche. Beides zusammen liefert das Material, das Copilot vor dem Sprachmodell in den Prompt einbaut. Das Muster dahinter heißt [RAG](./RAG.md): erst suchen, dann antworten.

Es gibt zwei Ebenen. Der Nutzer-Index umfasst dein persönliches Arbeitsumfeld: dein Postfach, deine Dateien, Dokumente, in denen du erwähnt wirst. Der Tenant-Index umfasst organisationsweit Dateien auf SharePoint, die für mehrere Personen zugänglich sind, sowie Daten aus [Copilot Connectors](./Copilot Connectors.md). Indexiert werden unter anderem Word, PowerPoint, PDF, OneNote und SharePoint-Seiten. Neue Mails erscheinen fast sofort, neue SharePoint-Dokumente in der Regel innerhalb eines Tages.

Der Index ändert keine Rechte. Er merkt sich zu jedem Inhalt, wer ihn sehen darf, und liefert dir nur Treffer, die du ohnehin öffnen könntest, siehe [Security Trimming](./Security Trimming.md). Ein Link „Jeder in der Organisation“ bringt eine Datei auch nicht automatisch in den Tenant-Index. Erst wenn du den Link öffnest, landet sie in deinem Nutzer-Index. Wo Inhalte trotzdem zu breit sichtbar sind, liegt das an den Freigaben, nicht am Index, siehe [Oversharing](./Oversharing.md).

Für Admins wichtig: Der semantische Index lässt sich nicht abschalten, laut Microsoft ist er Teil der Microsoft-365-Suche. Eine Site, die aus den Suchergebnissen ausgeschlossen wird, fällt auch aus dem Index. Mit Restricted Content Discovery bleibt eine Site indexiert, erscheint aber nicht mehr in der organisationsweiten Suche und in Copilot-Antworten. Gespeichert wird der Index in der Region von Postfach oder Site, für Kunden der [EU Data Boundary](./EU Data Boundary.md) also in der EU.

Auch Agenten können den Index nutzen. In [Copilot Studio](./Copilot Studio.md) heißt die Einstellung „Tenant graph grounding with semantic search“. Sie verbessert Antworten aus SharePoint-[Knowledge](./Knowledge.md) und setzt eine Lizenz Microsoft 365 Copilot im Tenant voraus. Für Nutzer ohne diese Lizenz wird sie in [Copilot Credits](./Copilot Credits.md) abgerechnet.

_Typischer Irrtum:_ Viele denken, Copilot lese bei jeder Frage alle Dateien der Firma. Tatsächlich fragt es den Index und bekommt nur eine Handvoll passender Ausschnitte.

_Im Alltag:_

> „Ich habe nach ‚Onboarding-Checkliste‘ gefragt und Copilot hat mir ein Dokument namens ‚Erste Woche neue Kollegen‘ gezeigt. Wie kommt das?“
>
> „Das ist der semantische Index. Er sucht nach Bedeutung, nicht nach Dateinamen. Schau trotzdem rein, ob es die aktuelle Fassung ist.“
