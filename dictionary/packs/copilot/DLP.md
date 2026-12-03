---
description: Regeln gegen Datenverlust, als Purview-Richtlinien für das, was Copilot verarbeitet, und als Data Policies für Agenten
english: Data Loss Prevention
aliases: [Data Loss Prevention, Verhinderung von Datenverlust, Purview DLP, Data Policies, Datenrichtlinien, Power Platform DLP]
---

DLP (Data Loss Prevention, deutsch: Verhinderung von Datenverlust) steht für Regeln, die verhindern, dass vertrauliche Inhalte an Orte gelangen, an die sie nicht gehören. Rund um Copilot begegnet dir der Begriff an zwei Stellen, die leicht verwechselt werden. Microsoft Purview DLP legt fest, welche Inhalte [Microsoft Copilot](./Microsoft Copilot.md) verarbeiten darf. Data Policies (Datenrichtlinien) im Power Platform Admin Center legen fest, woraus ein Agent in [Copilot Studio](./Copilot Studio.md) gebaut werden darf.

Zuerst Purview. Dort gibt es einen eigenen Richtlinienort, der Stand Dezember 2026 „Microsoft Copilot, Copilot Chat, and Copilot Cowork“ heißt. Eine Richtlinie besteht aus Bedingung und Aktion. Die wichtigste Bedingung ist „Inhalt trägt ein bestimmtes Sensitivity Label“, die Aktion „Copilot am Verarbeiten des Inhalts hindern“. Eine Datei mit dem Label „Streng vertraulich“ taucht dann vielleicht noch in den Quellenangaben auf, ihr Inhalt fließt aber nicht in die Antwort ein, und in Word, Excel oder PowerPoint sind die Copilot-Funktionen für sie abgeschaltet. Agenten mit SharePoint-Wissen folgen derselben Regel. Wie Labels funktionieren, steht unter [Sensitivity Labels](./Sensitivity Labels.md). Andere Regeln schauen auf deinen Prompt: Enthält er einen sensiblen Informationstyp, etwa eine Kreditkartennummer, kann die Richtlinie die Websuche sperren oder, in der Vorschau, die ganze Antwort. Ebenfalls in der Vorschau ist eine Regel, die E-Mails externer Absender vom [Grounding](./Grounding.md) ausschließt, als Schutz gegen [Prompt Injection](./Prompt Injection.md). Eine Lücke: Dateien, die du im Chat hochlädst, werden nicht gescannt, nur der getippte Prompt.

Nun die Data Policies. Ein Admin sortiert Connectors pro [Environment](./Environments und Solutions.md) in die Gruppen Business, Non-business und Blocked. In Copilot Studio zählt fast alles als Connector: jeder [Power Platform Connector](./Power Platform Connectors.md), der als Tool dient, Wissensquellen wie hochgeladene Dokumente oder SharePoint, die [Channels](./Channels.md), Event Trigger, HTTP-Anfragen und der Chat ohne Anmeldung. Als [Maker](./Maker.md) siehst du das Ergebnis direkt. Ein gesperrter Connector, eine gesperrte Quelle oder ein gesperrter Channel ist ausgegraut, und wenn du mit der Maus darüberfährst, steht dort der Grund. Verstößt ein bestehender Agent gegen eine Richtlinie, scheitert das Veröffentlichen mit einem Fehlerbanner, dessen Details die Regel nennen. Das ist kein Fehler im System. Schick die Details an deinen Admin und frag, ob es eine freigegebene Alternative oder ein anderes Environment für deinen Anwendungsfall gibt.

Beides ersetzt keine saubere Berechtigungspflege. Was eine Person ohne Copilot öffnen darf, darf sie in der Regel weiterhin öffnen, siehe [Oversharing](./Oversharing.md).

_Typischer Irrtum:_ „DLP prüft alles, was ich Copilot gebe.“ Hochgeladene Dateien werden nicht gescannt. Was du hochladen darfst, entscheiden weiterhin du und die Regeln deiner Organisation.

_Im Alltag:_

> „Ich will meinen Agenten in Teams veröffentlichen, aber der Channel ist ausgegraut.“
>
> „Fahr mit der Maus darüber. Wenn dort eine Data Policy steht, hat der Admin diesen Channel für das Environment gesperrt. Schick ihm den Namen der Richtlinie und deinen Anwendungsfall und frag, welches Environment dafür gedacht ist.“
