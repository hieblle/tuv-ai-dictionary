---
description: Modelle, die neben Text auch Bilder, Audio oder Dateien verstehen oder erzeugen können
english: Multimodal
---

Multimodal nennt man ein [Modell](./Modell.md), das mit mehr als einer Art von Inhalt umgehen kann. Es liest nicht nur Text, sondern auch Bilder, Audio, Video oder Dateien, und manche Modelle erzeugen diese Inhalte auch.

Ein reines [Sprachmodell](./Sprachmodell.md) kennt nur Text. Ein multimodales Modell bekommt ein Foto und beschreibt, was darauf zu sehen ist, oder hört Gesprochenes und antwortet darauf. Technisch werden Bild und Ton dafür in dieselbe Art von Einheiten übersetzt, mit denen das Modell auch Text verarbeitet. Für dich sichtbar ist nur, dass du im Chatfenster ein Bild anhängen kannst oder ein Mikrofon siehst.

In Copilot Chat fügst du Bilder und Dateien über „Add content“ und dann „Upload images and files“ zu deinem Prompt hinzu. Im Arbeitsalltag ist das oft praktischer als Tippen. Du fotografierst das Whiteboard nach dem Meeting und lässt dir die Punkte als Liste ausgeben. Du machst einen Screenshot einer Fehlermeldung und fragst, was sie bedeutet. Du fotografierst das Typenschild einer Maschine und lässt die Angaben als Tabelle abtippen. Mit dem Mikrofon diktierst du einen Prompt, und wo Lizenz und Region die Sprachfunktionen einschließen, kannst du mit Copilot ein gesprochenes Gespräch führen. Besprechungen sind ein eigener Fall: Copilot in Teams arbeitet mit dem Transkript der Besprechung, siehe [Transkription](./Transkription.md). In Copilot Studio kann ein Prompt ein Bild oder ein PDF als Eingabe bekommen, mit den Grenzen, die Microsoft dokumentiert.

Die Grenzen liegen bei Genauigkeit und Detail. Handschrift auf dem Whiteboard liest das Modell manchmal falsch, besonders Zahlen und Namen. Aus dem Foto einer Tabelle holt es die Werte nicht immer in die richtige Spalte. Ein Bild ersetzt also nicht die Originaldatei. Wenn du die Excel-Datei hast, gib die Excel-Datei, nicht den Screenshot davon.

Dazu kommt die Datenfrage. Ein Foto vom Whiteboard oder von einem Prüfaufbau kann Namen, Kundennummern oder Preise enthalten, die du sonst nie in einen Chat tippen würdest. Für Bilder gelten dieselben Regeln wie für Text, also die [KI-Richtlinie](./KI-Richtlinie.md) deiner Organisation und die übliche Vorsicht bei [personenbezogenen Daten](./Personenbezogene Daten.md).

_Typischer Irrtum:_ „Das Modell kann Bilder“ heißt nicht automatisch, dass es Bilder auch erzeugen kann. Verstehen und Erzeugen sind getrennte Fähigkeiten. Copilot Chat bietet beides, aber deine Organisation kann das Erzeugen von Bildern abschalten.

_Im Alltag:_

> „Ich habe nach dem Workshop nur ein Foto vom Flipchart, die Hälfte ist Handschrift.“
>
> „Lad es in Copilot hoch, der ist multimodal und macht dir eine Liste daraus. Die Zahlen auf dem Flipchart prüf aber nach, da verliest er sich gern.“
