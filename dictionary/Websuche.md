---
description: Die KI holt aktuelle Informationen aus dem Internet und nutzt sie als Kontext; bei Copilot läuft das über Bing
english: Web search
aliases: [Web-Grounding, Live-Daten, Internetsuche]
---

Websuche bedeutet, dass die KI vor dem Antworten im Internet nachschlägt und die gefundenen Seiten als Kontext nutzt. Microsoft Copilot macht das über den Suchdienst Bing. In der Dokumentation von Microsoft heißt das auch Web-Grounding.

Das [Trainingswissen](./Trainingswissen.md) eines Modells endet an seinem [Knowledge Cutoff](./Knowledge Cutoff.md). Fragst du nach der aktuellen Ausgabe einer Norm oder nach einer neuen Verordnung, muss das Modell raten oder suchen. Mit Websuche holt es sich die Information frisch und gibt sie als [Kontextwissen](./Kontextwissen.md) in die Unterhaltung. Du erkennst das an den Links in der Antwort. In Copilot Chat zeigt die Schaltfläche für die Quellen (Sources) unter der Antwort die verwendeten Seiten und die genaue Suchanfrage, die an Bing ging.

In Copilot ist die Websuche verfügbar, solange die Administration deiner Organisation sie nicht abgeschaltet hat. Deinen eigenen Schalter findest du in Copilot Chat in den Chat-Einstellungen unter Personalisierung, im Bereich Erweitert: den Schalter für die Websuche (Web search). Stand Dezember 2026 gibt es die früheren Reiter „Work“ und „Web“ nicht mehr. Die Schaltfläche Work IQ entscheidet, ob Copilot deine Arbeitsdaten nutzt, die Websuche stellst du getrennt davon ein. Agenten aus Copilot Studio haben eine eigene Einstellung für die Websuche. Sie wird von der Person gesetzt, die den Agenten gebaut hat.

Die Websuche löst nicht alle Probleme. Die KI findet, was im Netz steht, und das kann veraltet, einseitig oder falsch sein. Ein Blogbeitrag von vor drei Jahren wird genauso verarbeitet wie die aktuelle Seite der Behörde. Außerdem fasst das Modell die Fundstellen zusammen und kann dabei Details verdrehen. Deshalb gilt: Links öffnen und prüfen, ob die Quelle das wirklich sagt, siehe [Grounding](./Grounding.md).

Im Arbeitsalltag ist die Websuche nützlich für Marktrecherchen, veröffentlichte Normen und Vorschriften oder Hintergrund zu einem Kunden vor einem Termin. Für Internes brauchst du eine angehängte Datei oder [RAG](./RAG.md) über deine Arbeitsdaten.

Bei vertraulichen Themen solltest du wissen, was deine Organisation verlässt. Copilot schickt nicht deinen ganzen Prompt und keine Dateien an Bing, sondern eine kurze Suchanfrage aus wenigen Wörtern, ohne deine Benutzer- oder Mandantenkennung. Laut Microsoft werden diese Anfragen nicht für Werbung und nicht zum Training von Modellen verwendet. Sie fallen aber nicht unter die Datenschutzbedingungen, die für deine Prompts gelten, und nicht unter die EU Data Boundary. Ein Kundenname aus deiner Frage kann in der Suchanfrage landen.

_Typischer Irrtum:_ „Copilot ist doch online, also weiß er alles Aktuelle.“ Nur wenn die Websuche eingeschaltet ist und für diese Frage auch ausgelöst wurde. Sonst antwortet er aus dem Trainingswissen.

_Im Alltag:_

> „Copilot hat mir gesagt, die Förderung läuft noch, aber das ist seit Sommer vorbei.“
>
> „Schau in den Chat-Einstellungen, ob die Websuche eingeschaltet ist. Dann frag nochmal und öffne die Seite, die er bei den Quellen anführt.“
