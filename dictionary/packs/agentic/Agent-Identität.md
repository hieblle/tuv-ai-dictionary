---
description: Mit wessen Rechten ein Agent handelt, deinem Konto, dem Konto des Makers oder einer eigenen Identität mit eigenen Rechten
english: Agent identity
aliases: [Agent ID, Agent-Konto, Dienstkonto, Berechtigungen des Agenten, Microsoft Entra Agent ID, Microsoft Agent 365]
---

Die Agent-Identität beantwortet die Frage, mit wessen Rechten ein [Agent](./Agent.md) handelt: mit deinem Benutzerkonto, mit dem Konto der Person, die ihn gebaut hat, oder mit einer eigenen Identität. Davon hängt ab, welche Dateien der Agent lesen, welche Mails er senden und welche Systeme er verändern darf.

In der einfachsten Form arbeitet der Agent mit deinem Konto und sieht genau das, was du siehst. So arbeiten Agenten aus dem [Agent Builder](./Agent Builder.md) und Tools in Copilot Studio, die auf End user credentials eingestellt sind. Der Agent kann nicht mehr als du, und was er tut, läuft unter deinem Namen.

Schwieriger wird es, wenn ein Agent mit dem Konto seines Makers läuft, in Copilot Studio Maker-provided credentials genannt. Dann bekommen alle Nutzer, was der Maker öffnen darf, auch wenn sie selbst keinen Zugriff hätten. Ein Richtlinien-Agent, den eine HR-Kollegin gebaut hat, verrät dann unter Umständen Einzelgehälter an jeden, der fragt. Das ist eine häufige Ursache für [Datenabfluss](./Datenabfluss.md) innerhalb einer Organisation. Läufe, die ein [Event Trigger](./Event Trigger.md) startet, nutzen Stand Dezember 2026 immer die Anmeldedaten des Makers (siehe [Authentication](./Authentication.md)).

Deshalb bekommen Agenten zunehmend eine eigene Identität, bei Microsoft die Microsoft Entra Agent ID. Copilot Studio legt sie für jeden neuen Agenten automatisch an: einen Eintrag im Verzeichnis mit dem Maker als Sponsor, damit die IT jeden Agenten sehen, Zugriffsregeln auf ihn anwenden und ihn sperren kann. Eine Agent ID allein ändert nicht, mit wessen Anmeldedaten die Tools arbeiten. Dafür braucht es den nächsten Schritt, den Microsoft Stand Dezember 2026 in einem Vorschauprogramm erprobt: ein Agent-Konto mit eigenem Postfach und eigenen Zugriffsrechten. Microsoft Agent 365 ist die passende Sicht für Admins: ein Verzeichnis aller Agenten mit Verantwortlichem, Nutzung und Risiken.

Eine eigene Identität bringt Pflichten mit. Jemand muss für den Agenten verantwortlich sein, seine Rechte gehören in die regelmäßige Berechtigungsprüfung, und wenn der Agent abgeschaltet wird oder die verantwortliche Person geht, müssen die Rechte entzogen oder übergeben werden.

Frag bei jedem Agenten, den du nutzt oder baust, mit wessen Rechten er läuft. Die Antwort entscheidet, was er sehen kann und wer verantwortlich ist, wenn etwas schiefgeht.

_Typischer Irrtum:_ Ein Agent mit eigener Identität hat nicht automatisch mehr Rechte. Im besten Fall hat er weniger, dafür genau die passenden, und alle wissen, welche.

_Im Alltag:_

> „Unser Richtlinien-Agent hat einem Kollegen den Entwurf für die neue Bonusregelung gezeigt. Der liegt in einem Ordner, auf den nur HR Zugriff hat.“
>
> „Dann läuft ein Tool mit den Anmeldedaten des Makers, oder die Datei wurde als Kopie hochgeladen. Nimm SharePoint als Wissensquelle und End user credentials, dann bekommt jeder nur, was er selbst öffnen darf.“
