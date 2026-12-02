---
description: Wiederkehrende Prompts in Microsoft Copilot, die zu festen Zeiten von selbst laufen, etwa montags die Zusammenfassung der ungelesenen Mails
english: Scheduled prompts
aliases: [Geplante Prompts, Zeitgesteuerte Prompts, Prompt planen, Schedule this prompt]
---

Scheduled Prompts (geplante Prompts) sind [Prompts](./Prompt.md) in [Microsoft Copilot](./Microsoft Copilot.md), die du einmal schreibst und dann zu festen Zeiten von selbst laufen lässt. Jeden Montag um acht eine Zusammenfassung der ungelesenen Mails aus dem Wochenende. Jeden Freitag die offenen Punkte aus den Meetings der Woche. Copilot führt den Prompt zur gewählten Zeit aus, und die Antwort liegt im Chatverlauf bereit, wenn du sie brauchst.

Du legst einen geplanten Prompt direkt aus dem Chat an. Du schreibst den Prompt wie gewohnt und prüfst, ob die Antwort passt. Dann fährst du mit der Maus über den Prompt und wählst „Diesen Prompt planen“. Du legst fest, wann er läuft, wie oft, und ob du per Mail benachrichtigt werden willst, sobald die Antwort da ist. Fertige Antworten erscheinen in der Chatliste, hervorgehoben und mit eigenem Symbol. Unter „Einstellungen und mehr“ findest du die Übersicht aller geplanten Prompts und kannst jeden sofort ausführen, den Zeitplan ändern, pausieren oder löschen. Das funktioniert in Copilot Chat, in Copilot in Teams und in Outlook, und laut Microsoft nur im Arbeitsbereich mit Zugriff auf deine Arbeitsdaten (Work IQ).

Die Grenzen sind überschaubar, aber real. Du brauchst eine Copilot-Lizenz. Pro Person sind Stand November 2026 laut Microsoft bis zu zehn geplante Prompts möglich. Die Funktion hängt an den „verbundenen Erfahrungen“ in Microsoft 365, die ein Admin oder du selbst abschalten kannst, dann verschwindet die Option. Und der Prompt läuft mit deinen Rechten: Er sieht genau die Mails, Dateien und Termine, die du auch siehst. Eine Antwort ohne Prüfung weiterzuleiten bleibt deine Entscheidung, nicht die von Copilot.

Der Nutzen liegt bei Aufgaben, die immer gleich sind und bei denen eine [Prompt-Vorlage](./Prompt-Vorlage.md) schon gut funktioniert. Die Vorlage zu planen ist der nächste Schritt: Du sparst nicht nur das Formulieren, sondern auch das Daran-Denken. Je genauer der Prompt das Ausgabeformat vorgibt, etwa „Tabelle mit Absender, Thema, Handlungsbedarf“, desto brauchbarer sind die Ergebnisse Woche für Woche.

Von einem [autonomen Agenten](./Autonomer Agent.md) unterscheidet sich ein geplanter Prompt deutlich. Der Prompt stellt zu einer festen Zeit eine Frage und liefert dir eine Antwort. Er handelt nicht, legt nichts an, schickt keine Mail an Dritte. Ein autonomer Agent in Copilot Studio reagiert auf Ereignisse, nutzt Werkzeuge und führt mehrere Schritte aus. Für echte [Workflow-Automatisierung](./Workflow-Automatisierung.md) mit Aktionen in anderen Systemen ist der Agent das richtige Mittel, für die regelmäßige Übersicht reicht der geplante Prompt.

_Typischer Irrtum:_ Ein geplanter Prompt ist kein Agent. Er fragt, er handelt nicht. Was du mit der Antwort machst, bleibt bei dir.

_Im Alltag:_

> „Ich vergesse ständig, mir montags die Mails vom Wochenende zusammenfassen zu lassen.“
>
> „Dann plan den Prompt. Einmal formulieren, Montag acht Uhr einstellen, und die Zusammenfassung liegt im Chat, wenn du den Rechner aufklappst.“
