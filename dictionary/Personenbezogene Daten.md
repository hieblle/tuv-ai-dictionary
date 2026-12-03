---
description: Alle Angaben, die sich einer bestimmten Person zuordnen lassen, auch indirekt, und deshalb besonders geschützt sind
english: Personal data
---

Personenbezogene Daten sind alle Informationen, die sich auf eine bestimmte oder bestimmbare Person beziehen. Das ist der zentrale Begriff der Datenschutz-Grundverordnung, und er ist weiter gefasst, als viele annehmen.

Offensichtlich dazu gehören Name, Adresse, Geburtsdatum, Telefonnummer und Personalnummer. Oft unterschätzt werden die indirekten Fälle. Eine E-Mail enthält Absender, Empfänger und meist Namen im Text. Ein Besprechungsprotokoll nennt, wer was gesagt hat. Ein Auditbericht nennt die Personen, die befragt wurden. Eine Kundennummer ist personenbezogen, weil deine Organisation sie zuordnen kann. Selbst die Angabe „Prüfer am Standort Linz, seit März krank“ kann reichen, um jemanden zu erkennen.

Für KI heißt das: Fast jedes Dokument aus dem Alltag enthält personenbezogene Daten. Wer eine Mail in einen [Prompt](./Prompt.md) kopiert oder eine Datei in den Chat gibt, verarbeitet sie. Microsoft Copilot geht einen Schritt weiter. Mit deinem Arbeitskonto kann er die E-Mails, Chats und Dateien durchsuchen, auf die du Zugriff hast. Personenbezogene Daten sind also im Spiel, auch wenn du nichts einfügst. Ob eine Nutzung zulässig ist, hängt vom Zweck ab und von den Regeln deiner Organisation. Mehr dazu unter [DSGVO und KI](./DSGVO und KI.md).

Eine einfache Schutzmaßnahme: Lass weg, was die Aufgabe nicht braucht. Ersetze Namen durch „Kunde A“ oder „Mitarbeiterin X“, streiche Kontaktdaten, Personalnummern und Geburtsdaten. Für eine Antwort auf eine Beschwerde muss Copilot nicht wissen, wer sich beschwert hat, nur worum es geht. Bei Protokollen kannst du Sprecher durch Rollen ersetzen. Hat nur eine Person die beschriebene Rolle, erkennt trotzdem jeder, wer gemeint ist. Dann hilft nur Weglassen.

Dieselbe Sorgfalt gilt, wenn du einen [Agenten](./Agent.md) baust. Prüfe, welche Dateien du ihm als Wissen gibst. Ein Ordner mit Teilnehmerlisten oder Prüfberichten enthält schnell mehr Namen, als der Agent braucht.

Eine besondere Stufe sind sensible Daten wie Gesundheit, Religion, Gewerkschaftsmitgliedschaft oder sexuelle Orientierung. Die bleiben in der Regel aus KI-Werkzeugen draußen, auch aus dem freigegebenen, außer die Nutzung wurde ausdrücklich freigegeben. Für alles, was über Menschen gespeichert ist, gilt außerdem die Regel der [Vertraulichkeit](./Vertraulichkeit.md). Im Zweifel fragst du vorher beim Datenschutz nach.

_Typischer Irrtum:_ Viele denken, ohne Namen sei ein Text anonym. Bestimmbar reicht aus. Wer die Person aus dem Zusammenhang erkennen kann, hat weiterhin personenbezogene Daten vor sich.

_Im Alltag:_

> „Ich lade das Protokoll vom Mitarbeitergespräch in Copilot, der soll die Punkte zusammenfassen.“
>
> „Das ist ein Gespräch über eine konkrete Person, also personenbezogen und noch dazu heikel. Nimm vorher den Namen raus und lass alles weg, was Gesundheit oder Privates betrifft. Oder frag, ob wir das für HR überhaupt freigegeben haben.“
