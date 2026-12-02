---
description: Arbeitsbereiche in KI-Assistenten, in denen Dateien, Anweisungen und Chats zu einem Thema zusammenliegen
english: Projects
aliases: [Projekt, Gems, Arbeitsbereich]
---

Projekte sind Arbeitsbereiche in einem [KI-Assistenten](./KI-Assistent.md), in denen alles zu einem Thema zusammenliegt: die Dateien, die die KI kennen soll, feste Anweisungen, wie sie arbeiten soll, und alle Chats dazu. Statt in jedem neuen Chat dieselben Dokumente hochzuladen und dieselben Regeln zu erklären, legst du sie einmal im Projekt ab, und jeder Chat darin kennt sie.

Die Funktion gibt es bei allen großen Anbietern unter verschiedenen Namen. ChatGPT und Claude nennen sie Projekte (Projects). Gemini hat Gems, die vor allem Anweisungen und einige Dateien aufnehmen. In Microsoft 365 Copilot heißt das Gegenstück Copilot Notebooks, dort sammelst du Dateien, Seiten und Chats zu einem Thema.

Drei Dinge werden gespeichert. Erstens Dateien, etwa Preislisten, Vorlagen, Richtlinien oder die letzten drei Protokolle eines Arbeitskreises. Sie werden zum [Kontextwissen](./Kontextwissen.md), auf das die KI in jedem Chat des Projekts zugreifen kann. Zweitens Anweisungen: ein Text wie „Wir sind der Einkauf eines Maschinenbauers in Oberösterreich, antworte knapp und per Du, Preise immer netto“. Das ist ein [Systemprompt](./Systemprompt.md), der nur in diesem Projekt gilt. Drittens die Chats selbst, sodass du eine Arbeit später wieder aufnehmen kannst. Bei ChatGPT kannst du zusätzlich festlegen, ob die KI im Projekt nur Erinnerungen aus diesem Projekt nutzt oder auch aus deinen übrigen Chats.

Wer Zugriff hat, hängt vom Anbieter und von der Lizenz ab. Ein Projekt gehört zunächst dir allein. In Teamlizenzen kannst du es teilen, dann sehen Kolleginnen dieselben Dateien und Anweisungen und führen eigene Chats darin. Das ist praktisch für ein Projektteam oder eine Abteilung, hat aber Folgen für die [Vertraulichkeit](./Vertraulichkeit.md): Jede Datei im geteilten Projekt ist für alle Mitglieder lesbar, auch über die KI. Personalunterlagen oder Vertragsentwürfe gehören deshalb nur in Projekte, deren Teilnehmerkreis dafür passt.

Die Abgrenzung zu zwei Nachbarn hilft. Ein Custom GPT, bei OpenAI im GPT Builder erstellt, ist ein veröffentlichter Assistent mit festem Verhalten: Du baust ihn einmal und gibst ihn weiter, andere chatten mit ihm, sehen seine Anweisungen und Dateien aber nicht. Ein Projekt ist dagegen dein eigener Arbeitsraum, in dem du Dateien und Anweisungen jederzeit änderst. Ein [Agent Builder](./Agent Builder.md) wie Copilot Studio geht noch weiter: Dort entsteht ein Agent, der auf Firmensysteme zugreift und Aufgaben selbst ausführt. Faustregel: Projekt für deine eigene Arbeit an einem Thema, Custom GPT für einen fertigen Helfer für viele, Agent Builder, wenn Systeme angebunden werden sollen.

_Typischer Irrtum:_ Ein Projekt ist kein Ordner für Chats, sondern ein Arbeitsbereich, in dem die abgelegten Dateien und Anweisungen in jedem Chat wirken.

_Im Alltag:_

> „Ich lade bei jeder Frage zur Lieferantenbewertung wieder unsere Bewertungsmatrix hoch. Das nervt.“
>
> „Mach ein Projekt dafür. Matrix und Richtlinie rein, als Anweisung ‚Bewerte immer nach unserer Matrix‘, und jeder neue Chat darin kennt beides.“
