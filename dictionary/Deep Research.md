---
description: Modus, in dem die KI mehrere Minuten lang recherchiert, viele Quellen liest und einen Bericht mit Belegen liefert
aliases: [Tiefenrecherche, Recherchemodus, Researcher]
---

Deep Research ist eine Arbeitsweise, bei der die KI nicht sofort antwortet, sondern erst recherchiert. Sie durchsucht das Web oder die Daten deiner Organisation, liest viele Quellen, vergleicht, sucht nach und schreibt am Ende einen längeren Bericht mit Quellenangaben. In Microsoft Copilot übernimmt das ein Agent namens Researcher.

Der Unterschied zur normalen [Websuche](./Websuche.md) ist die Tiefe. Eine normale Antwort mit Websuche stützt sich auf eine Handvoll Treffer und kommt in Sekunden. Researcher plant die Recherche, formuliert Teilfragen, stellt dir oft zuerst eine Rückfrage, merkt, was fehlt, und sucht weiter. Laut Microsoft dauern einfache Fragen unter fünf Minuten, komplexe zehn bis 45 Minuten. Das Ergebnis liest sich wie ein Dossier: Gliederung, Zahlen, Diagramme, Belege mit Links.

Du findest Researcher in der Copilot-App: über das Pluszeichen im Chatfeld und dann „Research a topic“, oder in der Liste der Agenten (Stand Dezember 2026). Du kannst festlegen, ob er das Web, deine Arbeitsdaten oder beides nutzen soll. Arbeitsdaten sind die Mails, Dateien, Meetings und Chats, auf die du Zugriff hast. Researcher braucht die bezahlte Copilot-Zusatzlizenz, und Microsoft begrenzt ihn auf 25 Anfragen pro Person und Monat. Eine schnelle Faktenfrage gehört in den normalen Chat.

Sinnvoll ist der Modus für Fragen, an denen du sonst einen halben Tag sitzen würdest: Was hat sich zwischen zwei Ausgaben einer Norm geändert, wie unterscheiden sich die Akkreditierungsanforderungen in drei Ländern, was weiß deine Organisation vor einem Audit schon über den Kunden.

Prüfen musst du trotzdem. Researcher liefert Belege, aber er kann eine Quelle falsch wiedergeben oder eine schwache Quelle wie eine starke behandeln. Öffne deshalb die drei wichtigsten Zahlen oder Aussagen und lies nach, ob das dort wirklich steht. Achte auch auf das Datum: Ein Bericht kann aktuell klingen und sich auf alte Seiten stützen. Mehr zum Umgang mit Belegen unter [Grounding](./Grounding.md).

Ist der Bericht lang, sagt dir aber nichts Neues, oder führen viele Quellen auf dieselbe Website zurück, dann grenze die Frage ein und schreib in den [Prompt](./Prompt.md), welche Arten von Quellen du willst, etwa Normungsorganisationen, Behörden oder Fachpresse.

_Typischer Irrtum:_ „Mit Quellen ist es jetzt verlässlich.“ Quellen machen den Bericht prüfbar, nicht automatisch richtig. Geprüft hast du erst, wenn du die Quelle gelesen hast.

_Im Alltag:_

> „Ich brauche bis Freitag einen Überblick, was die neue Ausgabe der Norm für unsere Prüfungen ändert.“
>
> „Gib das dem Researcher in Copilot, der liefert dir einen Bericht mit Links. Die zitierten Abschnitte würde ich dann in der Norm selbst nachlesen, Zusammenfassungen von Normen sind oft ungenau.“
