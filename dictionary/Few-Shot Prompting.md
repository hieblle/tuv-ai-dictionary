---
description: Der KI ein oder zwei Musterbeispiele im Prompt zeigen, damit sie Stil und Form trifft
aliases: [Beispiele geben, Few-Shot, Zero-Shot, One-Shot]
---

Few-Shot Prompting heißt, der KI im [Prompt](./Prompt.md) ein oder zwei fertige Muster zu zeigen, statt lange zu beschreiben, was du willst. Der Name kommt daher, dass das Modell schon nach wenigen Beispielen („few shots“) versteht, wohin es gehen soll. Gibst du gar kein Beispiel, heißt das Zero-Shot, bei genau einem Beispiel One-Shot. Ein Beispiel, das dir wirklich gefällt, sagt mehr als drei Absätze Erklärung.

Der Grund liegt darin, wie ein [Sprachmodell](./Sprachmodell.md) arbeitet. Es setzt Muster fort. Zeigst du ihm zwei Feststellungen aus früheren Auditberichten in eurem Hausstil und gibst ihm dann die Notizen für eine dritte, schreibt es die dritte Feststellung im selben Stil. Länge, Satzbau, Anrede, Fachbegriffe, alles wird aus den Beispielen übernommen. Beschreibungen wie „locker, aber professionell“ sind dagegen dehnbar. Jeder versteht darunter etwas anderes, das Modell auch.

So sieht das in der Praxis aus. Du willst, dass Copilot ein Besprechungsprotokoll in eurem Format schreibt. Statt das Format zu erklären, fügst du ein gutes altes Protokoll ein oder verweist auf die Datei und schreibst: „Hier ist ein Protokoll, wie wir es machen. Erstelle aus dem folgenden Transkript ein Protokoll im selben Aufbau.“ Oder im Vertrieb: zwei gelungene Nachfassmails einfügen, dann die Kundendaten für die dritte. Dasselbe funktioniert in den Anweisungen eines Agenten. Eine Musterantwort zeigt das Format dort klarer als eine Beschreibung.

Ein paar Regeln helfen. Nimm Beispiele, die gut sind, denn Fehler werden mitkopiert. Kennzeichne klar, was Beispiel ist und was Aufgabe, etwa mit „Beispiel 1:“ und „Jetzt deine Aufgabe:“. Ein bis drei Beispiele reichen meistens. Mehr füllt das [Kontextfenster](./Kontextfenster.md), ohne viel zu verbessern. Und achte darauf, was in den Beispielen steht: Echte Kundennamen oder [personenbezogene Daten](./Personenbezogene Daten.md) können im neuen Text landen. Ersetze sie durch Platzhalter, außer die Aufgabe braucht sie und die Regeln deiner Organisation erlauben es.

Beispiele und [Ausgabeformat](./Ausgabeformat.md) ergänzen sich. Das Format sagt, was herauskommen soll, das Beispiel zeigt es. Wer beides kombiniert, bekommt Ergebnisse, die kaum Nacharbeit brauchen.

_Typischer Irrtum:_ Viele versuchen, ihren Stil in Worten zu beschreiben, und sind enttäuscht, dass die KI ihn nicht trifft. Ein eingefügter Mustertext löst das meist beim ersten Versuch.

_Im Alltag:_

> „Ich hab Copilot fünfmal erklärt, wie unsere Kursbeschreibungen klingen sollen. Er trifft es einfach nicht.“
>
> „Hör auf zu erklären und gib ihm Beispiele. Kopier zwei von unseren besten Beschreibungen rein und sag: So soll es klingen, jetzt mach das für das neue Seminar. Das funktioniert fast immer.“
