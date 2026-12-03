---
description: Das Datum, bis zu dem ein Modell trainiert wurde; was danach passiert ist, kennt es ohne Websuche nicht
aliases: [Wissensstand, Wissensstichtag, Trainingsstichtag]
---

Der Knowledge Cutoff (auf Deutsch Wissensstand oder Wissensstichtag) ist das Datum, bis zu dem die Texte reichen, mit denen ein [Modell](./Modell.md) trainiert wurde. Alles, was danach passiert ist, kennt das Modell aus eigenem Wissen nicht.

Der Grund liegt im [Training](./Training.md). Das Modell liest seine Texte einmal, vor der Auslieferung, und wird dann nicht mehr verändert. Ein Modell mit Knowledge Cutoff im Frühjahr kennt die Gesetzesänderung vom Herbst nicht, die neue Ausgabe einer Norm nicht und auch nicht die Dienstleistung, die deine Organisation im Sommer eingeführt hat. Der Stichtag liegt meist mehrere Monate vor der Veröffentlichung, weil das Training Zeit braucht. Für die Modelle, die du in Copilot Studio wählen kannst, nennt die Dokumentation von Microsoft, bis wann sie trainiert wurden.

Das Symptom ist leicht zu übersehen, weil das Modell nicht „ich weiß das nicht“ sagt. Es antwortet selbstsicher mit dem Stand, den es hat. Fragst du nach dem aktuellen Mindestlohn, dem gültigen Steuersatz oder der neuesten Ausgabe einer Norm, bekommst du möglicherweise einen alten Wert, ohne Hinweis.

Du merkst es an Antworten, die plausibel, aber veraltet sind, oder daran, dass das Modell ein Ereignis nicht kennt, das du kennst. Dann hilft eines von zwei Dingen. Das erste ist die [Websuche](./Websuche.md). In Copilot Chat ist sie eingeschaltet, wenn deine Organisation sie erlaubt, und du erkennst an den Quellen unter der Antwort, dass sie genutzt wurde. Das zweite: Du gibst die aktuelle Information selbst mit, etwa das Rundschreiben oder die gültige Ausgabe der Norm als Datei. Das Modell arbeitet dann mit deinem [Kontextwissen](./Kontextwissen.md) statt mit seinem alten Trainingswissen. Ein Agent, den du in Copilot Studio baust, braucht dieselbe Hilfe: Neuere Fakten kennt er nur über seine Wissensquellen oder über die Websuche, wenn du sie einschaltest.

Für den Alltag heißt das: Bei allem, was sich ändert, also Preise, Gesetze, Normen, Personen, Termine, solltest du den Knowledge Cutoff im Kopf haben und die Quelle mitgeben oder nachprüfen. Bei stabilen Themen, etwa wie man eine Mail höflich formuliert oder eine Excel-Formel aufbaut, spielt er kaum eine Rolle.

_Typischer Irrtum:_ Ein Modell mit Websuche hat keinen späteren Knowledge Cutoff. Es schlägt nur bei Bedarf nach, und nur, wenn die Suche eingeschaltet ist und das Modell erkennt, dass es suchen sollte.

_Im Alltag:_

> „Ich habe Copilot gefragt, welche Ausgabe der Norm gilt, und er nennt eine, die letztes Jahr ersetzt wurde.“
>
> „Knowledge Cutoff. Das Modell kennt nur, was bis zu seinem Stichtag veröffentlicht war. Gib ihm die aktuelle Ausgabe als Datei mit, oder prüf, ob die Websuche an ist, und schau dir die Quellen an, die er nennt.“
