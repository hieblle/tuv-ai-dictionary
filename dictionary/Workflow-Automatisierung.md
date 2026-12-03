---
description: KI als Schritt in einen festen Ablauf einbauen, etwa mit Power Automate oder einem Agent Flow in Copilot Studio
english: Workflow automation
aliases: [Automatisierung, Power Automate, Agent Flow, Flow]
---

Workflow-Automatisierung heißt, KI in einen festen Ablauf einzubauen, der ohne dein Zutun startet und durchläuft. In der Microsoft-Welt sind die Werkzeuge dafür Power Automate und die Flows in Copilot Studio.

Ein Workflow hat drei Bausteine. Der Auslöser (Trigger) ist das Ereignis, das ihn startet: eine neue Mail, ein abgeschicktes Formular, eine Datei, die in einem Ordner landet, jeden Montag um acht, oder der Aufruf durch einen Agenten. Dann folgen Aktionen, die nacheinander ausgeführt werden. Eine davon kann ein KI-Schritt sein, etwa „ordne die Anfrage einer Kategorie zu“. Am Ende steht die Ausgabe: ein Eintrag in einer Liste, eine Nachricht in Teams, eine Mail.

Ein Beispiel: Jede Zertifizierungsanfrage, die über ein Formular eingeht, löst den Workflow aus. Der KI-Schritt liest Unternehmen, Norm und Zahl der Standorte aus. Eine Regel prüft, ob alle Pflichtfelder ausgefüllt sind, eine weitere berechnet die Audittage aus einer Tabelle. Dann bekommt die leitende Auditorin eine Genehmigungsanfrage. Nur das Auslesen ist KI, der Rest sind Regeln.

Wo du das baust (Stand Dezember 2026): Power Automate ist das allgemeine Automatisierungswerkzeug mit einem großen Katalog an Connectors. In Copilot Studio heißt dieselbe Art von Automatisierung Agent Flow, und ein Agent kann ihn als Werkzeug aufrufen. Die neuere Copilot-Studio-Oberfläche bringt zusätzlich Workflows auf einer überarbeiteten Arbeitsfläche. Die Idee ist bei allen dreien dieselbe. Lizenz und Abrechnung unterscheiden sich, frag also deinen Admin, bevor du dich entscheidest.

Der Unterschied zum [Agenten](./Agent.md) liegt in der Planung. Ein Workflow hat eine feste Abfolge, die ein Mensch vorher gebaut hat, und die KI entscheidet nur innerhalb ihres einen Schritts. Ein Agent plant die Abfolge selbst. Workflows sind deshalb berechenbarer und leichter zu prüfen. Eine Faustregel: Wenn jemand die Regel aufschreiben kann, gehört sie in einen Flow, nicht in einen Prompt. Beides lässt sich gut kombinieren: Der Agent versteht die Anfrage, der Flow ist der Motor dahinter. Mehr unter [Agent Builder](./Agent Builder.md).

Der KI-Schritt braucht sorgfältiges [Prompt Engineering](./Prompt Engineering.md): Sein fester Prompt muss für alle Eingaben funktionieren. Teste ihn mit zehn echten Beispielen, bevor der Workflow live geht, und bau einen Prüfschritt ein, wenn die Ausgabe Folgen hat.

_Typischer Irrtum:_ Ein Workflow mit KI-Schritt ist kein Agent, auch wenn Produkte das so nennen. Die Abfolge ist fest, die KI füllt nur eine Lücke darin.

_Im Alltag:_

> „Ich lade jeden Tag zwanzig Laborberichte in Copilot hoch und lasse die Messwerte auslesen. Geht das nicht automatisch?“
>
> „Bau dafür einen Flow. Auslöser ist die neue Datei im Ordner, der KI-Schritt liest die Werte aus, die Ausgabe geht in eine Liste. Dann musst du nur noch kontrollieren.“
