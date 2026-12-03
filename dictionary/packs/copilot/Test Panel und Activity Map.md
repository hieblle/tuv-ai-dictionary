---
description: Testchat in Copilot Studio und die Karte, die jeden Schritt des Agenten sichtbar macht
english: Test panel and activity map
aliases: [Test your agent, Test pane, Testbereich, Testchat, Aktivitätskarte, Activity, Show activity map when testing, Track between topics]
---

Das Test Panel ist der Chat am rechten Rand von Copilot Studio, in dem du deinen Agenten während des Bauens ausprobierst. Du öffnest es rechts oben mit „Test“. Microsoft beschriftet es mit „Test your agent“, manche Anleitungen sagen Test Pane. Die Activity Map ist die Karte daneben, die zeigt, was der Agent bei jeder Antwort intern getan hat. Zusammen sind sie die Copilot-Studio-Version eines [Trace](./Trace.md): Du siehst nicht nur die Antwort, sondern den Weg dorthin.

Im Test Panel schreibst du wie ein Nutzer. Damit die Karte bei jeder Antwort erscheint, wählst du oben im Panel die drei Punkte und schaltest „Show activity map when testing“ ein. Arbeitest du mit [Topics](./Topics.md), klickst du auf eine Antwort des Agenten und der Designer springt zu dem Knoten, der sie erzeugt hat. „Track between topics“ folgt dem Gespräch von Topic zu Topic. „Variables“ zeigt live, welche Werte der Agent gespeichert hat. „Save snapshot“ sichert das Gespräch samt Diagnosedaten in einer Datei, die den kompletten Inhalt des Agenten enthält. Geh entsprechend vorsichtig damit um.

Die Activity Map gibt es nur mit [Generative Orchestration](./Generative Orchestration.md). Sie zeigt den Plan des Orchestrators als Kette von Knoten: welche Topics, Tools, Wissensquellen und Agenten er ausgewählt hat, mit welchen Eingaben und Ergebnissen und wie lange jeder Schritt gedauert hat. Fehler sind markiert. Bei einem Wissensknoten siehst du die Suchanfrage, die der Agent aus deiner Frage gemacht hat, die Quellen, die er verwendet hat, und die Quellen, die er durchsucht, aber nicht genutzt hat. „Show rationale“ liefert eine von KI erzeugte Begründung, warum ein Werkzeug gewählt wurde. Diese Begründung kann falsch sein, nimm sie als Hinweis, nicht als Beweis.

Auf der Seite Activity findest du historische Karten und Transkripte für Testgespräche, für Agenten in Teams, Microsoft Copilot und SharePoint sowie für Läufe, die ein [Event Trigger](./Event Trigger.md) gestartet hat. Diese erscheinen als „Automated“. Du siehst standardmäßig nur deine eigenen Gespräche.

Zwei Grenzen: Zeitgesteuerte Auslöser wie Inaktivitäts-Trigger feuern im Test Panel nicht zuverlässig, teste sie nach dem Veröffentlichen in Teams. Und ein Test ist kein Beweis für Qualität. Für wiederholbare Prüfungen mit vielen Fragen nutzt du [Agent Evaluations](./Agent Evaluations.md), die du über das Symbol „Evaluate“ direkt aus dem Test Panel startest.

_Typischer Irrtum:_ Eine gute Antwort im Test Panel heißt nicht, dass es für alle funktioniert. Du testest mit deinen eigenen Rechten, prüfe Antworten aus SharePoint-[Knowledge](./Knowledge.md) deshalb auch mit dem Konto einer Kollegin oder eines Kollegen.

_Im Alltag:_

> „Der Agent antwortet auf die Frage nach dem Prüfintervall mit der alten Regel. Woher hat er die?“
>
> „Öffne die Activity Map und klick auf den Wissensknoten. Da steht, welches Dokument er benutzt hat. Wahrscheinlich liegt die alte Verfahrensanweisung noch im SharePoint-Ordner.“
