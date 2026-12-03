---
description: Die Einheit, in der ein Sprachmodell liest und schreibt, etwa ein Wortteil; bestimmt Kosten, Tempo und Grenzen
english: Token
---

Ein Token ist die kleinste Einheit, in der ein [Sprachmodell](./Sprachmodell.md) Text liest und schreibt. Ein Token ist meist ein Wortteil, manchmal ein ganzes kurzes Wort, manchmal nur ein Satzzeichen.

Ein Beispiel macht das greifbar. Der Satz „Die Rechnung ist überfällig.“ hat vier Wörter. Für das Modell sind es etwa sechs Tokens: „Die“, „Rechnung“, „ist“, „über“, „fällig“ und der Punkt. Häufige Wörter wie „und“ oder „the“ sind ein Token. Seltene oder lange Wörter wie „Lieferantenbewertung“ werden in mehrere Teile zerlegt. Als Faustregel gilt: Ein englisches Wort ist etwas mehr als ein Token, ein deutsches etwa anderthalb bis zwei. Deutsch braucht mehr, weil die Wörter länger sind und die Modelle mit mehr englischem Text trainiert wurden.

Tokens bestimmen drei Dinge im Alltag. Erstens die Grenze dessen, was das Modell auf einmal verarbeiten kann. Das [Kontextfenster](./Kontextfenster.md) wird in Tokens gemessen, und ein langer Prüfbericht mit allen Anhängen kann an diese Grenze stoßen. Zweitens die Geschwindigkeit, denn das Modell erzeugt Token für Token, und eine lange Antwort dauert entsprechend länger. Drittens die Kosten. Im Copilot-Chat siehst du keine Tokenzahl. In Copilot Studio werden Tokens sichtbar: Stand Dezember 2026 werden Prompt Tools und Agenten, die mit einem Reasoning-Modell laufen, in Copilot Credits pro 1.000 Tokens abgerechnet. Ein Prompt, der bei jedem Lauf einen Bericht mit fünfzig Seiten liest, kostet spürbar mehr als einer, der nur den relevanten Abschnitt bekommt.

Du merkst Tokens meist erst, wenn etwas nicht mehr passt. Copilot erfasst in der Zusammenfassung nur den Anfang eines sehr langen Dokuments, beachtet die Mitte weniger oder vergisst den Anfang eines langen Chats. Dann hilft es, das Dokument zu teilen, nur die relevanten Seiten mitzugeben oder einen neuen Chat mit einer kurzen Zusammenfassung des alten zu beginnen.

Für das Schreiben von Prompts heißt das: Jedes Wort kostet Tokens, aber Knappheit ist kein Ziel an sich. Ein klarer Satz mehr, der ein Missverständnis verhindert, spart mehr, als er kostet.

_Typischer Irrtum:_ Ein Token ist nicht dasselbe wie ein Wort und auch nicht dasselbe wie ein Zeichen. Zählst du Wörter, liegst du bei deutschem Text deutlich zu niedrig.

_Im Alltag:_

> „Das Prompt Tool in unserem Agenten hat viel mehr Copilot Credits verbraucht als geplant. Es fasst doch nur Prüfberichte zusammen.“
>
> „Prompt Tools werden nach Tokens abgerechnet, und ein Bericht mit allen Anhängen hat schnell Zehntausende davon. Gib ihm nur den Abschnitt mit den Feststellungen, dann wird jeder Lauf günstiger und schneller.“
