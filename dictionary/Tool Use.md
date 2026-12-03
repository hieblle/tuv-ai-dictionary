---
description: Die Fähigkeit einer KI, selbst zu suchen, zu rechnen, Dateien zu lesen oder Programme aufzurufen, statt nur Text zu schreiben
english: Tool use
aliases: [Werkzeugnutzung, Function Calling, Tools, Tool Calling]
---

Tool Use (auch Function Calling) heißt, dass eine KI nicht nur Text schreibt, sondern selbst etwas tun kann: im Web suchen, rechnen, eine Datei lesen, eine Mail senden oder ein Programm ausführen.

Das [Sprachmodell](./Sprachmodell.md) selbst kann nichts ausführen. Es kann nur Text erzeugen. Also schreibt es einen Aufruf in einem vereinbarten Format, zum Beispiel: „Suche in SharePoint nach Kalibrierscheine 2026.“ Die Software drumherum erkennt diesen Aufruf, führt die Suche aus und gibt das Ergebnis als Text an das Modell zurück. Das Modell liest es und entscheidet, wie es weitergeht. Du siehst davon meist nur einen Hinweis, dass Copilot gerade sucht oder analysiert.

Ohne Werkzeug rät das Modell, was in deinem Bericht steht. Mit Werkzeug liest es die Datei. Ohne Werkzeug rechnet es im Kopf und verrechnet sich manchmal. Mit Werkzeug schreibt es ein kleines Programm und lässt das rechnen. Deshalb sinkt das Risiko einer [Halluzination](./Halluzination.md), wenn Werkzeuge auf echte Daten zugreifen.

In Microsoft Copilot siehst du Tool Use, wenn Copilot im Web sucht, deine Mails und Dateien heranzieht, Code ausführt, um eine Excel-Datei auszuwerten, oder ein Bild erzeugt. In Copilot Studio heißt eine ganze Seite Tools (Stand Dezember 2026). Dort gibst du deinem [Agenten](./Agent.md) Connector-Aktionen wie „E-Mail senden“ oder „Element erstellen“, Agent Flows mit mehreren festen Schritten, gespeicherte Prompts oder einen MCP-Server, einen Standard, über den ein System seine Werkzeuge anbietet. Mehr unter [Connector](./Connector.md). Welche Werkzeuge verfügbar sind, hängt von der Lizenz ab und davon, was dein Admin erlaubt.

Ein Detail entscheidet, ob ein Werkzeug überhaupt genutzt wird: Der Agent wählt Werkzeuge nach Name und Beschreibung aus. Ein Werkzeug namens „IT-Ticket erstellen“ mit der Beschreibung „verwenden, wenn jemand ein technisches Problem meldet“ wird gewählt. Eines namens „Flow1“ nicht.

Werkzeuge erweitern auch den Fehlerraum. Ein Modell kann das falsche Werkzeug wählen, falsche Angaben übergeben oder das Ergebnis falsch deuten. Wenn ein Werkzeug schreibt, etwa eine Mail oder einen Datensatz, ist der Fehler nicht mehr nur ein Satz auf dem Bildschirm. Deshalb lässt sich ein Werkzeug in Copilot Studio so einstellen, dass es vor der Ausführung nachfragt, siehe [Freigabe](./Freigabe.md).

_Typischer Irrtum:_ Wenn Copilot „im Web gesucht hat“, war das nicht das Modell selbst. Das Modell hat eine Suchanfrage formuliert, ein Programm hat gesucht, und das Modell hat die Treffer gelesen.

_Im Alltag:_

> „Copilot hat mir gerade die Summe aus drei Excel-Dateien ausgerechnet. Kann er das wirklich, oder hat er geraten?“
>
> „Wenn er anzeigt, dass er die Dateien gelesen und für die Rechnung Code ausgeführt hat, war das Tool Use. Dann stimmt es meistens. Ohne diesen Hinweis würde ich eine Zeile nachrechnen.“
