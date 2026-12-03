---
description: Abgeschirmte Umgebung mit Testdaten und eingeschränkten Rechten, in der ein Agent arbeitet, ohne Produktivsysteme zu erreichen
english: Sandbox
aliases: [Testumgebung, Sandbox-Umgebung]
---

Eine Sandbox ist ein abgeschirmter Bereich, in dem ein [Agent](./Agent.md) arbeiten kann, ohne echte Systeme zu erreichen. Er bekommt dort Testdaten statt Kundendaten, eingeschränkte Rechte statt deiner Rechte und keinen Zugang zu Produktivsystemen wie dem echten SharePoint, dem CRM oder dem Mailserver.

Der Name kommt vom Sandkasten: Was darin passiert, bleibt darin. Wenn der Agent einen Fehler macht, einen falschen Ordner löscht oder eine Mail an alle schickt, trifft das Kopien, Testadressen oder ein leeres Konto. Genau dort probierst du Neues aus.

Ein Beispiel: Die Zertifizierungsstelle möchte einen Agenten, der eingehende Anträge aus dem Postfach sortiert und im richtigen Kundenordner ablegt. Statt ihn gleich auf die echten Daten loszulassen, stellt die IT eine eigene Umgebung in Copilot Studio bereit, dazu eine Test-Site in SharePoint mit zwanzig erfundenen Anträgen und ein Testpostfach. Dort läuft der Agent zwei Wochen. Legt er Dokumente falsch ab oder verwechselt er Namen, siehst du das, ohne dass ein echter Kunde betroffen ist. Erst danach bekommt er Zugriff auf das echte System, zunächst nur mit Leserechten.

In der Microsoft-Welt gibt es Sandboxes auf mehreren Ebenen. Power Platform kennt einen Umgebungstyp, der tatsächlich Sandbox heißt: eine Nicht-Produktionsumgebung für Entwicklung und Test, die sich kopieren und zurücksetzen lässt. Agenten aus Copilot Studio werden am besten dort gebaut und erst dann in die Produktion übernommen (siehe [Environments und Solutions](./Environments und Solutions.md)). Der Microsoft Copilot Harness führt jede Aufgabe in einer eigenen Sandbox aus, einem abgeschotteten Container, in dem der Agent Dateien bearbeitet und Code ausführt (Stand Dezember 2026). Und [Computer Use](./Computer Use.md) läuft auf einem eigens eingerichteten Rechner, nicht auf deinem PC. Das Prinzip ist immer gleich: getrennte Daten, getrennte Rechte, getrennte Wirkung.

Die Sandbox ist der natürliche erste Schritt, bevor der [Autonomiegrad](./Autonomiegrad.md) steigt. Was in der Sandbox zuverlässig funktioniert, darf schrittweise an echte Daten, am besten zuerst lesend und mit [Freigabe](./Freigabe.md) für alles, was schreibt. Damit gehört die Sandbox zu den grundlegenden [Guardrails](./Guardrails.md).

_Typischer Irrtum:_ Das Test Panel in Copilot Studio ist keine Sandbox. Ein Tool, das der Agent im Test aufruft, läuft wirklich, eine Testmail wird also wirklich verschickt und ein Testeintrag wirklich geschrieben. Erst eine eigene Umgebung mit Testdaten und Testverbindungen schirmt den Agenten ab.

_Im Alltag:_

> „Können wir den Rechnungsagenten nicht einfach in der echten SharePoint-Bibliothek testen? Dann sehen wir gleich, ob es klappt.“
>
> „Lieber in der Testumgebung, auf einer Test-Site mit Kopien von zehn alten Rechnungen. Wenn er dort etwas falsch ablegt, kostet es nichts. In der echten Bibliothek suchen wir danach wochenlang.“
