---
description: Was die Datenschutz-Grundverordnung verlangt, wenn personenbezogene Daten in KI-Werkzeuge gelangen
english: GDPR and AI
aliases: [DSGVO]
---

Die DSGVO gilt für KI-Werkzeuge genauso wie für jede andere Software, die mit Daten über Menschen arbeitet. Sobald du [personenbezogene Daten](./Personenbezogene Daten.md) in einen [Prompt](./Prompt.md) schreibst oder eine Datei mit Namen hinzufügst, findet eine Verarbeitung statt, und für die braucht es eine Rechtsgrundlage.

Drei Dinge entscheiden in der Regel, ob eine Nutzung in Ordnung ist. Erstens die Rechtsgrundlage: Darf deine Organisation diese Daten für diesen Zweck verwenden, etwa aufgrund eines Vertrags oder eines berechtigten Interesses? Zweitens der Vertrag mit dem Anbieter: Ein externer Dienst, der Daten für euch verarbeitet, braucht einen Auftragsverarbeitungsvertrag (AVV), der regelt, was er mit den Daten tun darf. Drittens die Datenminimierung: Gib nur ein, was die Aufgabe braucht.

Hier unterscheiden sich privates Konto und freigegebenes Werkzeug. Bei privaten Konten von KI-Assistenten gibt es meist keinen AVV, und Eingaben können für das [Training](./Training.md) verwendet werden. Das ist mit der DSGVO kaum vereinbar. Wenn du Microsoft Copilot mit deinem Arbeitskonto nutzt, handelt Microsoft nach seinem Datenschutznachtrag als Auftragsverarbeiter für deine Organisation. Prompts und Antworten werden nicht zum Training der zugrunde liegenden Modelle verwendet, und für EU-Kunden bleibt die Verarbeitung in der Regel innerhalb der EU-Datengrenze (EU Data Boundary). Es gibt Ausnahmen, zum Beispiel Suchanfragen ans Web und einzelne Modelle, die Copilot nutzen kann (Stand Dezember 2026).

Praktisch heißt das: Mit Copilot im Arbeitskonto darfst du in der Regel Daten verarbeiten, die du ohnehin in deiner Arbeit verwendest, zum Beispiel eine Kundenmail zusammenfassen lassen. Copilot erreicht die E-Mails, Chats und Dateien, auf die du Zugriff hast. Das macht nicht jeden Zweck zulässig: Aus den Nachrichten eines Kollegen ein Profil zusammenzustellen, ist nicht gedeckt. Besondere Kategorien wie Gesundheitsdaten oder Gewerkschaftsmitgliedschaft brauchen immer eine eigene Prüfung. Entscheidungen mit rechtlicher Wirkung allein durch KI, etwa eine Absage an Bewerbende, sind in der Regel nicht zulässig. Baust du einen Agenten, der Daten über Menschen verarbeitet, binde den Datenschutz ein, bevor du ihn teilst. Daten über andere Menschen in einem privaten Konto wären ein typischer [Datenabfluss](./Datenabfluss.md).

In Österreich ist die Datenschutzbehörde zuständig. Im Zweifel fragst du eure Datenschutzbeauftragte, bevor du etwas eingibst.

_Typischer Irrtum:_ „Das grüne Schild in Copilot Chat heißt, dass alles erlaubt ist.“ Das Schild zeigt, dass der Vertrag mit Microsoft den Chat schützt, nicht, dass du diese Daten für diesen Zweck verwenden darfst.

_Im Alltag:_

> „Ich hab die Beschwerde von Frau Huber in mein privates ChatGPT eingefügt, damit ich eine nette Antwort bekomme.“
>
> „Das geht nicht: Dort haben wir keinen Vertrag, und bei uns sind nur die Microsoft-Werkzeuge freigegeben. Sag dem Datenschutz, was du eingegeben hast. Nimm nächstes Mal Copilot mit deinem Arbeitskonto, und lass den Namen weg.“
