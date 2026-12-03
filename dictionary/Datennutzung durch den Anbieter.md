---
description: Was der Anbieter mit deinen Eingaben und Dateien macht; bei Copilot im Firmenkonto vertraglich kein Training
english: Provider data use
aliases: [Training mit Nutzerdaten, Enterprise Data Protection, Opt-out]
---

Datennutzung durch den Anbieter bezeichnet, was der Anbieter eines KI-Werkzeugs mit dem macht, was du eintippst und anhängst. Die erste Frage der meisten lautet: „Wird mit meinen Eingaben trainiert?“ Für Microsoft Copilot in deinem Firmenkonto ist die Antwort nein, und der Grund ist ein Vertrag, kein Schalter.

Microsoft nennt seine Zusagen Enterprise Data Protection. Sie gelten für Microsoft Copilot und Microsoft Copilot Chat, sobald du mit deinem Firmenkonto angemeldet bist, und zwar in jeder Lizenzstufe: Copilot Chat (Basic), Microsoft 365 Copilot (Basic) und Microsoft 365 Copilot (Premium). Eingaben, Antworten und die Arbeitsdaten, die Copilot liest, werden nicht für das [Training](./Training.md) der zugrunde liegenden Modelle verwendet. Für sie gelten dieselben Bedingungen wie für deine Mails und Dateien in Microsoft 365, Microsoft handelt dabei als Auftragsverarbeiter eurer Organisation. In Copilot Chat erkennst du den Schutz am grünen Schild. Die Lizenzstufe ändert, worauf Copilot zugreifen kann, nicht, wie deine Daten geschützt sind. Genau das ist der Kern einer [Business-Lizenz](./Business-Lizenz.md).

Kein Training heißt nicht keine Spur. Eingaben und Antworten werden in der Microsoft-365-Umgebung eurer Organisation gespeichert, und Admins können sie durchsuchen, prüfen und aufbewahren. Deine Chats sind vor dem Anbieter geschützt, nicht vor den Compliance-Regeln der eigenen Organisation.

Drei Details, Stand Dezember 2026. Suchanfragen, die Copilot an Bing schickt, laufen unter eigenen Bedingungen und außerhalb der EU Data Boundary. Microsoft sagt aber zu, sie nicht für Werbung oder Training zu verwenden. Die Modelle hinter Copilot stammen von OpenAI und Anthropic, die als Unterauftragsverarbeiter von Microsoft unter denselben Zusagen arbeiten. Die Modelle von Anthropic liegen außerhalb der EU Data Boundary und sind für Organisationen in der EU ausgeschaltet, bis ein Admin sie freigibt. Agenten können eigene Bedingungen mitbringen, schau also nach, womit ein Agent verbunden ist.

Assistenten für Privatkunden funktionieren anders, und deshalb sind bei der Arbeit nur freigegebene Werkzeuge erlaubt. In einem privaten Konto gelten die Bedingungen für Privatkunden, auch bei Copilot mit einem privaten Microsoft-Konto. Anbieter dürfen Unterhaltungen dann in der Regel zur Verbesserung ihrer Modelle verwenden, solange du nicht widersprichst, und deine Organisation hat weder Vertrag noch Kontrolle. Arbeitsdaten in einem privaten Konto sind [Schatten-KI](./Schatten-KI.md) und ein Risiko für einen [Datenabfluss](./Datenabfluss.md). Was du in Copilot eingeben darfst, entscheidet die [KI-Richtlinie](./KI-Richtlinie.md) deiner Organisation, nicht Microsoft.

_Typischer Irrtum:_ „Copilot Chat ist die Gratisversion, also trainiert Microsoft damit.“ Nein. Im Firmenkonto gilt Enterprise Data Protection auch für Copilot Chat (Basic).

_Im Alltag:_

> „Wird mit meinen Eingaben trainiert, wenn ich Copilot im Büro nutze?“
>
> „Nein, solange du mit dem Firmenkonto angemeldet bist und das grüne Schild siehst. Ob das Dokument dort überhaupt hinein darf, ist eine Frage für unsere KI-Richtlinie.“
