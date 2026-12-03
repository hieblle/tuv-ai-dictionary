---
description: Antworten auf konkrete Dokumente oder Links stützen, sichtbar an Quellenangaben, damit du die Aussage nachprüfen kannst
aliases: [Quellenangabe, Zitate, Verweise]
---

Grounding heißt, dass eine KI-Antwort auf konkrete Quellen gestützt ist (auf Deutsch etwa: Verankerung in Quellen): auf ein Dokument, eine Mail oder eine Webseite, die das Modell beim Antworten tatsächlich vor sich hatte. Sichtbar wird das an Quellenangaben, also nummerierten Verweisen, Links oder Dateinamen in der Antwort.

Grounding entsteht, wenn das Modell mit Material arbeitet, das in die Unterhaltung geholt wurde. Bei der [Websuche](./Websuche.md) sind das gefundene Seiten, bei [RAG](./RAG.md) die herausgesuchten Abschnitte, bei einem Anhang die Datei selbst. Microsoft Copilot kennt drei solche Quellen: Inhalte, die du anhängst oder nennst, das Web (Web-Grounding) und deine Arbeitsdaten (Work-Grounding), also deine Mails, Dateien, Chats und Besprechungen. Für Arbeitsdaten brauchst du eine Lizenz Microsoft 365 Copilot (Premium). Stand Dezember 2026 schaltest du sie über die Schaltfläche Work IQ oben im Chat ein und aus, sie hat die früheren Reiter „Work“ und „Web“ ersetzt. Die Websuche hat einen eigenen Schalter in den Chat-Einstellungen.

Ohne Quelle kannst du nur raten, ob eine Zahl aus dem aktuellen Vertrag oder aus dem [Trainingswissen](./Trainingswissen.md) des Modells stammt. Mit Quelle öffnest du das Dokument, suchst die Stelle und siehst in einer Minute, ob die Aussage stimmt. Das ist [Human-in-the-Loop](./Human-in-the-Loop.md) in der Praxis: die Herkunft kontrollieren, bevor etwas nach außen geht.

Vorsicht trotzdem: Auch Quellen können erfunden sein. Ein Modell, das ohne Websuche, Arbeitsdaten oder angehängte Datei antwortet, hat kein Grounding und kann überzeugend klingende Titel, Autoren und Links produzieren, die es nicht gibt. Das ist eine Form der [Halluzination](./Halluzination.md). Deshalb die Regel: Link öffnen, Stelle lesen. Eine Quelle, die du nicht aufgerufen hast, ist keine Prüfung. Ein leiserer Fehler: Die Quelle existiert, aber sie ist die falsche, etwa eine alte Ausgabe oder ein Entwurf. Hier hilft ein Blick auf Datum und Dateipfad.

Es lohnt sich, Grounding aktiv einzufordern. Zusätze im [Prompt](./Prompt.md) wie „Verwende nur diese Datei“ oder „Gib zu jeder Aussage an, aus welchem Dokument und Abschnitt sie stammt“ machen die Antwort prüfbar. Baust du einen Agenten in Copilot Studio, kannst du einen Schritt weiter gehen und die Einstellung „Allow ungrounded responses“ ausschalten. Der Agent antwortet dann nur, wenn er eine seiner Wissensquellen oder ein Tool verwendet hat.

_Typischer Irrtum:_ „Wenn Links dabei sind, ist die Antwort belegt.“ Erst wenn du den Link geöffnet und die Stelle gefunden hast, ist sie belegt.

_Im Alltag:_

> „Copilot sagt, die Lieferfrist wurde auf 14 Tage verkürzt, mit Quelle.“
>
> „Welche Datei zitiert er? Mach sie auf und schau, ob das der unterschriebene Vertrag ist oder der Entwurf vom Einkauf. Wenn es der Entwurf ist, nenn die unterschriebene Fassung mit dem Schrägstrich und frag nochmal.“
