---
description: Der einfache Agenten-Editor in Copilot Chat, Agent beschreiben, Wissen hinzufügen, testen und teilen, ohne Copilot Studio zu öffnen
english: Agent Builder in Copilot
aliases: [Agent Builder in Microsoft 365 Copilot, Microsoft Copilot Agent Builder, Copilot Studio Agent Builder, Agent-Generator, Copilot Studio lite, Microsoft 365 Copilot Builder]
---

Der Agent Builder in Copilot ist der einfache Weg, einen eigenen [Agenten](./Agent.md) zu bauen. Du öffnest ihn in Copilot Chat über „New agent“, beschreibst in normaler Sprache, was der Agent tun soll, fügst Wissen hinzu und probierst ihn im selben Fenster aus. Das allgemeine Konzept steht unter [Agent Builder](./Agent Builder.md). Ältere Texte nennen Microsofts Werkzeug Copilot Studio lite. Stand Dezember 2026 heißt es Agent Builder.

Der Builder hat drei Reiter. Unter „Describe“ führst du ein Gespräch: „Ich brauche einen Agenten, der Fragen zu unserer Audit-Checkliste beantwortet und bei Unklarheiten an die leitende Auditorin verweist.“ Copilot macht daraus Name, Beschreibung und Anweisungen. Unter „Configure“ siehst du dieselben Felder als Formular und passt sie von Hand an: die [Instructions](./Instructions.md) mit bis zu 8.000 Zeichen, die Wissensquellen und die Startvorschläge (Starter Prompts). Unter „Try it“ testest du den Agenten.

Wissen kann aus öffentlichen Websites, SharePoint-Dateien und -Ordnern, hochgeladenen Dateien und [Copilot Connectors](./Copilot Connectors.md) kommen, mit der kostenpflichtigen Lizenz auch aus deinen Mails und Teams-Chats. Der Agent kann Dokumente, Diagramme und Bilder erstellen. Stand Dezember 2026 lassen sich auch Skills hinzufügen, also verpackte Anleitungen für eine wiederkehrende Aufgabe.

Heraus kommt ein [deklarativer Agent](./Deklarativer Agent.md): Er nutzt Modell und Orchestrierung von Copilot und bringt eigene Anweisungen und eigenes Wissen mit. Zuerst ist er privat. Du teilst ihn mit einzelnen Personen oder Gruppen oder reichst ihn für den Katalog deiner Organisation ein. Dafür braucht es die Freigabe eines Admins.

Ein Builder-Agent kann nicht in anderen Systemen handeln: kein Ticket anlegen, keinen Workflow starten, keine Anbindung an eine Fachanwendung. In Teams-Gruppenchats funktioniert er nicht. Dafür wechselst du zu [Copilot Studio](./Copilot Studio.md). Einen Builder-Agenten kannst du dorthin kopieren und weiterbauen.

Zur Lizenz: Ohne die kostenpflichtige Lizenz kannst du bauen, solange der Agent nur mit Anweisungen und dem Web arbeitet. Sobald er SharePoint, hochgeladene Dateien oder Connectors nutzt, brauchen die Nutzer die kostenpflichtige Lizenz, oder deine Organisation braucht die nutzungsbasierte Abrechnung ([Copilot Credits](./Copilot Credits.md)). Frag zuerst, welche Lizenz deine Nutzer haben.

Halte das Wissen klein und aktuell, gib eine Anweisung für den Fall „Das steht nicht in meinen Unterlagen“ mit und teste mit echten Fragen, bevor du teilst.

_Typischer Irrtum:_ Der Agent Builder ist kein kleines Copilot Studio mit weniger Knöpfen. Er ist ein Werkzeug für einen anderen Zweck: schnelle Frage-Antwort-Agenten für dich und dein Team, ohne Aktionen in anderen Systemen.

_Im Alltag:_

> „Ich will einen Agenten, der Fragen zu unseren Prüfverfahren beantwortet und bei Bedarf einen Auftrag im Laborsystem anlegt.“
>
> „Den ersten Teil baust du im Agent Builder in einer Stunde. Für den Auftrag brauchst du Copilot Studio, weil der Builder nicht in anderen Systemen handeln kann. Fang mit dem Frage-Teil an.“
