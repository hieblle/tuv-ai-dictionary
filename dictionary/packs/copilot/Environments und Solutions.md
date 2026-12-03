---
description: Umgebungen trennen Entwicklung, Test und Produktion, Solutions transportieren Agenten samt Zubehör dazwischen
english: Environments and solutions
aliases: [Umgebungen, Lösungen, Environment switcher, ALM, Application Lifecycle Management, Power Platform Pipelines, Component Collections]
---

Environments und Solutions sind die Bausteine, mit denen du Agenten in [Copilot Studio](./Copilot Studio.md) geordnet entwickelst, testest und betreibst. Ein Environment (Umgebung) ist ein abgeschlossener Bereich der Power Platform mit eigenen Daten, eigenen Berechtigungen und eigenen Verbindungen. Jeder Agent lebt in genau einer Umgebung. Eine Solution (Lösung) ist ein Behälter, der einen Agenten mit seinen Bestandteilen verpackt, damit du ihn von einer Umgebung in die nächste tragen kannst.

Die aktuelle Umgebung siehst du im Umgebungsumschalter rechts oben in Copilot Studio. Prüfe sie, bevor du einen Agenten anlegst: Ein Agent lässt sich später nicht einfach in eine andere Umgebung verschieben. Findest du deinen Agenten nicht, bist du oft nur in der falschen Umgebung.

Für alles, was in den Betrieb geht, sind getrennte Umgebungen üblich, mindestens eine für die Entwicklung und eine für die Produktion, oft mit einer Testumgebung dazwischen. Die Produktion sollte nicht die Standardumgebung sein, in der jeder Maker im Unternehmen bauen kann. Wer in welche Umgebung darf, regeln Sicherheitsrollen und Gruppen. Admins teilen außerdem pro Umgebung [Copilot Credits](./Copilot Credits.md) zu und legen Datenrichtlinien fest. Die Umgebung entscheidet also mit, welche Connectors und Kanäle du nutzen darfst.

Der Transport läuft so: In der Entwicklungsumgebung legst du den Agenten in eine eigene Solution. Du exportierst sie als „managed“, also schreibgeschützt, und importierst sie in Test und Produktion. Dort bearbeitet niemand den Agenten direkt, Änderungen kommen immer mit dem nächsten Import. Alles, was sich je Umgebung unterscheidet, etwa die SharePoint-Adresse, gehört in Umgebungsvariablen und Verbindungsreferenzen statt fest in den Agenten. Mehr dazu unter [Entities und Variables](./Entities und Variables.md). Power Platform Pipelines automatisieren den Ablauf. Dieses ganze Vorgehen heißt ALM, Application Lifecycle Management, und in der Regel betreibt es die IT gemeinsam mit dir.

Nicht alles reist mit. Verbundene [Channels](./Channels.md), das [Sharing](./Sharing.md), eine manuelle [Authentication](./Authentication.md) und das Symbol des Agenten richtest du in der Zielumgebung neu ein. Für wiederverwendbare Bausteine wie Topics, Wissen, Tools, Child Agents oder MCP-Verbindungen gibt es Component Collections, die du zwischen Agenten exportieren und importieren kannst.

_Typischer Irrtum:_ Eine Solution ist kein Backup. Sie transportiert einen Stand, aber Versionsverlauf und Rückweg müsst ihr selbst organisieren, du und die IT, zum Beispiel über Pipelines.

_Im Alltag:_

> „Der Agent läuft in meiner Umgebung gut. Kann ich ihn einfach mit der ganzen Abteilung teilen?“
>
> „Für einen Piloten ja. Für den Regelbetrieb legst du ihn in eine Solution, exportierst sie als managed und lässt sie von der IT in die Produktionsumgebung importieren. Die SharePoint-Adresse kommt in eine Umgebungsvariable.“
