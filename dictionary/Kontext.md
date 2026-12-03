---
description: Alles, was die KI gerade über deine Aufgabe weiß, weil es im Chat steht, angehängt ist oder für dich nachgeschlagen wurde
english: Context
---

Kontext ist alles, was die KI in diesem Moment über deine Aufgabe weiß. Dazu zählen dein [Prompt](./Prompt.md), der bisherige Gesprächsverlauf, angehängte Dateien, alles, was das Werkzeug für dich nachgeschlagen hat, und ein fester [Systemprompt](./Systemprompt.md), der im Hintergrund mitläuft. Was nicht in diesem Paket steckt, kennt die KI nicht. Dieses Paket bewusst zusammenzustellen, nennt man Context Engineering.

Das ist der häufigste Grund für enttäuschende Antworten. Du fragst nach einem „Entwurf für die Kundenmail“, und die KI schreibt eine allgemeine, höfliche Mail an niemanden Bestimmten. Der Kunde, der Anlass, der bisherige Schriftverkehr, euer Tonfall, nichts davon war im Kontext. Das Sprachmodell hat zwar sehr viel [Trainingswissen](./Trainingswissen.md) über Kundenmails im Allgemeinen, aber nichts über diese eine Situation.

Das Symptom ist leicht zu erkennen. Die Antwort ist korrekt, aber austauschbar. Sie könnte für jedes Unternehmen gelten. Sie enthält Platzhalter wie „Name des Kunden“ oder Floskeln, die bei euch niemand verwenden würde. Wenn du das siehst, fehlt Kontext. Die Lösung ist kein besserer Trick, sondern mehr Information: den Mailverlauf einfügen, die Produktbeschreibung anhängen, zwei Sätze zur Situation dazuschreiben.

Microsoft Copilot kann einen Teil des Kontexts selbst beschaffen. Je nach Lizenz durchsucht Copilot Chat deine E-Mails, Chats, Besprechungen und Dateien, wenn die Schaltfläche Work IQ oben im Chat eingeschaltet ist. Dabei nutzt er nur Inhalte, die du selbst öffnen darfst. Du kannst auch gezielt auf eine Datei, eine Person oder eine Besprechung verweisen, indem du einen Schrägstrich (/) tippst. Eine Antwort so an echte Quellen zu binden, heißt [Grounding](./Grounding.md). Das ersetzt aber nicht deine Erklärung: Copilot weiß dann, was in der Datei steht, aber nicht, was du damit vorhast.

Kontext hat eine Grenze. Die KI kann nur eine bestimmte Menge Text gleichzeitig verarbeiten, das sogenannte [Kontextfenster](./Kontextfenster.md). Und ein neuer Chat sieht nicht, was in einem alten gesagt wurde. Das [Memory](./Memory.md) von Copilot kann Vorlieben und einzelne Details über Chats hinweg behalten, wenn es in deiner Organisation eingeschaltet ist. Für eine konkrete Aufgabe ist es trotzdem sicherer, die Informationen erneut mitzugeben.

_Typischer Irrtum:_ „Copilot kann mein Postfach lesen, also weiß er, was ich meine.“ Zugriff ist nicht Verstehen. Copilot schlägt nur nach, wenn dein Prompt ihm einen Anlass gibt, und er sieht nicht, was du vorhast.

_Im Alltag:_

> „Copilot soll mir die Absage an den Bewerber schreiben, aber da kommt nur so ein Standardtext raus.“
>
> „Hast du ihm gesagt, um welche Stelle es ging und warum ihr absagt? Ohne den Kontext kann er nur Standard schreiben. Verweise mit einem Schrägstrich auf die Stellenanzeige und schreib zwei Sätze zum Grund dazu, dann wird das konkret.“
