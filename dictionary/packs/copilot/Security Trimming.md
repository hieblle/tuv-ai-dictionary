---
description: Suchergebnisse und Agentenantworten werden auf das gekürzt, was die fragende Person mit ihren eigenen Rechten öffnen darf
english: Security Trimming
aliases: [Security-trimmed, Sicherheitskürzung, Berechtigungsfilter, Permission Trimming]
---

Security Trimming bedeutet, dass eine Suche nur liefert, was die fragende Person öffnen darf. Alles andere wird aus dem Ergebnis herausgeschnitten, bevor es das Sprachmodell erreicht, und zwar stillschweigend, als gäbe es die Inhalte nicht. So arbeitet die Suche in Microsoft 365, und [Microsoft Copilot](./Microsoft Copilot.md) und Agenten aus [Copilot Studio](./Copilot Studio.md) bauen darauf auf.

Die Mechanik: Wenn du eine Frage stellst, läuft die Suche in [Microsoft Graph](./Microsoft Graph.md) mit deiner Identität. Treffer, für die du kein Leserecht hast, werden entfernt, und nur der Rest geht als [Grounding](./Grounding.md) an das Modell. Deshalb können zwei Kolleginnen demselben Agenten dieselbe Frage stellen und verschiedene Antworten bekommen. Bleibt nichts übrig, sagt der Agent nicht „Zugriff verweigert“. Er sagt, er habe nichts gefunden, oder er antwortet mit „I'm not sure how to help with that“.

Bei einem Agenten mit SharePoint als [Knowledge](./Knowledge.md) funktioniert das nur, wenn der Agent weiß, wer fragt. Die Einstellung unter [Authentication](./Authentication.md) muss „Authenticate with Microsoft“ sein, das ist der Standard. Mit „No authentication“ bekommt der Agent aus SharePoint gar nichts. Für Dateien, die du von deinem Rechner in den Agenten hochlädst, gilt das Trimming nicht. Sie werden kopiert, und alle, die den Agenten nutzen dürfen, bekommen Antworten daraus.

Security Trimming hat drei Grenzen. Es folgt den Rechten, wie sie sind, nicht wie sie sein sollten: Eine Datei, die für die ganze Organisation freigegeben ist, passiert den Filter bei allen, siehe [Oversharing](./Oversharing.md). Es betrifft Wissen, nicht Aktionen: Ein Tool oder Trigger, der mit den Zugangsdaten des Makers läuft, handelt für alle Nutzer mit den Rechten des Makers. Und es schützt die Antwort nicht mehr, sobald sie gegeben ist. Wer sie in einen großen Gruppenchat kopiert, verursacht den [Datenabfluss](./Datenabfluss.md) von Hand.

Für dich als [Maker](./Maker.md): Du kannst jede Quelle öffnen, also sieht dein eigener Test immer gut aus. Teste zusätzlich mit dem Konto einer Kollegin oder eines Kollegen, am besten mit ganz normalen Rechten. Findet der Agent für sie nichts, prüf zuerst, ob sie die Datei in SharePoint öffnen können. Erzählt der Agent ihnen zu viel, korrigiere die Freigabe der Site, nicht den Agenten.

_Typischer Irrtum:_ „Der Agent durchsucht nur die Bibliothek unseres Teams, also bekommt nur unser Team diese Antworten.“ Wer eine Antwort bekommt, entscheiden die Rechte an jeder einzelnen Datei und die Freigabe des Agenten, nicht die Person, die ihn gebaut hat.

_Im Alltag:_

> „Mir beantwortet der Audit-Assistent jede Frage, aber meine Kollegin im Labor bekommt nur ‚I'm not sure how to help with that‘.“
>
> „Das ist Security Trimming. Sie hat kein Leserecht auf die Bibliothek mit den Checklisten, für sie gibt es die Dateien also nicht. Bitte den Site-Besitzer, ihre Gruppe aufzunehmen, und teste dann noch einmal mit ihrem Konto.“
