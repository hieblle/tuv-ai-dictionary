---
description: Agent, der Modell und Steuerung von Copilot nutzt und nur über Instructions, Knowledge und Aktionen eingerichtet wird
english: Declarative Agent
aliases: [Declarative Agent, Deklarative Agenten, Copilot Chat Agent, Copilot Agent, Copilot Extension]
---

Ein deklarativer Agent ist ein [Agent](./Agent.md), der auf dem Modell und der Steuerung von [Microsoft Copilot](./Microsoft Copilot.md) läuft. Du baust kein eigenes KI-System. Du beschreibst, was der Agent wissen, tun und lassen soll, und Copilot erledigt den Rest. Das meint „deklarativ“: Du erklärst das Ziel, statt den Weg zu programmieren.

Microsoft teilt Agenten für Copilot in zwei Arten: deklarative Agenten und [Custom Engine Agents](./Custom Engine Agent.md), die ihre eigene Steuerung mitbringen. Jeder Agent, den du im [Agent Builder in Copilot](./Agent Builder in Copilot.md) baust, ist ein deklarativer Agent.

Ein solcher Agent besteht aus wenigen Bausteinen. [Instructions](./Instructions.md) (Anweisungen) legen fest, wer der Agent ist, wie er antwortet und was er nicht tun soll. [Knowledge](./Knowledge.md) (Wissen) nennt die Quellen, aus denen er antwortet: SharePoint-Sites und Bibliotheken, OneDrive-Dateien, Teams-Chats, Websites oder Daten aus [Copilot Connectors](./Copilot Connectors.md). Gesprächsstarter zeigen den Nutzern, was sie fragen können. Aktionen lassen den Agenten in einem anderen System etwas tun, über ein [API-Plugin](./API-Plugin.md) oder einen [MCP](./MCP.md)-Server. Der Agent Builder kann solche Aktionen nicht hinzufügen. Dafür kopierst du den Agenten nach [Copilot Studio](./Copilot Studio.md) oder übergibst ihn an Entwickler.

Der Agent läuft dort, wo Copilot läuft: in [Microsoft Copilot Chat](./Microsoft Copilot Chat.md), in Teams, Word, Excel und Outlook. Weil er Modell, Sicherheit und Compliance von Microsoft 365 erbt, musst du nichts hosten. Er sieht nur Daten, die der angemeldete Nutzer ohnehin sehen darf.

Ein Hinweis zu den Namen, Stand Dezember 2026. Die Dokumentation von Microsoft spricht weiter von „declarative agents“. Copilot Studio nennt dieselbe Art von Agent seit Ende Oktober 2026 „Copilot Chat agent“, und Microsoft hat dort Topics, verbundene Agenten und Evaluierungen für sie angekündigt. Frühere Namen waren „Copilot Agent“ und „Copilot Extension“.

Zwei Grenzen solltest du kennen. Ein deklarativer Agent wird immer von einem Menschen im Chat gestartet. Er kann nicht von selbst auf eine eingehende E-Mail reagieren. Dafür braucht es einen [autonomen Agenten](./Autonomer Agent.md). Und er nutzt das Modell und die Steuerung, die Microsoft bereitstellt. Wer eine eigene Steuerlogik oder ein eigenes Modell braucht, braucht einen Custom Engine Agent.

Für die meisten Anliegen einer Fachabteilung reicht der deklarative Weg: ein Agent, der die Reisekostenrichtlinie erklärt, oder einer, der Fragen zu einer Prüfnorm aus der freigegebenen Bibliothek beantwortet.

_Typischer Irrtum:_ Ein deklarativer Agent ist kein abgespeckter Agent. Er nutzt dasselbe Modell und dieselbe Steuerung wie Copilot selbst, nur mit deinen Anweisungen und deinem Wissen.

_Im Alltag:_

> „Die IT sagt, unser FAQ-Agent für Audits sei ein deklarativer Agent. Heißt das, er kann weniger?“
>
> „Nein. Er läuft auf dem normalen Copilot, nur mit unseren Anweisungen und dem Audit-Handbuch als Wissen. Deshalb war er auch so schnell fertig. Eng wird es erst, wenn er in einem anderen System etwas anlegen soll.“
