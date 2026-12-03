---
description: Die Menge an Text, die ein Sprachmodell gleichzeitig verarbeiten kann, gemessen in Token
english: Context window
---

Das Kontextfenster ist die Menge an Text, die ein [Sprachmodell](./Sprachmodell.md) auf einmal „im Blick“ haben kann. Alles, was in einem Chat passiert, dein Prompt, die Antworten, angehängte Dateien, muss in dieses Fenster passen. Gemessen wird es in [Token](./Token.md), grob gesagt in Wortteilen. Ein Kontextfenster von einigen hunderttausend Token entspricht mehreren hundert Seiten Text, bei manchen Modellen deutlich mehr.

Das klingt nach viel, ist aber schnell voll. Ein langer Chat mit vielen Rückfragen, drei angehängte Verträge, ein eingefügtes Besprechungsprotokoll, und der Platz wird knapp. Was dann passiert, hängt vom Produkt ab und kann sich ändern. Manche Werkzeuge schneiden den Anfang ab, dann vergisst die KI, womit das Gespräch begonnen hat. Manche fassen den bisherigen Verlauf automatisch zusammen, dabei gehen Details verloren. Manche melden, dass die Datei zu groß ist, oder bitten dich, einen neuen Chat zu beginnen.

Das Symptom ist [Kontextverlust](./Kontextverlust.md). Die KI hält sich nicht mehr an eine Vorgabe vom Anfang. Sie fragt nach etwas, das du schon erklärt hast. Sie widerspricht einer früheren Antwort. Oder sie bezieht sich nicht mehr auf die erste Datei, obwohl du sie hochgeladen hast. Wenn du das bemerkst, ist das Fenster wahrscheinlich übervoll.

Was du dann tust: Lass dir den Stand kurz zusammenfassen, beginne einen neuen Chat und gib nur das mit, was für die aktuelle Aufgabe wichtig ist. Bei großen Dokumenten hilft es, erst einzelne Abschnitte zu bearbeiten statt alles auf einmal. Wichtige Vorgaben wiederholst du im neuen Chat oder hinterlegst sie in den Custom instructions von Copilot. Das ist der Teil des [Systemprompts](./Systemprompt.md), den du selbst festlegst.

Auch innerhalb des Fensters ist nicht alles gleich präsent. Modelle beachten Informationen am Anfang und am Ende eines langen Textes oft besser als das, was in der Mitte steht. Wenn eine Vorgabe wichtig ist, stell sie ans Ende deines Prompts oder wiederhole sie.

Dasselbe gilt, wenn du einen [Agenten](./Agent.md) baust. Seine Anweisungen, die Textstellen aus seinen Wissensquellen und die Ergebnisse seiner Tools teilen sich ein Fenster mit dem Gespräch. Kurze Anweisungen und gepflegte Dokumente lassen mehr Platz für die eigentliche Frage.

_Typischer Irrtum:_ „Ich habe die Datei doch hochgeladen, also kennt die KI sie jetzt.“ Hochgeladen heißt nur, dass sie im Fenster ist. Wenn danach viel Text dazukommt, kann sie wieder herausfallen.

_Im Alltag:_

> „Copilot hat am Anfang meines Chats noch gewusst, dass alles auf Englisch sein soll. Jetzt antwortet er plötzlich auf Deutsch.“
>
> „Dein Chat ist wahrscheinlich zu lang geworden, dann rutscht das Kontextfenster weiter und die Anfangsanweisung ist weg. Mach einen neuen Chat auf und schreib die Sprachvorgabe gleich wieder rein.“
