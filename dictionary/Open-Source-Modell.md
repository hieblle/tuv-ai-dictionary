---
description: Frei veröffentlichtes KI-Modell, das jeder herunterladen und im eigenen Rechenzentrum oder auf dem eigenen Rechner betreiben darf
english: Open-source model
aliases: [Offenes Modell, Open-Weight-Modell, Lokale KI, Open Source, On-Premises, Llama, Mistral, Phi]
---

Ein Open-Source-Modell ist ein [Sprachmodell](./Sprachmodell.md), das sein Hersteller frei veröffentlicht: Jeder darf es herunterladen und auf eigenen Rechnern betreiben. Die KI kann dann auf einem Computer laufen, den die Organisation selbst kontrolliert: im eigenen Rechenzentrum oder auf einem Laptop. Das nennt man lokale KI oder On-Premises, und die Eingaben verlassen diese Umgebung nicht.

Bekannte offene Modelle kommen von Meta mit Llama, von Mistral aus Frankreich und von Alibaba mit Qwen. Microsoft veröffentlicht unter dem Namen Phi eigene offene Modelle. Kleine Modelle laufen auf einem gewöhnlichen Computer, große brauchen teure Grafikkarten.

Das Gegenteil ist ein geschlossenes Modell: Du kannst es über ein Produkt oder eine Schnittstelle nutzen, bekommst das Modell selbst aber nie. Die Modelle hinter Microsoft Copilot sind von dieser Art.

Für dich im Arbeitsalltag ist das Hintergrundwissen, kein Werkzeug. In deiner Organisation nutzt du die freigegebenen Microsoft-Werkzeuge, und keines davon verlangt, dass du ein Modell herunterlädst oder installierst. Offene Modelle werden eine Ebene tiefer wichtig, wenn Entwickler etwas Eigenes bauen. Microsoft Foundry, die Entwicklerplattform in Azure, hat einen Katalog mit Tausenden Modellen, offene von Meta, Mistral und anderen neben den geschlossenen. Foundry Local betreibt eine Auswahl davon direkt auf einem Gerät, ohne Verbindung zur Cloud (Stand Dezember 2026). Ein offenes Modell heißt also nicht, die Microsoft-Umgebung zu verlassen.

Eine Organisation entscheidet sich dafür, wenn Daten eine bestimmte Umgebung nicht verlassen dürfen, wenn sie ein Modell will, das sich nicht über Nacht ändert, oder wenn für eine eng umrissene Aufgabe wie das Sortieren von Dokumenten ein kleines, günstiges Modell reicht.

Die Nachteile sind spürbar. Offene Modelle sind bei schwierigen Aufgaben, langen Dokumenten und Schlussfolgerungen in der Regel schwächer als die großen geschlossenen. Ein fertiger [KI-Assistent](./KI-Assistent.md), der in Word und Outlook sitzt, fehlt. Jemand muss das System betreiben, aktualisieren und absichern. Und die Fehler, die alle Sprachmodelle machen, etwa die [Halluzination](./Halluzination.md), treten genauso auf.

_Typischer Irrtum:_ „Open Source im eigenen Haus ist automatisch sicher.“ Die Daten bleiben im Haus, aber wer im Haus darauf zugreifen kann und ob das Modell Schwächen hat, bleibt offen. Ein offenes Modell verlagert die Verantwortung zur eigenen IT, es nimmt sie nicht weg.

_Im Alltag:_

> „Ich habe gelesen, dass man ein Open-Source-Modell auf dem eigenen Laptop laufen lassen kann. Kann ich mir eins für die Laborberichte installieren? Dann geht nichts in die Cloud.“
>
> „Nicht auf eigene Faust, das wäre Schatten-KI. Wenn es wirklich Bedarf gibt, kann die IT ein offenes Modell aus dem Foundry-Katalog bereitstellen. Für den Alltag ist Copilot mit deinem Arbeitskonto der freigegebene Weg.“
