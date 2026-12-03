---
description: Wie viel ein KI-System selbst entscheidet und ausführt, von Vorschlag über Handeln nach Freigabe bis zum eigenständigen Handeln
english: Level of autonomy
aliases: [Autonomiestufe, Autonomy Level]
---

Der Autonomiegrad beschreibt, wie viel eine KI selbst entscheidet und ausführt, ohne dass du eingreifst. Die Spanne reicht von „schlägt vor“ bis „macht selbstständig“.

Vier Stufen helfen beim Einordnen, was ein Werkzeug gerade tut. Die Grenzen sind fließend.

| Stufe                                    | Was die KI tut                                           | Beispiel aus dem Büro                                                             |
| ---------------------------------------- | -------------------------------------------------------- | --------------------------------------------------------------------------------- |
| 1 Vorschlag                              | Formuliert einen Entwurf, du entscheidest alles          | Copilot schlägt eine Antwortmail vor, du schickst sie ab                          |
| 2 Handeln nach [Freigabe](./Freigabe.md) | Plant und bereitet vor, fragt vor jeder wichtigen Aktion | Copilot Cowork bereitet die Mail vor, du klickst auf Senden                       |
| 3 Handeln mit Grenzen                    | Führt definierte Aktionen allein aus, meldet Ausnahmen   | Ein Agent legt eingehende Laborberichte ab, unvollständige legt er dir vor        |
| 4 Selbstständig                          | Erledigt die Aufgabe komplett, du siehst das Ergebnis    | Ein Agent, den ein Trigger startet, beantwortet Standardanfragen ohne Rückfrage   |

Ein [KI-Assistent](./KI-Assistent.md) wie Microsoft Copilot macht Vorschläge, die du übernimmst oder verwirfst. Copilot Cowork arbeitet auf Stufe 2: Er hält vor wichtigen Aktionen an, und du kannst ähnliche Aktionen für die Zukunft erlauben, was ihn Richtung Stufe 3 rückt. Ein [Agent](./Agent.md) aus Copilot Studio steht auf Stufe 2, wenn seine Werkzeuge erst nachfragen, und auf Stufe 3 oder 4, wenn ein Trigger ihn startet und niemand im Chat sitzt (Stand Dezember 2026).

Je mehr Autonomie, desto wichtiger wird Kontrolle. Auf Stufe 1 fängst du jeden Fehler ab. Auf Stufe 4 bemerkst du ihn erst, wenn er Folgen hatte. Deshalb gehören zu höheren Stufen klare [Guardrails](./Guardrails.md): Was darf der Agent allein, wann muss er fragen, wer prüft stichprobenartig. Ein bewährtes Muster für Agenten, die von selbst starten: Der Agent schreibt nur einen Entwurf in einen Ordner oder einen Teams-Kanal, und ein Mensch verschickt ihn.

Die richtige Stufe hängt von der Aufgabe ab, nicht vom Werkzeug. Für das Ablegen von Dokumenten oder die Terminsuche reicht Stufe 3. Für ein Zertifikat, ein Prüfergebnis, ein Angebot oder eine Mail an einen Kunden ist Stufe 2 angemessen: Nichts mit Außenwirkung geht hinaus, ohne dass ein Mensch draufschaut. Beginne neue Aufgaben auf Stufe 1 oder 2 und erhöhe die Autonomie erst, wenn du den Ergebnissen über mehrere Wochen vertraut hast.

_Typischer Irrtum:_ Mehr Autonomie ist nicht automatisch besser. Ein Agent, der ohne Rückfrage handelt, spart Zeit, verlagert aber die Verantwortung für Fehler nach hinten, wo sie teurer sind.

_Im Alltag:_

> „Der neue Anfrage-Agent soll die Angebote gleich an die Kunden schicken, das spart uns das ganze Freigeben.“
>
> „Lass ihn erst auf Stufe 2 laufen, also vorbereiten und uns fragen. Wenn er vier Wochen lang nichts Falsches vorschlägt, reden wir über mehr Autonomie.“
