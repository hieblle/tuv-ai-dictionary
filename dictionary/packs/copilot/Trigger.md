---
description: Was in Copilot Studio etwas startet, entweder ein Topic im Gespräch oder den ganzen Agenten nach einem Ereignis von außen
aliases: [Topic-Trigger, Trigger Phrases, Triggerausdrücke, Trigger Node, The agent chooses, User says a phrase, Auslöser]
---

Ein Trigger (deutsch: Auslöser) ist das, was in [Copilot Studio](./Copilot Studio.md) etwas startet. Das Wort steht für zwei verschiedene Dinge, und die Verwechslung sorgt für die meiste Verwirrung. Ein Topic-Trigger startet ein [Topic](./Topics.md) innerhalb einer laufenden Unterhaltung. Ein [Event Trigger](./Event Trigger.md) startet den ganzen Agenten von außen, ohne dass jemand chattet, etwa wenn eine E-Mail eintrifft, eine Datei angelegt wird oder ein Zeitplan auslöst. Der Abschnitt „Triggers“ auf der Overview-Seite eines Agenten mit der Schaltfläche „Add trigger“ meint Event Trigger. Sie setzen generative Orchestrierung voraus, laufen mit den Zugangsdaten des Makers, und ihre Läufe zählen für die [Copilot Credits](./Copilot Credits.md). Dazu gibt es einen eigenen Eintrag. Hier geht es um Topic-Trigger.

Jedes Topic beginnt mit genau einem Trigger-Knoten. Welche Art du siehst, hängt von der Orchestrierung ab. Bei [Generative Orchestration](./Generative Orchestration.md), der Voreinstellung für neue Agenten, heißt der Trigger „The agent chooses“. Du beschreibst, wofür das Topic da ist, und das [Sprachmodell](./Sprachmodell.md) entscheidet anhand von Name, Beschreibung und Gespräch, ob es das Topic startet. Bei klassischer Orchestrierung heißt der Trigger „User says a phrase“. Du hinterlegst Trigger Phrases, also fünf bis zehn kurze Beispiele wie „Mangel melden“ oder „Reklamation erfassen“. Schreibt jemand etwas Ähnliches, erkennt die Sprachverarbeitung das Topic. Schaltest du einen Agenten von klassisch auf generativ um, entwirft Copilot Studio aus deinen Phrasen eine Beschreibung.

Daneben gibt es Trigger für das, was im Gespräch passiert: Eine Nachricht geht ein, der Nutzer ist eine Weile inaktiv, ein anderes Topic leitet hierher weiter, ein Plan ist abgeschlossen oder eine KI-Antwort steht kurz vor dem Versand. Die letzten beiden gibt es nur bei generativer Orchestrierung. Mit ihnen kannst du eine Antwort prüfen oder ersetzen, bevor sie rausgeht. In den Eigenschaften des Triggers kannst du eine Bedingung ergänzen, etwa „nur in Teams“, und eine Priorität für den Fall, dass mehrere Trigger gleichzeitig auslösen.

Typische Stolperfallen: Bei klassischer Orchestrierung führen Phrasen, die sich zwischen zwei Topics überschneiden, zur Rückfrage „Multiple Topics Matched“. Bei generativer Orchestrierung sollte die Beschreibung sagen, was das Topic tut und wofür es nicht gedacht ist, sonst greift der Agent es bei unpassenden Anfragen auf. Und der Agent kann nur wählen, was er unterscheiden kann: Ein Topic namens „Topic 3“ ohne Beschreibung hat kaum eine Chance.

_Typischer Irrtum:_ Trigger Phrases sind keine Schlüsselwörter, die wörtlich vorkommen müssen. Sie sind Beispiele, an denen das System die Absicht erkennt. Bei generativer Orchestrierung spielen sie gar keine Rolle, dort zählt die Beschreibung.

_Im Alltag:_

> „Der Agent startet mein Topic für Reisekosten nicht, obwohl ich zehn Trigger Phrases eingetragen habe.“
>
> „Läuft der Agent mit generativer Orchestrierung? Dann zählt die Beschreibung, nicht die Phrasen. Schreib rein, dass das Topic Reisekostenabrechnungen einreicht, und teste nochmal.“
