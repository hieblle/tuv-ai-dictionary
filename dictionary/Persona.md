---
description: Der KI eine Perspektive zuweisen, etwa „Du bist eine erfahrene leitende Auditorin“, um Ton und Tiefe zu steuern
aliases: [Rolle vorgeben, Rollen-Prompt, Role Prompting]
---

Eine Persona ist eine Rolle, die du der KI am Anfang eines [Prompts](./Prompt.md) zuweist, damit sie aus dieser Perspektive antwortet. „Du bist eine erfahrene HR-Referentin, die seit Jahren Bewerbungsgespräche führt.“ Oder: „Du bist ein kritischer leitender Auditor, der diesen Bericht prüfen muss.“ Die KI richtet dann Ton, Tiefe und Schwerpunkt an dieser Persona aus. Die Technik heißt auch Role Prompting.

Der Effekt ist spürbar, aber begrenzt. Ohne Persona antwortet ein [Sprachmodell](./Sprachmodell.md) als Durchschnitt aller Texte, die es kennt: freundlich, allgemein, für alle und niemanden. Mit der Persona „Steuerberaterin“ wählt es Formulierungen und Aspekte, die in Steuertexten vorkommen. Mit der Persona „Werkstattleiter“ wird es direkter und praktischer. Die Persona wirkt wie ein Filter auf das, was das Modell ohnehin weiß.

Genau da liegt die Grenze. Eine Persona macht die KI nicht klüger. Wenn du schreibst „Du bist Fachanwalt für Arbeitsrecht“, bekommst du Antworten, die nach Rechtstext klingen. Richtiger werden sie dadurch nicht. Das Modell hat kein Staatsexamen abgelegt, und es kann in einer Persona genauso [halluzinieren](./Halluzination.md) wie ohne. Für fachliche Fragen ist die Persona ein Stilmittel, keine Qualitätsgarantie. Die Prüfung durch einen Menschen bleibt nötig.

Besonders nützlich ist die Persona als Gegenüber. Statt die KI als Autorin zu nutzen, lässt du sie als kritische Leserin arbeiten: „Du bist eine skeptische Kundin. Lies dieses Angebot und nenne drei Punkte, an denen du zögern würdest.“ Oder als Übungspartner für ein schwieriges Gespräch, etwa das Abschlussgespräch eines Audits. In Copilot kannst du so eine Persona auch dauerhaft als [Agenten](./Agent.md) einrichten. Im [Agent Builder](./Agent Builder.md) schreibst du die Rolle in die Anweisungen des Agenten und teilst ihn, dann nutzt das ganze Team denselben Sparringspartner.

Halte die Persona konkret. „Du bist ein Experte“ bringt wenig. „Du bist Teamleiterin in der Auftragsabwicklung und erklärst neuen Kolleginnen und Kollegen den Ablauf“ gibt dem Modell etwas, womit es arbeiten kann. Und verbinde die Persona mit echtem [Kontext](./Kontext.md): Die Persona hilft nicht, wenn das Material fehlt.

_Typischer Irrtum:_ „Wenn ich der KI sage, sie sei Ärztin, kann ich mich auf die medizinische Antwort verlassen.“ Nein. Die Persona ändert den Ton, nicht die Zuverlässigkeit.

_Im Alltag:_

> „Ich will, dass Copilot meinen Projektbericht mal so liest, wie es unser Geschäftsführer tun würde.“
>
> „Dann gib ihm genau diese Persona vor. Schreib: Du bist der Geschäftsführer, hast wenig Zeit und willst wissen, was das Projekt kostet und bringt. Dann kriegst du die Rückfragen, die du sonst erst im Meeting kriegst.“
