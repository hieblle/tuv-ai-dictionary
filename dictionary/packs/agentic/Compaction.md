---
description: Der Harness fasst den bisherigen Verlauf zusammen, wenn das Kontextfenster voll wird, und der Agent arbeitet mit der Kurzfassung weiter
english: Compaction
aliases: [Kontextkomprimierung, Context compaction, Verlauf zusammenfassen, Begrenzter Gesprächsverlauf]
---

Compaction bedeutet, dass der [Harness](./Harness.md) den bisherigen Verlauf eines Agenten zusammenfasst, wenn das [Kontextfenster](./Kontextfenster.md) voll wird. Der [Agent](./Agent.md) arbeitet danach mit der Kurzfassung weiter statt mit dem vollständigen Verlauf. Das passiert oft mitten in der Aufgabe und ohne dass du es ausgelöst hast.

Der Grund: Ein Agent läuft länger als ein Chat. Jeder Werkzeugaufruf, jede gelesene Datei und jedes Zwischenergebnis landet im Kontext. Bei einer Aufgabe mit 40 Schritten ist das Fenster irgendwann voll. Statt abzubrechen, lässt der Harness das Modell den Verlauf zusammenfassen: Was war die Aufgabe, was ist erledigt, was ist offen. Die Zusammenfassung ersetzt den alten Verlauf, und es ist wieder Platz. Der Begriff kommt von Coding-Agenten, deren Läufe Stunden dauern können.

Nicht jeder Harness fasst zusammen. Manche schneiden einfach ab. Für Copilot Studio dokumentiert Microsoft Stand Dezember 2026 diesen zweiten Weg: Ein Agent auf dem Microsoft Copilot Harness behält die letzten 100 Nachrichten eines Gesprächs und lässt die ältesten fallen. Ein Agent auf dem Standard-Harness mit [Generative Orchestration](./Generative Orchestration.md) sieht nur den jüngeren Teil des Gesprächs, eine Zahl nennt Microsoft dafür nicht. Für dich ist die Wirkung dieselbe wie bei Compaction, nur härter: Was abgeschnitten wurde, ist nicht gekürzt, sondern weg.

In beiden Fällen gehen Details verloren. Eine Vorgabe aus deiner zweiten Nachricht, etwa „alle Beträge in Euro ohne Nachkommastellen“, ist dann vielleicht nicht mehr da. Das Symptom kennst du vom [Kontextverlust](./Kontextverlust.md): Der Agent ändert plötzlich das Format, wechselt die Anrede, stellt eine Frage, die längst beantwortet war, oder beginnt einen erledigten Schritt von vorn. Das Tückische: Du siehst auf deinem Bildschirm noch das ganze Gespräch, obwohl der Agent nur noch einen Teil davon kennt.

Was du dagegen tust: Lege wichtige Vorgaben dort ab, wo sie erhalten bleiben. In Copilot Studio sind das die [Instructions](./Instructions.md) des Agenten, die bei jedem Schritt gelten, oder eine Wissensquelle, die der Agent erneut lesen kann, nicht eine Nachricht im Chat. Ein Agent mit [Memory](./Memory.md) kann Fakten auch über ein Gespräch hinaus behalten. Schneide große Aufgaben in kleinere Läufe, jeder mit frischem Gespräch und klarem Ziel. Und prüfe nach einem langen Lauf das Ergebnis auf die Vorgaben vom Anfang.

_Typischer Irrtum:_ Compaction ist kein Fehler, sondern eine Notlösung, damit der Agent überhaupt weiterarbeiten kann. Das Problem ist nicht, dass sie passiert, sondern dass Vorgaben nur im Verlauf standen.

_Im Alltag:_

> „Der Agent hat die ersten zwanzig Rechnungen sauber in Euro aufgelistet, ab der einundzwanzigsten plötzlich mit Cent-Beträgen und auf Englisch.“
>
> „Der Anfang des Gesprächs wurde zusammengefasst oder abgeschnitten, und deine Formatvorgabe ist mit rausgefallen. Schreib das Format in die Instructions des Agenten, nicht in den Chat.“
