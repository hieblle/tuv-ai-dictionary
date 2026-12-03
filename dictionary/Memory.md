---
description: Gedächtnis einer KI über Chats hinweg, in dem sie Vorlieben, Projekte und Fakten über dich speichert und später wieder nutzt
english: Memory
aliases: [Gedächtnis, Langzeitgedächtnis, Personalisierung]
---

Memory ist die Fähigkeit einer KI, sich Dinge über einzelne Chats hinaus zu merken: deine Rolle, deinen bevorzugten Ton, laufende Projekte, Entscheidungen aus der letzten Woche. Im nächsten Gespräch weiß die KI das noch, ohne dass du es wiederholst.

Das ist etwas anderes als das [Kontextfenster](./Kontextfenster.md) und der Chatverlauf. Das Kontextfenster ist das Kurzzeitgedächtnis innerhalb eines Gesprächs: alles, was in diesem Chat gesagt wurde, aber nichts darüber hinaus. Der Verlauf ist die Liste alter Chats, die du wieder öffnen kannst. Memory liegt dazwischen: Die KI schreibt ausgewählte Fakten in einen Speicher und holt sie in einen neuen Chat, wenn sie passen.

In Microsoft Copilot heißt die Funktion Copilot Memory, und du findest sie in den Chat-Einstellungen unter Personalization, deutsch Personalisierung (Stand Dezember 2026). Sie hat drei Teile mit je einem eigenen Schalter. Gespeicherte Erinnerungen (Saved memories) sind einzelne Fakten, die Copilot aus deinen Chats aufgreift oder die du ihn behalten lässt. Benutzerdefinierte Anweisungen (Custom instructions) sind Regeln, die du einmal schreibst und die für jede Antwort gelten, etwa „Antworte kurz und nenne den Abschnitt der Norm“. Über den Chatverlauf kann Copilot auf Details aus früheren Gesprächen zurückgreifen. Du kannst ansehen und löschen, was gespeichert ist. Microsoft führt die Funktion noch als Vorschau. Mit der Zusatzlizenz kennt Copilot außerdem deine Arbeitsumgebung, also Mail, Kalender und Dateien. Das ist aber kein Memory: Es wird jedes Mal frisch nachgeschlagen, siehe [Grounding](./Grounding.md).

Bei [Agenten](./Agent.md) ist Memory der Unterschied zwischen einer neuen Kollegin am ersten Tag und einer, die sich auskennt. Nicht jeder Agent hat es. In Copilot Studio hängt es davon ab, mit welcher Variante von Copilot Studio der Agent gebaut wurde, und viele Agenten beginnen jedes Gespräch bei null. Dann gehört dauerhaftes Wissen in die Anweisungen des Agenten und in seine Wissensquellen.

Datenschutz: Gespeichert wird, was die KI für merkenswert hält oder was du ihr sagst. Das können auch Kundennamen oder Gesundheitsangaben sein, die du nebenbei erwähnt hast. Schau deshalb regelmäßig in die Liste. Einen Chat zu löschen, löscht nicht die gespeicherten Erinnerungen, die daraus entstanden sind. Und Admins können die Funktion für die Organisation abschalten, laut Microsoft aber nicht einschränken, welche Art von Informationen darin landet. Gespeicherte [personenbezogene Daten](./Personenbezogene Daten.md) fallen unter die [DSGVO](./DSGVO und KI.md) wie alle anderen.

_Typischer Irrtum:_ Memory heißt nicht, dass die KI alles aus allen Chats weiß. Sie speichert nur ausgewählte Fakten, und was nicht gespeichert wurde, ist im nächsten Chat weg.

_Im Alltag:_

> „Copilot wusste heute von selbst, dass ich Antworten auf Englisch brauche. Woher?“
>
> „Das ist Memory. Du hast es letzte Woche einmal erwähnt, und er hat es sich gemerkt. Schau in den Einstellungen unter Personalisierung nach, was sonst noch gespeichert ist.“
