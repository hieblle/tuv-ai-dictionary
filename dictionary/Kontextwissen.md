---
description: Alles, was die KI für deine Anfrage bekommt, etwa Text, angehängte Dateien, Arbeitsinhalte oder Suchergebnisse
english: Contextual knowledge
aliases: [Kontextuelles Wissen]
---

Kontextwissen ist alles, was ein Sprachmodell im Moment deiner Anfrage bekommt: ein eingefügter Text, eine angehängte Datei, ein Suchergebnis oder eine Mail, die Copilot aus deinem Postfach holt. Das Modell liest diese Inhalte beim Antworten und stützt seine Antwort darauf.

Der Unterschied zum [Trainingswissen](./Trainingswissen.md) ist wichtig. Trainingswissen steckt fest im Modell und ist weder aktuell noch auf deine Organisation bezogen. Kontextwissen kommt frisch dazu, es ist genau so aktuell wie das Material. Deshalb ist es in der Regel zuverlässiger: Das Modell muss nicht raten, was in eurem Angebot steht, es hat den Text vor sich.

Der Kontext landet im [Kontextfenster](./Kontextfenster.md), dem Arbeitsspeicher der Unterhaltung. Bei einem neuen Chat ist das Fenster wieder leer.

In Microsoft Copilot Chat bringst du Kontext auf drei Wegen selbst mit. Du fügst Text in den Prompt ein. Du hängst eine Datei an, über das Plus im Eingabefeld oder indem du sie hineinziehst. Oder du tippst einen Schrägstrich (/) und wählst eine Datei aus, auf die du Zugriff hast, ohne sie noch einmal hochzuladen. In Apps wie Outlook, Teams oder Word kann Copilot außerdem mit dem Inhalt arbeiten, den du gerade geöffnet hast. Die einfachste Regel lautet: erst Material geben, dann fragen. Statt „Fasse unser Prüfverfahren zusammen“ hängst du die Verfahrensanweisung an und schreibst dann die Frage.

Mit einer Lizenz Microsoft 365 Copilot (Premium) nimmt dir Copilot einen Teil dieser Arbeit ab. Ist die Schaltfläche Work IQ im Chat eingeschaltet, durchsucht er Mails, Dateien, Chats und Besprechungen, auf die du Zugriff hast, und über den Schrägstrich kannst du auch auf eine Person oder eine Besprechung verweisen. Dieser automatische Weg ist eine Form von [RAG](./RAG.md). Eine weitere Quelle ist die [Websuche](./Websuche.md) für öffentliche, aktuelle Informationen. Brauchst du dieselben Dateien immer wieder, hält ein Copilot-Notebook sie als Referenzen zusammen.

Dass Kontext fehlt, merkst du daran, dass die Antwort vage bleibt, Details erfindet oder dem widerspricht, was du weißt. Dann prüfst du, ob das Material wirklich im Chat ist.

_Typischer Irrtum:_ „Copilot hat doch Zugriff auf alles in der Organisation.“ Nein, er sieht nur, was du angehängt oder genannt hast, und was er mit deinen Berechtigungen und deiner Lizenz für diese eine Anfrage holen darf.

_Im Alltag:_

> „Kann ich Copilot einfach fragen, was in unserem neuen Rahmenvertrag steht?“
>
> „Häng ihn an oder tipp einen Schrägstrich und wähl die Datei aus. Ohne Kontextwissen kennt das Modell den Vertrag nicht und fängt an zu raten.“
>
> „Meine Kollegin hängt nie etwas an.“
>
> „Sie hat die Premium-Lizenz und Work IQ eingeschaltet, da findet Copilot die Datei in SharePoint selbst. Kontrollier in beiden Fällen, ob er die richtige Version erwischt hat.“
