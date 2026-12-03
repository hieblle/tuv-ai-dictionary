---
description: Gezielt zusammenstellen, welche Informationen die KI für eine Aufgabe bekommt, statt nur am Prompt zu feilen
english: Context engineering
aliases: [Kontext-Engineering, Kontextgestaltung]
---

Context Engineering bedeutet, gezielt zu steuern, welche Informationen die KI für eine Aufgabe bekommt: welche Dokumente, welche Vorgaben, welche Beispiele, welchen Verlauf. Beim [Prompt Engineering](./Prompt Engineering.md) geht es darum, wie du deine Anfrage formulierst. Beim Context Engineering geht es um alles, was rundherum im [Kontext](./Kontext.md) steht.

Der Begriff ist entstanden, weil die Grenzen des Prompts sichtbar wurden. Für eine kurze Frage reicht ein guter Satz. Bei einer Aufgabe wie „Erstelle den Quartalsbericht für das Labor“ entscheidet nicht die Formulierung, sondern das Material: die richtigen Zahlen, die Berichtsvorlage vom letzten Quartal und der Hinweis, dass zwei Zahlen vertraulich sind. Fehlt das, hilft auch der beste Prompt nicht. Ist es da, reicht eine schlichte Anweisung.

Im Alltag heißt Context Engineering vor allem auswählen. Nicht alles hochladen, was es gibt, sondern das, was für die Aufgabe zählt. Ein [Kontextfenster](./Kontextfenster.md) ist begrenzt, und zu viel Material führt zu [Kontextverlust](./Kontextverlust.md): Die KI übersieht dann genau den Absatz, auf den es ankommt. Gute Praxis ist, Material zu kürzen, Veraltetes wegzulassen und wichtige Vorgaben an den Anfang oder ans Ende zu stellen. In Microsoft Copilot Chat steuerst du den Kontext, indem du die konkreten Dateien und Mails anhängst oder auf sie verweist, statt Copilot alles durchsuchen zu lassen.

Bei Agenten wird Context Engineering zur Hauptarbeit. Ein [Agent](./Agent.md) arbeitet über viele Schritte, und bei jedem Schritt entscheidet sich, was er gerade sieht. In Copilot Studio haben die Teile Namen: die [Instructions](./Instructions.md), die Wissensquellen ([Knowledge](./Knowledge.md)), die per [RAG](./RAG.md) durchsucht werden, die [Tools](./Tools.md), auf dem neueren Harness auch [Skills](./Skill.md), und der bisherige Gesprächsverlauf. Der Agent wählt Quellen und Werkzeuge nach ihrem Namen und ihrer Beschreibung aus. „Audit-Checkliste 2026: die Fragen, die wir je ISO-9001-Abschnitt stellen“ wird gefunden, „Checkliste“ nicht. Diese Beschreibungen gut zu schreiben, ist ebenfalls Context Engineering. In langen Gesprächen sieht der Agent nur den jüngeren Teil des Verlaufs (siehe [Compaction](./Compaction.md)). Dauerhafte Regeln gehören deshalb in die Instructions.

Für dich als Anwenderin oder Anwender gilt eine einfache Regel: Bevor du am Prompt feilst, prüfe, ob die KI das Material hat, das ein Mensch für die Aufgabe bräuchte. Meist liegt dort das Problem.

_Typischer Irrtum:_ Viele glauben, eine schwache Antwort liege an der falschen Formulierung im Prompt. Häufiger fehlt im Kontext schlicht das richtige Material, oder es geht in zu viel Unwichtigem unter.

_Im Alltag:_

> „Ich habe den Prompt für die Zusammenfassung des Prüfberichts jetzt fünfmal umformuliert, und das Ergebnis bleibt oberflächlich.“
>
> „Lass den Prompt in Ruhe und schau auf den Kontext. Häng den Bericht an, dazu die Checkliste, nach der geprüft wurde, und die Mail des Kunden mit seinen Fragen. Das ist Context Engineering, und es bringt mehr als jede Formulierung.“
