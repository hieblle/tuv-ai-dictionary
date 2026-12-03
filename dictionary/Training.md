---
description: Der Lernvorgang vor der Auslieferung, bei dem ein Modell aus riesigen Textmengen lernt; im Chat lernt es danach nichts dazu
english: Training
---

Training ist der Vorgang, bei dem ein [Modell](./Modell.md) lernt, Texte zu erzeugen. Dafür liest es vor der Auslieferung riesige Mengen an Text, etwa Webseiten, Bücher, Fachartikel und Programmcode, und stellt sich so ein, dass es übliche Fortsetzungen vorhersagen kann.

Der Ablauf hat zwei Phasen. In der ersten lernt das [Sprachmodell](./Sprachmodell.md) nur, wie Sprache aufgebaut ist und welche Inhalte in den Texten stehen. In der zweiten bringen ihm Menschen bei, hilfreich zu antworten, Anweisungen zu befolgen und heikle Fragen abzulehnen. Beides passiert beim Modellanbieter, dauert Wochen bis Monate und kostet viel Rechenleistung. Dann ist das Modell fertig. Was es danach weiß, ist sein [Trainingswissen](./Trainingswissen.md), und das Datum, bis zu dem die Texte reichen, ist sein [Knowledge Cutoff](./Knowledge Cutoff.md).

Im Chat lernt das Modell nichts dazu. Das ist der Punkt, der im Büro am häufigsten missverstanden wird. Wenn du Copilot heute erklärst, wie eure Berichtsnummern aufgebaut sind, weiß das Modell das morgen in einem neuen Chat nicht mehr. Das Modell selbst bleibt unverändert, nur der sichtbare Verlauf im Fenster hält die Information fest. Willst du etwas dauerhaft mitgeben, hast du drei Wege: eine [Prompt-Vorlage](./Prompt-Vorlage.md), eigene Anweisungen (Custom instructions) in den Personalisierungseinstellungen von Copilot oder einen Agenten mit festen Anweisungen und Wissensquellen, gebaut im [Agent Builder](./Agent Builder.md) oder in Copilot Studio. Copilot kann sich außerdem Dinge über dich chatübergreifend merken, siehe [Memory](./Memory.md). All das sind Notizen, die dem Modell jedes Mal mitgegeben werden. Training ist nichts davon.

Davon zu trennen ist die Frage, ob ein Anbieter deine Eingaben für das Training künftiger Modelle verwendet. Bei Chatbots für Privatkunden kann das mit einem privaten Konto je nach Einstellung passieren. Für Microsoft Copilot mit deinem Arbeitskonto sagt Microsoft zu, dass Prompts, Antworten und die Arbeitsdaten, auf die Copilot zugreift, nicht zum Training der zugrunde liegenden Modelle verwendet werden. Dasselbe gilt für Agenten in Copilot Studio. Mehr dazu unter [Datennutzung durch den Anbieter](./Datennutzung durch den Anbieter.md). Diese Zusage entscheidet nicht, was überhaupt in Copilot hinein darf. Das regeln die Vorgaben deiner Organisation.

_Typischer Irrtum:_ „Ich habe Copilot gestern beigebracht, wie unsere Berichtsnummern aufgebaut sind.“ Hast du nicht. Du hast es in einem Chatverlauf erwähnt. Das Training war lange vorher abgeschlossen.

_Im Alltag:_

> „Wenn ich unsere Audit-Checkliste in Copilot einfüge, lernt das Modell die dann und gibt sie an andere Firmen weiter?“
>
> „Nein. Im Chat lernt das Modell nichts, das Training ist abgeschlossen. Und mit deinem Arbeitskonto nutzt Microsoft deine Prompts nicht fürs Training. Ob die Checkliste überhaupt in Copilot darf, ist eine Frage für unsere KI-Richtlinie.“
