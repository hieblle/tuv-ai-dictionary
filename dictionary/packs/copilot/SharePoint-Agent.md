---
description: Agent, der aus einer SharePoint-Site oder Bibliothek antwortet; neu im Agent Builder gebaut, alte .agent-Dateien enden im März 2027
english: SharePoint Agent
aliases: [Agents in SharePoint, SharePoint Agents, Agent in SharePoint, .agent-Datei, Copilot in SharePoint]
---

Ein SharePoint-Agent ist ein [Agent](./Agent.md), der Fragen zu den Inhalten einer SharePoint-Site, einer Seite oder einer Dokumentbibliothek beantwortet. Microsoft spricht von „agents in SharePoint“. Der Agent antwortet nur aus den Quellen, die du ihm gegeben hast, mit Verweisen auf die Dateien. Das ist [Grounding](./Grounding.md) auf eine klar umrissene Quelle.

Wie diese Agenten gebaut werden, ändert sich gerade, Stand Dezember 2026. Bis Herbst 2026 entstand beim Erstellen eine `.agent`-Datei in der Bibliothek, und jede Site hatte einen vorgefertigten Agenten. Beides wird abgelöst.

Der vorgefertigte Site-Agent heißt jetzt Copilot in SharePoint. Mit einer Microsoft 365 Copilot-Lizenz öffnest du ihn auf einer Site und fragst nach den Inhalten dort. Für einfache Fragen zu einer Site brauchst du oft keinen eigenen Agenten.

Eigene Agenten entstehen jetzt im [Agent Builder in Copilot](./Agent Builder in Copilot.md). Du startest weiterhin in SharePoint: Bibliothek öffnen, „Copilot“ und dann „Create an agent“ wählen, oder vorher Dateien markieren. Der Agent Builder öffnet sich mit diesen Inhalten als [Knowledge](./Knowledge.md), und du ergänzt einen Namen und [Instructions](./Instructions.md). Laut Microsoft wird seit Mitte November 2026 keine `.agent`-Datei mehr gespeichert. Das Ergebnis ist ein [deklarativer Agent](./Deklarativer Agent.md), den du in der Copilot-App findest, bearbeitest und teilst.

Bestehende `.agent`-Dateien funktionieren bis Ende März 2027. Danach antworten sie nicht mehr. Microsoft stellt sie nicht automatisch um. Der Besitzer entscheidet für jede einzelne: stattdessen Copilot in SharePoint nutzen, den Agenten über die Schaltfläche „Upgrade to Microsoft 365 agent“ umstellen oder ihn in einen [Skill](./Skill.md) umwandeln, wenn er eine wiederkehrende Aufgabe erledigt, statt Fragen zu beantworten. Zwei Dinge ändern sich mit der Umstellung. Das Teilen folgt nicht mehr den Berechtigungen der Site. Du teilst den Agenten selbst, und die Nutzer brauchen weiterhin Zugriff auf die Dokumente dahinter. Und ein umgestellter Agent sitzt nicht mehr im Chatbereich der Site. Microsoft hat einen Webpart angekündigt, der Agenten auf einer Seite platziert.

Der Umfang bleibt gleich. Ein solcher Agent beantwortet Fragen. Soll er Tickets anlegen, E-Mails schicken oder von selbst starten, nimm [Copilot Studio](./Copilot Studio.md).

Ein Fehler, den du vermeiden solltest: ein Agent auf einer Bibliothek, in der alte und neue Fassungen eines Dokuments nebeneinander liegen. Schränke ihn auf den Ordner mit den gültigen Dokumenten ein.

_Typischer Irrtum:_ Ein SharePoint-Agent macht keine Inhalte sichtbar, die vorher geschützt waren. Er macht aber schlecht gepflegte Berechtigungen leichter auffindbar, siehe [Oversharing](./Oversharing.md).

_Im Alltag:_

> „Ich habe im Frühjahr einen Agenten auf unsere Projektbibliothek gebaut. Muss ich etwas tun?“
>
> „Ja, bis Ende März 2027. Öffne die .agent-Datei und stell sie um, oder prüf, ob Copilot in SharePoint die Fragen des Teams schon beantwortet. Danach teilst du den umgestellten Agenten wieder mit dem Team.“
