---
description: Agent mit eigener Steuerung statt der von Copilot, gebaut in Copilot Studio oder als Code, der trotzdem in Copilot und Teams erscheint
aliases: [Custom-Engine-Agent, Custom Engine Agents]
---

Ein Custom Engine Agent ist ein [Agent](./Agent.md), der seine eigene Maschine mitbringt: eine eigene Steuerung, also den Teil, der entscheidet, welche Quelle und welches Werkzeug als Nächstes dran ist, und oft auch ein eigenes Modell. In Copilot und Teams kann er aussehen wie jeder andere Agent, gesteuert wird er aber nicht von Copilot.

Das Gegenstück ist der [deklarative Agent](./Deklarativer Agent.md), der Modell und Orchestrator von [Microsoft Copilot](./Microsoft Copilot.md) nutzt. Microsoft arbeitet genau mit diesem Paar: Deklarative Agenten kommen aus dem Agent Builder, Custom Engine Agents aus Copilot Studio oder von Entwicklern.

Es gibt zwei Bauwege. Der Low-Code-Weg ist [Copilot Studio](./Copilot Studio.md). Ein Agent, den du dort baust, läuft auf der Steuerung von Copilot Studio und ist aus Sicht von Copilot ein Custom Engine Agent. Microsoft betreibt die Plattform, du konfigurierst Wissen, [Tools](./Tools.md) und Topics. Die Ausnahme sind „Copilot Chat agents“, die Copilot Studio als deklarative Agenten baut. Der Pro-Code-Weg ist für Entwickler. Sie nutzen das Microsoft 365 Agents SDK, das Teams SDK oder [Microsoft Foundry](./Microsoft Foundry.md), wählen ein beliebiges Modell, schreiben die Steuerung als Code und betreiben den Agenten selbst, meist in Azure.

Custom Engine Agents können Dinge, die ein deklarativer Agent nicht kann. Sie können ohne Nachricht eines Nutzers loslegen, zum Beispiel über einen [Event Trigger](./Event Trigger.md), und von sich aus Nachrichten schicken. Sie können ein ganzes Team in einem Teams-Kanal oder einer Besprechung bedienen. Sie können außerhalb von Microsoft 365 laufen, etwa auf einer Website. Und du bestimmst, wie viel der Agent allein entscheiden darf, also seinen [Autonomiegrad](./Autonomiegrad.md).

Der Preis dafür ist Verantwortung. Ein deklarativer Agent erbt Sicherheit, Compliance und die Regeln für verantwortungsvolle KI von Microsoft 365. Bei einem Custom Engine Agent muss dafür sorgen, wer ihn baut und betreibt. In Copilot Studio deckt die Plattform einen guten Teil ab, und eure Admins setzen Grenzen über Umgebungen und Datenrichtlinien. Bei einem programmierten Agenten liegen Betrieb, [Guardrails](./Guardrails.md) und Updates ganz bei euch. Auch die Abrechnung ist anders: Agenten aus Copilot Studio verbrauchen [Copilot Credits](./Copilot Credits.md), wenn keine Microsoft 365 Copilot-Lizenz den Nutzer abdeckt, bei programmierten Agenten kommen Kosten für den Betrieb dazu.

Nimm deshalb das Einfachste, das funktioniert: zuerst den Agent Builder, Copilot Studio, wenn der Agent handeln oder von selbst starten soll, ein Entwicklerprojekt erst, wenn die Plattform im Weg steht.

_Typischer Irrtum:_ „Custom“ heißt nicht „besser“. Für Nachschlage-Agenten über ein paar Dokumente ist ein deklarativer Agent schneller gebaut und von Haus aus abgesichert.

_Im Alltag:_

> „Unser Dienstleister will den Agenten für Prüfberichte als Custom Engine Agent in Foundry bauen. Warum nicht einfach in Copilot Studio?“
>
> „Frag, was das erzwingt. Wenn er ein eigenes, feinabgestimmtes Modell oder eine Kundenanmeldung braucht, in Ordnung. Wenn nicht: Auch ein Agent aus Copilot Studio ist ein Custom Engine Agent, und den können wir selbst pflegen.“
