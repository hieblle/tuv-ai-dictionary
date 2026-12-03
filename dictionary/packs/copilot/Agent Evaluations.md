---
description: Automatisierte Tests in Copilot Studio, die ein Test-Set aus Fragen gegen den Agenten laufen lassen und bewerten
english: Agent evaluations
aliases: [Evaluations, Evaluation, Test-Sets, Test sets, Agentenbewertung, Capability use, Classification]
---

Agent Evaluations sind die eingebaute Testfunktion von Copilot Studio. Du legst ein Test-Set aus Fragen an, lässt es gegen den Agenten laufen und bekommst für jede Frage eine Bewertung. Es ist die Copilot-Studio-Version dessen, was der Hauptbegriff [Evals](./Evals.md) beschreibt. Die Funktion ist seit März 2026 allgemein verfügbar und liegt auf der Seite Evaluation deines Agenten.

Ein Test-Set für Einzelantworten fasst bis zu 100 Testfälle, jeder eine Frage mit einer optionalen erwarteten Antwort. Ein Test-Set für Gespräche fasst bis zu 20 Dialoge mit bis zu 12 Nachrichten. Unter „New evaluation“ schreibst du Testfälle selbst, lässt sie von KI aus [Instructions](./Instructions.md) und [Knowledge](./Knowledge.md) erzeugen, übernimmst die Fragen aus deinem letzten Chat im [Test Panel](./Test Panel und Activity Map.md) oder importierst eine CSV-Datei. Die Datei hat zwei Spalten, „Question“ und „Expected response“. So wird die Fragenliste, die du ohnehin pflegst, zu einem automatischen Test.

Für die Bewertung wählst du eine oder mehrere Testmethoden. „General quality“ ist der Standard: Ein Sprachmodell prüft, ob die Antwort zur Frage passt, sich auf die Quellen stützt, vollständig ist und überhaupt eine Antwort versucht. „Compare meaning“ vergleicht den Sinn mit deiner erwarteten Antwort, „Text similarity“ den Wortlaut, „Exact match“ verlangt denselben Text Zeichen für Zeichen. „Keyword match“ prüft auf Pflichtwörter. „Capability use“ prüft, ob der Agent das erwartete Tool oder Topic benutzt hat. „Content safety“ sucht nach schädlichen Inhalten. Mit „Classification“ schreibst du eigene Bewertungsanweisungen und Etiketten, etwa „konform“ und „nicht konform“. So heißen die Methoden Stand Dezember 2026.

Das Ergebnis ist eine Pass Rate pro Methode und die Details pro Testfall, samt Activity Map. Du kannst zwei Läufe desselben Test-Sets vergleichen, und die Ergebnisse bleiben 89 Tage verfügbar. Eine Evaluation läuft mit dem Konto der Person, die sie startet. Für Kolleginnen und Kollegen, die nur testen sollen, gibt es die Rolle „Agent viewer“, die du über das [Sharing](./Sharing.md) vergibst.

Microsoft empfiehlt, ein Test-Set mehrmals laufen zu lassen, weil Antworten schwanken, und je nach Anwendungsfall eine Pass Rate von 80 bis 90 Prozent anzustreben. Eine Stolperfalle: „General quality“ wertet eine berechtigte Verweigerung („Dazu habe ich keine Information“) als Schwäche. Für solche Fälle nimmst du „Classification“ und legst die Verweigerung als richtig fest.

_Typischer Irrtum:_ Eine hohe Pass Rate beweist nicht, dass der Agent nie eine [Halluzination](./Halluzination.md) liefert. Sie prüft nur die Fälle, die du aufgeschrieben hast. Ergänze das Test-Set laufend um echte Fragen, die schiefgegangen sind.

_Im Alltag:_

> „Wir haben die Audit-Checkliste aktualisiert. Woher weiß ich, dass der Agent jetzt überall richtig antwortet?“
>
> „Lass das Test-Set mit den 40 Checklisten-Fragen noch einmal laufen und vergleiche es mit dem Lauf von letzter Woche. Was rot wird, schauen wir uns an.“
