---
description: Wer in Copilot Studio oder der Power Platform einen Agenten oder Flow baut, im Unterschied zu Endnutzer und Admin
aliases: [Agent Maker, Agent Author, Environment Maker, Maker Credentials, Maker-provided Credentials, Co-Autor, Ersteller]
---

Ein Maker ist die Person, die in [Copilot Studio](./Copilot Studio.md) oder an anderer Stelle der Power Platform etwas baut: einen [Agenten](./Agent.md), einen Flow in [Power Automate](./Power Automate.md), eine App. Microsoft trennt mit dem Wort drei Rollen. Der Maker baut. Der Endnutzer (End User) chattet mit dem fertigen Agenten. Der Admin verwaltet Umgebungen, Datenrichtlinien, Lizenzen und Credits. Ein Maker muss kein Entwickler sein. In einem Ambassador-Programm bist du Maker jedes Agenten, den du anlegst.

Um in einer Umgebung zu bauen, brauchst du dort eine Sicherheitsrolle, in der Regel Environment Maker. Mit ihr legst du Agenten, Flows und Verbindungen an, bekommst aber keinen Zugriff auf die Daten der Umgebung.

Am wichtigsten ist das Wort bei den Anmeldedaten. Jedes [Tool](./Tools.md) hat eine Einstellung zur [Authentication](./Authentication.md) mit zwei Möglichkeiten. „End user“ ist die Voreinstellung: Das Tool läuft mit dem Konto der Person, die gerade chattet. So erreicht jede Person nur, was sie sehen darf, und sie verbindet sich einmal, wenn der Agent danach fragt. „Maker-provided“ heißt: Das Tool läuft für alle mit deinem Konto. Eine brauchbare Faustregel: End user für alles, was schreibt oder sendet, Maker-provided nur für reine Leseabfragen von Informationen, die alle sehen dürfen.

Bei einem [Event Trigger](./Event Trigger.md) hast du keine Wahl. Stand Dezember 2026 können Trigger nur die Anmeldedaten des Makers verwenden, und ein Agent, der von selbst laufen soll, braucht sie auch für seine Aktionen. Wer den veröffentlichten Agenten nutzen kann, erreicht dann unter Umständen Daten oder löst Aktionen über dein Konto aus. Grenze einen Trigger deshalb eng ein, halte heikle Aktionen heraus und lass einen Menschen das Ergebnis senden oder freigeben ([Human-in-the-Loop](./Human-in-the-Loop.md)).

Maker können zusammenarbeiten. Unter [Sharing](./Sharing.md) lädst du einzelne Kolleginnen und Kollegen zum gemeinsamen Bearbeiten ein (Co-Authoring). Sie können den Agenten dann ansehen, bearbeiten, konfigurieren, teilen und veröffentlichen, aber nicht löschen, und sie brauchen ebenfalls die Rolle Environment Maker. Der Chat-Zugriff für Nutzer ist davon getrennt und läuft über Sicherheitsgruppen.

Ein Maker verantwortet mehr als den Bau. Klare Namen und Beschreibungen, ein Test nach jeder Änderung, die Frage, welche Daten der Agent sehen darf, ein vereinbartes Credit-Limit vor dem Veröffentlichen und danach ein Blick in die Analytics. Und jeder Agent braucht einen Owner, der auch nächstes Jahr noch da ist.

_Typischer Irrtum:_ Ein Agent handelt nicht automatisch mit den Rechten der Person, die chattet. Mit Maker-provided Credentials und bei Triggern handelt er als du, für alle.

_Im Alltag:_

> „Mein Agent soll den Auditbericht im SharePoint-Ordner des Kunden ablegen. Ich verbinde ihn einfach mit meinem Konto, das geht am schnellsten.“
>
> „Dann schreibt jede Person dort in deinem Namen. Lass das Tool bei allem, was schreibt, auf End user. Dein eigenes Konto ist nur für harmlose Abfragen da.“
