---
description: Wie gut Trainingsdaten und eure eigenen Dokumente sind; schlechte Daten führen zu veralteten, lückenhaften oder schiefen Antworten
english: Data quality
aliases: [Garbage in garbage out, Datenhygiene]
---

Datenqualität beschreibt, wie aktuell, vollständig, eindeutig und richtig die Daten sind, mit denen eine KI arbeitet. Das betrifft zwei Ebenen: die Daten, mit denen das Modell trainiert wurde, und die Dokumente, die es für deine Anfrage bekommt. Auf beiden gilt derselbe Grundsatz, im Englischen oft „garbage in, garbage out“: Aus schlechten Daten entstehen schlechte Antworten, egal wie gut das Modell ist.

Beim [Trainingswissen](./Trainingswissen.md) kannst du wenig ändern. Es enthält alles, was im Internet häufig vorkommt, inklusive Fehler, veralteter Angaben und Schieflagen. Daraus entsteht ein Teil des [Bias](./Bias.md), den Modelle zeigen, und ein Teil der Lücken, die sie mit einer [Halluzination](./Halluzination.md) füllen.

Beim [Kontextwissen](./Kontextwissen.md) liegt die Verantwortung bei eurer Organisation. Ein typisches Beispiel: Im SharePoint liegen die Preisliste von 2023 und die aktuelle nebeneinander, beide heißen „Preisliste_final“. Microsoft Copilot findet beide und antwortet mit der falschen, weil nichts sagt, welche gilt. Oder eine Prüfanweisung existiert in drei Versionen, eine davon mit Kommentaren aus der Abstimmung. Oder Dokumente haben keine Angaben zu Datum, Besitzer und Gültigkeit, sodass weder Mensch noch KI erkennen, was aktuell ist. Die KI arbeitet dann sauber, aber mit dem falschen Material, und ihre Antwort klingt trotzdem sicher.

Du merkst schlechte Datenqualität an Antworten, die einander widersprechen, an Zahlen, die nicht zu dem passen, was du aus der letzten Besprechung weißt, und an Quellenangaben, die auf alte oder doppelte Dateien zeigen. Deshalb lohnt der Blick auf die Verweise, die ein [Grounding](./Grounding.md) liefert: Welche Datei hat das Modell benutzt, und ist das die richtige?

Was du tun kannst, ist meist Aufräumen. Alte Versionen archivieren oder löschen, eine Datei pro Thema als gültig markieren, Entwürfe von Freigaben trennen, Dateinamen und Metadaten pflegen. Microsoft sagt in seiner eigenen Anleitung dasselbe: Wer inaktive SharePoint-Sites aufräumt, entrümpelt die Quellen von Copilot und verbessert die Antworten. Noch mehr gilt das für einen Agenten, den du selbst baust. Gib ihm eine gepflegte Bibliothek mit klarer Beschreibung statt „alle unsere Dokumente“, und achte darauf, dass die Quellen einander nicht widersprechen.

_Typischer Irrtum:_ „Die KI findet schon die richtige Version.“ Sie findet alle Versionen und muss raten, welche gilt, wenn ihr es nicht festgelegt habt.

_Im Alltag:_

> „Copilot hat mir im Angebot die alten Stundensätze eingesetzt. Ist das Modell schlecht?“
>
> „Nein, die alte Preisliste liegt noch im Projektordner. Schau in die Verweise, welche Datei er genommen hat, und verschieb die alte ins Archiv. Dann passt es beim nächsten Mal.“
