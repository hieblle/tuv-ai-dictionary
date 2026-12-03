---
description: Software per Chat erstellen lassen, ohne selbst Code zu schreiben, mit einem Coding-Agenten wie GitHub Copilot oder Copilot Code
english: Vibe coding
aliases: [Coding-Agent, KI-Programmierung]
---

Vibe Coding heißt, Software per Chat erstellen zu lassen, ohne selbst Code zu schreiben. Du beschreibst, was das Programm tun soll, ein Coding-Agent schreibt den Code und führt ihn aus, und du sagst, was sich ändern muss.

Dahinter stehen [Agenten](./Agent.md), die aufs Programmieren spezialisiert sind. Sie schreiben Code, führen ihn aus, lesen die Fehlermeldungen und bessern nach, in derselben Schleife wie jeder andere Agent. Der Name kommt daher, dass man nach Gefühl arbeitet, nach dem Vibe, statt den Code zu verstehen.

In der Microsoft-Welt gibt es dafür drei Orte (Stand Dezember 2026). GitHub Copilot ist der Coding-Assistent für Entwickler und wird eigens lizenziert. Copilot Code ist eine Registerkarte in Microsoft Copilot, die aus einer Beschreibung ein Dashboard, ein kleines internes Werkzeug oder ein Skript macht und eine Live-Vorschau zeigt. Es ist eine Vorschau in Microsofts Frontier-Programm und wird nach Verbrauch abgerechnet, die meisten sehen es also noch nicht. Und Copilot Cowork kann aus einer Beschreibung einfache interaktive Apps bauen. Ist nichts davon für dich freigeschaltet, dann ist das vorerst die Antwort: Andere Coding-Werkzeuge sind im Job keine Option.

Für Nicht-Entwickler ist das ein Weg, kleine Werkzeuge zu bauen, die bisher zu klein für die IT waren: ein Skript für eine monatliche Excel-Auswertung, ein Prototyp für einen Audittage-Rechner.

Die Grenze liegt dort, wo andere sich auf das Programm verlassen. Wartung: Wenn das Skript nicht mehr läuft, weil sich das Excel-Format geändert hat, muss jemand den Fehler finden, und du hast den Code nie gelesen. Sicherheit: Ein Agent schreibt Code, der funktioniert, aber nicht unbedingt Code, der Passwörter schützt. Und Regeln: Ein Werkzeug, das auf Kundendaten zugreift oder in der Organisation geteilt wird, fällt unter die Regeln der IT und die [KI-Richtlinie](./KI-Richtlinie.md), egal wer es gebaut hat. Sonst entsteht eine neue Form von [Schatten-KI](./Schatten-KI.md): Programme, für die niemand zuständig ist.

Eine Faustregel: Vibe Coding für Dinge, die du allein nutzt, mit unkritischen Daten, die du auch wieder wegwerfen könntest. Alles, was Bestand haben soll, geht an die IT, und dort ist der Prototyp eine gute Vorlage. Frag dich vor dem Bauen, ob ein Flow in Power Automate oder ein Agent in Copilot Studio die Aufgabe auch erledigen würde.

_Typischer Irrtum:_ Dass der Code läuft, heißt nicht, dass er richtig ist. Ein Skript kann falsch summieren und trotzdem ohne Fehler durchlaufen. Prüfe das Ergebnis an einem Fall, den du von Hand nachgerechnet hast.

_Im Alltag:_

> „Ich habe mir von Copilot eine kleine App bauen lassen, die den Monatsbericht aus fünf Excel-Dateien zusammenstellt. Soll ich die dem ganzen Team geben?“
>
> „Für dich selbst passt das. Wenn das Team damit arbeiten soll, zeig sie der IT. Die muss wissen, dass es sie gibt, und jemand muss sie pflegen, wenn sich das Format ändert.“
