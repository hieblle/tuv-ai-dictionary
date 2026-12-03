---
description: Ein fertiges Modell mit eigenen Beispielen nachtrainieren, damit es einen bestimmten Stil oder ein Format beherrscht
english: Fine-tuning
aliases: [Feinabstimmung, Nachtraining, Copilot Tuning]
---

Fine-Tuning heißt, ein fertiges Sprachmodell mit eigenen Beispielen nachzutrainieren. Das [Modell](./Modell.md) wird dabei tatsächlich verändert, nicht nur mit Kontext versorgt. Es ist eine zweite, kleinere Runde [Training](./Training.md) auf Basis eines bestehenden Modells.

Für den Arbeitsalltag ist Fine-Tuning selten die richtige Wahl. Es braucht viele sauber aufbereitete Beispiele, Fachleute, Rechenzeit und ein Modell, das jemand betreiben und warten muss. Ändert sich etwas, muss neu trainiert werden. In den meisten Fällen, in denen jemand „die KI auf unsere Organisation trainieren“ möchte, ist [RAG](./RAG.md) gemeint: Dokumente ablegen, pro Frage die passenden Stellen heraussuchen. Das ist günstiger, sofort aktuell und lässt sich prüfen.

Die beiden Ansätze lösen unterschiedliche Probleme. RAG bringt Wissen ins Spiel: Was steht in unserer Verfahrensanweisung, welche Ausgabe der Norm gilt. Fine-Tuning bringt Verhalten bei: Wie formulieren wir, in welchem Format, mit welchem Tonfall. Ein Modell, das per Fine-Tuning gelernt hat, Prüffeststellungen immer im gleichen Schema zu schreiben, macht das zuverlässig, weiß aber trotzdem nichts über die Prüfung von gestern.

| Ziel                                      | Geeignetes Mittel                                                       |
| ----------------------------------------- | ----------------------------------------------------------------------- |
| Aktuelles Wissen der Organisation nutzen  | RAG oder eine angehängte Datei                                          |
| Festen Stil oder festes Format erzwingen  | Fine-Tuning, oft reicht aber eine [Prompt-Vorlage](./Prompt-Vorlage.md) |
| Fachsprache einer Nische beherrschen      | Fine-Tuning                                                             |
| Einzelne Aufgabe schnell lösen            | Prompt mit Beispielen ([Few-Shot Prompting](./Few-Shot Prompting.md))   |

In Microsoft Copilot machst du selbst kein Fine-Tuning. Stand Dezember 2026 beschreibt Microsoft eine Funktion namens Copilot Tuning als frühe Vorschau (Early Access Preview) für einen begrenzten Kundenkreis. Damit stimmt eine Organisation aufgabenspezifische Agenten auf ihre eigenen Dokumente ab, zum Beispiel für das Schreiben von Dokumenten im Hausstil, ausgehend von Vorlagen im [Agent Builder](./Agent Builder.md). Ob deine Organisation teilnimmt, entscheidet die IT, und die Funktionen können sich noch ändern. Entwickler können außerdem Modelle in Microsoft Foundry nachtrainieren. Das ist ein Softwareprojekt, keine Büroaufgabe.

Bevor jemand über eines von beiden nachdenkt, lohnt der Blick auf einfachere Mittel. Eine Prompt-Vorlage mit zwei, drei Beispielen oder ein [Agent](./Agent.md) mit klaren Anweisungen und dem richtigen Wissen deckt den Stilwunsch meist ab.

_Typischer Irrtum:_ „Wir müssen das Modell mit unseren Daten trainieren, damit es uns kennt.“ Meist nicht. Was das Modell kennen soll, gibst du ihm als Kontext mit, als angehängte Datei oder über RAG. Fine-Tuning ändert, wie das Modell schreibt, nicht, was es über euch weiß.

_Im Alltag:_

> „Der Dienstleister bietet an, ein Modell auf unsere Prüfberichte zu fine-tunen.“
>
> „Frag nach, was er genau meint. Für Berichte, die jede Woche dazukommen, ist RAG sinnvoller, etwa ein Agent mit den Berichten als Wissen. Über Fine-Tuning reden wir erst, wenn wir einen festen Stil in großer Stückzahl brauchen.“
