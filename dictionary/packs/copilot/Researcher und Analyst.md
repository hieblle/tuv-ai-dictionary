---
description: Zwei in Microsoft Copilot eingebaute Agenten, Researcher für gründliche Recherche mit Quellen, Analyst für die Auswertung von Daten
english: Researcher and Analyst
aliases: [Researcher, Analyst, Researcher Agent, Analyst Agent, Reasoning-Agenten]
---

Researcher und Analyst sind zwei Agenten, die Microsoft mit [Microsoft Copilot](./Microsoft Copilot.md) mitliefert. Beide arbeiten eine Aufgabe in mehreren Schritten durch, bevor sie antworten ([Reasoning](./Reasoning.md)), und beide brauchen deutlich länger als der normale Chat. Researcher ist für Recherche gebaut, Analyst für Daten.

Researcher ist das, was andere Produkte [Deep Research](./Deep Research.md) nennen, mit Zugriff auf deine Arbeitsumgebung. Er zerlegt eine Frage in Teilfragen, stellt oft erst Rückfragen und durchsucht dann die Mails, Besprechungen, Dateien und Chats, auf die du Zugriff hast, angebundene Systeme und das Web. Das Ergebnis ist ein gegliederter Bericht mit Quellenangaben. Du kannst die Suche auf Arbeitsinhalte oder auf das Web begrenzen oder beides nutzen. Laut Microsoft dauern einfache Anfragen unter fünf Minuten, aufwendige 10 bis 45 Minuten. Eine typische Anfrage: „Fass zusammen, was wir intern zur neuen Maschinenverordnung wissen, und ergänze den aktuellen Stand der Normen.“

Analyst ist das Gegenstück für Daten. Du hängst Excel-Tabellen, CSV-Dateien oder andere Daten an und stellst eine Frage in normaler Sprache. Analyst berechnet Kennzahlen, sucht Trends und Ausreißer und liefert einen Bericht mit Diagrammen und Tabellen. Beispiel aus einem Labor: „Hier sind die Messreihen der letzten drei Jahre je Prüfstand. Wo driften die Werte, und was fällt auf?“ Für Tabellenaufgaben empfiehlt Microsoft Analyst.

Analyst findest du in der Copilot-App unter „Agents“. Researcher steht dort ebenfalls und zusätzlich im Eingabefeld unter dem Plus als „Research a topic“. Beide brauchen die kostenpflichtige Lizenz ([Copilot-Lizenzen](./Copilot-Lizenzen.md)). [Microsoft Copilot Chat](./Microsoft Copilot Chat.md) allein enthält sie nicht. Dazu kommt ein Kontingent: Stand Dezember 2026 nennt Microsoft höchstens 25 Researcher-Anfragen pro Person und Monat.

In Researcher kannst du das Modell wählen, auch Modelle von Anthropic, wenn eure Admins das freigeschaltet haben. Admins können beide Agenten für die Organisation auch sperren.

Was herauskommt, ist Vorarbeit, kein fertiges Ergebnis. Researcher nennt seine Quellen, und die wichtigen solltest du öffnen, bevor eine Zahl in einen Bericht für einen Kunden wandert ([Halluzination](./Halluzination.md)). Analyst kann deine Daten falsch deuten, auch wenn die Rechnung selbst stimmt. Beide sehen nur, was du sehen darfst, und halten sich an die Datenschutzregeln deiner Organisation, etwa an [DLP](./DLP.md)-Richtlinien.

_Typischer Irrtum:_ Researcher ist nicht einfach „Chat mit Websuche“. Er plant, fragt nach, sucht in mehreren Runden und braucht dafür Minuten. Für eine Antwort in Sekunden nimmst du den normalen Chat.

_Im Alltag:_

> „Ich habe Researcher gefragt, wann das nächste Teammeeting ist, und das hat fünf Minuten gedauert.“
>
> „Dafür ist er nicht da, und es hat eine deiner Anfragen im Monat verbraucht. Frag das den Chat. Heb dir Researcher für den Normenvergleich auf, der dich sonst einen Tag kostet.“
