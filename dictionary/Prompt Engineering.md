---
description: Die Fertigkeit, Prompts so zu formulieren, dass die KI versteht, was du brauchst, und brauchbare Ergebnisse liefert
aliases: [Prompting, Prompten, Prompt-Technik]
---

Prompt Engineering (oft einfach Prompting genannt) ist die Fertigkeit, einen [Prompt](./Prompt.md) so zu formulieren, dass die KI eine brauchbare Antwort liefert. Der Name klingt technisch. Die Sache ist es nicht. Es ist das, was du ohnehin tust, wenn du einer neuen Kollegin eine Aufgabe erklärst: sagen, was du brauchst, wofür, bis wann und in welcher Form.

Der Vergleich mit der neuen Kollegin hilft bei fast jeder Entscheidung. Sie kennt eure Kunden nicht, eure Vorlagen nicht und die Vorgeschichte nicht. Du würdest ihr nicht zurufen „Mach mal das Angebot“. Du würdest erklären, für wen es ist, was angeboten wird und wie eure Angebote üblicherweise aussehen. Je mehr davon im Prompt steht, desto weniger musst du nachbessern. Microsoft lehrt das für Copilot als [Prompt-Aufbau](./Prompt-Aufbau.md) mit vier Teilen: Ziel, Kontext, Quelle und Erwartungen.

Einige Techniken haben sich bewährt und eigene Namen bekommen. Du kannst der KI eine [Persona](./Persona.md) geben, damit sie aus einer bestimmten Perspektive antwortet. Du kannst ihr mit [Few-Shot Prompting](./Few-Shot Prompting.md) Mustertexte zeigen, damit sie deinen Stil trifft. Du kannst sie mit [Chain of Thought](./Chain of Thought.md) bitten, Schritt für Schritt vorzugehen, wenn die Aufgabe mehrere Überlegungen braucht. Und du kannst das [Ausgabeformat](./Ausgabeformat.md) festlegen. Keine davon ist Pflicht. Du greifst zu ihnen, wenn die einfache Frage nicht reicht.

Eine Zeit lang wurde Prompt Engineering als eigener Beruf gehandelt, mit Kursen, Zertifikaten und angeblichen Geheimformeln. Für den Arbeitsalltag ist das übertrieben. Die Modelle verstehen normale Sprache inzwischen gut. Was zählt, ist Klarheit, nicht Trickserei. Ein Prompt, der dein Ziel, den Hintergrund und das gewünschte Ergebnis sauber beschreibt, schlägt jede Formel aus dem Internet. Bei längeren Aufgaben und bei [Agenten](./Agent.md) verschiebt sich der Blick vom einzelnen Prompt zu dem Material, das die KI überhaupt bekommt. Das heißt Context Engineering. Bei einem Agenten, den du in Copilot Studio baust, zählen die Anweisungen, die Wissensquellen und die Beschreibungen der Tools mehr als jeder einzelne Prompt.

Prompt Engineering lernst du durch Übung. Schau dir an, wo die Antwort danebenlag, und frag dich, was die KI nicht wissen konnte. Meistens fehlte eine Information, die für dich selbstverständlich war.

_Typischer Irrtum:_ „Ich kann nicht prompten, ich bin nicht technisch.“ Prompt Engineering hat mit Technik nichts zu tun. Wer eine Aufgabe klar delegieren kann, kann auch prompten.

_Im Alltag:_

> „Ich hab gehört, man muss für Prompt Engineering einen Kurs machen, sonst bringt Copilot nichts.“
>
> „Muss man nicht. Schreib den Auftrag so, wie du ihn der neuen Praktikantin erklären würdest. Mit Ziel, Hintergrund, der Datei, die er verwenden soll, und wie das Ergebnis aussehen soll. Das ist schon das meiste.“
