---
description: Die Einteilung von Informationen in Stufen wie öffentlich, intern, vertraulich und streng vertraulich; regelt, was in welches Werkzeug darf
english: Data classification
aliases: [Vertraulichkeitsstufen, Sensitivity Labels, Vertraulichkeitsbezeichnungen]
---

Datenklassifizierung ist die Einteilung von Informationen in Schutzstufen. Üblich sind vier: öffentlich, intern, vertraulich und streng vertraulich. Die Stufe sagt, wer eine Information sehen darf und wie sorgfältig sie behandelt werden muss. Für die Arbeit mit KI beantwortet sie die wichtigste Alltagsfrage: Darf das in dieses Werkzeug?

Die Stufen lassen sich so lesen. Öffentlich ist alles, was ohnehin auf der Website steht: Produktbeschreibungen, Pressemitteilungen, Stellenanzeigen. Intern sind Informationen, die im Unternehmen bleiben sollen, aber keinen großen Schaden anrichten, wenn sie bekannt werden, etwa Protokolle von Teamsitzungen oder Vorlagen. Vertraulich sind Dinge, die Schaden anrichten können: Kalkulationen, Verträge, Kundenlisten, [personenbezogene Daten](./Personenbezogene Daten.md) von Mitarbeitenden und Kunden. Streng vertraulich sind Geschäftsgeheimnisse, Übernahmepläne, Gesundheitsdaten, Zugangsdaten und alles, dessen Bekanntwerden das Unternehmen ernsthaft trifft.

Eine Zuordnung zu Werkzeugen könnte so aussehen, wobei die genaue Regel in eurer [KI-Richtlinie](./KI-Richtlinie.md) steht: Öffentliches darf in jedes Werkzeug, auch ein Gratiskonto. Internes gehört nur in Werkzeuge mit [Business-Lizenz](./Business-Lizenz.md), etwa Microsoft 365 Copilot im Firmenkonto. Vertrauliches ebenfalls, aber nur so viel wie nötig und ohne unnötige Personendaten. Streng Vertrauliches bleibt in der Regel ganz draußen, oder es gibt eine ausdrückliche Freigabe für ein bestimmtes System. Fehlt eine solche Zuordnung, bleibt die [Vertraulichkeit](./Vertraulichkeit.md) dem Bauchgefühl überlassen, und das führt leicht zum [Datenabfluss](./Datenabfluss.md).

Technisch umsetzen lässt sich das in Microsoft 365 mit Vertraulichkeitsbezeichnungen (Sensitivity Labels). Eine Datei oder Mail trägt dann sichtbar die Stufe, etwa „Vertraulich“, und das Label kann Verschlüsselung und Zugriffsbeschränkungen auslösen. Copilot berücksichtigt diese Labels: Er zeigt nur Inhalte, auf die du ohnehin Zugriff hast, und Antworten aus einer als vertraulich markierten Datei erben in der Regel dieses Label. Das ersetzt nicht das Nachdenken, nimmt dir aber einen Teil der Prüfung ab.

Für den Alltag reichen drei Faustregeln. Erstens: Wenn du eine Information nicht an einen externen Dienstleister ohne Vertrag mailen würdest, gehört sie in kein Gratiskonto. Zweitens: Im Zweifel eine Stufe strenger. Drittens: Nur das mitgeben, was die Aufgabe braucht. Für eine Formulierungshilfe muss Copilot den Vertragswert nicht kennen.

_Typischer Irrtum:_ „Ohne Label ist ein Dokument nicht vertraulich.“ Das Label macht die Stufe sichtbar, aber der Inhalt bestimmt sie. Eine unmarkierte Gehaltsliste bleibt vertraulich.

_Im Alltag:_

> „Darf ich die Kundenliste in den Copilot laden, damit er die Ansprechpartner sortiert?“
>
> „Kundenliste ist vertraulich, also nur im Firmenkonto, und am besten nur die Spalten, die du wirklich brauchst. In ein privates Konto auf keinen Fall.“
