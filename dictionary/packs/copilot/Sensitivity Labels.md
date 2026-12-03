---
description: Vertraulichkeitsbezeichnungen aus Microsoft Purview, die Copilot anzeigt, vererbt und beachtet und die begrenzen, was Agenten lesen
english: Sensitivity Labels
aliases: [Vertraulichkeitsbezeichnungen, Vertraulichkeitslabels, Microsoft Purview Information Protection, Azure Information Protection, AIP, MIP]
---

Sensitivity Labels (Vertraulichkeitsbezeichnungen) sind Markierungen wie „Öffentlich“, „Intern“ oder „Streng vertraulich“, die du an Dateien, E-Mails, Teams und SharePoint-Sites hängst. Sie kommen aus Microsoft Purview Information Protection. Ein Label kann nur kennzeichnen oder zusätzlich schützen: mit Wasserzeichen, Kopfzeile oder Verschlüsselung, die festlegt, wer den Inhalt öffnen, bearbeiten oder kopieren darf. Was [Vertraulichkeit](./Vertraulichkeit.md) im Umgang mit KI grundsätzlich bedeutet, erklärt der Hauptbegriff.

In [Microsoft Copilot](./Microsoft Copilot.md) wirken Labels an drei Stellen. Erstens bei der Verschlüsselung: Copilot kann einen geschützten Inhalt nur verarbeiten, wenn du selbst die Rechte „Anzeigen“ und „Extrahieren“ hast. Fehlt das Extrahieren-Recht, gibt Copilot nichts aus der Datei wieder. Zweitens bei der Anzeige: In Copilot Chat siehst du neben jeder zitierten Datei ihr Label, und die Antwort selbst trägt das strengste Label aller Quellen. Drittens bei der Vererbung: Erstellst du in Word, PowerPoint oder Outlook mit Copilot etwas aus einer gelabelten Datei, übernimmt das neue Dokument das Label samt Schutz.

Bei [Agenten](./Agent.md) entscheiden Labels, was als Wissen taugt. Im [Agent Builder in Copilot](./Agent Builder in Copilot.md) geben hochgeladene Dateien ihr strengstes Label an den Agenten weiter, und wer dafür das Extrahieren-Recht nicht hat, kann den Agenten nicht nutzen. In [Copilot Studio](./Copilot Studio.md) lassen sich Dateien, die durch ein Label verschlüsselt oder mit einem Passwort geschützt sind, Stand Dezember 2026 nicht als hochgeladenes [Knowledge](./Knowledge.md) verwenden. Die Falle dabei: So eine Datei kann trotzdem den Status „Ready“ zeigen und liefert dann einfach nie eine Antwort. Mit SharePoint als Quelle werden Labels pro Nutzer beachtet, verschlüsselte und passwortgeschützte Dateien liefern aber in der Regel ebenfalls nichts. Labels, die nur kennzeichnen, sind davon nicht betroffen. Wenn dein Agent ein Dokument ignoriert, prüf zuerst das Label, bevor du die Instructions umschreibst.

Ein Label allein nimmt eine Datei nicht aus Copilot heraus. Wenn deine Organisation will, dass „Streng vertraulich“ gar nicht erst als Quelle dient, braucht es eine Regel in [DLP](./DLP.md), die auf das Label reagiert. Labels liefern die Klassifizierung, DLP die Durchsetzung. Zusammen sind sie der dauerhafte Weg gegen [Oversharing](./Oversharing.md), weil der Schutz an der Datei hängt und nicht am Ablageort.

Als Nutzer gilt: Setz Labels bewusst. Und wenn in einer Copilot-Antwort ein Label „Vertraulich“ auftaucht, überleg kurz, bevor du sie in einen Chat mit vielen Leuten kopierst.

_Typischer Irrtum:_ Viele glauben, ein Label „Vertraulich“ verstecke die Datei vor Copilot. Ohne Verschlüsselung oder DLP-Regel ist sie weiterhin eine Quelle, nur eben markiert.

_Im Alltag:_

> „Copilot hat mir einen Entwurf aus der Vorstandsvorlage gebaut, und jetzt steht auf meinem Dokument ‚Streng vertraulich‘. Kann ich das entfernen?“
>
> „Das Label wurde vererbt, weil die Quelle so markiert ist. Lass es dran. Wenn dein Text nichts Vertrauliches mehr enthält, kannst du es herunterstufen, musst das aber unter Umständen begründen.“
