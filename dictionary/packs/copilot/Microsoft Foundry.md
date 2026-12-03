---
description: Microsofts Entwicklerplattform auf Azure für Agenten und KI-Anwendungen mit Code, freier Modellwahl und Azure-Diensten
english: Microsoft Foundry
aliases: [Azure AI Foundry, Azure AI Studio, Foundry, Foundry Agent Service, Foundry Models, Modellkatalog]
---

Microsoft Foundry ist Microsofts Plattform auf Azure für Entwicklerinnen und Entwickler, die Agenten und KI-Anwendungen bauen. Wo [Copilot Studio](./Copilot Studio.md) die Werkstatt für Maker ist, die einen Agenten ohne Programmieren zusammenstellen, ist Foundry die Werkstatt für Softwareteams, die Code schreiben. Die Plattform hieß zuerst Azure AI Studio, dann Azure AI Foundry. Stand Dezember 2026 heißt sie Microsoft Foundry.

Der Modellkatalog (Foundry Models) bietet Tausende Modelle von Microsoft, OpenAI, Anthropic, Meta und anderen, darunter [Open-Source-Modelle](./Open-Source-Modell.md). Der Foundry Agent Service betreibt Agenten: einfache, die aus Anweisungen, einem Modell und Tools bestehen, und gehostete Agenten, bei denen Entwickler eigenen Code mitbringen und Foundry den Betrieb übernimmt. Dazu kommen Azure-Dienste für Suche, Dokumentenverarbeitung und Sprache sowie Werkzeuge für [Evals](./Evals.md) und Überwachung.

Wann verlässt ein Anwendungsfall Copilot Studio in Richtung Foundry? Wenn die Plattform im Weg steht. Typische Anzeichen: Die Lösung muss regelmäßig viele Websites durchsuchen, zum Beispiel Behördenseiten in mehreren Ländern. Die Nutzer melden sich ohne Microsoft-Arbeitskonto an, etwa in einem Kundenportal mit eigenem Login. Es braucht ein bestimmtes oder ein nachtrainiertes Modell. Tausende Dokumente sollen in einem Durchgang verarbeitet werden. Oder das Ergebnis ist Software, die Entwickler mit ihren eigenen Werkzeugen versionieren, testen und ausrollen. Solche Vorhaben gibst du an Entwickler ab, und deine Beschreibung des Anwendungsfalls wird zum Auftrag.

Mit dem Wechsel ändern sich zwei Dinge. Abgerechnet wird nach Azure-Verbrauch: Modellnutzung, Suche, Speicher und Hosting kosten nach Nutzung, egal welche Copilot-Lizenzen die Leute haben. Und die Verantwortung verschiebt sich: Sicherheit, [Guardrails](./Guardrails.md), Tests und Betrieb liegen bei dem Team, das die Lösung baut.

Foundry und Copilot Studio schließen einander nicht aus. Ein Foundry-Agent lässt sich als [Connected Agent](./Child Agents und Connected Agents.md) an einen Copilot-Studio-Agenten anbinden, Stand Dezember 2026 in der Vorschau. Entwickler können einen Foundry-Agenten auch in Microsoft Copilot und Teams veröffentlichen. Dort gilt er als [Custom Engine Agent](./Custom Engine Agent.md) und braucht für das ganze Unternehmen die Genehmigung des Admins. Außerdem kann ein Foundry-Agent einen Endpunkt für das [A2A-Protokoll](./A2A-Protokoll.md) anbieten. Ein häufiges Muster: Die schwere Verarbeitung läuft als Code in Foundry, und ein Copilot-Studio-Agent in Teams ist der Ort, an dem die Fachleute die Ergebnisse prüfen und freigeben.

_Typischer Irrtum:_ Foundry ist nicht das bessere Copilot Studio. Es ist ein anderes Werkzeug für ein anderes Team, und die meisten Anwendungsfälle einer Abteilung brauchen es nie.

_Im Alltag:_

> „Wir wollen die Websites der Behörden in zwölf Ländern beobachten und jede Woche eine Zusammenfassung der Änderungen bekommen. Kann ich das in Copilot Studio bauen?“
>
> „Das Durchsuchen und die Dokumentenverarbeitung gehören in ein Entwicklerprojekt auf Microsoft Foundry. Was wir selbst bauen können, ist der Agent in Teams, in dem eure Fachleute die Änderungen prüfen.“
