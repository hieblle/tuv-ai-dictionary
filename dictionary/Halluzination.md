---
description: Die KI liefert selbstbewusst falsche Inhalte, etwa erfundene Zahlen, Quellen, Paragraphen oder Personen
english: Hallucination
---

Eine Halluzination ist eine Antwort, die überzeugend klingt, aber falsch ist. Das Modell erfindet dabei Zahlen, Quellen, Paragraphen oder Personen, ohne das zu kennzeichnen. Der Ton bleibt derselbe wie bei einer richtigen Antwort, deshalb fällt der Fehler beim Lesen nicht auf.

Der Grund liegt in der Arbeitsweise. Ein [Sprachmodell](./Sprachmodell.md) berechnet, welches Wort am wahrscheinlichsten als nächstes folgt. Es prüft nicht, ob eine Aussage stimmt. Wenn ihm die passende Information fehlt, füllt es die Lücke mit etwas, das plausibel klingt.

Es gibt zwei Arten. Bei der ersten fehlt dem Modell das Wissen, etwa weil das Thema nach dem [Knowledge Cutoff](./Knowledge Cutoff.md) liegt oder zu speziell ist. Dann entstehen erfundene Fakten, zum Beispiel ein Abschnitt einer Norm oder ein Gerichtsurteil, das es nie gab. Bei der zweiten Art weicht das Modell vom Material ab, das du ihm mitgegeben hast. Du hängst einen Vertrag an, und die Zusammenfassung nennt eine Kündigungsfrist, die im Dokument nicht steht. Das hängt oft mit [Kontextverlust](./Kontextverlust.md) zusammen.

Du merkst es an Details, die du nicht nachschlagen kannst. Quellen ohne Link oder mit einem Link, der ins Leere führt. Zahlen, die auffällig glatt sind. Aussagen, die auf Nachfrage plötzlich anders lauten. Wenn du bei einem Punkt stutzt, frag nach: „Woher stammt diese Angabe?“ Ein Modell, das dann umschwenkt, hatte keine Quelle.

Vorbeugen kannst du je nach Art. Gegen erfundene Fakten hilft, dem Modell Material zu geben, etwa über die [Websuche](./Websuche.md) oder angehängte Dateien, und ein [Grounding](./Grounding.md) mit Quellenangaben zu verlangen. Gegen Abweichungen vom Material hilft, die Aufgabe kleiner zu machen und die Vorgabe „Nur aus dem Dokument, sonst sag, dass es fehlt“ mitzugeben.

Das Ergebnis prüfst du trotzdem, jedes Mal nach derselben Routine. Quellen öffnest du und schaust, ob sie das Gesagte wirklich enthalten. Zahlen und Namen schlägst du nach, im Original oder im Fachsystem. Bei Antworten aus Dokumenten öffnest du die Stelle: In Microsoft Copilot wählst du dazu den Verweis in der Antwort aus. Und was Folgen hat, etwa ein Grenzwert im Prüfbericht oder eine Frist im Vertrag, lässt du von der fachlich zuständigen Person freigeben, bevor es weitergeht.

_Typischer Irrtum:_ Viele halten eine Halluzination für einen seltenen Ausrutscher. Sie ist aber die normale Arbeitsweise des Modells, die nur manchmal sichtbar daneben liegt.

_Im Alltag:_

> „Copilot hat mir drei Studien zur Fluktuation in der Pflege genannt, mit Autoren und Jahr. Die nehme ich in die Präsentation.“
>
> „Hast du eine davon geöffnet? Ohne Websuche kann das eine Halluzination sein. Frag nochmal mit eingeschalteter Websuche und prüf mindestens zwei der Quellen, bevor sie auf eine Folie kommen.“
