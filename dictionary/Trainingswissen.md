---
description: Was ein Sprachmodell aus seinem Training „auswendig“ weiß, ohne dass du ihm im Chat etwas mitgibst
english: Parametric knowledge
aliases: [Parametrisches Wissen]
---

Trainingswissen ist alles, was ein Sprachmodell aus seinem Training mitbringt, bevor du im Chat ein einziges Wort geschrieben hast. Es steckt fest im [Modell](./Modell.md), ähnlich wie das, was du aus der Schule noch im Kopf hast.

Das Modell hat dieses Wissen beim [Training](./Training.md) aus sehr großen Textmengen aufgenommen. Deshalb kann Microsoft Copilot dir erklären, wie eine Bilanz aufgebaut ist, wie man eine höfliche Absage formuliert oder was ein Audit eines Managementsystems grundsätzlich ist. Es ist breit, aber es hat zwei Lücken: Es endet an einem bestimmten Datum, dem [Knowledge Cutoff](./Knowledge Cutoff.md), und es weiß nichts über deine Organisation. Eure Preisliste, eure Prüfcheckliste, der Name eurer Abteilungsleiterin, nichts davon ist im Modell.

Du merkst die Grenzen daran, dass Antworten allgemein bleiben oder veraltet wirken. Fragst du nach der aktuellen Ausgabe einer Norm oder nach dem Ansprechpartner bei einem Kunden, bekommst du entweder eine ausweichende Antwort oder eine erfundene, eine sogenannte [Halluzination](./Halluzination.md). Das Modell füllt Lücken gern mit plausibel klingendem Text. Wenn dir eine Antwort zu glatt vorkommt, frag nach, woher die Information stammt, oder gib das passende Material selbst mit.

Der Gegenspieler ist [Kontextwissen](./Kontextwissen.md): alles, was das Modell im Moment deiner Anfrage bekommt, etwa eine angehängte Datei, ein Suchergebnis oder eine Mail. Als Faustregel gilt: Für allgemeine Fragen reicht Trainingswissen, für alles Aktuelle und alles, was deine Organisation betrifft, brauchst du Kontext. Copilot holt diesen Kontext auf zwei Wegen dazu. Die Websuche bringt aktuelle Seiten. Und mit einer Lizenz Microsoft 365 Copilot (Premium) greift Copilot über die Schaltfläche Work IQ im Chat auf deine Mails, Dateien und Besprechungen zu. Ist beides aus und nichts angehängt, antwortet Copilot allein aus dem Trainingswissen, wie ein Lehrbuch von vorgestern.

_Typischer Irrtum:_ Viele glauben, das Modell lerne aus ihren Chats dazu und kenne beim nächsten Mal die Organisation. Das stimmt nicht. Das Trainingswissen bleibt nach dem Training unverändert, und Microsoft sagt zu, die Modelle nicht mit deinen Eingaben und Antworten zu trainieren. Was Copilot sich zwischen zwei Chats über dich merkt, ist als Notiz gespeichert und wird als Kontext mitgegeben, siehe [Memory](./Memory.md).

_Im Alltag:_

> „Ich hab Copilot gefragt, wie unser Reisekostenprozess läuft, und die Antwort war komplett allgemein.“
>
> „Klar, das ist nur Trainingswissen. Unsere Reisekostenrichtlinie kennt das Modell nicht, häng sie als Datei an, dann passt die Antwort.“
