---
description: Protokoll der Schritte eines Agenten, das zeigt, welche Werkzeuge er aufgerufen hat, was zurückkam und was er daraus machte
english: Trace
aliases: [Aktivitätsprotokoll, Tracing, Nachvollziehbarkeit, Observability, Activity Map, Activity Trace]
---

Ein Trace ist das Protokoll der Schritte, die ein [Agent](./Agent.md) auf dem Weg zu seinem Ergebnis gegangen ist: welche Werkzeuge er mit welchen Eingaben aufgerufen hat, was zurückkam, wie er das bewertet hat und was er als Nächstes tat. Beim Chat prüfst du eine Antwort. Beim Agenten kannst du mit dem Trace auch den Weg dorthin prüfen.

Als Nutzerin oder Nutzer siehst du meist nur die Quellen unter einer Antwort. Der vollständige Trace ist für die Person gedacht, die den Agenten baut. In Copilot Studio heißt er Activity Map. Während du einen Agenten auf dem Standard-Harness testest, zeigt die Karte den Plan Schritt für Schritt: welche Wissensquelle der Agent mit welcher Suchanfrage durchsucht hat, welches Tool er mit welchen Eingaben aufgerufen hat, wie lange jeder Schritt gedauert hat und wo ein Fehler aufgetreten ist. Vergangene Läufe stehen auf der Seite „Activity“, auch solche, die ein Trigger gestartet hat. Standardmäßig siehst du dort nur deine eigenen Gespräche. Auf dem Microsoft Copilot Harness heißt dieselbe Ansicht Activity Trace (Stand Dezember 2026). Mehr dazu unter [Test Panel und Activity Map](./Test Panel und Activity Map.md).

Der Trace hilft dir in drei Situationen. Erstens beim Prüfen eines Ergebnisses: Hat der Agent die aktuelle Preisliste gelesen oder eine Version von vor zwei Jahren? Bei [Tool Use](./Tool Use.md) steht im Trace genau, welche Quelle verwendet wurde. Zweitens bei der Fehlersuche: Liefert ein Agent regelmäßig falsche Zahlen, zeigt der Trace, ob er die falsche Quelle wählt, die richtige falsch liest oder richtig liest und falsch rechnet. Drittens bei der Sicherheit: Bei einer [Prompt Injection](./Prompt Injection.md) tut der Agent plötzlich etwas, das nicht zur Aufgabe gehört, etwa eine Mail an eine externe Adresse senden. Im Trace fällt dieser Schritt auf, im Endergebnis oft nicht.

Für Organisationen ist der Trace außerdem ein Teil der KI-Governance. Wer später erklären muss, warum ein Agent eine Mahnung verschickt oder einen Antrag abgelehnt hat, braucht das Protokoll. Für Hochrisiko-Anwendungen verlangt der [EU AI Act](./EU AI Act.md) in der Regel eine automatische Protokollierung. Lass prüfen, ob das für euren Fall gilt. Klärt auch, wie lange Traces aufbewahrt werden und wer sie einsehen darf, denn sie enthalten oft dieselben vertraulichen Daten wie die Aufgabe selbst.

Du musst nicht jeden Trace lesen. Aber wenn dich ein Ergebnis überrascht, schau dort zuerst nach.

_Typischer Irrtum:_ Ein Trace zeigt, was der Agent getan hat, nicht ob es richtig war. Die Prüfung bleibt deine Aufgabe.

_Im Alltag:_

> „Der Agent sagt, der Kalibrierschein sei bis März gültig. Woher hat er das?“
>
> „Öffne die Activity Map zu dieser Antwort. Der Wissensschritt zeigt die Suchanfrage und die Datei, die er verwendet hat. Wenn es die Liste vom Vorjahr ist, weißt du, woher der Fehler kommt.“
