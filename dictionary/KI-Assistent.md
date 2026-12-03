---
description: Chatbot, der zusätzlich auf deine Dateien, Mails und Kalender zugreifen kann und dort für dich arbeitet
english: AI assistant
aliases: [Digitaler Assistent, Arbeitsassistent]
---

Ein KI-Assistent ist ein [Chatbot](./Chatbot.md) mit Zugriff auf deine Arbeitsumgebung: Dateien, Mails, Kalender, Chats und oft auch Firmensysteme. Du stellst eine Frage, und er holt sich die nötigen Informationen selbst, statt dass du sie hineinkopierst.

Der Unterschied zum reinen Chat ist der Zugriff. Im reinen Chat musst du alles, was die KI wissen soll, ins Fenster kopieren oder hochladen. Ein KI-Assistent wie Microsoft Copilot sieht deine Mails in Outlook, deine Dateien in OneDrive und SharePoint, deinen Kalender und deine Teams-Chats. Du kannst fragen: „Was hat Frau Berger letzte Woche zum Audittermin geschrieben?“ und bekommst eine Antwort, die auf die Mail verweist.

Bei Microsoft Copilot hängt dieser Zugriff von der Lizenz ab (Stand Dezember 2026). Mit der bezahlten Zusatzlizenz, in den Apps als „Microsoft 365 Copilot (Premium)“ angezeigt, zieht Copilot deine Arbeitsdaten automatisch heran. Ohne sie hast du Microsoft Copilot Chat: einen KI-Chat mit Websuche, der mit dem arbeitet, was du hochlädst oder in Outlook oder Teams gerade geöffnet hast, aber nicht von sich aus dein Postfach durchsucht. Mehr dazu unter [Copilot](./Copilot.md).

Was der Assistent sieht, hängt von deinen Berechtigungen ab. Er kann nur Dateien lesen, die du selbst öffnen dürftest. Das klingt beruhigend, hat aber eine Kehrseite: Wurde ein Ordner in SharePoint versehentlich für alle freigegeben, findet der Assistent ihn auch. Viele Organisationen räumen deshalb ihre Freigaben auf, bevor sie einen Assistenten einführen. Systeme außerhalb von Microsoft 365 werden erst über einen [Connector](./Connector.md) sichtbar.

Typische Aufgaben im Büro: die Mails einer Woche zusammenfassen, die offenen Punkte aus einem Teams-Meeting heraussuchen, aus drei Dokumenten einen Entwurf bauen, dich mit den letzten Unterlagen zum Kunden auf ein Audit vorbereiten. Der Assistent liefert Entwürfe und Zusammenfassungen. Sobald er mehrere Schritte selbstständig ausführt, etwa Mails verschickt oder Tickets anlegt, spricht man von einem [Agenten](./Agent.md).

Du merkst, dass ein Assistent an seine Grenzen kommt, wenn er Dinge „nicht findet“, die es gibt. Meist fehlt dann eine Berechtigung, oder die Datei liegt an einem Ort, den er nicht durchsucht, etwa auf deinem lokalen Laufwerk oder einem Netzlaufwerk.

_Typischer Irrtum:_ „Der Assistent weiß alles über unsere Organisation.“ Er kennt nur, was in den angebundenen Systemen liegt und was du sehen darfst. Papierakten, nicht angebundene Netzlaufwerke und das Wissen in den Köpfen der Kolleginnen und Kollegen bleiben ihm verborgen.

_Im Alltag:_

> „Ich habe Copilot nach dem Projekt gefragt, er sagt, er findet nichts dazu.“
>
> „Liegt das Protokoll noch auf deinem lokalen Laufwerk? Der KI-Assistent sieht nur, was in SharePoint oder OneDrive liegt. Schieb es rüber, dann klappt es.“
