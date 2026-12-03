---
description: Copilot verankert Antworten in Arbeitsdaten oder in Web-Ergebnissen, gesteuert über die Work-IQ-Schaltfläche und die Websuche
english: Work Grounding and Web Grounding
aliases: [Work-IQ-Schaltfläche, Work IQ Toggle, Arbeit und Web, Work-Modus und Web-Modus, Webinhalte-Schalter, Web search in Copilot]
---

Work-Grounding und Web-Grounding sind die beiden Arten von [Grounding](./Grounding.md), aus denen [Microsoft Copilot](./Microsoft Copilot.md) eine Antwort speist. Beim Work-Grounding holt Copilot Inhalte aus deinen Arbeitsdaten: Mails, Dateien, Chats und Besprechungen in [Microsoft Graph](./Microsoft Graph.md), aufbereitet von der Schicht, die Microsoft Work IQ nennt. Beim Web-Grounding schickt es eine Suchanfrage an Bing und nutzt aktuelle Webseiten.

Die Schalter haben sich geändert. Früher hatte [Microsoft Copilot Chat](./Microsoft Copilot Chat.md) zwei Reiter, „Arbeit“ und „Web“. Stand Dezember 2026 hat Microsoft sie durch eine einzige Work-IQ-Schaltfläche oben im Chat ersetzt. Ist Work IQ an, darf Copilot deine Arbeitsdaten nutzen, zusätzlich zum Web und zu deinen Anhängen. Ist Work IQ aus, antwortet es aus dem Web und aus dem, was du anhängst, und kennt weiterhin dein Profil und deine gespeicherten Vorlieben. Mit der Lizenz Microsoft 365 Copilot (Premium) ist die Schaltfläche standardmäßig an. Ohne diese Lizenz gibt es kein Work-Grounding zum Einschalten, siehe [Copilot-Lizenzen](./Copilot-Lizenzen.md). Die Umstellung wird noch ausgerollt.

Web-Grounding ändert keine Berechtigungen in Microsoft 365. Und es schickt nicht deinen ganzen Prompt ins Web: Copilot erzeugt aus deiner Frage eine kurze Suchanfrage. Ganze Dateien, E-Mails und deine Nutzerkennung gehen nicht an Bing. In Copilot Chat stehen die tatsächlich gesendeten Suchanfragen 24 Stunden lang bei den Quellen einer Antwort.

Trotzdem gelten für Websuchen andere Regeln als für Firmendaten. Laut Microsoft fallen sie nicht unter die Datenschutzvereinbarung (Data Protection Addendum) und nicht unter die [EU Data Boundary](./EU Data Boundary.md). Microsoft sagt zu, Suchanfragen nicht für Werbung und nicht zum Training von Modellen zu nutzen.

Admins steuern das Web-Grounding über die Richtlinie „Allow web search in Copilot“. Sie hat drei Stufen: an, aus, oder nur dort aus, wo Copilot mit deinen Arbeitsdaten arbeitet. Die Richtlinie verwendet noch die alten Namen Work mode und Web mode. Ohne Richtlinie ist die Websuche an. Deinen eigenen Schalter findest du in den Einstellungen der Copilot-App unter Personalisierung, Erweitert. Hat der Admin die Websuche abgeschaltet, ist er ausgegraut.

Ein [Maker](./Maker.md) entscheidet in Copilot Studio dieselben zwei Dinge pro Agent: Quellen unter [Knowledge](./Knowledge.md) für Arbeitsdaten und die Einstellung „Web Search“ für das öffentliche Web.

_Typischer Irrtum:_ Viele glauben, mit eingeschaltetem Work IQ bleibe alles im Haus. Solange die Websuche erlaubt ist, kann Copilot trotzdem eine Suchanfrage an Bing schicken.

_Im Alltag:_

> „Ich habe Copilot gefragt, was die aktuelle Ausgabe der Norm verlangt, und es zitiert unsere interne Checkliste von vor zwei Jahren.“
>
> „Work IQ ist an, also hat es zuerst die Checkliste auf SharePoint gefunden. Frag ausdrücklich nach der öffentlichen Quelle oder schalte Work IQ für diese Frage aus. Und prüf die Webquelle, bevor du sie zitierst.“
