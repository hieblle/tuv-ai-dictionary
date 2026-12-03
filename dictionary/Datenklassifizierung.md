---
description: Die Einteilung von Informationen in Stufen wie öffentlich, intern, vertraulich und streng vertraulich; regelt den Umgang mit KI-Werkzeugen
english: Data classification
aliases: [Vertraulichkeitsstufen, Sensitivity Labels, Vertraulichkeitsbezeichnungen]
---

Datenklassifizierung ist die Einteilung von Informationen in Schutzstufen. Üblich sind vier: öffentlich, intern, vertraulich und streng vertraulich. Die Stufe sagt, wer eine Information sehen darf und wie sorgfältig sie behandelt werden muss. Für KI beantwortet sie eine Alltagsfrage: Darf ich das hier verwenden?

Die Stufen lassen sich so lesen. Öffentlich ist, was ohnehin auf der Website steht: Leistungsbeschreibungen, Pressemitteilungen, Stellenanzeigen. Intern sind Informationen, die im Haus bleiben sollen, aber wenig Schaden anrichten, wenn sie bekannt werden, etwa Teamprotokolle oder Vorlagen. Vertraulich sind Dinge, die Schaden anrichten können: Kalkulationen, Verträge, Kundenlisten, Prüf- und Auditberichte, [personenbezogene Daten](./Personenbezogene Daten.md). Streng vertraulich sind Geschäftsgeheimnisse, Gesundheitsdaten, Zugangsdaten und alles, dessen Bekanntwerden die Organisation oder einen Kunden ernsthaft trifft.

Die Stufe entscheidet nicht, welchen Assistenten du nimmst. Im Arbeitsalltag ist das Microsoft Copilot mit deinem Arbeitskonto. Sie entscheidet, wie viel Sorgfalt nötig ist, und die verbindliche Regel steht in eurer [KI-Richtlinie](./KI-Richtlinie.md). Eine mögliche Zuordnung: Öffentliches und Internes ist in Copilot in Ordnung. Vertrauliches ebenfalls, aber nur so viel, wie die Aufgabe braucht. Kundendaten unter einer Geheimhaltungsvereinbarung brauchen ein Ja der IT, bevor sie in einen Agenten kommen. Streng Vertrauliches bleibt in der Regel draußen, außer es ist ausdrücklich freigegeben. Fehlt eine solche Zuordnung, bleibt die [Vertraulichkeit](./Vertraulichkeit.md) dem Bauchgefühl überlassen, und das führt leicht zum [Datenabfluss](./Datenabfluss.md).

In Microsoft 365 werden die Stufen über Vertraulichkeitsbezeichnungen (Sensitivity Labels) sichtbar. Eine Datei oder Mail trägt ihre Stufe, etwa „Vertraulich“, und das Label kann Verschlüsselung auslösen. Copilot arbeitet mit diesen Labels (Stand Dezember 2026). Copilot Chat zeigt das Label der Dateien, die er zitiert, und die Antwort trägt das ranghöchste Label ihrer Quellen. Lässt du Copilot in Word, PowerPoint oder Outlook etwas aus einer gelabelten Datei entwerfen, erbt der neue Inhalt dieses Label. Verschlüsselt ein Label eine Datei, kann Copilot den Inhalt nur nutzen, wenn du daraus kopieren darfst. Auch Agenten zeigen die Labels ihrer SharePoint-Quellen. Beim Hochladen ist es anders: Copilot Studio unterstützt keine Dateien, die durch ein Label verschlüsselt oder mit einem Passwort geschützt sind.

Zwei Faustregeln: Im Zweifel eine Stufe strenger, und nur das mitgeben, was die Aufgabe braucht.

_Typischer Irrtum:_ „Ohne Label ist ein Dokument nicht vertraulich.“ Das Label macht die Stufe sichtbar, aber der Inhalt bestimmt sie. Eine unmarkierte Gehaltsliste bleibt vertraulich.

_Im Alltag:_

> „Darf ich Copilot die Kundenliste geben, damit er die Ansprechpartner sortiert?“
>
> „Die Kundenliste ist vertraulich, also nur in Copilot mit deinem Arbeitskonto, und nur die Spalten, die du brauchst. Wenn du sie in einen Agenten geben willst, den andere nutzen, frag vorher die IT.“
