---
description: KI, die eine Aufgabe nicht nur beantwortet, sondern in mehreren Schritten mit Werkzeugen selbst erledigt
english: Agentic AI
aliases: [Agentische KI, Agentische Systeme]
---

Agentic AI bezeichnet KI-Systeme, die nicht nur antworten, sondern handeln. Sie zerlegen eine Aufgabe in Schritte, nutzen Werkzeuge, prüfen das Ergebnis und machen weiter, bis die Aufgabe erledigt ist.

Der Unterschied zum Chat liegt in der Schleife. Bei einem klassischen [Chatbot](./Chatbot.md) stellst du eine Frage und bekommst eine Antwort, dann bist du wieder dran. Ein agentisches System bekommt ein Ziel und arbeitet selbst mehrere Runden ab: Es plant, führt einen Schritt aus, schaut sich das Ergebnis an und entscheidet, wie es weitergeht. Du siehst das Endergebnis, oder du wirst unterwegs um eine [Freigabe](./Freigabe.md) gebeten.

Ein Beispiel: Du gibst Copilot Cowork den Auftrag „Such die drei Angebote für die neuen Messgeräte in meinem Postfach, vergleiche Preis, Lieferzeit und Kalibrierintervall und leg eine Tabelle in SharePoint ab.“ Ein Chat würde erklären, wie das geht. Ein [Agent](./Agent.md) durchsucht die Mails, liest die Anhänge, baut die Tabelle, speichert sie und meldet sich mit dem Link zurück. Dafür braucht er Zugriff auf dein Postfach und SharePoint, das ist [Tool Use](./Tool Use.md).

In der Microsoft-Welt begegnet dir Agentic AI an mehreren Stellen (Stand Dezember 2026). Researcher und Analyst sind Agenten, die Microsoft mit Copilot ausliefert. Copilot Cowork erledigt, wo deine Organisation es freigeschaltet hat, mehrstufige Aufgaben in Outlook, Teams und deinen Dateien und fragt vor wichtigen Aktionen nach. Agenten aus Copilot Studio können bei einem Ereignis starten, etwa einer eingehenden Mail, und arbeiten, ohne dass jemand tippt. Coding-Agenten wie GitHub Copilot schreiben und testen Software (siehe [Vibe Coding](./Vibe Coding.md)).

Geeignet sind Aufgaben mit klarem Ziel, überprüfbarem Endzustand und mehreren Zwischenschritten. Für eine schnelle Frage brauchst du keinen Agenten. Und für einen Ablauf, der jedes Mal gleich laufen muss, etwa die Berechnung von Audittagen, ist ein fester [Workflow](./Workflow-Automatisierung.md) die bessere Wahl.

Mehr Handlungsspielraum heißt mehr Verantwortung bei dir. Ein Agent kann einen Fehler in die nächsten Schritte mitnehmen. Prüfe deshalb das Ergebnis, bevor es weitergeht, und erlaube kritische Aktionen wie Mail senden oder Daten löschen nur nach Rückfrage, oder sperre sie ganz mit [Guardrails](./Guardrails.md). Wie viel du einem Agenten überlässt, beschreibt der [Autonomiegrad](./Autonomiegrad.md).

_Typischer Irrtum:_ Agentic AI ist kein „klügeres Modell“. Oft steckt dasselbe [Sprachmodell](./Sprachmodell.md) dahinter wie im Chat, nur mit Werkzeugen, Anweisungen und einer Schleife drumherum.

_Im Alltag:_

> „Ich habe Cowork gebeten, die Angebote zu vergleichen, und jetzt liegt die Tabelle schon in SharePoint. Ich habe selbst nichts gemacht.“
>
> „Das ist Agentic AI. Er hat deine Mails durchsucht, die Anhänge gelesen und die Tabelle angelegt. Schau trotzdem drüber, bevor du sie an die Geschäftsführung schickst.“
