---
description: Rückfrage eines Agenten vor einer kritischen Aktion wie Mail senden, Datei löschen oder Bestellung auslösen
english: Approval
aliases: [Approval, Permission, Bestätigung, Genehmigung]
---

Eine Freigabe ist der Moment, in dem ein [Agent](./Agent.md) vor einer kritischen Aktion anhält und dich fragt: „Soll ich diese Mail jetzt senden?“ Erst nach deinem Ja macht er weiter.

Kritisch sind Aktionen, die sich nicht leicht rückgängig machen lassen oder nach außen wirken. Eine Mail an einen Kunden, das Löschen einer Datei, eine Bestellung, eine Terminabsage, eine Änderung im Personalsystem. Eine Suche in SharePoint oder das Lesen einer Datei braucht keine Freigabe, weil nichts passiert, wenn das Ergebnis unbrauchbar ist.

In den Microsoft-Produkten begegnet dir die Freigabe in drei Formen (Stand Dezember 2026). Copilot Cowork hält vor heiklen Aktionen an und zeigt eine Schaltfläche, die nach der Aktion benannt ist, etwa „Senden“ oder „Posten“, bei riskanteren mit einer Risikoanzeige. Über ein Menü daneben kannst du die Rückfrage für ähnliche Aktionen künftig überspringen. In Copilot Studio entscheidet, wer den Agenten baut, pro Werkzeug: Mit der Einstellung „Ask the end user before running“ („Endbenutzer vor der Ausführung fragen“) wartet der Agent auf eine Bestätigung. Sie ist standardmäßig aus, schalte sie also für alles ein, was Daten ändert oder etwas verschickt. Und in Agent Flows gibt es Genehmigungsschritte: Der Flow pausiert, eine benannte Person bekommt die Anfrage und entscheidet, erst dann läuft er weiter. Das ist die Form für Entscheidungen, die jemand anderem gehören als dem Nutzer, etwa wenn die leitende Auditorin einen Bericht freigibt. Welche Aktionen eine Freigabe brauchen und welche ganz gesperrt sind, gehört zu den [Guardrails](./Guardrails.md) eines Agenten und ist der praktische Hebel für den [Autonomiegrad](./Autonomiegrad.md).

Die Rückfrage ist kein Mangel, sondern ein Sicherheitsnetz. Ein Agent arbeitet mehrere Schritte hintereinander und kann sich in einem davon irren: falscher Empfänger, falsche Datei, falsche Menge. Ohne Freigabe geht der Fehler raus. Mit Freigabe siehst du ihn vorher. Es ist dieselbe Logik wie beim Prinzip [Human-in-the-Loop](./Human-in-the-Loop.md): Die KI bereitet vor, der Mensch verantwortet.

Die Freigabe verliert ihren Wert, wenn du sie blind erteilst. Wer bei jeder Rückfrage sofort auf „Ja“ klickt, hat faktisch einen Agenten ohne Kontrolle. Lies, was der Agent vorhat, besonders bei Empfängern, Beträgen und Dateinamen. Wenn die Rückfragen zu häufig werden, ist das ein Hinweis, die Aufgabe kleiner zu schneiden oder unkritische Aktionen freizugeben, nicht alle.

_Typischer Irrtum:_ Dass ein Agent fragt, heißt nicht, dass er unsicher oder schlecht ist. Es heißt, dass jemand diese Aktion als folgenreich eingestuft hat.

_Im Alltag:_

> „Der Agent fragt mich bei jeder Mail, ob er sie senden darf. Kann man das nicht abschalten?“
>
> „Kannst du, aber ich würde es lassen. Letzte Woche hätte er eine Preisliste an den falschen Kunden geschickt, und die Freigabe hat das aufgefangen.“
