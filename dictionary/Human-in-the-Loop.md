---
description: Der Grundsatz, dass ein Mensch KI-Ergebnisse kontrolliert und die Verantwortung behält, bevor sie wirken
english: Human-in-the-loop
aliases: [Mensch prüft, Vier-Augen-Prinzip, HITL, Human in the Loop]
---

Human-in-the-Loop (HITL, oder einfach: Mensch prüft) heißt, dass ein Mensch das Ergebnis einer KI kontrolliert und dafür die Verantwortung übernimmt, bevor es wirkt. Die KI liefert einen Vorschlag, die Entscheidung bleibt bei dir. Das gilt für jedes KI-Ergebnis, nicht nur für Agenten: die Zusammenfassung aus dem Chat, den Mailentwurf, die Tabelle aus Excel. Es ist die wichtigste Absicherung gegen die Fehler, die ein [Sprachmodell](./Sprachmodell.md) macht.

Pflicht ist die Prüfung in vier Bereichen. In der Außenkommunikation, weil jede Mail, jedes Angebot und jeder Bericht im Namen der Organisation rausgeht. Im Personalbereich, weil es um Menschen geht und Entscheidungen über Bewerbungen oder Beurteilungen rechtlich besonders geschützt sind. Bei Zahlen und Messwerten, weil Sprachmodelle rechnen und zitieren können, aber beides nicht zuverlässig. Und bei allem mit rechtlicher oder sicherheitsrelevanter Wirkung, von der Vertragsklausel bis zum Prüfergebnis und zum Zertifikat. Was du hier ungeprüft weitergibst, verantwortest du trotzdem, siehe [Haftung](./Haftung.md).

Prüfen heißt nicht, alles noch einmal zu machen. Beim [Delegieren](./Delegieren.md) gibst du die Arbeit ab, nicht die Verantwortung. Die Kunst liegt darin, gezielt zu prüfen. Bei einer Zusammenfassung liest du die Stellen im Original nach, auf die es ankommt, also Beträge, Namen, Termine. Bei einer Tabelle rechnest du eine Zeile nach und vergleichst zwei Werte mit der Quelle. Bei Zitaten öffnest du die Quelle und schaust, ob das dort wirklich steht, denn eine [Halluzination](./Halluzination.md) sieht genauso überzeugend aus wie ein richtiges Ergebnis.

Die KI kann bei der Prüfung selbst helfen. Bitte Copilot, alle Zahlen und Namen in einem Entwurf aufzulisten, und prüfe dann diese Liste gegen das Original.

Je stärker ein Ablauf automatisiert ist, desto bewusster muss der Prüfschritt eingebaut sein. Im Chat bist du ohnehin dabei. In einem Agenten oder einem Flow muss dich jemand einplanen. In Copilot Studio ist das ein Werkzeug, das vor der Ausführung nachfragt, oder ein Human-in-the-Loop-Schritt in einem Agent Flow, der wartet, bis eine benannte Person entschieden hat, siehe [Freigabe](./Freigabe.md). Eine gute Grundregel beim Entwerfen eines Agenten: kein Schritt mit Außenwirkung ohne einen Menschen davor. Das Risiko ist nicht, dass die KI Fehler macht, sondern der [Automation Bias](./Automation Bias.md), der sich nach ein paar fehlerfreien Wochen einstellt und die Prüfung einschlafen lässt.

_Typischer Irrtum:_ Human-in-the-Loop heißt nicht, dass jemand kurz draufschaut und abnickt. Es heißt, dass die Person das Ergebnis so weit versteht, dass sie dafür einstehen kann.

_Im Alltag:_

> „Copilot hat die Zusammenfassung vom Lieferantenvertrag gemacht. Kann ich die so an die Geschäftsführung schicken?“
>
> „Prüf vorher die Zahlen und Fristen im Original. Human-in-the-Loop gilt auch, wenn die Zusammenfassung gut klingt.“
