<!-- Diese Datei wird generiert. Änderungen bitte in internal/templates/ oder dictionary/ vornehmen. -->

# KI-Wörterbuch · TÜV AUSTRIA: Erweiterung Microsoft Copilot

**Begriffe rund um Microsoft Copilot, Copilot Studio und Agenten im Microsoft-Ökosystem.** Erweiterung zum [KI-Wörterbuch · TÜV AUSTRIA](README.de.md) bereitgestellt von [dbrains academy](https://dbrains.academy). [English version](README-copilot.md).

Diese Erweiterung richtet sich an Menschen, die aktiv mit Microsoft Copilot arbeiten, eigene Agenten in Copilot Studio bauen oder Copilot im Unternehmen einführen und verwalten. Sie setzt die allgemeinen Begriffe aus dem Hauptwörterbuch voraus und verlinkt dorthin.

Microsoft benennt Produkte und Funktionen oft um. Stand dieser Erweiterung: **Dezember 2026**. Wenn dir eine veraltete Bezeichnung auffällt, freuen wir uns über einen Hinweis als Issue oder Pull Request.

In der [Graph-Ansicht](https://hieblle.github.io/tuv-ai-dictionary/?lang=de&ext=copilot) ist dieses Add-on standardmäßig eingeblendet; die Kapitel lassen sich über die Kapitelliste rechts unten aus- und einblenden. Die Copilot-Begriffe docken dann an das allgemeine Netz an.

## Inhalt

<details>
<summary><strong>Kapitel 1: Copilot-Familie</strong> (9 Begriffe)</summary>

- [Microsoft Copilot](#microsoft-copilot)
- [Microsoft Copilot Chat](#microsoft-copilot-chat)
- [Copilot Pages](#copilot-pages)
- [Copilot Workspaces](#copilot-workspaces)
- [Researcher und Analyst](#researcher-und-analyst)
- [Copilot Memory](#copilot-memory)
- [Scheduled Tasks](#scheduled-tasks)
- [Agent Builder in Copilot](#agent-builder-in-copilot)
- [Copilot Studio](#copilot-studio)

</details>

<details>
<summary><strong>Kapitel 2: Agenten in Copilot</strong> (7 Begriffe)</summary>

- [Deklarativer Agent](#deklarativer-agent)
- [Custom Engine Agent](#custom-engine-agent)
- [Autonomer Agent](#autonomer-agent)
- [Event Trigger](#event-trigger)
- [Copilot Connectors](#copilot-connectors)
- [API-Plugin](#api-plugin)
- [SharePoint-Agent](#sharepoint-agent)

</details>

<details>
<summary><strong>Kapitel 3: Copilot Studio: Grundlagen</strong> (15 Begriffe)</summary>

- [Harness in Copilot Studio](#harness-in-copilot-studio)
- [Topics](#topics)
- [Trigger](#trigger)
- [Tools](#tools)
- [Power Platform Connectors](#power-platform-connectors)
- [Knowledge](#knowledge)
- [Generative Answers](#generative-answers)
- [Generative Orchestration](#generative-orchestration)
- [Instructions](#instructions)
- [Entities und Variables](#entities-und-variables)
- [Agent Flows](#agent-flows)
- [Prompt Tool](#prompt-tool)
- [Model Selection](#model-selection)
- [Maker](#maker)
- [Power Automate](#power-automate)

</details>

<details>
<summary><strong>Kapitel 4: Copilot Studio: Fortgeschritten</strong> (11 Begriffe)</summary>

- [MCP in Copilot Studio](#mcp-in-copilot-studio)
- [Computer Use in Copilot Studio](#computer-use-in-copilot-studio)
- [Child Agents und Connected Agents](#child-agents-und-connected-agents)
- [A2A-Protokoll](#a2a-protokoll)
- [Test Panel und Activity Map](#test-panel-und-activity-map)
- [Agent Evaluations](#agent-evaluations)
- [Channels](#channels)
- [Environments und Solutions](#environments-und-solutions)
- [Authentication](#authentication)
- [Sharing](#sharing)
- [Microsoft Foundry](#microsoft-foundry)

</details>

<details>
<summary><strong>Kapitel 5: Daten und Sicherheit</strong> (9 Begriffe)</summary>

- [Microsoft Graph](#microsoft-graph)
- [Semantischer Index](#semantischer-index)
- [Work-Grounding und Web-Grounding](#work-grounding-und-web-grounding)
- [Security Trimming](#security-trimming)
- [Oversharing](#oversharing)
- [Sensitivity Labels](#sensitivity-labels)
- [DLP](#dlp)
- [Enterprise Data Protection](#enterprise-data-protection)
- [EU Data Boundary](#eu-data-boundary)

</details>

<details>
<summary><strong>Kapitel 6: Lizenzen und Kosten</strong> (2 Begriffe)</summary>

- [Copilot-Lizenzen](#copilot-lizenzen)
- [Copilot Credits](#copilot-credits)

</details>


## Kapitel 1: Copilot-Familie

### Microsoft Copilot

Microsoft Copilot ist der KI-Assistent von Microsoft für die Arbeit. Du nutzt ihn in der Copilot-App, im Browser unter copilot.cloud.microsoft und direkt in Word, Excel, PowerPoint, Outlook und Teams. Bis Herbst 2026 hieß das Produkt Microsoft 365 Copilot. Stand Dezember 2026 verwendet Microsofts Dokumentation den neuen Namen, die kostenpflichtige Lizenz heißt aber weiterhin „Microsoft 365 Copilot“.

Der Name ist die häufigste Stolperfalle, denn mehrere Dinge heißen Copilot. [Microsoft Copilot Chat](#microsoft-copilot-chat) ist der Chat, den alle mit einem Microsoft-365-Arbeitskonto bekommen. Was Copilot darüber hinaus kann, hängt von deiner Lizenz ab, siehe [Copilot-Lizenzen](#copilot-lizenzen). GitHub Copilot für Entwickler, Security Copilot für Sicherheitsteams und [Copilot Studio](#copilot-studio) zum Bauen von Agenten sind eigene Produkte mit eigener Lizenzierung. Dieselbe App bedient auch private Microsoft-Konten. Bist du mit dem Arbeitskonto angemeldet, siehst du unter deinem Profil das Label „Work“ und das grüne Schild der [Enterprise Data Protection](#enterprise-data-protection).

Mit der kostenpflichtigen Lizenz antwortet Copilot aus deinen Arbeitsdaten: Mails, Dateien, Besprechungen, Kalender und Chats. Er erreicht sie über [Microsoft Graph](#microsoft-graph) und Work IQ, die Schicht, über die Copilot und Agenten mit den Inhalten deiner Organisation arbeiten. Das ist [Work-Grounding](#work-grounding-und-web-grounding): Copilot holt zuerst passende Inhalte und baut die Antwort darauf auf. Mit der Schaltfläche „Work IQ“ im Chat schaltest du die Arbeitsdaten ein und aus. Copilot sieht nur, was du selbst sehen darfst. Deshalb bekommen zwei Kolleginnen auf dieselbe Frage verschiedene Antworten, und deshalb fallen alte Freigabefehler plötzlich auf ([Oversharing](#oversharing)).

Rund um den Chat gibt es weitere Bausteine: [Copilot Pages](#copilot-pages) für Ergebnisse, an denen du weiterarbeitest, [Copilot Workspaces](#copilot-workspaces) für gemeinsamen Projektkontext, die Agenten [Researcher und Analyst](#researcher-und-analyst) und den [Agent Builder](#agent-builder-in-copilot) für eigene Agenten. Stand Dezember 2026 führt Microsoft eine neue Startseite namens Home ein, auf der Chat und Cowork zusammenkommen. Cowork erledigt Aufgaben für dich und wird nach Verbrauch abgerechnet.

Die Sprachmodelle hinter Copilot kommen von mehreren Anbietern, darunter OpenAI und Anthropic. Standardmäßig wählt Copilot für jede Anfrage selbst ein Modell. Welche zur Verfügung stehen, legen eure Admins fest.

Im Alltag ist Copilot ein [KI-Assistent](README.de.md#ki-assistent), der Vorarbeit übernimmt und trotzdem geprüft werden muss. Er fasst einen langen Mailverlauf zusammen, entwirft die Antwort oder bereitet dich mit den letzten Berichten auf ein Audit vor.

_Typischer Irrtum:_ „Wir haben Copilot“ heißt oft nur, dass Copilot Chat verfügbar ist. Die kostenpflichtige Lizenz erkennst du daran, dass Copilot deine Mails und Dateien von selbst findet.

_Im Alltag:_

> „Ich habe Copilot in Teams, aber er findet meine Mails nicht. Ist der kaputt?“
>
> „Du hast wahrscheinlich Copilot Chat ohne die kostenpflichtige Lizenz. Schau auf das Label unter deinem Namen in der Copilot-App. Bis dahin öffnest du die Mail oder hängst sie an.“

### Microsoft Copilot Chat

Microsoft Copilot Chat ist der KI-Chat, den alle mit einem geeigneten Microsoft-365-Arbeitskonto nutzen können, ohne die kostenpflichtige Copilot-Lizenz. Du erreichst ihn unter copilot.cloud.microsoft, in der Copilot-App am Rechner und am Handy, im Edge-Browser, in Outlook und in Teams. Er beantwortet Fragen mit Hilfe des Webs, schreibt und überarbeitet Texte, wertet hochgeladene Dateien aus und erstellt Bilder.

Der Name hat mehrfach gewechselt: Bing Chat Enterprise, dann einfach Copilot, dann Microsoft 365 Copilot Chat. In älteren Texten steht auch „Business Chat“ oder „BizChat“. Stand Dezember 2026 heißt er Microsoft Copilot Chat, und das Label unter deinem Profil lautet „Copilot Chat (Basic)“.

Der wichtigste Unterschied zu [Microsoft Copilot](#microsoft-copilot) mit kostenpflichtiger Lizenz ist das Grounding. Copilot Chat arbeitet mit Webdaten. Inhalte deiner Organisation nutzt er nur, wenn du sie mitgibst: Du fügst einen Text ein, lädst eine Datei hoch oder nutzt den Chat in Outlook oder Teams, wo er das geöffnete Element sieht. Dein Postfach, deinen Kalender oder SharePoint durchsucht er nicht von selbst. Mit der kostenpflichtigen Lizenz kommt im selben Chat das [Work-Grounding](#work-grounding-und-web-grounding) dazu, und Copilot zieht Arbeitsdaten selbst heran. Die Details stehen unter [Copilot-Lizenzen](#copilot-lizenzen).

Der zweite Unterschied ist die Kapazität. Ohne die kostenpflichtige Lizenz gelten für Funktionen wie die Bilderstellung Fair-Use-Grenzen. Die Zahlen veröffentlicht Microsoft nicht. Erreichst du eine Grenze, sagt Copilot dir das im Produkt. Das ist keine Störung. Lizenzierte Nutzer haben Vorrang.

Copilot Chat ist trotzdem ein vollwertiges Arbeitswerkzeug. Er läuft unter [Enterprise Data Protection](#enterprise-data-protection): Prompts und Antworten sind durch dieselben Zusagen geschützt wie deine Mails und Dateien und werden nicht zum Training der Modelle verwendet. Das grüne Schild im Chat zeigt, dass der Schutz aktiv ist. Deshalb erlauben viele Organisationen Copilot Chat und keine privaten Chatbots: Ein privates Konto bei einem anderen Assistenten bietet diese Zusagen nicht ([Schatten-KI](README.de.md#schatten-ki)).

Einiges funktioniert auch ohne die kostenpflichtige Lizenz: [Copilot Pages](#copilot-pages), [Copilot Workspaces](#copilot-workspaces) mit weniger Quellen und Agenten, die nur mit Anweisungen und öffentlichen Websites arbeiten. Agenten, die Daten deiner Organisation nutzen, gibt es nur, wenn eure Admins die nutzungsbasierte Abrechnung eingerichtet haben ([Copilot Credits](#copilot-credits)). [Researcher und Analyst](#researcher-und-analyst) brauchen die kostenpflichtige Lizenz. Admins können den Chat anheften, die Websuche abschalten oder den Zugriff ganz entfernen.

_Typischer Irrtum:_ Copilot Chat ist keine abgespeckte Testversion. Er hat Webzugriff und dieselben Datenschutzzusagen. Was fehlt, ist der automatische Zugriff auf deine Arbeitsdaten.

_Im Alltag:_

> „Darf ich den Entwurf des Prüfberichts in Copilot Chat einfügen?“
>
> „Mit deinem Arbeitskonto ja, wenn unsere KI-Richtlinie das für diese Art von Daten erlaubt. Achte auf das grüne Schild, und lass Namen weg, die niemand braucht.“

### Copilot Pages

Copilot Pages ist eine Seite neben dem Chat, auf der aus einer Antwort von Copilot ein bleibender Inhalt wird. Statt eine gute Antwort aus dem Chat zu kopieren, öffnest du die drei Punkte darunter und wählst „Edit in Pages“. Die Antwort landet auf einer Seite, die bestehen bleibt, die du teilen kannst und die mehrere Personen gleichzeitig bearbeiten.

Die Seite öffnet sich neben dem Chat. Auf der einen Seite fragst du weiter, auf der anderen baust du das Ergebnis. Du schreibst selbst auf der Seite oder sagst Copilot, er soll einen Abschnitt kürzen, eine Tabelle ergänzen oder eine Frage zum vorhandenen Inhalt beantworten. Du kannst auch gleich mit einer Seite beginnen: über das Plus im Eingabefeld und dann „Draft page or code“, oder du bittest Copilot einfach, eine Seite zu erstellen.

Stand Dezember 2026 findest du deine Seiten in der Copilot Library in der linken Navigation der Copilot-App, zusammen mit den Bildern, die du erstellt hast. Technisch sind neue Seiten .page-Dateien. Ältere waren Loop-Dateien, beide funktionieren weiter. Sie liegen im Microsoft-365-Speicher deiner Organisation. Über einen Freigabelink öffnen Kolleginnen und Kollegen die Seite und sehen deine Änderungen live. Der Chat, aus dem die Seite stammt, bleibt privat. Mehrere Seiten, Dateien und Chats zu einem Thema lassen sich in [Copilot Workspaces](#copilot-workspaces) sammeln.

Im Alltag wird so aus einer Frage ein Arbeitsentwurf. Du lässt Copilot drei Angebote für neue Messgeräte vergleichen, übernimmst die Tabelle auf eine Seite, ergänzt eine Spalte mit der Einschätzung deines Teams und teilst die Seite mit deiner Abteilungsleiterin. Sie schreibt ihre Fragen dazu, du fragst Copilot daneben und trägst die Antworten ein.

Laut Microsoft ist Pages für Arbeitskonten mit SharePoint- oder OneDrive-Speicher verfügbar, auch mit [Microsoft Copilot Chat](#microsoft-copilot-chat) ohne die kostenpflichtige Lizenz. Admins können das Erstellen von Seiten per Richtlinie abschalten.

Was Copilot auf die Seite geschrieben hat, ist nicht besser geprüft als im Chat. Zahlen, Quellen und Zitate verdienen dieselbe Kontrolle wie immer ([Halluzination](README.de.md#halluzination)). Und wer eine Seite teilt, teilt auch, was Copilot aus Arbeitsdaten geholt hat. Prüf vor dem Teilen, ob alles darauf für die Empfänger bestimmt ist ([Vertraulichkeit](README.de.md#vertraulichkeit)).

_Typischer Irrtum:_ Eine Seite ist kein Export. Sie bleibt mit Copilot verbunden und wird gemeinsam bearbeitet, anders als eine Kopie in Word.

_Im Alltag:_

> „Ich habe die Copilot-Zusammenfassung in den Teamchat kopiert, und jetzt haben drei Leute drei Versionen.“
>
> „Nimm beim nächsten Mal ‚Edit in Pages‘. Dann gibt es eine Seite, alle arbeiten darauf, und du fragst Copilot direkt daneben weiter.“

### Copilot Workspaces

Copilot Workspaces ist der neue Name von Copilot Notebooks. Ein Workspace ist ein Ort in [Microsoft Copilot](#microsoft-copilot), an dem du und dein Team alles zu einem Thema sammelt und gemeinsam mit Copilot daran arbeitet. Microsoft führt den neuen Namen seit Ende Oktober 2026 schrittweise ein. Stand Dezember 2026 kann in der App und auf Hilfeseiten deshalb noch „Notebooks“ stehen. Bestehende Notebooks werden automatisch zu Workspaces. Laut Microsoft geht dabei nichts verloren, und keine Funktion fällt weg.

Der Kern ist gleich geblieben. Du fügst Quellen hinzu, bei Microsoft „References“: Word-, Excel-, PowerPoint- und PDF-Dateien, [Copilot Pages](#copilot-pages), OneNote-Seiten, Links. Mit der kostenpflichtigen Lizenz kommen Mails, Teams-Besprechungen und ganze SharePoint-Ordner dazu. Stellst du im Workspace eine Frage, antwortet Copilot nur aus diesen Quellen. Er durchsucht nicht dein ganzes OneDrive, nicht dein Postfach und nicht das Web.

Im normalen Chat mit [Work-Grounding](#work-grounding-und-web-grounding) entscheidet Copilot selbst, welche Mails und Dokumente er heranzieht. Bei einem klar umrissenen Thema ist das oft zu breit. Im Workspace legst du den [Kontext](README.de.md#kontext) selbst fest. Aus den Quellen erstellt Copilot auch Zusammenfassungen, Word-Dokumente, Präsentationen oder eine Audio-Übersicht.

Neu ist der Fokus auf Teams. Du lädst Kolleginnen und Kollegen ein, ihr arbeitet gleichzeitig an denselben Dateien und Seiten und seht, wer woran sitzt. Für die eigene Arbeit bietet Microsoft „Projects“ auf der Home-Seite der Copilot-App an. Workspaces sind für die Arbeit in der Gruppe gedacht.

Du findest Workspaces in der linken Navigation der Copilot-App. Eine ausführlichere Ansicht derselben Inhalte gibt es in OneNote. Laut Microsoft nutzt Copilot pro Workspace bis zu 300 Quellen für seine Antworten. Wer [Microsoft Copilot Chat](#microsoft-copilot-chat) ohne die kostenpflichtige Lizenz nutzt, kann bis zu 50 Quellen hinzufügen und nur einfachere Arten wie Dateien und öffentliche Links. Voraussetzung ist SharePoint- oder OneDrive-Speicher.

Ein typischer Einsatz: ein Workspace für ein Zertifizierungsprojekt mit Angebot, Vertrag, Auditberichten und den Mails des Kunden.

Ein Workspace ist so aktuell wie seine Quellen. Wer veraltete Dokumente drin lässt, bekommt Antworten aus veralteten Dokumenten. Und Copilot kann beim Zusammenfassen Details verwechseln. Bei wichtigen Zahlen öffnest du die zitierte Stelle ([Halluzination](README.de.md#halluzination)).

_Typischer Irrtum:_ Jemanden einzuladen heißt nicht, nur den Chat zu zeigen. Alle Eingeladenen können bearbeiten, und das Teilen kann ihnen auch Zugriff auf die enthaltenen Dateien geben. Prüf vorher die Quellen ([Oversharing](#oversharing)).

_Im Alltag:_

> „Copilot zieht bei Fragen zum Projekt Huber ständig das alte Angebot von 2024 heran.“
>
> „Leg einen Workspace für Huber an, das hieß früher Notebook. Nimm nur das aktuelle Angebot, den Vertrag und die letzten Berichte rein. Dann bleibt Copilot in diesem Rahmen.“

### Researcher und Analyst

Englisch: *Researcher and Analyst*

Researcher und Analyst sind zwei Agenten, die Microsoft mit [Microsoft Copilot](#microsoft-copilot) mitliefert. Beide arbeiten eine Aufgabe in mehreren Schritten durch, bevor sie antworten ([Reasoning](README.de.md#reasoning)), und beide brauchen deutlich länger als der normale Chat. Researcher ist für Recherche gebaut, Analyst für Daten.

Researcher ist das, was andere Produkte [Deep Research](README.de.md#deep-research) nennen, mit Zugriff auf deine Arbeitsumgebung. Er zerlegt eine Frage in Teilfragen, stellt oft erst Rückfragen und durchsucht dann die Mails, Besprechungen, Dateien und Chats, auf die du Zugriff hast, angebundene Systeme und das Web. Das Ergebnis ist ein gegliederter Bericht mit Quellenangaben. Du kannst die Suche auf Arbeitsinhalte oder auf das Web begrenzen oder beides nutzen. Laut Microsoft dauern einfache Anfragen unter fünf Minuten, aufwendige 10 bis 45 Minuten. Eine typische Anfrage: „Fass zusammen, was wir intern zur neuen Maschinenverordnung wissen, und ergänze den aktuellen Stand der Normen.“

Analyst ist das Gegenstück für Daten. Du hängst Excel-Tabellen, CSV-Dateien oder andere Daten an und stellst eine Frage in normaler Sprache. Analyst berechnet Kennzahlen, sucht Trends und Ausreißer und liefert einen Bericht mit Diagrammen und Tabellen. Beispiel aus einem Labor: „Hier sind die Messreihen der letzten drei Jahre je Prüfstand. Wo driften die Werte, und was fällt auf?“ Für Tabellenaufgaben empfiehlt Microsoft Analyst.

Analyst findest du in der Copilot-App unter „Agents“. Researcher steht dort ebenfalls und zusätzlich im Eingabefeld unter dem Plus als „Research a topic“. Beide brauchen die kostenpflichtige Lizenz ([Copilot-Lizenzen](#copilot-lizenzen)). [Microsoft Copilot Chat](#microsoft-copilot-chat) allein enthält sie nicht. Dazu kommt ein Kontingent: Stand Dezember 2026 nennt Microsoft höchstens 25 Researcher-Anfragen pro Person und Monat.

In Researcher kannst du das Modell wählen, auch Modelle von Anthropic, wenn eure Admins das freigeschaltet haben. Admins können beide Agenten für die Organisation auch sperren.

Was herauskommt, ist Vorarbeit, kein fertiges Ergebnis. Researcher nennt seine Quellen, und die wichtigen solltest du öffnen, bevor eine Zahl in einen Bericht für einen Kunden wandert ([Halluzination](README.de.md#halluzination)). Analyst kann deine Daten falsch deuten, auch wenn die Rechnung selbst stimmt. Beide sehen nur, was du sehen darfst, und halten sich an die Datenschutzregeln deiner Organisation, etwa an [DLP](#dlp)-Richtlinien.

_Typischer Irrtum:_ Researcher ist nicht einfach „Chat mit Websuche“. Er plant, fragt nach, sucht in mehreren Runden und braucht dafür Minuten. Für eine Antwort in Sekunden nimmst du den normalen Chat.

_Im Alltag:_

> „Ich habe Researcher gefragt, wann das nächste Teammeeting ist, und das hat fünf Minuten gedauert.“
>
> „Dafür ist er nicht da, und es hat eine deiner Anfragen im Monat verbraucht. Frag das den Chat. Heb dir Researcher für den Normenvergleich auf, der dich sonst einen Tag kostet.“

### Copilot Memory

Copilot Memory ist die Personalisierung in [Microsoft Copilot](#microsoft-copilot). Copilot merkt sich Dinge über dich, die über einen einzelnen Chat hinaus gelten: deine Rolle, deine bevorzugte Sprache, wie du Zusammenfassungen gern hast. Im nächsten Gespräch nutzt er sie, ohne dass du dich wiederholst. Das allgemeine Prinzip steht unter [Memory](README.de.md#memory). Microsofts Hilfeseiten nennen die Funktion auch „Memory in Work IQ“.

Die Personalisierung hat mehrere Teile. Saved Memories sind einzelne Fakten. Copilot schlägt vor, etwas zu speichern, das wichtig wirkt, oder du sagst es ausdrücklich: „Merk dir, dass ich Managementsysteme auditiere und Feststellungen mit Normkapitel brauche.“ Der Hinweis „Memory updated“ bestätigt das. Custom Instructions sind Regeln für jede Antwort, etwa „Antworte kurz und auf Deutsch“. Aus deinem Chatverlauf leitet Copilot ab, was dir wichtig ist. Work Insights stammen aus deinen Arbeitsinhalten, zum Beispiel dein Schreibstil in Mails. Mit der Frage „Was weißt du über mich?“ bekommst du eine Übersicht.

Du verwaltest das alles in der Copilot-App unter „Settings and more“, dann „Chat settings“, dann „Personalization“. Dort siehst und löschst du gespeicherte Erinnerungen oder schaltest die Teile ab. Einen Chat zu löschen löscht nicht die Erinnerungen, die daraus entstanden sind. Ein temporärer Chat nutzt und verändert das Memory nicht. Die Aufbewahrungsregeln deiner Organisation können für ihn trotzdem gelten.

Laut Microsoft liegen die Erinnerungen in einem verborgenen Ordner deines Exchange-Postfachs, also im Microsoft 365 deiner Organisation. Admins steuern die Funktion über die Einstellung „Enhanced personalization“. Sie ist standardmäßig an. Ist sie aus, kannst du Memory nicht einschalten. Stand Dezember 2026 führt Microsofts Admin-Dokumentation Personalisierung und Memory weiterhin als Preview. Verfügbar ist die Funktion in [Microsoft Copilot Chat](#microsoft-copilot-chat) mit und ohne kostenpflichtige Lizenz.

Im Alltag spart Memory Wiederholungen. Es sammelt aber auch, was du nebenbei erwähnst: Kundennamen, eine Krankmeldung, einen Konflikt im Team. Schau regelmäßig in die Liste und lösch, was dort nicht hingehört ([personenbezogene Daten](README.de.md#personenbezogene-daten)).

Ein Detail für die Compliance: Laut Microsoft gelten die üblichen Aufbewahrungsrichtlinien nicht für Erinnerungen, und Memory-Aktionen erzeugen keine Einträge im Audit-Protokoll. Admins können gespeicherte Erinnerungen trotzdem über eDiscovery finden und löschen. Wer für Datenschutz zuständig ist, sollte das wissen.

_Typischer Irrtum:_ Memory ist kein Grounding. Was Copilot in deinem Postfach und deinen Dateien findet, holt er jedes Mal frisch über [Microsoft Graph](#microsoft-graph). Im Memory stehen nur ausgewählte Fakten über dich und deine Vorlieben.

_Im Alltag:_

> „Copilot schreibt meine Mail-Entwürfe plötzlich auf Englisch, das wollte ich nie.“
>
> „Schau in den Chat-Einstellungen unter Personalization nach. Wahrscheinlich hat er sich etwas aus einem englischen Projekt gemerkt. Lösch die Erinnerung oder schreib in deine Custom Instructions, dass Mails auf Deutsch sein sollen.“

### Scheduled Tasks

Scheduled Tasks (geplante Aufgaben) sind [Prompts](README.de.md#prompt) in [Microsoft Copilot](#microsoft-copilot), die du einmal schreibst und dann zu festen Zeiten von selbst laufen lässt. Früher hießen sie Scheduled Prompts: Microsoft benennt sie gerade um, Stand Dezember 2026 steht auf den Hilfeseiten Scheduled Tasks. Jeden Montag um acht eine Zusammenfassung der Mails vom Wochenende. Jeden Freitag die offenen Punkte aus den Besprechungen der Woche. Copilot führt den Prompt zur gewählten Zeit aus, und die Antwort wartet in deiner Chatliste.

Du legst eine geplante Aufgabe aus dem Chat an. Schreib den Prompt wie gewohnt und prüf, ob die Antwort passt. Dann fährst du mit der Maus über den Prompt und wählst „Schedule this“. Du legst fest, wann und wie oft er läuft. Fertige Antworten stehen fett und mit eigenem Symbol in der Chatliste. Die Übersicht liegt im Task Hub: Wähl das Aufgaben-Symbol oben in der linken Leiste und öffne den Reiter „Scheduled“. Dort führst du eine Aufgabe sofort aus, änderst, pausierst oder löschst sie.

Die Grenzen, Stand November 2026: Du brauchst die kostenpflichtige Lizenz ([Copilot-Lizenzen](#copilot-lizenzen)). Microsoft erlaubt pro Person bis zu 10 aktive und insgesamt 50 Zeitpläne. Die neue Version funktioniert in Copilot Chat im Browser und in der Desktop-App. Teams, Outlook und die Handy-App sind zunächst nicht dabei. Die Aufgabe läuft mit deinen Rechten und sieht genau das, was du siehst.

Ein Datum ist wichtig, wenn du die Funktion schon nutzt. Laut Microsoft werden die älteren Scheduled Prompts am 31. Dezember 2026 eingestellt und laufen danach nicht mehr. Willst du einen Zeitplan behalten, leg ihn als neue geplante Aufgabe noch einmal an. Frühere Antworten bleiben im Chatverlauf.

Der Nutzen liegt bei Aufgaben, die immer gleich sind und bei denen eine [Prompt-Vorlage](README.de.md#prompt-vorlage) schon gut funktioniert. Gib das Ausgabeformat vor, etwa „Tabelle mit Absender, Thema, Handlungsbedarf“. Schreib auch dazu, was Copilot nicht tun darf. In Microsofts eigenen Beispielen soll Copilot vor dem Senden um Freigabe fragen und den Kalender nicht ändern.

Das ist etwas anderes als ein [autonomer Agent](#autonomer-agent) in Copilot Studio. Eine geplante Aufgabe wiederholt einen Prompt zu einer festen Zeit unter deinem Konto. Ein autonomer Agent reagiert auf Ereignisse, nutzt Werkzeuge in anderen Systemen und arbeitet für ein ganzes Team. Für echte [Workflow-Automatisierung](README.de.md#workflow-automatisierung) ist der Agent das richtige Mittel.

_Typischer Irrtum:_ Eine geplante Antwort ist keine geprüfte Antwort. Niemand hat sie angesehen, bevor sie ankam. Lies sie, bevor du etwas weiterleitest.

_Im Alltag:_

> „Meine Montagsübersicht der Wochenend-Mails ist noch ein alter Scheduled Prompt.“
>
> „Dann leg sie vor Jahresende als Scheduled Task neu an. Öffne den Prompt, wähl ‚Schedule this‘ und stell Montag acht Uhr ein. Die alten laufen dann nicht mehr.“

### Agent Builder in Copilot

Englisch: *Agent Builder in Copilot*

Der Agent Builder in Copilot ist der einfache Weg, einen eigenen [Agenten](README.de.md#agent) zu bauen. Du öffnest ihn in Copilot Chat über „New agent“, beschreibst in normaler Sprache, was der Agent tun soll, fügst Wissen hinzu und probierst ihn im selben Fenster aus. Das allgemeine Konzept steht unter [Agent Builder](README.de.md#agent-builder). Ältere Texte nennen Microsofts Werkzeug Copilot Studio lite. Stand Dezember 2026 heißt es Agent Builder.

Der Builder hat drei Reiter. Unter „Describe“ führst du ein Gespräch: „Ich brauche einen Agenten, der Fragen zu unserer Audit-Checkliste beantwortet und bei Unklarheiten an die leitende Auditorin verweist.“ Copilot macht daraus Name, Beschreibung und Anweisungen. Unter „Configure“ siehst du dieselben Felder als Formular und passt sie von Hand an: die [Instructions](#instructions) mit bis zu 8.000 Zeichen, die Wissensquellen und die Startvorschläge (Starter Prompts). Unter „Try it“ testest du den Agenten.

Wissen kann aus öffentlichen Websites, SharePoint-Dateien und -Ordnern, hochgeladenen Dateien und [Copilot Connectors](#copilot-connectors) kommen, mit der kostenpflichtigen Lizenz auch aus deinen Mails und Teams-Chats. Der Agent kann Dokumente, Diagramme und Bilder erstellen. Stand Dezember 2026 lassen sich auch Skills hinzufügen, also verpackte Anleitungen für eine wiederkehrende Aufgabe.

Heraus kommt ein [deklarativer Agent](#deklarativer-agent): Er nutzt Modell und Orchestrierung von Copilot und bringt eigene Anweisungen und eigenes Wissen mit. Zuerst ist er privat. Du teilst ihn mit einzelnen Personen oder Gruppen oder reichst ihn für den Katalog deiner Organisation ein. Dafür braucht es die Freigabe eines Admins.

Ein Builder-Agent kann nicht in anderen Systemen handeln: kein Ticket anlegen, keinen Workflow starten, keine Anbindung an eine Fachanwendung. In Teams-Gruppenchats funktioniert er nicht. Dafür wechselst du zu [Copilot Studio](#copilot-studio). Einen Builder-Agenten kannst du dorthin kopieren und weiterbauen.

Zur Lizenz: Ohne die kostenpflichtige Lizenz kannst du bauen, solange der Agent nur mit Anweisungen und dem Web arbeitet. Sobald er SharePoint, hochgeladene Dateien oder Connectors nutzt, brauchen die Nutzer die kostenpflichtige Lizenz, oder deine Organisation braucht die nutzungsbasierte Abrechnung ([Copilot Credits](#copilot-credits)). Frag zuerst, welche Lizenz deine Nutzer haben.

Halte das Wissen klein und aktuell, gib eine Anweisung für den Fall „Das steht nicht in meinen Unterlagen“ mit und teste mit echten Fragen, bevor du teilst.

_Typischer Irrtum:_ Der Agent Builder ist kein kleines Copilot Studio mit weniger Knöpfen. Er ist ein Werkzeug für einen anderen Zweck: schnelle Frage-Antwort-Agenten für dich und dein Team, ohne Aktionen in anderen Systemen.

_Im Alltag:_

> „Ich will einen Agenten, der Fragen zu unseren Prüfverfahren beantwortet und bei Bedarf einen Auftrag im Laborsystem anlegt.“
>
> „Den ersten Teil baust du im Agent Builder in einer Stunde. Für den Auftrag brauchst du Copilot Studio, weil der Builder nicht in anderen Systemen handeln kann. Fang mit dem Frage-Teil an.“

### Copilot Studio

Englisch: *Microsoft Copilot Studio*

Copilot Studio ist Microsofts Werkzeug für [Agenten](README.de.md#agent), die mehr können als Fragen beantworten. Du arbeitest in einer grafischen Oberfläche unter copilotstudio.microsoft.com, weitgehend ohne Code, und legst fest, was der Agent weiß, was er tun darf, wie er sich verhält und wo man ihn erreicht. Bis 2023 hieß das Produkt Power Virtual Agents.

Ein Agent besteht aus wenigen Bausteinen. [Instructions](#instructions) beschreiben seine Aufgabe in normaler Sprache. [Knowledge](#knowledge) sind die Quellen, aus denen er antwortet: SharePoint, Dateien, Websites, angebundene Fachsysteme. [Tools](#tools) sind das, womit er handelt: einen Datensatz nachschlagen, ein Ticket anlegen, eine Mail senden, einen [Agent Flow](#agent-flows) starten. Ein [Trigger](#trigger) lässt ihn von selbst loslegen, zum Beispiel wenn eine Mail eintrifft. [Topics](#topics) sind fest gebaute Gesprächsabläufe für die wenigen Fälle, die immer gleich laufen müssen. Und [Channels](#channels) sind die Orte, an denen der fertige Agent läuft: Teams und Microsoft Copilot, SharePoint, eine Website.

Der Ablauf im Alltag: Agent anlegen, Anweisungen schreiben, Wissen und Tools hinzufügen, im Testbereich ausprobieren, veröffentlichen und einen Kanal anbinden.

Stand Dezember 2026 läuft alles, was du baust, auf einer von drei Laufzeitumgebungen, den Harnesses ([Harness in Copilot Studio](#harness-in-copilot-studio)). Der Standard-Harness ist der etablierte Weg mit Topics, Triggern und Agent Flows. Der Microsoft-Copilot-Harness ist der neuere für lange, mehrstufige Aufgaben mit Dateien. In älteren Unterlagen heißt er auch GitHub-Copilot-Harness. Der Customer-Conversation-Harness ist für Kundenservice per Chat und Telefon gedacht. Die Wahl wirkt sich auf die Kosten aus: Auf dem Microsoft-Copilot-Harness verbrauchen schon Bauen und Testen [Copilot Credits](#copilot-credits). Um auf dem Standard-Harness zu arbeiten, schaltest du in der Oberfläche „New experience“ aus.

Der [Agent Builder in Copilot](#agent-builder-in-copilot) reicht für Frage-Antwort-Agenten für dich und dein Team. Copilot Studio nimmst du, wenn der Agent in anderen Systemen handeln, eine Abteilung oder Kunden bedienen oder von selbst starten soll, oder wenn er einen geregelten Weg vom Test in den Betrieb braucht.

Zur Lizenz: Mit der kostenpflichtigen Copilot-Lizenz kannst du in Copilot Studio bauen. Für lizenzierte Nutzer sind Agenten auf dem Standard-Harness in Copilot Chat, Teams und SharePoint enthalten. Alles andere wird in Copilot Credits abgerechnet. Mit einer Testlizenz kannst du bauen und testen, aber nicht veröffentlichen.

_Typischer Irrtum:_ „No Code“ heißt nicht „kein Aufwand“. Ein Agent mit Tools braucht klare Anforderungen, Tests mit echten Fällen, Berechtigungen und jemanden, der für den Betrieb verantwortlich ist, wie jede andere Software.

_Im Alltag:_

> „Warum soll unser Zertifikats-Agent in Copilot Studio gebaut werden und nicht im Agent Builder?“
>
> „Weil er den Zertifikatsstatus in unserem System nachschlagen und eine Aufgabe anlegen soll, wenn eines abläuft. Dafür braucht er Tools und einen Trigger, und die gibt es nur in Copilot Studio.“

## Kapitel 2: Agenten in Copilot

### Deklarativer Agent

Englisch: *Declarative Agent*

Ein deklarativer Agent ist ein [Agent](README.de.md#agent), der auf dem Modell und der Steuerung von [Microsoft Copilot](#microsoft-copilot) läuft. Du baust kein eigenes KI-System. Du beschreibst, was der Agent wissen, tun und lassen soll, und Copilot erledigt den Rest. Das meint „deklarativ“: Du erklärst das Ziel, statt den Weg zu programmieren.

Microsoft teilt Agenten für Copilot in zwei Arten: deklarative Agenten und [Custom Engine Agents](#custom-engine-agent), die ihre eigene Steuerung mitbringen. Jeder Agent, den du im [Agent Builder in Copilot](#agent-builder-in-copilot) baust, ist ein deklarativer Agent.

Ein solcher Agent besteht aus wenigen Bausteinen. [Instructions](#instructions) (Anweisungen) legen fest, wer der Agent ist, wie er antwortet und was er nicht tun soll. [Knowledge](#knowledge) (Wissen) nennt die Quellen, aus denen er antwortet: SharePoint-Sites und Bibliotheken, OneDrive-Dateien, Teams-Chats, Websites oder Daten aus [Copilot Connectors](#copilot-connectors). Gesprächsstarter zeigen den Nutzern, was sie fragen können. Aktionen lassen den Agenten in einem anderen System etwas tun, über ein [API-Plugin](#api-plugin) oder einen [MCP](README.de.md#mcp)-Server. Der Agent Builder kann solche Aktionen nicht hinzufügen. Dafür kopierst du den Agenten nach [Copilot Studio](#copilot-studio) oder übergibst ihn an Entwickler.

Der Agent läuft dort, wo Copilot läuft: in [Microsoft Copilot Chat](#microsoft-copilot-chat), in Teams, Word, Excel und Outlook. Weil er Modell, Sicherheit und Compliance von Microsoft 365 erbt, musst du nichts hosten. Er sieht nur Daten, die der angemeldete Nutzer ohnehin sehen darf.

Ein Hinweis zu den Namen, Stand Dezember 2026. Die Dokumentation von Microsoft spricht weiter von „declarative agents“. Copilot Studio nennt dieselbe Art von Agent seit Ende Oktober 2026 „Copilot Chat agent“, und Microsoft hat dort Topics, verbundene Agenten und Evaluierungen für sie angekündigt. Frühere Namen waren „Copilot Agent“ und „Copilot Extension“.

Zwei Grenzen solltest du kennen. Ein deklarativer Agent wird immer von einem Menschen im Chat gestartet. Er kann nicht von selbst auf eine eingehende E-Mail reagieren. Dafür braucht es einen [autonomen Agenten](#autonomer-agent). Und er nutzt das Modell und die Steuerung, die Microsoft bereitstellt. Wer eine eigene Steuerlogik oder ein eigenes Modell braucht, braucht einen Custom Engine Agent.

Für die meisten Anliegen einer Fachabteilung reicht der deklarative Weg: ein Agent, der die Reisekostenrichtlinie erklärt, oder einer, der Fragen zu einer Prüfnorm aus der freigegebenen Bibliothek beantwortet.

_Typischer Irrtum:_ Ein deklarativer Agent ist kein abgespeckter Agent. Er nutzt dasselbe Modell und dieselbe Steuerung wie Copilot selbst, nur mit deinen Anweisungen und deinem Wissen.

_Im Alltag:_

> „Die IT sagt, unser FAQ-Agent für Audits sei ein deklarativer Agent. Heißt das, er kann weniger?“
>
> „Nein. Er läuft auf dem normalen Copilot, nur mit unseren Anweisungen und dem Audit-Handbuch als Wissen. Deshalb war er auch so schnell fertig. Eng wird es erst, wenn er in einem anderen System etwas anlegen soll.“

### Custom Engine Agent

Ein Custom Engine Agent ist ein [Agent](README.de.md#agent), der seine eigene Maschine mitbringt: eine eigene Steuerung, also den Teil, der entscheidet, welche Quelle und welches Werkzeug als Nächstes dran ist, und oft auch ein eigenes Modell. In Copilot und Teams kann er aussehen wie jeder andere Agent, gesteuert wird er aber nicht von Copilot.

Das Gegenstück ist der [deklarative Agent](#deklarativer-agent), der Modell und Orchestrator von [Microsoft Copilot](#microsoft-copilot) nutzt. Microsoft arbeitet genau mit diesem Paar: Deklarative Agenten kommen aus dem Agent Builder, Custom Engine Agents aus Copilot Studio oder von Entwicklern.

Es gibt zwei Bauwege. Der Low-Code-Weg ist [Copilot Studio](#copilot-studio). Ein Agent, den du dort baust, läuft auf der Steuerung von Copilot Studio und ist aus Sicht von Copilot ein Custom Engine Agent. Microsoft betreibt die Plattform, du konfigurierst Wissen, [Tools](#tools) und Topics. Die Ausnahme sind „Copilot Chat agents“, die Copilot Studio als deklarative Agenten baut. Der Pro-Code-Weg ist für Entwickler. Sie nutzen das Microsoft 365 Agents SDK, das Teams SDK oder [Microsoft Foundry](#microsoft-foundry), wählen ein beliebiges Modell, schreiben die Steuerung als Code und betreiben den Agenten selbst, meist in Azure.

Custom Engine Agents können Dinge, die ein deklarativer Agent nicht kann. Sie können ohne Nachricht eines Nutzers loslegen, zum Beispiel über einen [Event Trigger](#event-trigger), und von sich aus Nachrichten schicken. Sie können ein ganzes Team in einem Teams-Kanal oder einer Besprechung bedienen. Sie können außerhalb von Microsoft 365 laufen, etwa auf einer Website. Und du bestimmst, wie viel der Agent allein entscheiden darf, also seinen [Autonomiegrad](README.de.md#autonomiegrad).

Der Preis dafür ist Verantwortung. Ein deklarativer Agent erbt Sicherheit, Compliance und die Regeln für verantwortungsvolle KI von Microsoft 365. Bei einem Custom Engine Agent muss dafür sorgen, wer ihn baut und betreibt. In Copilot Studio deckt die Plattform einen guten Teil ab, und eure Admins setzen Grenzen über Umgebungen und Datenrichtlinien. Bei einem programmierten Agenten liegen Betrieb, [Guardrails](README.de.md#guardrails) und Updates ganz bei euch. Auch die Abrechnung ist anders: Agenten aus Copilot Studio verbrauchen [Copilot Credits](#copilot-credits), wenn keine Microsoft 365 Copilot-Lizenz den Nutzer abdeckt, bei programmierten Agenten kommen Kosten für den Betrieb dazu.

Nimm deshalb das Einfachste, das funktioniert: zuerst den Agent Builder, Copilot Studio, wenn der Agent handeln oder von selbst starten soll, ein Entwicklerprojekt erst, wenn die Plattform im Weg steht.

_Typischer Irrtum:_ „Custom“ heißt nicht „besser“. Für Nachschlage-Agenten über ein paar Dokumente ist ein deklarativer Agent schneller gebaut und von Haus aus abgesichert.

_Im Alltag:_

> „Unser Dienstleister will den Agenten für Prüfberichte als Custom Engine Agent in Foundry bauen. Warum nicht einfach in Copilot Studio?“
>
> „Frag, was das erzwingt. Wenn er ein eigenes, feinabgestimmtes Modell oder eine Kundenanmeldung braucht, in Ordnung. Wenn nicht: Auch ein Agent aus Copilot Studio ist ein Custom Engine Agent, und den können wir selbst pflegen.“

### Autonomer Agent

Englisch: *Autonomous Agent*

Ein autonomer Agent ist ein [Agent](README.de.md#agent) in [Copilot Studio](#copilot-studio), der ohne Chat-Eingabe zu arbeiten beginnt. Niemand tippt. Ein Ereignis startet die Arbeit, und ein Mensch prüft das Ergebnis. Typische Ereignisse sind eine neue E-Mail in einem Postfach, eine neue Datei in einer SharePoint-Bibliothek, ein neuer Eintrag in einer Liste oder ein Zeitplan.

Technisch macht ein [Event Trigger](#event-trigger) den Unterschied. Der Trigger schickt dem Agenten eine Nachricht mit den Daten des Ereignisses, zum Beispiel Absender, Betreff und Text der E-Mail. Der Agent liest sie, folgt seinen [Instructions](#instructions) und wählt mit [Generative Orchestration](#generative-orchestration) die [Tools](#tools), die er braucht. Am Ende steht etwas, das niemand im Chat angefordert hat: ein Antwortentwurf, ein ausgefüllter Listeneintrag, ein zur Prüfung vorbereiteter Bericht.

Ein Beispiel aus dem Labor: Ein Laborbericht trifft in einem gemeinsamen Postfach ein. Der Agent liest die Messwerte aus, vergleicht sie mit den Grenzwerten der Norm und legt den Entwurf eines Prüfberichts zur Freigabe in einen Teams-Kanal.

Damit steigt der [Autonomiegrad](README.de.md#autonomiegrad) deutlich, denn niemand liest mit, während der Agent arbeitet. Das Muster heißt deshalb Agent plus Trigger plus [Human-in-the-Loop](README.de.md#human-in-the-loop). Lass den Agenten vorbereiten und einen Menschen abschicken. Schritte mit Außenwirkung, etwa eine E-Mail an einen Kunden oder eine Änderung an Stammdaten, brauchen eine [Freigabe](README.de.md#freigabe).

Drei Punkte sind in der Praxis wichtig, Stand Dezember 2026. Erstens arbeitet ein autonomer Agent im Standard-Harness mit den Verbindungen seines [Makers](#maker), weil es keinen angemeldeten Nutzer gibt. Was dein Konto darf, darf der Agent, also grenze ihn eng ein. Der neuere Microsoft-Copilot-Harness bietet Trigger als Vorschau, und dort kann ein geteilter Agent mit den Zugangsdaten des jeweiligen Nutzers laufen, siehe [Harness in Copilot Studio](#harness-in-copilot-studio). Zweitens verbraucht jeder Lauf [Copilot Credits](#copilot-credits), auch wenn alle Kolleginnen und Kollegen eine Microsoft 365 Copilot-Lizenz haben, denn die Lizenz deckt keinen Lauf ohne Nutzer ab. Drittens solltest du die Läufe nach dem Start prüfen. Die Seite „Activity“ zeigt jeden automatischen Lauf Schritt für Schritt, die Seite „Monitor“ zeigt Ergebnisse und Trigger-Nutzung über die Zeit.

Agenten aus dem Agent Builder können nicht autonom laufen. Sie sind deklarative Agenten und warten immer auf einen Nutzer.

_Typischer Irrtum:_ Autonom heißt nicht unkontrolliert. Mit Anweisungen, engen Berechtigungen und Freigabeschritten legst du fest, wie weit der Agent allein gehen darf.

_Im Alltag:_

> „Kann unser Rechnungs-Agent nicht einfach loslegen, wenn eine E-Mail reinkommt?“
>
> „Ja, mit einem Trigger auf das Postfach wird er ein autonomer Agent. Lass ihn die Buchung aber nur vorbereiten, die Freigabe bleibt bei dir. Und denk dran: Er arbeitet mit deinen Rechten und verbraucht bei jedem Lauf Credits.“

### Event Trigger

Ein Event Trigger (Ereignistrigger) ist ein Auslöser in [Copilot Studio](#copilot-studio), mit dem ein Agent von selbst startet. Das Ereignis kommt von außerhalb des Chats: eine neue E-Mail, eine neu angelegte Datei in einer SharePoint-Bibliothek, ein neuer Eintrag in einer Liste oder ein Zeitplan, der Trigger „Recurrence“. Ein Agent mit einem solchen Trigger ist ein [autonomer Agent](#autonomer-agent).

Verwechsle ihn nicht mit dem [Trigger](#trigger) eines Topics. Ein Topic-Trigger entscheidet innerhalb eines Gesprächs, welches Topic als Nächstes dran ist. Der Event Trigger steht eine Ebene höher. Er startet den Agenten selbst.

So richtest du ihn im Standard-Harness ein. Auf der Seite „Overview“ des Agenten gehst du zu „Triggers“, wählst „Add trigger“, suchst das Ereignis aus, zum Beispiel „When a new email arrives (V3)“, und meldest dich an der Verbindung an. Dann grenzt du ihn ein, etwa auf einen Ordner, damit er nur bei den richtigen Ereignissen feuert. Die Trigger stammen aus den [Power Platform Connectors](#power-platform-connectors), wie in Power Automate. Tritt das Ereignis ein, erhält der Agent eine Nachricht mit den Daten des Ereignisses, die Trigger-Payload. Du kannst der Payload Anweisungen mitgeben, die nur für diesen Trigger gelten. Allgemeine Regeln gehören in die [Instructions](#instructions) des Agenten. Der Agent wählt dann selbst seine [Tools](#tools) und Topics, was [Generative Orchestration](#generative-orchestration) voraussetzt.

Zum Testen löst du das Ereignis einmal aus, klickst auf das Testsymbol neben dem Trigger und wählst die Instanz. Automatisch reagiert der Agent erst, wenn er veröffentlicht ist.

Ein paar Stolperfallen. Im Standard-Harness können Event Trigger nur die Zugangsdaten des [Makers](#maker) nutzen, also der Person, die den Agenten gebaut hat. Copilot Studio warnt dich vor dem Veröffentlichen. Nutzer des Agenten können dann über dein Konto an Daten gelangen, halte heikle Aktionen deshalb heraus. Admins können das Teilen von Agenten mit eingebetteten Maker-Zugangsdaten sperren, und sie können Event Trigger über Datenrichtlinien blockieren. Jede Trigger-Payload wird wie eine Nutzernachricht in [Copilot Credits](#copilot-credits) abgerechnet, mit oder ohne Microsoft 365 Copilot-Lizenz. Ein Recurrence-Trigger alle zehn Minuten erzeugt 144 Läufe am Tag.

Stand Dezember 2026 bietet auch der neuere Microsoft-Copilot-Harness Trigger, als Vorschau. Dort wählst du nach dem Veröffentlichen, ob der Agent nur für dich läuft oder so geteilt wird, dass jeder Nutzer sein eigenes Konto verbindet.

_Typischer Irrtum:_ Ein Event Trigger ist kein Power-Automate-Flow. Ein Flow führt feste Schritte aus. Der Agent entscheidet nach dem Auslösen selbst, was zu tun ist.

_Im Alltag:_

> „Ich habe dem Agenten einen Trigger auf unser Bewerbungspostfach gegeben. Jetzt kommt er an Dinge, die ich gar nicht wollte.“
>
> „Trigger laufen mit den Rechten der Person, die den Agenten gebaut hat. Grenz den Trigger auf einen Ordner ein, lass den Agenten nur Entwürfe schreiben und prüf, was dein Konto alles darf.“

### Copilot Connectors

Englisch: *Microsoft 365 Copilot connectors*

Copilot Connectors sind Anbindungen, die Inhalte aus Systemen außerhalb von Microsoft 365 für Copilot verfügbar machen. Ohne sie kennt Copilot nur, was in Microsoft 365 liegt. Mit einem Connector kommen Daten aus ServiceNow, Salesforce, Confluence oder einem Dateiserver dazu. Der volle Name lautet Microsoft 365 Copilot connectors. Bis 2025 hießen sie Microsoft Graph Connectors.

Es gibt zwei Modelle. Ein Synced Connector (synchronisiert) kopiert die Inhalte in den [Microsoft Graph](#microsoft-graph), wo sie in den [semantischen Index](#semantischer-index) aufgenommen werden. Copilot durchsucht sie dann wie eine SharePoint-Bibliothek, mit den Zugriffsrechten des Quellsystems. Ein Federated Connector (föderiert) kopiert nichts. Er fragt das Quellsystem in dem Moment ab, in dem du fragst, über [MCP](README.de.md#mcp) und mit deiner eigenen Anmeldung. Das passt für Daten, die sich ständig ändern oder nicht kopiert werden dürfen.

Wer richtet sie ein? Synced Connectors sind Admin-Sache im Microsoft 365 Admin Center. Der Admin verbindet die Quelle und legt fest, was indiziert wird. In der Galerie stehen über hundert fertige Connectors. Federated Connectors schaltet der Admin frei. Danach verbindet jeder Nutzer die Quelle in Copilot Chat unter „Settings“ und „Sources“ mit dem eigenen Konto, wofür eine Microsoft 365 Copilot-Lizenz nötig ist. Ist ein Connector verfügbar, kannst du ihn im [Agent Builder in Copilot](#agent-builder-in-copilot) oder in [Copilot Studio](#copilot-studio) als [Knowledge](#knowledge) auswählen.

Eines hat sich Ende 2026 geändert. Ein Synced Connector liest und indiziert nur. Ein Federated Connector kann, Stand Dezember 2026, im Quellsystem auch Daten anlegen, ändern oder löschen, wenn er solche Werkzeuge mitbringt, in deinem Namen und mit deiner Zustimmung.

Verwechsle sie nicht mit [Power Platform Connectors](#power-platform-connectors). Das sind die Bausteine, mit denen ein Agent oder ein Flow in Copilot Studio Aktionen ausführt, etwa eine E-Mail schicken. Beide sind ein [Connector](README.de.md#connector) im allgemeinen Sinn, gehören aber zu unterschiedlichen Produktwelten.

Zwei Punkte zu Kosten und Datenschutz. In Copilot Studio nutzt Wissen aus dem Graph-Index das „Tenant graph grounding“, das für Nutzer ohne Microsoft 365 Copilot-Lizenz [Copilot Credits](#copilot-credits) verbraucht. Und es gilt die übliche Frage: Sind die Berechtigungen im Quellsystem sauber gepflegt? Ein Connector auf ein schlecht berechtigtes Wiki macht dessen Inhalte für alle leicht auffindbar, die dort Zugriff haben, siehe [Oversharing](#oversharing).

_Typischer Irrtum:_ Ein Connector gibt Copilot nicht mehr Rechte, als du hast. Copilot zeigt nur, und ändert bei einem Federated Connector nur, was dein Konto im Quellsystem erlaubt.

_Im Alltag:_

> „Copilot findet unsere ServiceNow-Tickets nicht. Muss ich die exportieren?“
>
> „Nein, dafür gibt es einen Copilot Connector. Bitte die IT, ihn freizuschalten. Je nach Typ indiziert sie die Tickets einmal, oder du meldest dich in Copilot Chat unter ‚Sources‘ selbst bei ServiceNow an.“

### API-Plugin

Englisch: *API Plugin*

Ein API-Plugin verbindet einen [deklarativen Agenten](#deklarativer-agent) mit einem externen System, damit der Agent dort nicht nur nachlesen, sondern handeln kann. Grundlage ist eine API (Programmierschnittstelle) des Systems und eine Beschreibung davon im Format OpenAPI, die dem Agenten sagt, welche Funktionen es gibt und welche Angaben sie brauchen.

Ein Beispiel: Das Ticketsystem deiner Organisation hat eine Funktion „Ticket anlegen“, die Titel, Beschreibung und Priorität erwartet. Das API-Plugin bringt diese Funktion in den Agenten. Schreibt eine Kollegin „Leg ein Ticket an, der Drucker im dritten Stock druckt nicht“, erkennt das Modell, dass die Funktion passt, füllt die Felder aus und ruft sie auf. Das ist [Tool Use](README.de.md#tool-use).

Stand Dezember 2026 beschreibt Microsoft API-Plugins gemeinsam mit MCP-Plugins, als die zwei Arten eigener Aktionen („custom actions“) für deklarative Agenten. Ein MCP-Plugin erledigt dieselbe Aufgabe über einen [MCP](README.de.md#mcp)-Server, der seine Werkzeuge selbst veröffentlicht, sodass der Agent die aktuelle Liste sieht.

Beim Wort „Plugin“ ist Vorsicht nötig. 2023 bis 2025 hieß so gut wie jede Erweiterung von Copilot Plugin. Dann sprach Microsoft von „Actions“. Seit 2026 meint „Plugin“ vor allem ein installierbares Paket, das Skills, Connectors, MCP-Server und Agenten bündeln kann und das du im Plugin-Store der Copilot-App findest. Ein API-Plugin ist kein solches Paket. Es ist eine Aktion in einem Agenten. Wenn jemand „Plugin“ sagt, frag nach, was gemeint ist.

Für dich als Maker ist das vor allem Hintergrund. Der [Agent Builder in Copilot](#agent-builder-in-copilot) kann keine Aktionen in externen Systemen hinzufügen. API- und MCP-Plugins bauen Entwickler. In [Copilot Studio](#copilot-studio) erreichst du dasselbe Ziel mit [Tools](#tools): einer Connector-Aktion, einem MCP-Server oder einem REST-API-Tool, Letzteres als Vorschau.

Zwei Punkte sind heikel. Erstens die Anmeldung: Das Plugin muss sich am Zielsystem ausweisen, möglichst im Namen des Nutzers, damit der Agent nicht mehr darf als die Person im Chat. Zweitens die Sicherheit: Copilot fragt, bevor es zum ersten Mal Daten an ein Plugin schickt, und standardmäßig noch einmal vor einem Aufruf, der Daten ändert. Entwickler können diese Vorgaben ändern. Was die API zurückgibt, landet außerdem im Kontext des Modells, und eingeschleuster Text in einem Datensatz kann zu einer [Prompt Injection](README.de.md#prompt-injection) führen.

_Typischer Irrtum:_ Ein API-Plugin ist kein [Copilot Connector](#copilot-connectors). Ein Synced Connector holt Inhalte zum Nachschlagen in den Index. Das Plugin ruft Funktionen direkt im System auf.

_Im Alltag:_

> „Unser Agent kennt die Tickets, kann aber keins anlegen. Woran liegt das?“
>
> „Lesen geht über den Connector. Anlegen braucht eine Aktion: ein API- oder MCP-Plugin von der Entwicklung, oder wir bauen den Agenten in Copilot Studio nach und binden das Ticketsystem als Tool an.“

### SharePoint-Agent

Englisch: *SharePoint Agent*

Ein SharePoint-Agent ist ein [Agent](README.de.md#agent), der Fragen zu den Inhalten einer SharePoint-Site, einer Seite oder einer Dokumentbibliothek beantwortet. Microsoft spricht von „agents in SharePoint“. Der Agent antwortet nur aus den Quellen, die du ihm gegeben hast, mit Verweisen auf die Dateien. Das ist [Grounding](README.de.md#grounding) auf eine klar umrissene Quelle.

Wie diese Agenten gebaut werden, ändert sich gerade, Stand Dezember 2026. Bis Herbst 2026 entstand beim Erstellen eine `.agent`-Datei in der Bibliothek, und jede Site hatte einen vorgefertigten Agenten. Beides wird abgelöst.

Der vorgefertigte Site-Agent heißt jetzt Copilot in SharePoint. Mit einer Microsoft 365 Copilot-Lizenz öffnest du ihn auf einer Site und fragst nach den Inhalten dort. Für einfache Fragen zu einer Site brauchst du oft keinen eigenen Agenten.

Eigene Agenten entstehen jetzt im [Agent Builder in Copilot](#agent-builder-in-copilot). Du startest weiterhin in SharePoint: Bibliothek öffnen, „Copilot“ und dann „Create an agent“ wählen, oder vorher Dateien markieren. Der Agent Builder öffnet sich mit diesen Inhalten als [Knowledge](#knowledge), und du ergänzt einen Namen und [Instructions](#instructions). Laut Microsoft wird seit Mitte November 2026 keine `.agent`-Datei mehr gespeichert. Das Ergebnis ist ein [deklarativer Agent](#deklarativer-agent), den du in der Copilot-App findest, bearbeitest und teilst.

Bestehende `.agent`-Dateien funktionieren bis Ende März 2027. Danach antworten sie nicht mehr. Microsoft stellt sie nicht automatisch um. Der Besitzer entscheidet für jede einzelne: stattdessen Copilot in SharePoint nutzen, den Agenten über die Schaltfläche „Upgrade to Microsoft 365 agent“ umstellen oder ihn in einen [Skill](README.de.md#skill) umwandeln, wenn er eine wiederkehrende Aufgabe erledigt, statt Fragen zu beantworten. Zwei Dinge ändern sich mit der Umstellung. Das Teilen folgt nicht mehr den Berechtigungen der Site. Du teilst den Agenten selbst, und die Nutzer brauchen weiterhin Zugriff auf die Dokumente dahinter. Und ein umgestellter Agent sitzt nicht mehr im Chatbereich der Site. Microsoft hat einen Webpart angekündigt, der Agenten auf einer Seite platziert.

Der Umfang bleibt gleich. Ein solcher Agent beantwortet Fragen. Soll er Tickets anlegen, E-Mails schicken oder von selbst starten, nimm [Copilot Studio](#copilot-studio).

Ein Fehler, den du vermeiden solltest: ein Agent auf einer Bibliothek, in der alte und neue Fassungen eines Dokuments nebeneinander liegen. Schränke ihn auf den Ordner mit den gültigen Dokumenten ein.

_Typischer Irrtum:_ Ein SharePoint-Agent macht keine Inhalte sichtbar, die vorher geschützt waren. Er macht aber schlecht gepflegte Berechtigungen leichter auffindbar, siehe [Oversharing](#oversharing).

_Im Alltag:_

> „Ich habe im Frühjahr einen Agenten auf unsere Projektbibliothek gebaut. Muss ich etwas tun?“
>
> „Ja, bis Ende März 2027. Öffne die .agent-Datei und stell sie um, oder prüf, ob Copilot in SharePoint die Fragen des Teams schon beantwortet. Danach teilst du den umgestellten Agenten wieder mit dem Team.“

## Kapitel 3: Copilot Studio: Grundlagen

### Harness in Copilot Studio

Englisch: *Harness in Copilot Studio*

Der Harness in [Copilot Studio](#copilot-studio) ist die Laufzeit, auf der dein Agent läuft. Du wählst ihn beim Anlegen des Agenten. Ein [Harness](README.de.md#harness) ist die Software um das Modell herum, die entscheidet, wann das Modell aufgerufen wird, was es zu sehen bekommt und welche Werkzeuge es nutzen darf.

Stand Dezember 2026 nennt Microsoft drei Harnesses. Der Standard-Harness ist die bewährte Laufzeit, in der Oberfläche heißt sie „classic experience“. Du setzt den Agenten aus Bausteinen zusammen: [Instructions](#instructions), [Knowledge](#knowledge), [Tools](#tools), [Topics](#topics) und Trigger. Dazu wählst du zwischen [Generative Orchestration](#generative-orchestration) und klassischer Orchestrierung. Der Microsoft Copilot Harness ist die neuere Laufzeit für lange Aufgaben mit vielen Schritten. Bis Herbst 2026 hieß er GitHub Copilot Harness, und ältere Anleitungen und manche Bildschirme zeigen noch diesen Namen. Du beschreibst ein Ziel, der Agent plant die Schritte, erstellt und bearbeitet Word-, Excel-, PowerPoint- und PDF-Dateien und nutzt Skills und ein Gedächtnis. Der Customer Conversation Harness ist für den Kundenservice über Chat und Telefon gedacht.

Der Microsoft Copilot Harness hat keine Topics. An ihre Stelle treten Skills, Workflows und Hooks. Es gibt dort kein [Prompt Tool](#prompt-tool) und weniger [Channels](#channels): Teams, Microsoft Copilot und Websites gehen, SharePoint und WhatsApp nicht. Trigger, die den Agenten nach einem Ereignis starten, sind dort in der Vorschau.

Am stärksten unterscheidet sich die Abrechnung. Im Standard-Harness kosten Bauen und Testen nichts. [Copilot Credits](#copilot-credits) werden erst gezählt, wenn der Agent veröffentlicht ist, und in der Regel nicht für Nutzer mit Microsoft-365-Copilot-Lizenz, die in Teams oder Copilot mit ihm chatten. In den beiden anderen Harnesses fallen Credits schon beim Bauen, Testen und Auswerten an, und die Copilot-Lizenz deckt diesen Verbrauch nicht ab.

Einen Agenten kannst du nicht von einem Harness in den anderen verschieben. Eine Vorschaufunktion kopiert einen Standard-Agenten auf den Microsoft Copilot Harness, lässt dabei aber Wissensquellen und Child Agents zurück und verbraucht Credits.

Die Startseite öffnet sich in der neuen Ansicht. Zum Standard-Harness kommst du über „Other ways to build“, wo du den Agenten mit der Kennzeichnung Standard wählst, oder über die drei Punkte unten in der linken Leiste und „Open classic experience“. Das gilt nur für die laufende Sitzung. Manche Mandanten zeigen zusätzlich den Schalter „New experience“, den du ausschaltest. Ältere Anleitungen nennen diesen Schritt „New classic agent“.

_Typischer Irrtum:_ Der neuere Harness ist nicht automatisch der bessere. Für einen Agenten, der aus Dokumenten antwortet und klaren Regeln folgt, ist der Standard-Harness vorhersehbarer und günstiger.

_Im Alltag:_

> „Copilot Studio bietet mir eine neue Art an, Agenten zu bauen. Soll ich die für meinen Agenten zur Audit-Checkliste nehmen?“
>
> „Nein, nimm den Standard-Harness. Öffne ‚Other ways to build‘ und wähl den Standard-Agenten. Dann hast du Topics und Trigger, und das Testen kostet keine Credits.“

### Topics

Ein Topic ist ein vorgezeichneter Weg durch einen Teil der Unterhaltung in [Copilot Studio](#copilot-studio). Du legst damit Schritt für Schritt fest, was der [Agent](README.de.md#agent) in einer bestimmten Situation sagt, fragt und tut. In der deutschen Oberfläche heißt es „Thema“.

Ein Topic baust du auf der Authoring-Leinwand (authoring canvas) aus Knoten (nodes). Es gibt Knoten für eine Nachricht, eine Frage, eine Adaptive Card, eine Bedingung, das Setzen einer Variablen, den Aufruf eines [Tools](#tools), den Wechsel in ein anderes Topic und unter „Advanced“ für [Generative Answers](#generative-answers). Verbunden ergeben sie ein Flussdiagramm. Ein Topic „Abweichung melden“ fragt zum Beispiel nach Standort, Normabschnitt und Schweregrad und legt dann über ein Tool den Eintrag an.

Jedes Topic beginnt mit einem Knoten für den [Trigger](#trigger), der bestimmt, wann es startet. Bei [Generative Orchestration](#generative-orchestration) wählt der Agent das Topic nach Name und Beschreibung. Bei klassischer Orchestrierung startet es, wenn eine Nachricht den hinterlegten Trigger Phrases ähnelt. Topics können Eingaben annehmen und Ergebnisse zurückgeben. Bei generativer Orchestrierung füllt der Agent fehlende Eingaben aus dem Gespräch oder fragt nach.

Es gibt zwei Arten. Custom Topics legst du selbst an, leer oder über „Add a topic“ und „Add from description with Copilot“. Dabei beschreibst du den Ablauf, und Copilot baut die Knoten. System Topics bringt jeder Agent mit: „Conversation Start“ für die Begrüßung, „Fallback“, wenn nichts passt, „Escalate“ für die Übergabe an einen Menschen und weitere. System Topics kannst du anpassen und abschalten, aber nicht löschen. Zwei Änderungen lohnen sich früh: Schreib in Conversation Start, für wen der Agent da ist, und ersetze den Standardsatz im Fallback durch einen Ansprechpartner.

Ein Topic brauchst du, wenn eine Antwort Wort für Wort gleich sein muss, wenn ein Thema gesperrt werden soll oder wenn Angaben in fester Reihenfolge abgefragt werden müssen. Für einfache Fragen zu Dokumenten reichen [Knowledge](#knowledge) und gute [Instructions](#instructions).

Ein paar Stolperfallen: Vermeide Punkte in Topic-Namen, sonst lässt sich eine Solution mit diesem Topic nicht exportieren. Bei klassischer Orchestrierung fragt der Agent bei zwei Topics mit ähnlichen Trigger Phrases nach, welches gemeint ist. Bei generativer Orchestrierung wählt er eines aus, und überlappende Beschreibungen machen diese Wahl unvorhersehbar. Topics gehören zum Standard-[Harness](#harness-in-copilot-studio). Der neuere Microsoft Copilot Harness arbeitet Stand Dezember 2026 ohne sie.

_Typischer Irrtum:_ Ein Copilot-Studio-Agent besteht nicht aus Topics. Bei generativer Orchestrierung sind Topics ein Baustein neben Instructions, Knowledge und Tools, und vielen Agenten reichen die System Topics.

_Im Alltag:_

> „Unser Agent soll bei Störungsmeldungen immer erst nach Standort, Gerät und Dringlichkeit fragen. Reicht dafür eine Anweisung?“
>
> „Dafür würde ich ein Topic bauen. Drei Frageknoten in fester Reihenfolge, dann ein Tool, das das Ticket anlegt. So fragt er jedes Mal alles ab.“

### Trigger

Ein Trigger (deutsch: Auslöser) ist das, was in [Copilot Studio](#copilot-studio) etwas startet. Das Wort steht für zwei verschiedene Dinge, und die Verwechslung sorgt für die meiste Verwirrung. Ein Topic-Trigger startet ein [Topic](#topics) innerhalb einer laufenden Unterhaltung. Ein [Event Trigger](#event-trigger) startet den ganzen Agenten von außen, ohne dass jemand chattet, etwa wenn eine E-Mail eintrifft, eine Datei angelegt wird oder ein Zeitplan auslöst. Der Abschnitt „Triggers“ auf der Overview-Seite eines Agenten mit der Schaltfläche „Add trigger“ meint Event Trigger. Sie setzen generative Orchestrierung voraus, laufen mit den Zugangsdaten des Makers, und ihre Läufe zählen für die [Copilot Credits](#copilot-credits). Dazu gibt es einen eigenen Eintrag. Hier geht es um Topic-Trigger.

Jedes Topic beginnt mit genau einem Trigger-Knoten. Welche Art du siehst, hängt von der Orchestrierung ab. Bei [Generative Orchestration](#generative-orchestration), der Voreinstellung für neue Agenten, heißt der Trigger „The agent chooses“. Du beschreibst, wofür das Topic da ist, und das [Sprachmodell](README.de.md#sprachmodell) entscheidet anhand von Name, Beschreibung und Gespräch, ob es das Topic startet. Bei klassischer Orchestrierung heißt der Trigger „User says a phrase“. Du hinterlegst Trigger Phrases, also fünf bis zehn kurze Beispiele wie „Mangel melden“ oder „Reklamation erfassen“. Schreibt jemand etwas Ähnliches, erkennt die Sprachverarbeitung das Topic. Schaltest du einen Agenten von klassisch auf generativ um, entwirft Copilot Studio aus deinen Phrasen eine Beschreibung.

Daneben gibt es Trigger für das, was im Gespräch passiert: Eine Nachricht geht ein, der Nutzer ist eine Weile inaktiv, ein anderes Topic leitet hierher weiter, ein Plan ist abgeschlossen oder eine KI-Antwort steht kurz vor dem Versand. Die letzten beiden gibt es nur bei generativer Orchestrierung. Mit ihnen kannst du eine Antwort prüfen oder ersetzen, bevor sie rausgeht. In den Eigenschaften des Triggers kannst du eine Bedingung ergänzen, etwa „nur in Teams“, und eine Priorität für den Fall, dass mehrere Trigger gleichzeitig auslösen.

Typische Stolperfallen: Bei klassischer Orchestrierung führen Phrasen, die sich zwischen zwei Topics überschneiden, zur Rückfrage „Multiple Topics Matched“. Bei generativer Orchestrierung sollte die Beschreibung sagen, was das Topic tut und wofür es nicht gedacht ist, sonst greift der Agent es bei unpassenden Anfragen auf. Und der Agent kann nur wählen, was er unterscheiden kann: Ein Topic namens „Topic 3“ ohne Beschreibung hat kaum eine Chance.

_Typischer Irrtum:_ Trigger Phrases sind keine Schlüsselwörter, die wörtlich vorkommen müssen. Sie sind Beispiele, an denen das System die Absicht erkennt. Bei generativer Orchestrierung spielen sie gar keine Rolle, dort zählt die Beschreibung.

_Im Alltag:_

> „Der Agent startet mein Topic für Reisekosten nicht, obwohl ich zehn Trigger Phrases eingetragen habe.“
>
> „Läuft der Agent mit generativer Orchestrierung? Dann zählt die Beschreibung, nicht die Phrasen. Schreib rein, dass das Topic Reisekostenabrechnungen einreicht, und teste nochmal.“

### Tools

Tools sind in [Copilot Studio](#copilot-studio) die Bausteine, mit denen ein [Agent](README.de.md#agent) über das Antworten hinaus etwas tut: Daten abfragen, einen Datensatz anlegen, eine E-Mail schicken, einen Ablauf starten. Das allgemeine Prinzip beschreibt der Eintrag [Tool Use](README.de.md#tool-use).

Auf der Seite Tools eines Agenten wählst du „Add a tool“. Stand Dezember 2026 nennt Microsoft sieben Arten: einen fertigen [Power Platform Connector](#power-platform-connectors) mit Aktionen wie „Send an email (V2)“, einen Custom Connector, einen [Agent Flow](#agent-flows) für mehrere Schritte in fester Reihenfolge, einen [Prompt](#prompt-tool) für eine wiederkehrende Textaufgabe, eine REST-API, einen MCP-Server (siehe [MCP in Copilot Studio](#mcp-in-copilot-studio)) und [Computer Use](#computer-use-in-copilot-studio). Im selben Dialog wählst du ein vorhandenes Tool aus oder legst ein neues an.

Jedes Tool hat eine Konfigurationsseite. Unter Details vergibst du Name und Beschreibung. Die Beschreibung ist wichtig: Bei [Generative Orchestration](#generative-orchestration) entscheidet der Agent anhand von Name, Beschreibung und Gespräch, ob er das Tool aufruft. „Hilft bei Bestellungen“ führt zu falschen Aufrufen. Besser: „Legt eine Bestellanforderung an. Nicht für Statusabfragen.“ Mit „Allow agent to decide dynamically when to use the tool“ darf der Agent das Tool selbst wählen. Ohne diese Option ruft es nur ein [Topic](#topics) auf. „Ask the end user before running“ holt vorher eine Bestätigung ein und ist standardmäßig aus. Schalte es für alles ein, was etwas versendet oder ändert. Das ist deine [Freigabe](README.de.md#freigabe). Unter Authentication legst du fest, ob das Tool mit den Zugangsdaten der Nutzerin läuft, das ist die Voreinstellung, oder mit deinen eigenen als Maker.

Eingaben füllt das Modell standardmäßig aus dem Gespräch, und der Agent fragt nach, was fehlt. Unter Completion legst du fest, was danach passiert: Der Agent verwendet das Ergebnis in seiner eigenen Antwort, schreibt eine Antwort mit generativer KI oder sendet einen festen Text oder eine Adaptive Card.

Grenzen: Ein Agent darf bis zu 128 Tools haben, Microsoft empfiehlt aber 25 bis 30, weil die Auswahl mit mehr Tools ungenauer wird. Tools, die eine Datenrichtlinie blockiert, erscheinen als nicht verfügbar, und ein Info-Symbol nennt die Richtlinie.

Ältere Unterlagen nennen Tools „Actions“ oder „Plugins“. Stand Dezember 2026 meint Microsoft mit „Plugin“ etwas anderes: ein Paket aus Skills, Tools und Agenten, das Admins in Microsoft Copilot bereitstellen.

_Typischer Irrtum:_ Ein Tool ist kein Zugriff auf alles in einem System. Es ist eine konkrete Fähigkeit, etwa „E-Mail senden“, mit genau den Rechten der hinterlegten Verbindung.

_Im Alltag:_

> „Ich habe ‚Send an email‘ als Tool hinzugefügt, aber der Agent nutzt es nie.“
>
> „Benenn es nach dem, was es tut, zum Beispiel ‚Entwurf an Lead-Auditor senden‘, und beschreib, wann es dran ist. Der Agent wählt nach Name und Beschreibung. Und schalte die Bestätigung vor dem Senden ein.“

### Power Platform Connectors

Power Platform Connectors sind vorgefertigte Verbindungen zu Diensten wie Outlook, Teams, SharePoint, Dataverse, SAP oder ServiceNow. Sie gehören zur Microsoft Power Platform und sind dieselben Connectors, die auch [Power Automate](#power-automate) und Power Apps nutzen. In [Copilot Studio](#copilot-studio) bindest du ihre Aktionen als [Tools](#tools) ein, damit dein [Agent](README.de.md#agent) Daten lesen oder etwas tun kann. Sie liefern auch die Ereignisse für einen [Event Trigger](#event-trigger). Siehe auch [Connector](README.de.md#connector).

Es gibt weit über tausend Connectors in drei Klassen. Standard-Connectors decken die Microsoft-365-Welt ab und sind in jedem Copilot-Studio-Plan enthalten. Premium-Connectors verbinden mit Geschäftssystemen außerhalb, zum Beispiel SQL-Datenbanken, SAP oder Salesforce, und setzen eine passende Lizenz voraus. Custom Connectors baut eure IT selbst für ein internes System, das kein fertiger Connector abdeckt, etwa eine Labor- oder Zertifizierungsdatenbank. Bevor Maker einen nutzen können, muss er in der Organisation freigegeben sein.

Jeder Connector braucht eine Verbindung, also Zugangsdaten. Standardmäßig läuft ein Tool mit den Zugangsdaten der Person, die mit dem Agenten chattet. So sieht jeder nur, was er auch sonst sehen darf. Du kannst ein Tool auf „Maker-provided credentials“ umstellen. Dann handeln alle Nutzer über dein Konto und sehen, was du siehst. Nimm das nur für reine Leseabfragen von Daten, die alle kennen dürfen. Mehr dazu unter [Authentication](#authentication).

Einige Connectors gibt es auch als Wissensquelle, Stand Dezember 2026 in der Vorschau, darunter Salesforce, ServiceNow, Azure SQL, Snowflake, Confluence, SAP OData und Google Sheets. Indiziert werden nur Metadaten wie Tabellen- und Spaltennamen. Die Daten bleiben im System, und der Agent fragt sie zur Laufzeit mit der Anmeldung der Nutzerin ab. Siehe [Knowledge](#knowledge).

Die wichtigste Abgrenzung: Power Platform Connectors sind nicht [Copilot Connectors](#copilot-connectors), die früher Microsoft Graph Connectors hießen. Copilot Connectors kopieren externe Inhalte in den Index von [Microsoft Graph](#microsoft-graph), damit Microsoft Copilot und Agenten sie durchsuchen können. Power Platform Connectors rufen ein System live auf, um zu lesen, zu schreiben oder etwas auszulösen. Beide heißen „Connector“, werden aber an verschiedenen Stellen eingerichtet.

Über Datenrichtlinien im Power Platform Admin Center stufen Admins Connectors als Business, Non-Business oder Blocked ein. Ein blockierter Connector erscheint in Copilot Studio als nicht verfügbar, und ein Info-Symbol nennt die Richtlinie. Siehe [DLP](#dlp).

_Typischer Irrtum:_ „Wir haben den ServiceNow-Connector“ heißt nicht, dass der Agent weiß, was in ServiceNow steht. Als Tool schlägt er dort auf Anfrage etwas nach oder schreibt etwas. Als Wissensquelle musst du ihn gesondert hinzufügen.

_Im Alltag:_

> „Kann ich den Agenten einfach an unser Ticketsystem hängen?“
>
> „Wenn es einen fertigen Connector gibt, ja. Bei ServiceNow ist das ein Premium-Connector, klär also zuerst die Lizenz. Gibt es keinen, muss die IT einen Custom Connector bauen und freigeben.“

### Knowledge

Knowledge (in der deutschen Oberfläche „Wissen“) ist der Bereich in [Copilot Studio](#copilot-studio), in dem du festlegst, woraus dein [Agent](README.de.md#agent) seine Antworten holt. Technisch ist das [Grounding](README.de.md#grounding): Der Agent durchsucht die Quellen, wählt die besten Textstellen aus und schreibt daraus eine Antwort mit Quellenangaben. Das Verfahren dahinter ist [RAG](README.de.md#rag). Es eignet sich gut für „Was sagt die Verfahrensanweisung dazu“ und weniger gut, um zwei lange Dokumente zu vergleichen.

Über „Add knowledge“ kannst du im Standard-[Harness](#harness-in-copilot-studio) anbinden: hochgeladene Dateien, SharePoint-Sites, Dateien und Ordner, OneDrive, öffentliche Websites, Dataverse-Tabellen, Azure AI Search, Unternehmensdaten über [Copilot Connectors](#copilot-connectors) und in der Vorschau Geschäftssysteme über [Power Platform Connectors](#power-platform-connectors). Jede Quelle bekommt einen Namen und eine Beschreibung. Bei [Generative Orchestration](#generative-orchestration) entscheidet die Beschreibung, wann der Agent dort sucht. „Audit-Checkliste: unsere Fragen je Normabschnitt“ ist deshalb besser als „Checkliste“.

Grenzen, Stand Dezember 2026: Eine hochgeladene Datei darf bis zu 512 MB groß sein, ein Agent kann bis zu 500 Dateien halten. Dateien mit [Sensitivity Label](#sensitivity-labels) oder Kennwortschutz werden nicht unterstützt. Aus SharePoint oder OneDrive hinzugefügt, können sie den Status „Ready“ zeigen und trotzdem keine Antworten liefern. Eine öffentliche Website muss von Bing indiziert sein, und ihre URL darf höchstens zwei Ebenen tief sein. Auf einer SharePoint-Site werden nur Dateien unter 7 MB genutzt, solange es im Mandanten keine Microsoft-365-Copilot-Lizenz gibt.

Die Rechte unterscheiden sich je Quelle. Bei SharePoint, OneDrive, Dataverse und Connectors meldet sich die Nutzerin an, und der Agent antwortet nur aus Inhalten, die sie selbst öffnen darf. Hochgeladene Dateien werden zum Agenten kopiert und antworten allen, die ihn nutzen dürfen. Das ist der häufigste Grund für ungewollte Weitergabe. Klär mit der IT, bevor du etwas Vertrauliches hochlädst.

Zwei Einstellungen unter Settings, Generative AI entscheiden viel. Ist „Allow ungrounded responses“ aus, blockiert der Agent jede Antwort, für die er weder eine Wissensquelle noch ein Tool genutzt hat, und das Fallback-Topic antwortet stattdessen. Das kann auch eine harmlose Folgefrage treffen. „Use information from the web“, auf der Overview-Seite als „Web Search“ zu sehen, durchsucht über Bing alle öffentlichen Websites. Schalte es aus, wenn der Agent nicht im offenen Web recherchieren soll. Beide Einstellungen setzen generative Orchestrierung voraus. Bei klassischer Orchestrierung greift Wissen nur als Rückfallebene über [Generative Answers](#generative-answers), wenn kein [Topic](#topics) passt.

_Typischer Irrtum:_ Wissen wird nicht ins Modell „eingelernt“. Der Agent schlägt zur Laufzeit nach. Änderst du ein SharePoint-Dokument, ändert sich die Antwort. Eine hochgeladene Datei lädst du neu hoch.

_Im Alltag:_

> „Der Agent erfindet Fristen, die so nicht in unserer Reiserichtlinie stehen.“
>
> „Prüf, ob ‚Allow ungrounded responses‘ und ‚Web Search‘ an sind. Schalte beides aus. Dann antwortet er nur, wenn er in deinen Quellen etwas gefunden hat.“

### Generative Answers

Generative Answers (generative Antworten) sind die Fähigkeit eines [Agenten](README.de.md#agent) in [Copilot Studio](#copilot-studio), eine Frage direkt aus seinen Wissensquellen zu beantworten, auch wenn niemand ein [Topic](#topics) dafür gebaut hat. Der Agent durchsucht die unter [Knowledge](#knowledge) angebundenen Quellen, fasst die Treffer zu einer Antwort zusammen und hängt Quellenangaben an. Stand Dezember 2026 verwendet Microsoft den Namen für die Fähigkeit, für einen Knoten in Topics und für eine Zeile in der Abrechnung.

Wie sie ins Spiel kommen, hängt von der Orchestrierung ab. Bei klassischer Orchestrierung sind generative Antworten die Rückfallebene. Jeder Agent hat ein System Topic namens „Conversational boosting“, benannt nach einem früheren Namen der Funktion. Darin sitzt ein Knoten „Create generative answers“, der läuft, wenn kein Topic zur Frage passt. Erst wenn auch die Suche nichts findet, landet die Nutzerin im Fallback-Topic. Bei [Generative Orchestration](#generative-orchestration), der Voreinstellung für neue Agenten, wird dieses System Topic nicht verwendet. Der Agent durchsucht das Wissen selbst, sobald er meint, dass eine Frage es braucht. Änderungen an „Conversational boosting“ wirken dann nicht.

Du kannst den Knoten auch in eigene Topics setzen, unter „Advanced“ und dann „Generative answers“. Mit „Search only selected sources“ beschränkst du ihn auf die Quellen, die du anhakst. Ein Topic zu einer bestimmten Norm durchsucht dann zum Beispiel nur die freigegebene SharePoint-Bibliothek dazu. Liefern diese Quellen nichts, greift der Knoten nicht auf die übrigen Quellen des Agenten zurück. Du kannst die Antwort auch in einer Variablen speichern, statt sie zu senden, etwa um sie in einer Adaptive Card zu zeigen.

Die Qualität hängt an denselben Dingen wie beim [Grounding](README.de.md#grounding): gepflegte Quellen, [Instructions](#instructions), die Quellenangaben verlangen, und die Entscheidung, ob der Agent ohne Quelle antworten darf. In Teams zeigt eine Antwort höchstens 20 Zitate. Gibst du die Antwort über eine eigene Karte aus, musst du die Zitate selbst darstellen. Quellenangaben verringern [Halluzinationen](README.de.md#halluzination), schließen sie aber nicht aus. Was Folgen hat, prüft deshalb ein Mensch.

In der Abrechnung zählt im Standard-[Harness](#harness-in-copilot-studio) eine generative Antwort zwei [Copilot Credits](#copilot-credits), eine klassische, vorformulierte Antwort einen. In der Regel fällt nichts an für Nutzer mit Microsoft-365-Copilot-Lizenz, die den Agenten in Teams oder Copilot verwenden, und für Tests im Testbereich.

_Typischer Irrtum:_ Generative Antworten sind kein freies Chatten mit dem Modell. Sie sind an die Quellen gebunden. Antwortet der Agent trotzdem zu allgemein, ist meist „Allow ungrounded responses“ oder die Websuche aktiv.

_Im Alltag:_

> „Muss ich für jede Frage zu unserem Auditverfahren ein eigenes Topic anlegen?“
>
> „Nein. Füg das Verfahren als Wissensquelle hinzu, dann beantwortet der Agent diese Fragen mit generativen Antworten, samt Quellenangabe. Topics brauchst du nur für feste Abläufe.“

### Generative Orchestration

Englisch: *Generative orchestration*

Generative Orchestration ist der Modus in [Copilot Studio](#copilot-studio), in dem der Agent selbst herausfindet, wie er eine Anfrage bearbeitet. Ein Sprachmodell, oft Orchestrator genannt, liest die Nachricht und schaut sich Namen und Beschreibungen aller [Topics](#topics), [Tools](#tools), Wissensquellen und weiteren Agenten an. Es wählt eines oder mehrere aus, ruft sie nacheinander auf, fragt nach fehlenden Angaben und formuliert aus den Ergebnissen die Antwort. Stand Dezember 2026 verwendet Microsoft beide Namen, generative und klassische Orchestrierung. Beide gehören zum Standard-[Harness](#harness-in-copilot-studio). Der neuere Microsoft Copilot Harness nutzt immer seine eigene Orchestrierung und lässt keine Wahl.

Das Gegenstück ist die klassische Orchestrierung (classic orchestration). Dort startet der Agent das eine Topic, dessen Trigger Phrases am besten zur Nachricht passen. Tools laufen nur, wenn ein Topic sie aufruft. [Knowledge](#knowledge) kommt nur als Rückfallebene zum Zug, wenn kein Topic passt. Das ist vorhersehbar, aber starr: Was kein Topic abdeckt, kann der Agent nicht.

Statt Trigger Phrases zu sammeln, schreibst du gute Namen und Beschreibungen: Wofür ist dieses Topic da, was tut dieses Tool, was steht in dieser Quelle. Danach wählt der Agent aus, nicht nach deinen [Instructions](#instructions), die Rolle, Ton, Grenzen und Vorgehen vorgeben. Ignoriert der Agent ein Tool, verbessere deshalb zuerst Name und Beschreibung. „Create IT ticket: verwenden, wenn jemand ein technisches Problem meldet“ wird gewählt, „Flow1“ nicht. Die [Activity Map](#test-panel-und-activity-map) zeigt bei jedem Test, welche Bausteine der Agent gewählt hat.

Neue Agenten nutzen standardmäßig generative Orchestrierung. Umschalten kannst du unter Settings, Generative AI, Orchestration. Admins können den Modus für eine Umgebung abschalten. Viele Funktionen setzen ihn voraus: [Event Trigger](#event-trigger), die Websuche, die Einstellung „Allow ungrounded responses“ und weitere Agenten als Helfer. Stellst du einen älteren Agenten mit vielen Topics um, entwirft Copilot Studio Beschreibungen aus den Trigger Phrases. Teste, bevor du veröffentlichst.

Bekannte Grenzen, Stand Dezember 2026: Eigene Entities funktionieren nicht als Eingaben für Tools und Topics. Passen zwei Topics, fragt der Agent nicht nach, welches gemeint ist, sondern wählt eines. Und er sieht nur einen begrenzten Teil des Gesprächsverlaufs. In der Abrechnung zählen Schritte auf der Activity Map wie Tool-Aufrufe und Topic-Wechsel als Agent Actions und kosten mehr Copilot Credits als eine klassische Antwort.

_Typischer Irrtum:_ Generative Orchestrierung macht Topics nicht überflüssig. Für feste Abläufe mit Pflichtfragen bleibt ein Topic das richtige Mittel. Der Agent entscheidet nur, wann es startet.

_Im Alltag:_

> „Unser Agent hat auf die Frage nach dem Urlaubsantrag das Reisekosten-Topic gestartet. Woran liegt das?“
>
> „Schau dir die Beschreibungen der beiden Topics an. Bei generativer Orchestrierung wählt der Agent nach der Beschreibung, nicht nach Trigger Phrases. Wenn beide nur ‚Anträge‘ erwähnen, verwechselt er sie.“

### Instructions

Englisch: *Instructions*

Instructions (Anweisungen) sind der Text, mit dem du einem Agenten in [Copilot Studio](#copilot-studio) sagst, wer er ist, was er tun soll und was nicht. Technisch ist das der [Systemprompt](README.de.md#systemprompt) des Agenten: Er wird dem Sprachmodell bei jeder Anfrage unsichtbar vorangestellt. Du findest das Feld auf der Seite „Overview“ des Agenten unter „Instructions“. Es fasst bis zu 8.000 Zeichen.

Bei [generativer Orchestration](#generative-orchestration) nutzt der Agent die Instructions für drei Dinge: Er entscheidet, welche [Tools](#tools), [Topics](#topics) und Quellen aus [Knowledge](#knowledge) er aufruft, er füllt die Eingaben eines Tools, und er formuliert die Antwort. Der Orchestrator wählt Tools, Topics und Quellen zuerst nach ihren Namen und Beschreibungen aus. Ein Tool namens „IT-Ticket anlegen“ mit der Beschreibung „Verwenden, wenn jemand ein technisches Problem meldet“ wird gewählt. „Flow1“ nicht. Bring also zuerst Namen und Beschreibungen in Ordnung und nutze die Instructions für Fälle, die mehrdeutig sind oder eine feste Reihenfolge brauchen.

Microsoft empfiehlt drei kurze Teile, geschrieben als Markdown-Abschnitte: Constraints (was der Agent beantwortet und was er ablehnt), Response format (Länge, Aufbau, was immer enthalten sein muss) und Guidance (welche Quelle oder welches Tool wann). Tippst du im Feld einen Schrägstrich „/“, wählst du ein Tool, ein Topic, eine Wissensquelle, einen anderen Agenten, eine Variable oder eine Power-Fx-Formel aus einem Menü, statt den Namen frei zu tippen. Eine Anweisung zu einem Tool oder einer Quelle, die der Agent gar nicht hat, kann er nicht befolgen, und er sagt dir das auch nicht.

Manches lässt sich hier nicht steuern. Microsoft rät von Anweisungen ab, die die Darstellung von Quellenangaben ändern, weil der Agent dann gültige Antworten verwerfen kann. Auch das Suchverhalten und die Fallback-Nachricht erreichst du so nicht: Diesen Text änderst du im System-Topic „Fallback“. Und Instructions sind keine Sicherheitsmaßnahme. „Gib keine Gehaltsdaten heraus“ ist ein Wunsch an das Modell, keine Zugriffskontrolle, und gegen [Prompt Injection](README.de.md#prompt-injection) schützt der Satz nur begrenzt. Was der Agent nicht sehen soll, darf nicht in seinen Wissensquellen liegen.

Füge immer nur eine Regel hinzu und stell danach im [Test Panel](#test-panel-und-activity-map) dieselben Fragen wie vorher. Trigger und Prompts haben eigene Anweisungsfelder, siehe [Event Trigger](#event-trigger) und [Prompt Tool](#prompt-tool). All das beschreibt den Standard-[Harness](#harness-in-copilot-studio), Stand Dezember 2026.

_Typischer Irrtum:_ Längere Instructions sind nicht automatisch bessere. Microsoft empfiehlt, sie so kurz und einfach wie möglich zu halten, weil widersprüchliche Regeln den Agenten unberechenbarer machen.

_Im Alltag:_

> „Der Agent erfindet Antworten, wenn in der Audit-Checkliste nichts dazu steht. Kann ich das in den Instructions verbieten?“
>
> „Ein Satz hilft, aber der Schalter sitzt in den Einstellungen: Schalte unter Generative AI ‚Allow ungrounded responses‘ aus. Dann trägst du im Fallback-Topic die Ansprechperson ein und testest mit deinen Standardfragen.“

### Entities und Variables

Englisch: *Entities and variables*

Entities und Variables sind die beiden Bausteine, mit denen ein Agent in [Copilot Studio](#copilot-studio) Angaben aus einem Gespräch erkennt und festhält. Eine Entity (Entität) beschreibt eine Art von Information, etwa ein Datum, eine E-Mail-Adresse, einen Geldbetrag oder eine Auswahl aus einer Liste. Eine Variable ist der Behälter, in dem der erkannte Wert landet und später wiederverwendet wird.

Entities arbeiten in den Frage-Knoten eines [Topics](#topics). Fragst du „Wann soll das Audit stattfinden?“, erkennt die vorgefertigte Entity für Datum auch Antworten wie „nächsten Montag“ und wandelt sie in ein echtes Datum um. Copilot Studio bringt viele solcher Prebuilt Entities mit: Alter, Datum und Uhrzeit, Dauer, E-Mail, Geld, Stadt, Telefonnummer und weitere. Eigene Custom Entities legst du unter Settings › Entities an, als geschlossene Liste, zum Beispiel die Standorte deiner Organisation mit ihren Schreibvarianten, oder als regulären Ausdruck, etwa für das Format eurer Zertifikatsnummern. Nennt die Person mehrere Angaben in einem Satz, füllt der Agent die passenden Variablen auf einmal. Das heißt Slot Filling.

Variables gibt es in vier Reichweiten. Topic-Variablen gelten nur innerhalb eines Topics. Globale Variablen gelten im ganzen Gespräch, zum Beispiel die gewählte Kostenstelle, die mehrere Topics brauchen. Systemvariablen füllt Copilot Studio selbst: den Text der letzten Nachricht, die Gesprächs-ID, Name und E-Mail der angemeldeten Person oder die Information, ob gerade im Test Panel getestet wird. Umgebungsvariablen kommen aus der Power Platform. Sie sind in Copilot Studio nur lesbar und werden über [Environments und Solutions](#environments-und-solutions) gepflegt. Jede Variable hat einen Typ wie Text, Zahl, Ja/Nein, Datum oder Tabelle.

Mit Variablen rechnest und vergleichst du über Power Fx, die Formelsprache der Power Platform. Eine Bedingung wie „Wenn Betrag größer 500, dann Freigabe-Topic“ ist so eine Formel. Variablen fließen auch als Eingaben in [Tools](#tools) und [Agent Flows](#agent-flows) und nehmen deren Ergebnisse entgegen. Beim Testen zeigt das Variables-Panel die aktuellen Werte.

Eine Einschränkung, Stand Dezember 2026: Bei [generativer Orchestration](#generative-orchestration) kannst du Custom Entities nicht als Eingaben für Tools und Topics nutzen. Dort beschreibst du die Eingabe in Worten, und der Agent füllt sie per KI. Brauchst du die Custom Entity, frag sie in einem Frage-Knoten ab.

_Typischer Irrtum:_ Eine Variable ist kein [Memory](README.de.md#memory). Eine globale Variable hält bis zum Ende des Gesprächs. Wer Werte dauerhaft speichern will, braucht einen Agent Flow oder eine Datenquelle.

_Im Alltag:_

> „Der Agent fragt dreimal nach der Kostenstelle, in jedem Topic neu. Das nervt die Leute.“
>
> „Mach aus der Topic-Variable eine globale Variable. Dann gilt die Kostenstelle für das ganze Gespräch, und die anderen Topics lesen sie einfach aus.“

### Agent Flows

Englisch: *Agent flows*

Agent Flows sind feste Abläufe in [Copilot Studio](#copilot-studio): ein Auslöser, dann eine Kette von Aktionen, die jedes Mal gleich durchläuft. Ein Beispiel: Der Agent nimmt eine Zertifizierungsanfrage entgegen, und der Flow trägt sie in eine SharePoint-Liste ein, holt die Freigabe der Teamleitung ein und meldet das Ergebnis zurück. Das ist [Workflow-Automatisierung](README.de.md#workflow-automatisierung), direkt im Agenten.

Agent Flows sind gebaut wie die Cloud Flows von [Power Automate](#power-automate), du erstellst und verwaltest sie aber in Copilot Studio. Die Aktionen kommen aus denselben [Power Platform Connectors](#power-platform-connectors). Dazu kommen KI-Aktionen, etwa einen Prompt ausführen, und Schritte, die auf einen Menschen warten: Genehmigungen und „Request information“. Damit baust du [Human-in-the-Loop](README.de.md#human-in-the-loop) direkt in den Ablauf ein.

Der Unterschied zum Agenten selbst liegt in der Vorhersehbarkeit. Der Agent entscheidet mit [generativer Orchestration](#generative-orchestration) von Fall zu Fall, was er tut. Ein Flow geht immer denselben Weg. Deshalb gehört alles, bei dem die Reihenfolge zählt, in einen Flow: Datensätze anlegen, Genehmigungen einholen, Berechnungen, Weiterleitungen. Der Agent übernimmt das Verstehen und Nachfragen und ruft den Flow als [Tool](#tools) auf.

Damit der Agent ihn als Tool aufrufen kann, beginnt der Flow mit dem Auslöser „When an agent calls the flow“ und gibt seine Antwort mit der Aktion „Respond to the agent“ zurück. Er ist veröffentlicht. Und er antwortet innerhalb von 100 Sekunden. Legst du den Flow aus dem Agenten heraus an (Tools › Add tool › Agent flow), sind Auslöser und Antwort schon vorbereitet. Gib ihm danach einen Namen und eine Beschreibung, die sagen, wann er zu verwenden ist, denn danach wählt der Agent aus.

Abgerechnet werden Agent Flows in [Copilot Credits](#copilot-credits) je ausgeführter Aktion, nicht über Power-Automate-Lizenzen. Testläufe im Designer und im Test-Chat des Agenten kosten nichts. Stand Dezember 2026 kostet ein Flow, der über „When an agent calls the flow“ aufgerufen wird, nichts, solange eine angemeldete Person mit der Lizenz Microsoft 365 Copilot (Premium) mit dem Agenten chattet. Läuft der Agent von selbst, etwa nach einem [Event Trigger](#event-trigger), verbraucht der Flow Credits, egal welche Lizenzen die Leute haben. Ein bestehender Cloud Flow lässt sich in einen Agent Flow umwandeln, einen Weg zurück gibt es nicht.

Agent Flows gehören zum Standard-[Harness](#harness-in-copilot-studio), der neuere Microsoft Copilot Harness hat ein eigenes Format namens Workflows.

_Typischer Irrtum:_ Ein Agent Flow ist nicht „KI“, nur weil er in Copilot Studio liegt. Die KI steckt in einzelnen Aktionen oder im aufrufenden Agenten, der Flow selbst ist eine feste Abfolge.

_Im Alltag:_

> „Soll der Agent den Prüfauftrag direkt im System anlegen, oder lieber ein Flow?“
>
> „Ein Flow. Der Agent sammelt die Angaben und fragt nach, der Flow legt den Datensatz an und holt vorher die Freigabe der Teamleitung. So passiert das jedes Mal gleich.“

### Prompt Tool

Englisch: *Prompt tool*

Das Prompt Tool ist ein [Tool](#tools) in [Copilot Studio](#copilot-studio), das genau einen Aufruf eines Sprachmodells ausführt: feste Anweisungen, dazu Eingaben aus dem Gespräch, heraus kommt ein Text oder eine strukturierte Antwort. In der Oberfläche heißt der Tool-Typ schlicht „Prompt“. Du legst es im Agenten unter Tools › Add a tool › Prompt an. Dann öffnet sich der Prompt Builder, ein Editor, in dem du die Anweisung schreibst, mit „+ Add content“ Eingaben hinzufügst, Beispielwerte einträgst und auf Test klickst.

Typische Einsätze sind klar umrissene Teilaufgaben. Aus einer Audit-Feststellung Norm, Abschnitt und Schweregrad herausziehen. Eine eingehende Anfrage in eine von fünf Kategorien einordnen. Die Messwerte aus einem Laborbericht auslesen. Eingaben sind Text. Bilder und PDFs funktionieren, wenn du einen Prompt für sich testest, laut Microsoft aber noch nicht, wenn er als Tool in einem Agenten läuft (Stand Dezember 2026). Optional hängst du Dataverse-Tabellen als Wissen an, damit der Prompt mit [Grounding](README.de.md#grounding) auf Daten deiner Organisation antwortet. Derselbe Prompt kann auch in einem Topic sitzen oder als Aktion „Run a prompt“ in einem [Agent Flow](#agent-flows) laufen. Denselben Baustein gibt es in [Power Automate](#power-automate) und Power Apps.

Eine Besonderheit ist die Modellwahl je Prompt. Oben im Prompt Builder wählst du ein Modell. Voreingestellt ist ein kleines, schnelles. Daneben stehen größere Allzweckmodelle und Reasoning-Modelle und, wenn eure Administration externe Modelle erlaubt, Modelle von Anthropic. Du kannst auch ein Modell anbinden, das du selbst in [Microsoft Foundry](#microsoft-foundry), früher Azure AI Foundry, bereitgestellt hast. Das gilt nur für Prompts, nicht für das primäre Modell des Agenten, das über [Model Selection](#model-selection) eingestellt wird. In Copilot Studio werden Prompts in [Copilot Credits](#copilot-credits) abgerechnet, und der Satz hängt von der Stufe des gewählten Modells ab.

Der Unterschied zu den [Instructions](#instructions) des Agenten: Die Instructions steuern das ganze Gespräch, ein Prompt Tool erledigt einen abgegrenzten Schritt mit immer gleicher Anweisung. Das macht es gut testbar, bevor der Agent es nutzt. Zwei Dinge solltest du Stand Dezember 2026 wissen. Das Prompt Tool gibt es nur im Standard-[Harness](#harness-in-copilot-studio). Der Microsoft Copilot Harness kennt keine eigenen Prompts und arbeitet stattdessen mit Skills. Und wenn du einen Agenten zum gemeinsamen Bearbeiten teilst, wird der Prompt nicht automatisch mitgeteilt: Teile ihn mit dem anderen [Maker](#maker) eigens.

_Typischer Irrtum:_ Ein Prompt Tool ist kein Chat. Es hat kein Gedächtnis zwischen zwei Aufrufen und sieht nur, was du ihm als Eingabe übergibst.

_Im Alltag:_

> „Unser Agent soll aus eingehenden E-Mails die Zertifikatsnummer und das Ablaufdatum herausziehen. Muss das ins Instructions-Feld?“
>
> „Besser als eigenes Prompt Tool. Da schreibst du die Anweisung einmal, testest sie mit echten E-Mails und gibst ihr einen klaren Namen und eine Beschreibung. Der Agent ruft es dann auf.“

### Model Selection

Englisch: *Model selection*

Model Selection (Modellauswahl) ist die Einstellung in [Copilot Studio](#copilot-studio), mit der du festlegst, welches [Sprachmodell](README.de.md#sprachmodell) dein Agent im Kern verwendet. Du findest sie auf der Seite „Overview“ des Agenten im Abschnitt „Model“. Das gewählte Modell heißt primäres KI-Modell: Es plant bei [generativer Orchestration](#generative-orchestration), welche Topics und Tools dran sind, und formuliert die Antworten.

Ein neuer Agent startet mit dem Default-Modell. Stand Dezember 2026 ist das im Standard-[Harness](#harness-in-copilot-studio) ein Eintrag namens „GPT Chat Latest“. Er hält den Agenten ohne dein Zutun auf dem aktuellen GPT-Chat-Modell von OpenAI. Andere Modelle in der Liste tragen Schlagworte. General steht für schnelle Alltagsmodelle, Deep für Modelle, die auf mehrstufiges [Reasoning](README.de.md#reasoning) ausgelegt sind, Auto für Modelle, die selbst zwischen beidem wechseln. Preview und Experimental kennzeichnen Modelle, die nicht für den Produktivbetrieb gedacht sind. Cross-geo heißt, dass Daten außerhalb deiner Region verarbeitet werden können.

Modelle von Anthropic, xAI und Mistral gelten als externe Modelle. Administratoren müssen sie zweimal erlauben: im Power Platform Admin Center („Turn on external models“) und je Anbieter im Microsoft 365 Admin Center. Anthropic beschreibt Microsoft als seinen Unterauftragsverarbeiter, der unter Microsofts Aufsicht arbeitet. Modelle von xAI und Mistral laufen außerhalb von Microsoft unter den Bedingungen des jeweiligen Anbieters. Wer in der EU arbeitet, schaut genau auf die Schlagworte: Stand Dezember 2026 ist das Default-Modell für Europa ohne Cross-geo gelistet, die Anthropic-Modelle mit. Ob das in Ordnung ist, entscheiden IT und Datenschutz.

Drei weitere Modelleinstellungen werden oft mit dem primären Modell verwechselt. Deep Reasoning ist eine Vorschaufunktion, die du in den Einstellungen des Agenten einschaltest. Der Agent zieht dann für einzelne schwierige Schritte ein Reasoning-Modell hinzu, entweder selbst oder weil in den [Instructions](#instructions) das Wort „reason“ steht. Laut Microsoft gibt es sie nur in den USA und in der EU, ohne Zusage zum Ort der Datenverarbeitung, und sie kostet zusätzliche [Copilot Credits](#copilot-credits). Das [Prompt Tool](#prompt-tool) hat seine eigene Modellwahl. Und Agenten auf dem Microsoft Copilot Harness haben eine eigene Modellliste.

Ein Modellwechsel verändert das Verhalten des Agenten. Teste nach jedem Wechsel mit denselben Fragen wie vorher, zum Beispiel mit [Agent Evaluations](#agent-evaluations), bevor der Agent für alle sichtbar ist.

_Typischer Irrtum:_ Ein größeres oder neueres Modell ist nicht automatisch die bessere Wahl. Für einen Nachschlage-Agenten mit klaren Wissensquellen reicht oft das Default-Modell, und es antwortet schneller.

_Im Alltag:_

> „Ich sehe bei uns keine Anthropic-Modelle in der Liste. Haben wir die nicht?“
>
> „Externe Modelle muss die IT erst erlauben, im Power Platform Admin Center und im Microsoft 365 Admin Center. Frag dort nach, ob das für eure Umgebung gewollt ist.“

### Maker

Ein Maker ist die Person, die in [Copilot Studio](#copilot-studio) oder an anderer Stelle der Power Platform etwas baut: einen [Agenten](README.de.md#agent), einen Flow in [Power Automate](#power-automate), eine App. Microsoft trennt mit dem Wort drei Rollen. Der Maker baut. Der Endnutzer (End User) chattet mit dem fertigen Agenten. Der Admin verwaltet Umgebungen, Datenrichtlinien, Lizenzen und Credits. Ein Maker muss kein Entwickler sein. In einem Ambassador-Programm bist du Maker jedes Agenten, den du anlegst.

Um in einer Umgebung zu bauen, brauchst du dort eine Sicherheitsrolle, in der Regel Environment Maker. Mit ihr legst du Agenten, Flows und Verbindungen an, bekommst aber keinen Zugriff auf die Daten der Umgebung.

Am wichtigsten ist das Wort bei den Anmeldedaten. Jedes [Tool](#tools) hat eine Einstellung zur [Authentication](#authentication) mit zwei Möglichkeiten. „End user“ ist die Voreinstellung: Das Tool läuft mit dem Konto der Person, die gerade chattet. So erreicht jede Person nur, was sie sehen darf, und sie verbindet sich einmal, wenn der Agent danach fragt. „Maker-provided“ heißt: Das Tool läuft für alle mit deinem Konto. Eine brauchbare Faustregel: End user für alles, was schreibt oder sendet, Maker-provided nur für reine Leseabfragen von Informationen, die alle sehen dürfen.

Bei einem [Event Trigger](#event-trigger) hast du keine Wahl. Stand Dezember 2026 können Trigger nur die Anmeldedaten des Makers verwenden, und ein Agent, der von selbst laufen soll, braucht sie auch für seine Aktionen. Wer den veröffentlichten Agenten nutzen kann, erreicht dann unter Umständen Daten oder löst Aktionen über dein Konto aus. Grenze einen Trigger deshalb eng ein, halte heikle Aktionen heraus und lass einen Menschen das Ergebnis senden oder freigeben ([Human-in-the-Loop](README.de.md#human-in-the-loop)).

Maker können zusammenarbeiten. Unter [Sharing](#sharing) lädst du einzelne Kolleginnen und Kollegen zum gemeinsamen Bearbeiten ein (Co-Authoring). Sie können den Agenten dann ansehen, bearbeiten, konfigurieren, teilen und veröffentlichen, aber nicht löschen, und sie brauchen ebenfalls die Rolle Environment Maker. Der Chat-Zugriff für Nutzer ist davon getrennt und läuft über Sicherheitsgruppen.

Ein Maker verantwortet mehr als den Bau. Klare Namen und Beschreibungen, ein Test nach jeder Änderung, die Frage, welche Daten der Agent sehen darf, ein vereinbartes Credit-Limit vor dem Veröffentlichen und danach ein Blick in die Analytics. Und jeder Agent braucht einen Owner, der auch nächstes Jahr noch da ist.

_Typischer Irrtum:_ Ein Agent handelt nicht automatisch mit den Rechten der Person, die chattet. Mit Maker-provided Credentials und bei Triggern handelt er als du, für alle.

_Im Alltag:_

> „Mein Agent soll den Auditbericht im SharePoint-Ordner des Kunden ablegen. Ich verbinde ihn einfach mit meinem Konto, das geht am schnellsten.“
>
> „Dann schreibt jede Person dort in deinem Namen. Lass das Tool bei allem, was schreibt, auf End user. Dein eigenes Konto ist nur für harmlose Abfragen da.“

### Power Automate

Power Automate ist Microsofts Werkzeug für [Workflow-Automatisierung](README.de.md#workflow-automatisierung). Du baust damit Flows: Ein Auslöser (Trigger) startet den Flow, dann läuft eine feste Kette von Aktionen über deine Apps und Dienste. Wenn ein Formular abgeschickt wird, speichere die Antworten in einer Liste, hol die Freigabe der Teamleitung ein und schick eine Bestätigung. Power Automate gehört wie [Copilot Studio](#copilot-studio) zur Power Platform, und beide nutzen dieselben [Power Platform Connectors](#power-platform-connectors).

Die häufigste Art ist der Cloud Flow. Er startet automatisch bei einem Ereignis wie einer eingehenden E-Mail, sofort auf Knopfdruck oder nach Zeitplan. Die zweite Art sind Desktop Flows: Sie bedienen Websites und Desktop-Programme über die Benutzeroberfläche.

In Copilot Studio begegnet dir dasselbe Prinzip unter dem Namen [Agent Flows](#agent-flows). Sie werden in Copilot Studio erstellt und verwaltet und in Copilot Credits abgerechnet. Ein Cloud Flow läuft dagegen über die Lizenzierung von Power Automate. Einen Cloud Flow kannst du in einen Agent Flow umwandeln, zurück geht es nicht. Und wenn du einem Agenten einen [Event Trigger](#event-trigger) gibst, bearbeitest du dessen Details in Power Automate.

Wann schlägt ein Flow einen Agenten? Wenn jeder Durchlauf denselben Schritten folgt und die Reihenfolge zählt: Genehmigungen, Berechnungen, Weiterleitungen, Dateneingabe. Eine Zertifizierungsanfrage, die auf Vollständigkeit geprüft, in ein Angebot überführt und auf eine Planungsliste gesetzt wird, ist ein Workflow. Ein Flow erledigt das jedes Mal gleich, und du kannst jeden Lauf nachvollziehen. Ein Agent entscheidet von Fall zu Fall.

Die meisten echten Fälle sind gemischt, und dann arbeiten beide zusammen. Die festen Teile liegen im Flow. Das Modell versteht, ordnet ein und formuliert, zum Beispiel über eine Prompt-Aktion im Flow oder über einen Agenten, der den Flow als Tool aufruft. Ein Mensch gibt frei, bevor etwas nach außen wirkt ([Human-in-the-Loop](README.de.md#human-in-the-loop)). Der Agent ist die Eingangstür, der Flow ist der Motor.

Zur Lizenz, Stand Dezember 2026: In der Regel deckt eine Microsoft-365-Lizenz Cloud Flows mit Standard-Connectors wie Outlook, SharePoint, Teams und Forms ab, Premium-Connectors brauchen eine Lizenz Power Automate Premium. Frag also eure Administration, bevor du damit planst.

_Typischer Irrtum:_ Nicht jede Automatisierung braucht einen Agenten. Sind die Schritte immer gleich, ist ein Flow einfacher zu bauen, leichter zu prüfen und berechenbarer.

_Im Alltag:_

> „Ich möchte einen Agenten, der jede eingehende Zertifizierungsanfrage auf Vollständigkeit prüft und auf die Planungsliste setzt.“
>
> „Das läuft jedes Mal gleich, also bau es als Flow. Wenn freier Text gelesen werden muss, nimm dafür einen KI-Schritt dazu, und lass einen Menschen freigeben, bevor etwas an den Kunden geht.“

## Kapitel 4: Copilot Studio: Fortgeschritten

### MCP in Copilot Studio

Englisch: *MCP in Copilot Studio*

MCP in Copilot Studio ist ein Tool-Typ, mit dem du einen Agenten an einen MCP-Server anschließt. Das [Model Context Protocol](README.de.md#mcp) ist ein offener Standard, über den Agenten die Werkzeuge und Datenquellen eines fremden Systems finden und aufrufen. In Copilot Studio fügst du den Server einmal als [Tool](#tools) hinzu, und alle Werkzeuge, die er anbietet, stehen dem Agenten zur Verfügung.

Der Unterschied zu einem einzelnen Tool aus den [Power Platform Connectors](#power-platform-connectors) liegt in der Menge und in der Pflege. Ein Connector-Tool ist eine Aktion, etwa „Ticket anlegen“. Ein MCP-Server bringt oft ein ganzes Bündel mit: Tickets suchen, anlegen, kommentieren, schließen. Copilot Studio liest diese Liste vom Server und aktualisiert sie, wenn der Betreiber etwas ändert. Unterstützt werden MCP-Tools und MCP-Ressourcen, also Funktionen und Dateninhalte. MCP-Prompts, die vorgefertigten Prompt-Vorlagen des Servers, werden nicht unterstützt.

Du verbindest einen Server auf der Seite Tools: Add a tool, New tool, Model Context Protocol. Ein Assistent fragt nach Name, Beschreibung, Adresse des Servers und Art der Anmeldung (keine, API-Schlüssel oder OAuth 2.0). Zunächst sind alle Werkzeuge des Servers eingeschaltet. Schalte „Allow all“ aus, wenn der Agent nur einzelne davon nutzen soll. MCP setzt [Generative Orchestration](#generative-orchestration) voraus, weil der Agent anhand der Beschreibungen selbst entscheidet, welches Werkzeug er wann aufruft.

Die Verbindung läuft über die Connector-Infrastruktur. Deshalb gelten dieselben Datenrichtlinien ([DLP](#dlp)): Admins können einen MCP-Server wie jeden anderen Connector erlauben oder sperren. Jeder Aufruf nutzt Anmeldedaten, die vom Ersteller oder vom jeweiligen Nutzer stammen (siehe [Authentication](#authentication)).

Woher kommen die Server? Microsoft liefert eigene, zum Beispiel für Dataverse. Softwarehersteller und deine eigene IT können weitere bereitstellen. Hersteller können ihren Server bei Microsoft zur Zertifizierung einreichen. Dieses Programm läuft seit Juli 2026 und ist Stand Dezember 2026 noch in der Vorschau. In jedem Fall gilt: Verbinde nur Server, denen du vertraust. Kläre, wer sie betreibt und welche Werkzeuge sie anbieten, denn Änderungen am Server kommen automatisch bei deinem Agenten an.

Eine Stolperfalle: Ein Server bringt viele Werkzeuge auf einmal mit. Prüfe mit der [Activity Map](#test-panel-und-activity-map), welche der Agent wirklich aufruft, und aktiviere für Werkzeuge, die Daten verändern, die Option „Ask the end user before running“, also eine [Freigabe](README.de.md#freigabe) durch den Nutzer.

_Typischer Irrtum:_ MCP ist kein Microsoft-Produkt und kein Ersatz für Connectors. Es ist ein Standard, der neben den Power Platform Connectors steht, und beides lebt in Copilot Studio nebeneinander.

_Im Alltag:_

> „Unser Laborinformationssystem hat jetzt einen MCP-Server. Muss ich trotzdem für jede Aktion ein eigenes Tool bauen?“
>
> „Nein. Du fügst den Server einmal hinzu, dann kennt der Agent alle Aktionen daraus. Schalte ab, was er nicht nutzen soll, und schau danach in die Activity Map.“

### Computer Use in Copilot Studio

Englisch: *Computer use in Copilot Studio*

Computer Use in Copilot Studio ist ein Tool-Typ, mit dem ein Agent eine Website oder ein Windows-Programm so bedient, wie ein Mensch es tun würde: Er sieht den Bildschirm, klickt auf Schaltflächen, wählt Menüs und tippt in Felder. Das Prinzip erklärt der Hauptbegriff [Computer Use](README.de.md#computer-use). In Copilot Studio ist die Funktion seit Mai 2026 allgemein verfügbar.

Du brauchst es, wenn ein System keine Schnittstelle hat, also weder einen Connector noch einen MCP-Server. Typische Fälle sind alte Fachanwendungen, Portale oder Formulare auf Websites. Du legst das Tool unter [Tools](#tools) an (Add tool, New tool, Computer use) und gibst ihm einen Namen, eine Beschreibung, ein Modell und Anweisungen in normaler Sprache: „Öffne das Kundenportal, suche die Zertifikatsnummer, übertrage Ablaufdatum und Status in das Formular und sende es ab.“ Ein Modell mit Bildverständnis liest dann Bildschirmfotos und entscheidet Schritt für Schritt, was es als Nächstes anklickt. Über die eigene Schaltfläche „Test“ siehst du jeden Schritt neben einer Live-Ansicht der Maschine.

Das Tool läuft nicht in deinem Browser, sondern auf einem Windows-Rechner. Stand Dezember 2026 gibt es drei Möglichkeiten: einen von Microsoft bereitgestellten Hosted Browser für erste Versuche (Vorschau, nicht für den Produktivbetrieb gedacht), einen Cloud-PC-Pool (Vorschau) oder eine eigene Maschine, die die IT in Power Automate registriert. Microsoft empfiehlt eigene, abgeschottete Maschinen mit möglichst wenig Rechten. Access Control beschränkt das Tool auf eine Liste von Websites und Programmen. Enforce HTTPS sperrt unverschlüsselte Seiten. Stored Credentials halten Zugangsdaten für Portale aus den Anweisungen heraus. Human Supervision benennt eine Person, die per E-Mail gefragt wird, wenn das Tool auf einer Seite verdächtige Anweisungen findet, zum Beispiel einen Versuch von [Prompt Injection](README.de.md#prompt-injection). Antwortet niemand rechtzeitig, bricht der Lauf ab.

Wichtig ist die Frage, mit wessen Rechten das Tool arbeitet. Standard sind die Anmeldedaten des Erstellers (Maker-provided credentials), was zu einem [autonomen Agenten](#autonomer-agent) passt. Teilst du einen solchen Agenten, handeln alle Nutzer mit deinem Zugang auf der Maschine. Mit End user credentials braucht jede Person selbst Zugriff auf die Maschine. Mehr dazu unter [Authentication](#authentication).

Abgerechnet wird pro Schritt in [Copilot Credits](#copilot-credits): fünf Credits pro Schritt, fünfzehn mit einem Premium-Modell. Computer Use ist nicht durch die Microsoft 365 Copilot-Lizenz abgedeckt. Vereinbare deshalb vorher ein Credit-Limit mit deinem Admin.

_Typischer Irrtum:_ Computer Use ist kein Ersatz für einen Connector, sondern die Notlösung, wenn es keinen gibt. Ein Connector ist schneller, billiger und zuverlässiger, weil er keine Bildschirme deuten muss.

_Im Alltag:_

> „Das Lieferantenportal des Kunden hat keine Schnittstelle. Können wir die Prüftermine trotzdem automatisch eintragen lassen?“
>
> „Ja, mit Computer Use auf einer eigenen Maschine. Beschränke das Tool auf die Portal-Adresse, hinterlege die Zugangsdaten in Stored Credentials und zähle die Schritte, denn jeder kostet Credits.“

### Child Agents und Connected Agents

Englisch: *Child agents and connected agents*

Child Agents und Connected Agents sind die beiden Wege, in Copilot Studio ein [Multi-Agent-System](README.de.md#multi-agent-system) zu bauen. Ein Child Agent (untergeordneter Agent) lebt innerhalb deines Agenten und bündelt einen Teilbereich. Ein Connected Agent (verbundener Agent) ist ein eigenständiger Agent, an den dein Agent Aufgaben weitergibt. Beide findest du auf der Seite Agents deines Agenten.

Ein Child Agent ist leichtgewichtig. Er hat eigene [Instructions](#instructions), eigene [Tools](#tools) und eigenes Wissen, aber keine eigene Veröffentlichung und keine eigenen Einstellungen. Ein Agent für das Zertifizierungsteam bekommt zum Beispiel einen Child Agent für die Auditplanung, einen für Zertifikate und einen für Reisekosten. Jeder hat nur die Werkzeuge, die er braucht, und ein eigenes Tool-Limit. Microsoft empfiehlt die Aufteilung ab etwa 30 bis 40 Auswahlmöglichkeiten aus Tools, [Topics](#topics) und Agenten, weil der Orchestrator sonst öfter danebengreift. Für jeden Child Agent legst du fest, wann er dran ist, über die Beschreibung oder mit Bedingung und Priorität, welche Eingaben er bekommt und was nach dem Lauf passiert.

Ein Connected Agent kann vieles sein: ein anderer Copilot-Studio-Agent, ein Agent aus [Microsoft Foundry](#microsoft-foundry), ein Fabric Data Agent für Datenanalysen, ein mit dem Microsoft 365 Agents SDK gebauter Agent oder ein fremder Agent über das [A2A-Protokoll](#a2a-protokoll). Die Anbindung von Foundry, Fabric und SDK-Agenten ist Stand Dezember 2026 in der Vorschau, A2A ist allgemein verfügbar. Ein zweiter Copilot-Studio-Agent muss in derselben Umgebung liegen, veröffentlicht sein und Verbindungen in seinen Einstellungen erlauben („Let other agents connect to and use this one“). Der Hauptagent beschreibt die Aufgabe, der verbundene Agent liefert das Ergebnis zurück. Das ist ein [Handoff](README.de.md#handoff) zwischen Agenten.

Ausgewählt wird in beiden Fällen über die Beschreibung: Mit [Generative Orchestration](#generative-orchestration) entscheidet der Hauptagent anhand der Anfrage, welchen Teil- oder Partneragenten er einsetzt. Alternativ leitest du aus einem Topic gezielt weiter. In den Instructions kannst du Agenten mit „/“ direkt benennen. Zwei Grenzen: Ein Agent, der selbst Connected Agents hat, kann nicht als Connected Agent eines anderen dienen. Und jede Weitergabe kostet Zeit, mehr Stufen heißt längere Antworten.

Diese Namen gelten für den Standard-Harness. Der neuere Microsoft Copilot Harness kennt ebenfalls Connected Agents und nennt seine leichtgewichtigen Helfer Task Agents.

_Typischer Irrtum:_ Mehr Agenten machen ein System nicht automatisch klüger. Teile erst auf, wenn ein einzelner Agent spürbar die falschen Werkzeuge wählt, und prüfe danach in der Activity Map, ob die Weitergabe wie geplant läuft.

_Im Alltag:_

> „Unser Service-Agent hat inzwischen 60 Tools und greift ständig daneben. Neu bauen?“
>
> „Nein, aufteilen. Mach aus den Bereichen Angebote, Rechnungen und Terminstatus je einen Child Agent mit nur seinen Tools. Der Hauptagent verteilt dann nur noch.“

### A2A-Protokoll

Englisch: *A2A protocol*

Das A2A-Protokoll (Agent2Agent) ist ein offener Standard dafür, wie ein Agent mit einem anderen Agenten spricht. Er beschreibt, wie ein Agent eine Aufgabe sendet und wie der andere sie annimmt, Rückfragen stellt und das Ergebnis liefert. Google hat den Standard gestartet, heute wird er bei der Linux Foundation gepflegt. In Copilot Studio nutzt du ihn, um einen Agenten auf einer fremden Plattform als [Connected Agent](#child-agents-und-connected-agents) anzubinden.

[MCP](README.de.md#mcp) verbindet einen Agenten mit Werkzeugen: Datenbank abfragen, Ticket anlegen, Datei lesen. A2A verbindet einen Agenten mit einem anderen Agenten, der selbst denkt, plant und Werkzeuge nutzt. Bei MCP bekommt dein Agent eine Liste von Funktionen, bei A2A einen Ansprechpartner, dem er eine ganze Aufgabe übergibt. Microsoft fasst die Auswahl so zusammen: Für eine Schnittstelle nimmst du einen Custom Connector, für Werkzeuge einen MCP-Server, für einen fremden Agenten A2A.

Jeder A2A-Agent veröffentlicht eine Agent Card, eine kleine Datei unter einer festen Adresse, in der steht, was der Agent kann. In Copilot Studio wählst du unter Agents „Add agent“ und dann „A2A agent“, trägst die Endpunkt-Adresse des Agenten ein und legst die Anmeldung fest: keine, ein API-Schlüssel oder OAuth 2.0. Name und Beschreibung liest Copilot Studio aus der Karte. Die Verbindung läuft über die Connector-Infrastruktur, deshalb greifen Datenrichtlinien. Bei jeder Anfrage schickt Copilot Studio eine Kontext-ID und den bisherigen Chatverlauf mit, damit der fremde Agent dem Gespräch folgen kann. Das Ergebnis kommt als [Handoff](README.de.md#handoff) zurück an deinen Hauptagenten.

Diese Richtung, Copilot Studio als der Agent, der anfragt, ist im Standard-Harness seit April 2026 allgemein verfügbar. Die Gegenrichtung ist neu: Stand Dezember 2026 lassen sich Agenten im neueren Microsoft Copilot Harness über einen Kanal „A2A client“ für Aufrufer von außen anbieten. Das ist eine Vorschau und nur in Umgebungen mit frühem Zugang zu neuen Funktionen sichtbar. Auch Agenten aus [Microsoft Foundry](#microsoft-foundry) können einen A2A-Endpunkt anbieten.

Für dein Unternehmen heißt das: Prüfe vor der Anbindung, wem der fremde Agent gehört, welche Daten du ihm schickst und mit welcher [Agent-Identität](README.de.md#agent-identität) er auftritt. Der Chatverlauf reist mit der Aufgabe mit, und der fremde Agent arbeitet außerhalb deiner Kontrolle. Microsoft hält fest, dass die Verantwortung für einen angebundenen fremden Agenten bei dir liegt.

_Typischer Irrtum:_ A2A ersetzt MCP nicht und MCP ersetzt A2A nicht. Die beiden Standards lösen verschiedene Aufgaben und werden oft gemeinsam genutzt.

_Im Alltag:_

> „Unser Partner für Kalibrierungen bietet seinen Termin-Agenten per A2A an. Ist das dasselbe wie ein MCP-Server?“
>
> „Nein. Über MCP würdest du seine Funktionen bekommen, über A2A übergibst du ihm die ganze Frage und er antwortet wie ein Kollege. Kläre aber vorher mit der IT, welche Daten das Haus verlassen dürfen.“

### Test Panel und Activity Map

Englisch: *Test panel and activity map*

Das Test Panel ist der Chat am rechten Rand von Copilot Studio, in dem du deinen Agenten während des Bauens ausprobierst. Du öffnest es rechts oben mit „Test“. Microsoft beschriftet es mit „Test your agent“, manche Anleitungen sagen Test Pane. Die Activity Map ist die Karte daneben, die zeigt, was der Agent bei jeder Antwort intern getan hat. Zusammen sind sie die Copilot-Studio-Version eines [Trace](README.de.md#trace): Du siehst nicht nur die Antwort, sondern den Weg dorthin.

Im Test Panel schreibst du wie ein Nutzer. Damit die Karte bei jeder Antwort erscheint, wählst du oben im Panel die drei Punkte und schaltest „Show activity map when testing“ ein. Arbeitest du mit [Topics](#topics), klickst du auf eine Antwort des Agenten und der Designer springt zu dem Knoten, der sie erzeugt hat. „Track between topics“ folgt dem Gespräch von Topic zu Topic. „Variables“ zeigt live, welche Werte der Agent gespeichert hat. „Save snapshot“ sichert das Gespräch samt Diagnosedaten in einer Datei, die den kompletten Inhalt des Agenten enthält. Geh entsprechend vorsichtig damit um.

Die Activity Map gibt es nur mit [Generative Orchestration](#generative-orchestration). Sie zeigt den Plan des Orchestrators als Kette von Knoten: welche Topics, Tools, Wissensquellen und Agenten er ausgewählt hat, mit welchen Eingaben und Ergebnissen und wie lange jeder Schritt gedauert hat. Fehler sind markiert. Bei einem Wissensknoten siehst du die Suchanfrage, die der Agent aus deiner Frage gemacht hat, die Quellen, die er verwendet hat, und die Quellen, die er durchsucht, aber nicht genutzt hat. „Show rationale“ liefert eine von KI erzeugte Begründung, warum ein Werkzeug gewählt wurde. Diese Begründung kann falsch sein, nimm sie als Hinweis, nicht als Beweis.

Auf der Seite Activity findest du historische Karten und Transkripte für Testgespräche, für Agenten in Teams, Microsoft Copilot und SharePoint sowie für Läufe, die ein [Event Trigger](#event-trigger) gestartet hat. Diese erscheinen als „Automated“. Du siehst standardmäßig nur deine eigenen Gespräche.

Zwei Grenzen: Zeitgesteuerte Auslöser wie Inaktivitäts-Trigger feuern im Test Panel nicht zuverlässig, teste sie nach dem Veröffentlichen in Teams. Und ein Test ist kein Beweis für Qualität. Für wiederholbare Prüfungen mit vielen Fragen nutzt du [Agent Evaluations](#agent-evaluations), die du über das Symbol „Evaluate“ direkt aus dem Test Panel startest.

_Typischer Irrtum:_ Eine gute Antwort im Test Panel heißt nicht, dass es für alle funktioniert. Du testest mit deinen eigenen Rechten, prüfe Antworten aus SharePoint-[Knowledge](#knowledge) deshalb auch mit dem Konto einer Kollegin oder eines Kollegen.

_Im Alltag:_

> „Der Agent antwortet auf die Frage nach dem Prüfintervall mit der alten Regel. Woher hat er die?“
>
> „Öffne die Activity Map und klick auf den Wissensknoten. Da steht, welches Dokument er benutzt hat. Wahrscheinlich liegt die alte Verfahrensanweisung noch im SharePoint-Ordner.“

### Agent Evaluations

Englisch: *Agent evaluations*

Agent Evaluations sind die eingebaute Testfunktion von Copilot Studio. Du legst ein Test-Set aus Fragen an, lässt es gegen den Agenten laufen und bekommst für jede Frage eine Bewertung. Es ist die Copilot-Studio-Version dessen, was der Hauptbegriff [Evals](README.de.md#evals) beschreibt. Die Funktion ist seit März 2026 allgemein verfügbar und liegt auf der Seite Evaluation deines Agenten.

Ein Test-Set für Einzelantworten fasst bis zu 100 Testfälle, jeder eine Frage mit einer optionalen erwarteten Antwort. Ein Test-Set für Gespräche fasst bis zu 20 Dialoge mit bis zu 12 Nachrichten. Unter „New evaluation“ schreibst du Testfälle selbst, lässt sie von KI aus [Instructions](#instructions) und [Knowledge](#knowledge) erzeugen, übernimmst die Fragen aus deinem letzten Chat im [Test Panel](#test-panel-und-activity-map) oder importierst eine CSV-Datei. Die Datei hat zwei Spalten, „Question“ und „Expected response“. So wird die Fragenliste, die du ohnehin pflegst, zu einem automatischen Test.

Für die Bewertung wählst du eine oder mehrere Testmethoden. „General quality“ ist der Standard: Ein Sprachmodell prüft, ob die Antwort zur Frage passt, sich auf die Quellen stützt, vollständig ist und überhaupt eine Antwort versucht. „Compare meaning“ vergleicht den Sinn mit deiner erwarteten Antwort, „Text similarity“ den Wortlaut, „Exact match“ verlangt denselben Text Zeichen für Zeichen. „Keyword match“ prüft auf Pflichtwörter. „Capability use“ prüft, ob der Agent das erwartete Tool oder Topic benutzt hat. „Content safety“ sucht nach schädlichen Inhalten. Mit „Classification“ schreibst du eigene Bewertungsanweisungen und Etiketten, etwa „konform“ und „nicht konform“. So heißen die Methoden Stand Dezember 2026.

Das Ergebnis ist eine Pass Rate pro Methode und die Details pro Testfall, samt Activity Map. Du kannst zwei Läufe desselben Test-Sets vergleichen, und die Ergebnisse bleiben 89 Tage verfügbar. Eine Evaluation läuft mit dem Konto der Person, die sie startet. Für Kolleginnen und Kollegen, die nur testen sollen, gibt es die Rolle „Agent viewer“, die du über das [Sharing](#sharing) vergibst.

Microsoft empfiehlt, ein Test-Set mehrmals laufen zu lassen, weil Antworten schwanken, und je nach Anwendungsfall eine Pass Rate von 80 bis 90 Prozent anzustreben. Eine Stolperfalle: „General quality“ wertet eine berechtigte Verweigerung („Dazu habe ich keine Information“) als Schwäche. Für solche Fälle nimmst du „Classification“ und legst die Verweigerung als richtig fest.

_Typischer Irrtum:_ Eine hohe Pass Rate beweist nicht, dass der Agent nie eine [Halluzination](README.de.md#halluzination) liefert. Sie prüft nur die Fälle, die du aufgeschrieben hast. Ergänze das Test-Set laufend um echte Fragen, die schiefgegangen sind.

_Im Alltag:_

> „Wir haben die Audit-Checkliste aktualisiert. Woher weiß ich, dass der Agent jetzt überall richtig antwortet?“
>
> „Lass das Test-Set mit den 40 Checklisten-Fragen noch einmal laufen und vergleiche es mit dem Lauf von letzter Woche. Was rot wird, schauen wir uns an.“

### Channels

Englisch: *Channels*

Channels (Kanäle) sind die Orte, an denen Nutzer mit einem Agenten aus [Copilot Studio](#copilot-studio) sprechen. Solange du nur im Test Panel arbeitest, sieht niemand den Agenten. Erst „Publish“ rechts oben macht den aktuellen Stand live. Vor dem ersten Veröffentlichen kannst du keinen Kanal verbinden, und nach jeder Änderung musst du erneut veröffentlichen, sonst läuft draußen die alte Version weiter.

Der wichtigste Kanal im Unternehmen heißt „Teams and Microsoft Copilot“. Du wählst ihn auf der Seite Channels, lässt „Make agent available in Microsoft Copilot“ angehakt und wählst „Add channel“. Der Agent funktioniert dann als App in Teams und in [Microsoft Copilot](#microsoft-copilot), wo Nutzer ihn mit @ ansprechen. Voraussetzung sind die [Authentication](#authentication) mit Microsoft und das [Sharing](#sharing) mit den Personen oder Gruppen, die ihn nutzen sollen.

Unter „Availability options“ entscheidest du, wie andere den Agenten finden. „Copy link“ gibt dir einen Installationslink für eine Pilotgruppe. „Show to my teammates and shared users“ zeigt ihn allen, mit denen du ihn geteilt hast, im Agent Store unter „Shared with you“. „Show to everyone in my org“ reicht ihn zur Genehmigung beim Admin ein. Danach erscheint er in Teams unter „Built for your org“ und im Agent Store unter „Built by your org“, und Admins können ihn vorinstallieren und anheften.

Weitere Kanäle: die Demo-Website, eine von Microsoft gehostete Seite für Rückmeldungen von Kolleginnen und Kollegen, nicht für den Produktivbetrieb gedacht. Die Custom Website, bei der ein Code-Schnipsel den Agenten in eure eigene Website oder ins Intranet einbettet. Der SharePoint-Kanal, der den Agenten auf eine Site bringt. Dazu WhatsApp, mobile Apps und weitere Messaging-Kanäle. Welche Kanäle erlaubt sind, steuern Admins. Ein gesperrter Kanal ist ausgegraut, und das Info-Symbol daneben nennt den Grund.

Der Kanal beeinflusst auch die Kosten. In Teams und Microsoft Copilot ist die Nutzung durch Kolleginnen und Kollegen mit Microsoft 365 Copilot-Lizenz in der Regel durch die Lizenz abgedeckt. Auf einer Website wird die Nutzung in [Copilot Credits](#copilot-credits) abgerechnet, egal welche Lizenz jemand hat.

Zwei Stolperfallen: Verbundene Kanäle wandern nicht mit, wenn du den Agenten zwischen [Environments](#environments-und-solutions) verschiebst. Du verbindest sie in der Zielumgebung neu. Und derselbe Agent aus Entwicklung und Produktion trägt in Teams denselben Namen. Ein Namenszusatz pro Umgebung, Stand Dezember 2026 in der Vorschau, verhindert Verwechslungen.

_Typischer Irrtum:_ Veröffentlichen heißt nicht, dass alle im Unternehmen den Agenten sehen. Wer ihn nutzen darf, entscheidet das Sharing. Der Kanal legt nur fest, wo.

_Im Alltag:_

> „Ich habe den Agenten veröffentlicht, aber im Team findet ihn niemand in Teams.“
>
> „Hast du den Kanal ‚Teams and Microsoft Copilot‘ hinzugefügt und den Agenten mit der Abteilung geteilt? Dann schick ihnen den Link aus den ‚Availability options‘. Für das ganze Unternehmen braucht es die Genehmigung vom Admin.“

### Environments und Solutions

Englisch: *Environments and solutions*

Environments und Solutions sind die Bausteine, mit denen du Agenten in [Copilot Studio](#copilot-studio) geordnet entwickelst, testest und betreibst. Ein Environment (Umgebung) ist ein abgeschlossener Bereich der Power Platform mit eigenen Daten, eigenen Berechtigungen und eigenen Verbindungen. Jeder Agent lebt in genau einer Umgebung. Eine Solution (Lösung) ist ein Behälter, der einen Agenten mit seinen Bestandteilen verpackt, damit du ihn von einer Umgebung in die nächste tragen kannst.

Die aktuelle Umgebung siehst du im Umgebungsumschalter rechts oben in Copilot Studio. Prüfe sie, bevor du einen Agenten anlegst: Ein Agent lässt sich später nicht einfach in eine andere Umgebung verschieben. Findest du deinen Agenten nicht, bist du oft nur in der falschen Umgebung.

Für alles, was in den Betrieb geht, sind getrennte Umgebungen üblich, mindestens eine für die Entwicklung und eine für die Produktion, oft mit einer Testumgebung dazwischen. Die Produktion sollte nicht die Standardumgebung sein, in der jeder Maker im Unternehmen bauen kann. Wer in welche Umgebung darf, regeln Sicherheitsrollen und Gruppen. Admins teilen außerdem pro Umgebung [Copilot Credits](#copilot-credits) zu und legen Datenrichtlinien fest. Die Umgebung entscheidet also mit, welche Connectors und Kanäle du nutzen darfst.

Der Transport läuft so: In der Entwicklungsumgebung legst du den Agenten in eine eigene Solution. Du exportierst sie als „managed“, also schreibgeschützt, und importierst sie in Test und Produktion. Dort bearbeitet niemand den Agenten direkt, Änderungen kommen immer mit dem nächsten Import. Alles, was sich je Umgebung unterscheidet, etwa die SharePoint-Adresse, gehört in Umgebungsvariablen und Verbindungsreferenzen statt fest in den Agenten. Mehr dazu unter [Entities und Variables](#entities-und-variables). Power Platform Pipelines automatisieren den Ablauf. Dieses ganze Vorgehen heißt ALM, Application Lifecycle Management, und in der Regel betreibt es die IT gemeinsam mit dir.

Nicht alles reist mit. Verbundene [Channels](#channels), das [Sharing](#sharing), eine manuelle [Authentication](#authentication) und das Symbol des Agenten richtest du in der Zielumgebung neu ein. Für wiederverwendbare Bausteine wie Topics, Wissen, Tools, Child Agents oder MCP-Verbindungen gibt es Component Collections, die du zwischen Agenten exportieren und importieren kannst.

_Typischer Irrtum:_ Eine Solution ist kein Backup. Sie transportiert einen Stand, aber Versionsverlauf und Rückweg müsst ihr selbst organisieren, du und die IT, zum Beispiel über Pipelines.

_Im Alltag:_

> „Der Agent läuft in meiner Umgebung gut. Kann ich ihn einfach mit der ganzen Abteilung teilen?“
>
> „Für einen Piloten ja. Für den Regelbetrieb legst du ihn in eine Solution, exportierst sie als managed und lässt sie von der IT in die Produktionsumgebung importieren. Die SharePoint-Adresse kommt in eine Umgebungsvariable.“

### Authentication

Englisch: *Authentication*

Authentication (Authentifizierung) legt in Copilot Studio fest, ob und wie sich Nutzer am Agenten anmelden müssen. Davon hängt ab, welche Kanäle funktionieren, welche Wissensquellen und Tools der Agent nutzen darf und ob du steuern kannst, wer mit ihm spricht. Du findest die Einstellung unter Settings, Security, Authentication. Änderungen wirken erst nach dem nächsten Veröffentlichen.

Es gibt drei Optionen. „Authenticate with Microsoft“ ist der Standard für neue Agenten: Anmeldung über Microsoft Entra ID, ohne Einrichtung, in Teams, Microsoft Copilot, SharePoint und Power Apps. Nur damit kann der Agent [Knowledge](#knowledge) aus SharePoint mit den Rechten der fragenden Person durchsuchen, und nur damit funktioniert das [Sharing](#sharing) ohne Zusatzaufwand als Zugriffskontrolle. Für einen internen Agenten lässt du diese Option stehen. „No authentication“ heißt: Jeder mit dem Link kann chatten, und der Agent weiß nicht, wer vor ihm sitzt. Das passt zu einem öffentlichen Website-Agenten mit allgemeinem Wissen. SharePoint-Wissen und Tools mit Nutzerrechten gehen damit nicht, und Admins können die Option per Datenrichtlinie verbieten. „Authenticate manually“ ist für Sonderfälle wie eine eigene Website mit Login oder einen anderen Identitätsanbieter über OAuth 2.0. Nur dort gibt es den Schalter „Require users to sign in“. Diese Einrichtung ist Sache der IT.

Die zweite Ebene liegt bei den [Tools](#tools). In den Einstellungen jedes Tools wählst du, mit wessen Zugang es arbeitet. „End user credentials“ ist der Standard: Jede Person verbindet beim ersten Mal ihr eigenes Konto, und der Agent sieht und tut nur, was diese Person darf. „Maker-provided credentials“ heißt: Alle Nutzer handeln mit dem Zugang der Person, die den Agenten gebaut hat. Das passt für reine Lesezugriffe auf eine gemeinsame Quelle, und es ist nötig, wenn niemand am Bildschirm sitzt, also bei einem [Event Trigger](#event-trigger) oder meist bei [Computer Use](#computer-use-in-copilot-studio). Die Gefahr: Wer den Agenten nutzen darf, kann über ihn Dinge tun, für die er selbst keine Berechtigung hat, eine Form von [Oversharing](#oversharing). Teile solche Agenten eng. Admins können Maker-provided credentials für eine Umgebung auch abschalten.

Auch der Agent selbst hat eine Identität: Seit Mai 2026 bekommt jeder neue Agent eine Microsoft Entra Agent ID. Sie ergänzt die Nutzeranmeldung, ersetzt sie aber nicht.

_Typischer Irrtum:_ „Authenticate with Microsoft“ bedeutet nicht, dass alle Mitarbeitenden den Agenten nutzen können. Das regelt das Sharing. Die Anmeldung sagt dem Agenten nur, wer da ist.

_Im Alltag:_

> „Kann ich die Verbindung zum Tool einfach mit meinem Konto anlegen? Dann muss sich niemand anmelden.“
>
> „Dann arbeiten alle mit deinen Rechten, auch in der Audit-Datenbank. Stell das Tool auf End user credentials, dann sieht jede Person nur, was sie sehen darf.“

### Sharing

Englisch: *Sharing*

Sharing legt in Copilot Studio fest, wer deinen Agenten nutzen, bearbeiten oder prüfen darf. Du öffnest es über die drei Punkte rechts oben im Agenten und „Share“. Verwechsle es nicht mit der [Freigabe](README.de.md#freigabe), bei der ein Mensch eine kritische Aktion des Agenten bestätigt. Beim Sharing geht es um die Zugriffsrechte auf den Agenten selbst.

Es gibt zwei Arten. Chat-Zugriff (chat access) geht an einzelne Personen, an Sicherheitsgruppen oder an alle im Unternehmen. Mitbearbeiten (co-authoring) geht nur an einzelne Maker. Sie dürfen den Agenten bearbeiten, konfigurieren, teilen und veröffentlichen, aber nicht löschen, und sie brauchen die Rolle Environment Maker in der Umgebung. Dazu kommen Rollen zum Zuschauen: „Analytics viewer“, nur für Einzelpersonen, darf die Nutzungsauswertung sehen. „Agent viewer“ darf [Agent Evaluations](#agent-evaluations) ausführen, ohne den Agenten anzufassen. Wer Transkripte echter Gespräche lesen soll, braucht zusätzlich die Dataverse-Rolle „Bot Transcript Viewer“.

Wichtig ist der Zusammenhang mit der [Authentication](#authentication). Chat-Zugriff wirkt nur dann als Grenze, wenn der Agent seine Nutzer kennt, also mit „Authenticate with Microsoft“ oder einer manuellen Entra-Anmeldung mit Anmeldepflicht. Bei einem Agenten ohne Authentifizierung kann jeder mit dem Link chatten, egal was im Sharing steht. Für Teams und Microsoft Copilot ist das Sharing die Voraussetzung: Jemand kann den Agenten über einen Link installieren und trotzdem nicht chatten, wenn er nicht mit ihm geteilt wurde. Und mit allen teilen heißt noch nicht, dass alle ihn sehen. Die Anzeige für das ganze Unternehmen braucht die Genehmigung des Admins im [Kanal](#channels).

Drei Dinge wandern nicht automatisch mit. [Agent Flows](#agent-flows) und Prompts werden getrennt geteilt. Verbindungen zu anderen Systemen hängen an Personen: Entweder meldet sich jeder Nutzer selbst an, oder die IT richtet eine gemeinsame Verbindung ein. Und das Sharing selbst richtest du neu ein, wenn der Agent in eine andere Umgebung wandert. In Managed Environments können Admins begrenzen, wer mit wem teilen darf, zum Beispiel keine Sicherheitsgruppen.

Eine Stolperfalle betrifft Agenten, deren Tools mit den Anmeldedaten des Erstellers laufen. Jede Person, mit der du teilst, handelt dann mit deinen Rechten. Prüfe vor einem breiten Sharing, welche Tools so eingerichtet sind.

_Typischer Irrtum:_ Ein Agent, den jemand in Teams findet oder installieren kann, ist für diese Person nicht automatisch nutzbar. Chatten können nur Personen, die im Sharing enthalten sind.

_Im Alltag:_

> „Kann ich den Audit-Assistenten einfach mit allen im Unternehmen teilen?“
>
> „Prüf vorher: Steht die Authentication auf Microsoft und laufen alle Tools mit End user credentials? Dann teile ihn zuerst mit der Sicherheitsgruppe der Abteilung und mach einen Piloten. Mitbearbeiten bleiben nur wir zwei.“

### Microsoft Foundry

Englisch: *Microsoft Foundry*

Microsoft Foundry ist Microsofts Plattform auf Azure für Entwicklerinnen und Entwickler, die Agenten und KI-Anwendungen bauen. Wo [Copilot Studio](#copilot-studio) die Werkstatt für Maker ist, die einen Agenten ohne Programmieren zusammenstellen, ist Foundry die Werkstatt für Softwareteams, die Code schreiben. Die Plattform hieß zuerst Azure AI Studio, dann Azure AI Foundry. Stand Dezember 2026 heißt sie Microsoft Foundry.

Der Modellkatalog (Foundry Models) bietet Tausende Modelle von Microsoft, OpenAI, Anthropic, Meta und anderen, darunter [Open-Source-Modelle](README.de.md#open-source-modell). Der Foundry Agent Service betreibt Agenten: einfache, die aus Anweisungen, einem Modell und Tools bestehen, und gehostete Agenten, bei denen Entwickler eigenen Code mitbringen und Foundry den Betrieb übernimmt. Dazu kommen Azure-Dienste für Suche, Dokumentenverarbeitung und Sprache sowie Werkzeuge für [Evals](README.de.md#evals) und Überwachung.

Wann verlässt ein Anwendungsfall Copilot Studio in Richtung Foundry? Wenn die Plattform im Weg steht. Typische Anzeichen: Die Lösung muss regelmäßig viele Websites durchsuchen, zum Beispiel Behördenseiten in mehreren Ländern. Die Nutzer melden sich ohne Microsoft-Arbeitskonto an, etwa in einem Kundenportal mit eigenem Login. Es braucht ein bestimmtes oder ein nachtrainiertes Modell. Tausende Dokumente sollen in einem Durchgang verarbeitet werden. Oder das Ergebnis ist Software, die Entwickler mit ihren eigenen Werkzeugen versionieren, testen und ausrollen. Solche Vorhaben gibst du an Entwickler ab, und deine Beschreibung des Anwendungsfalls wird zum Auftrag.

Mit dem Wechsel ändern sich zwei Dinge. Abgerechnet wird nach Azure-Verbrauch: Modellnutzung, Suche, Speicher und Hosting kosten nach Nutzung, egal welche Copilot-Lizenzen die Leute haben. Und die Verantwortung verschiebt sich: Sicherheit, [Guardrails](README.de.md#guardrails), Tests und Betrieb liegen bei dem Team, das die Lösung baut.

Foundry und Copilot Studio schließen einander nicht aus. Ein Foundry-Agent lässt sich als [Connected Agent](#child-agents-und-connected-agents) an einen Copilot-Studio-Agenten anbinden, Stand Dezember 2026 in der Vorschau. Entwickler können einen Foundry-Agenten auch in Microsoft Copilot und Teams veröffentlichen. Dort gilt er als [Custom Engine Agent](#custom-engine-agent) und braucht für das ganze Unternehmen die Genehmigung des Admins. Außerdem kann ein Foundry-Agent einen Endpunkt für das [A2A-Protokoll](#a2a-protokoll) anbieten. Ein häufiges Muster: Die schwere Verarbeitung läuft als Code in Foundry, und ein Copilot-Studio-Agent in Teams ist der Ort, an dem die Fachleute die Ergebnisse prüfen und freigeben.

_Typischer Irrtum:_ Foundry ist nicht das bessere Copilot Studio. Es ist ein anderes Werkzeug für ein anderes Team, und die meisten Anwendungsfälle einer Abteilung brauchen es nie.

_Im Alltag:_

> „Wir wollen die Websites der Behörden in zwölf Ländern beobachten und jede Woche eine Zusammenfassung der Änderungen bekommen. Kann ich das in Copilot Studio bauen?“
>
> „Das Durchsuchen und die Dokumentenverarbeitung gehören in ein Entwicklerprojekt auf Microsoft Foundry. Was wir selbst bauen können, ist der Agent in Teams, in dem eure Fachleute die Änderungen prüfen.“

## Kapitel 5: Daten und Sicherheit

### Microsoft Graph

Microsoft Graph ist die Datenschicht von Microsoft 365. Dort liegen die Inhalte deiner Organisation und die Verbindungen zwischen ihnen: E-Mails, Dateien in OneDrive und SharePoint, Teams-Chats, Kalender, Besprechungen, Kontakte und die Information, wer mit wem woran arbeitet. [Microsoft Copilot](#microsoft-copilot) holt sich über den Graph Inhalt und Kontext, um Antworten in deinen Arbeitsdaten zu verankern.

Der Graph speichert nicht nur Dokumente, sondern auch Beziehungen. Er weiß, wer mit wem in einer Besprechung war und welche Datei danach verschickt wurde. Diese Verknüpfungen machen Copilot nützlich. Wenn du fragst „Was habe ich zum Audit bei Huber verpasst?“, sucht Copilot im Graph nach Mails, Chats und Dateien zu diesem Audit und setzt daraus eine Antwort zusammen. Das ist [Grounding](README.de.md#grounding): Das Sprachmodell bekommt deine echten Daten mit, statt zu raten.

Wichtig ist, was der Graph nicht tut. Er hebt keine Rechte auf. Jede Anfrage läuft im Namen der Person, die sie stellt, und liefert nur Inhalte, die diese Person ohnehin öffnen dürfte. Das heißt [Security Trimming](#security-trimming). Copilot sieht also nicht mehr als du, aber es findet schneller, was du theoretisch sehen könntest. Warum das zum Problem werden kann, erklärt der Eintrag [Oversharing](#oversharing).

Drei Begriffe werden oft vermischt. Der Graph ist der Datenbestand. Der [Semantische Index](#semantischer-index) ist die Suchschicht darüber, die nach Bedeutung statt nur nach Wörtern sucht. Work IQ nennt Microsoft die Intelligenzschicht über beiden. Sie verbindet den Graph mit Geschäftsdaten aus Dynamics 365 und Power Platform und mit angebundenen Systemen, und Copilot und Agenten nutzen sie, um aus deinen Arbeitsdaten Schlüsse zu ziehen. Stand Dezember 2026 spricht Microsofts Dokumentation von „Microsoft Graph und Work IQ“ in einem Atemzug, und im Chat gibt es eine Work-IQ-Schaltfläche, siehe [Work-Grounding und Web-Grounding](#work-grounding-und-web-grounding).

Das Grounding im Graph ist an die Lizenz gebunden. Stand Dezember 2026 gibt nur die Lizenz Microsoft 365 Copilot (Premium) Copilot automatischen Zugriff auf deine Arbeitsdaten. Ohne sie lädst du Dateien selbst hoch, arbeitest mit dem gerade geöffneten Inhalt oder nutzt einen Agenten, den deine Organisation nach Verbrauch bezahlt, siehe [Copilot-Lizenzen](#copilot-lizenzen). Daten aus anderen Systemen, etwa einem Ticketsystem oder einem Wiki, kommen über [Copilot Connectors](#copilot-connectors) in den Graph und werden dort mit ihren Zugriffsrechten indexiert.

_Typischer Irrtum:_ Viele glauben, Copilot durchsuche „das Internet der Firma“ und finde dort alles. Tatsächlich sieht es nur den Graph, und darin nur das, was für dich freigegeben ist.

_Im Alltag:_

> „Copilot hat mir eben eine Zusammenfassung der Lieferantenverhandlung geliefert. Woher weiß es das alles?“
>
> „Aus dem Graph. Deine Mails, der Teams-Chat mit dem Einkauf und die Protokolldatei auf SharePoint hängen alle an diesem Thema. Copilot liest nur, was du selbst öffnen dürftest.“

### Semantischer Index

Englisch: *Semantic Index*

Der semantische Index ist eine Suchschicht, die Microsoft automatisch über die Daten in [Microsoft Graph](#microsoft-graph) legt. Er sorgt dafür, dass [Microsoft Copilot](#microsoft-copilot) Inhalte nach Bedeutung findet und nicht nur nach exakten Wörtern. Fragst du nach „Kündigungsfrist“, findet er auch ein Dokument, in dem nur „Vertragsende nach drei Monaten“ steht. Microsofts Dokumentation spricht inzwischen meist von „Semantic Indexing“.

Technisch arbeitet der Index mit [Embeddings](README.de.md#embeddings): Texte werden in Zahlenreihen übersetzt, und ähnliche Inhalte liegen in diesem Zahlenraum nahe beieinander. Dazu kommt die klassische Wortsuche. Beides zusammen liefert das Material, das Copilot vor dem Sprachmodell in den Prompt einbaut. Das Muster dahinter heißt [RAG](README.de.md#rag): erst suchen, dann antworten.

Es gibt zwei Ebenen. Der Nutzer-Index umfasst dein persönliches Arbeitsumfeld: dein Postfach, deine Dateien, Dokumente, in denen du erwähnt wirst. Der Tenant-Index umfasst organisationsweit Dateien auf SharePoint, die für mehrere Personen zugänglich sind, sowie Daten aus [Copilot Connectors](#copilot-connectors). Indexiert werden unter anderem Word, PowerPoint, PDF, OneNote und SharePoint-Seiten. Neue Mails erscheinen fast sofort, neue SharePoint-Dokumente in der Regel innerhalb eines Tages.

Der Index ändert keine Rechte. Er merkt sich zu jedem Inhalt, wer ihn sehen darf, und liefert dir nur Treffer, die du ohnehin öffnen könntest, siehe [Security Trimming](#security-trimming). Ein Link „Jeder in der Organisation“ bringt eine Datei auch nicht automatisch in den Tenant-Index. Erst wenn du den Link öffnest, landet sie in deinem Nutzer-Index. Wo Inhalte trotzdem zu breit sichtbar sind, liegt das an den Freigaben, nicht am Index, siehe [Oversharing](#oversharing).

Für Admins wichtig: Der semantische Index lässt sich nicht abschalten, laut Microsoft ist er Teil der Microsoft-365-Suche. Eine Site, die aus den Suchergebnissen ausgeschlossen wird, fällt auch aus dem Index. Mit Restricted Content Discovery bleibt eine Site indexiert, erscheint aber nicht mehr in der organisationsweiten Suche und in Copilot-Antworten. Gespeichert wird der Index in der Region von Postfach oder Site, für Kunden der [EU Data Boundary](#eu-data-boundary) also in der EU.

Auch Agenten können den Index nutzen. In [Copilot Studio](#copilot-studio) heißt die Einstellung „Tenant graph grounding with semantic search“. Sie verbessert Antworten aus SharePoint-[Knowledge](#knowledge) und setzt eine Lizenz Microsoft 365 Copilot im Tenant voraus. Für Nutzer ohne diese Lizenz wird sie in [Copilot Credits](#copilot-credits) abgerechnet.

_Typischer Irrtum:_ Viele denken, Copilot lese bei jeder Frage alle Dateien der Firma. Tatsächlich fragt es den Index und bekommt nur eine Handvoll passender Ausschnitte.

_Im Alltag:_

> „Ich habe nach ‚Onboarding-Checkliste‘ gefragt und Copilot hat mir ein Dokument namens ‚Erste Woche neue Kollegen‘ gezeigt. Wie kommt das?“
>
> „Das ist der semantische Index. Er sucht nach Bedeutung, nicht nach Dateinamen. Schau trotzdem rein, ob es die aktuelle Fassung ist.“

### Work-Grounding und Web-Grounding

Englisch: *Work Grounding and Web Grounding*

Work-Grounding und Web-Grounding sind die beiden Arten von [Grounding](README.de.md#grounding), aus denen [Microsoft Copilot](#microsoft-copilot) eine Antwort speist. Beim Work-Grounding holt Copilot Inhalte aus deinen Arbeitsdaten: Mails, Dateien, Chats und Besprechungen in [Microsoft Graph](#microsoft-graph), aufbereitet von der Schicht, die Microsoft Work IQ nennt. Beim Web-Grounding schickt es eine Suchanfrage an Bing und nutzt aktuelle Webseiten.

Die Schalter haben sich geändert. Früher hatte [Microsoft Copilot Chat](#microsoft-copilot-chat) zwei Reiter, „Arbeit“ und „Web“. Stand Dezember 2026 hat Microsoft sie durch eine einzige Work-IQ-Schaltfläche oben im Chat ersetzt. Ist Work IQ an, darf Copilot deine Arbeitsdaten nutzen, zusätzlich zum Web und zu deinen Anhängen. Ist Work IQ aus, antwortet es aus dem Web und aus dem, was du anhängst, und kennt weiterhin dein Profil und deine gespeicherten Vorlieben. Mit der Lizenz Microsoft 365 Copilot (Premium) ist die Schaltfläche standardmäßig an. Ohne diese Lizenz gibt es kein Work-Grounding zum Einschalten, siehe [Copilot-Lizenzen](#copilot-lizenzen). Die Umstellung wird noch ausgerollt.

Web-Grounding ändert keine Berechtigungen in Microsoft 365. Und es schickt nicht deinen ganzen Prompt ins Web: Copilot erzeugt aus deiner Frage eine kurze Suchanfrage. Ganze Dateien, E-Mails und deine Nutzerkennung gehen nicht an Bing. In Copilot Chat stehen die tatsächlich gesendeten Suchanfragen 24 Stunden lang bei den Quellen einer Antwort.

Trotzdem gelten für Websuchen andere Regeln als für Firmendaten. Laut Microsoft fallen sie nicht unter die Datenschutzvereinbarung (Data Protection Addendum) und nicht unter die [EU Data Boundary](#eu-data-boundary). Microsoft sagt zu, Suchanfragen nicht für Werbung und nicht zum Training von Modellen zu nutzen.

Admins steuern das Web-Grounding über die Richtlinie „Allow web search in Copilot“. Sie hat drei Stufen: an, aus, oder nur dort aus, wo Copilot mit deinen Arbeitsdaten arbeitet. Die Richtlinie verwendet noch die alten Namen Work mode und Web mode. Ohne Richtlinie ist die Websuche an. Deinen eigenen Schalter findest du in den Einstellungen der Copilot-App unter Personalisierung, Erweitert. Hat der Admin die Websuche abgeschaltet, ist er ausgegraut.

Ein [Maker](#maker) entscheidet in Copilot Studio dieselben zwei Dinge pro Agent: Quellen unter [Knowledge](#knowledge) für Arbeitsdaten und die Einstellung „Web Search“ für das öffentliche Web.

_Typischer Irrtum:_ Viele glauben, mit eingeschaltetem Work IQ bleibe alles im Haus. Solange die Websuche erlaubt ist, kann Copilot trotzdem eine Suchanfrage an Bing schicken.

_Im Alltag:_

> „Ich habe Copilot gefragt, was die aktuelle Ausgabe der Norm verlangt, und es zitiert unsere interne Checkliste von vor zwei Jahren.“
>
> „Work IQ ist an, also hat es zuerst die Checkliste auf SharePoint gefunden. Frag ausdrücklich nach der öffentlichen Quelle oder schalte Work IQ für diese Frage aus. Und prüf die Webquelle, bevor du sie zitierst.“

### Security Trimming

Englisch: *Security Trimming*

Security Trimming bedeutet, dass eine Suche nur liefert, was die fragende Person öffnen darf. Alles andere wird aus dem Ergebnis herausgeschnitten, bevor es das Sprachmodell erreicht, und zwar stillschweigend, als gäbe es die Inhalte nicht. So arbeitet die Suche in Microsoft 365, und [Microsoft Copilot](#microsoft-copilot) und Agenten aus [Copilot Studio](#copilot-studio) bauen darauf auf.

Die Mechanik: Wenn du eine Frage stellst, läuft die Suche in [Microsoft Graph](#microsoft-graph) mit deiner Identität. Treffer, für die du kein Leserecht hast, werden entfernt, und nur der Rest geht als [Grounding](README.de.md#grounding) an das Modell. Deshalb können zwei Kolleginnen demselben Agenten dieselbe Frage stellen und verschiedene Antworten bekommen. Bleibt nichts übrig, sagt der Agent nicht „Zugriff verweigert“. Er sagt, er habe nichts gefunden, oder er antwortet mit „I'm not sure how to help with that“.

Bei einem Agenten mit SharePoint als [Knowledge](#knowledge) funktioniert das nur, wenn der Agent weiß, wer fragt. Die Einstellung unter [Authentication](#authentication) muss „Authenticate with Microsoft“ sein, das ist der Standard. Mit „No authentication“ bekommt der Agent aus SharePoint gar nichts. Für Dateien, die du von deinem Rechner in den Agenten hochlädst, gilt das Trimming nicht. Sie werden kopiert, und alle, die den Agenten nutzen dürfen, bekommen Antworten daraus.

Security Trimming hat drei Grenzen. Es folgt den Rechten, wie sie sind, nicht wie sie sein sollten: Eine Datei, die für die ganze Organisation freigegeben ist, passiert den Filter bei allen, siehe [Oversharing](#oversharing). Es betrifft Wissen, nicht Aktionen: Ein Tool oder Trigger, der mit den Zugangsdaten des Makers läuft, handelt für alle Nutzer mit den Rechten des Makers. Und es schützt die Antwort nicht mehr, sobald sie gegeben ist. Wer sie in einen großen Gruppenchat kopiert, verursacht den [Datenabfluss](README.de.md#datenabfluss) von Hand.

Für dich als [Maker](#maker): Du kannst jede Quelle öffnen, also sieht dein eigener Test immer gut aus. Teste zusätzlich mit dem Konto einer Kollegin oder eines Kollegen, am besten mit ganz normalen Rechten. Findet der Agent für sie nichts, prüf zuerst, ob sie die Datei in SharePoint öffnen können. Erzählt der Agent ihnen zu viel, korrigiere die Freigabe der Site, nicht den Agenten.

_Typischer Irrtum:_ „Der Agent durchsucht nur die Bibliothek unseres Teams, also bekommt nur unser Team diese Antworten.“ Wer eine Antwort bekommt, entscheiden die Rechte an jeder einzelnen Datei und die Freigabe des Agenten, nicht die Person, die ihn gebaut hat.

_Im Alltag:_

> „Mir beantwortet der Audit-Assistent jede Frage, aber meine Kollegin im Labor bekommt nur ‚I'm not sure how to help with that‘.“
>
> „Das ist Security Trimming. Sie hat kein Leserecht auf die Bibliothek mit den Checklisten, für sie gibt es die Dateien also nicht. Bitte den Site-Besitzer, ihre Gruppe aufzunehmen, und teste dann noch einmal mit ihrem Konto.“

### Oversharing

Oversharing bedeutet, dass Inhalte für mehr Personen zugänglich sind, als es nötig wäre. Typische Ursachen: ein Link „Jeder in der Organisation“, eine Teams-Gruppe mit hunderten Mitgliedern, eine alte Projektsite ohne Besitzer oder eine Bibliothek, bei der jemand vor Jahren die Rechtevererbung aufgehoben hat. Solange niemand danach sucht, fällt das nicht auf. [Microsoft Copilot](#microsoft-copilot) ändert das.

Der Grund liegt im Berechtigungsmodell. Copilot zeigt dir nur Inhalte, auf die du mindestens Leserechte hast. Jede Anfrage läuft in deinem Sicherheitskontext, und der [Semantische Index](#semantischer-index) liefert nur Treffer, die du ohnehin öffnen dürftest. Das ist [Security Trimming](#security-trimming). Copilot hebt also keine Rechte auf und erfindet keine Zugänge. Aber es findet in Sekunden, was früher nur fand, wer gezielt in der richtigen Site gesucht hätte. Fragt eine Mitarbeiterin „Wie viel verdient mein Teamleiter?“ und liegt eine Gehaltsliste auf einer Site mit Jeder-Link, liefert Copilot die Antwort. Microsoft formuliert es so: Generative KI verstärkt das Risiko von Oversharing, weil sie Inhalte schnell und von sich aus auffindbar macht.

Deshalb ist Oversharing ein zentrales Risiko bei der Einführung von Copilot. Nicht, weil Copilot unsicher wäre, sondern weil es die Freigabepraxis der vergangenen Jahre sichtbar macht.

Admins haben für das Aufräumen gestufte Werkzeuge. Kurzfristig hält Restricted Content Discovery heikle Sites aus Copilot-Antworten heraus, während die Rechte geprüft werden. Mittelfristig zeigen die Berichte von SharePoint Advanced Management die Problemstellen, und Site-Besitzer prüfen ihre Freigaben. Langfristig schützen [Sensitivity Labels](#sensitivity-labels) und [DLP](#dlp) sensible Dateien unabhängig davon, wo sie liegen. Das Copilot-Sicherheits-Dashboard im Microsoft 365 Admin Center fasst den Stand zusammen.

Als [Maker](#maker) kannst du Oversharing selbst erzeugen. Dateien, die du als [Knowledge](#knowledge) in einen Agenten hochlädst, werden kopiert, und alle, für die der Agent freigegeben ist, bekommen Antworten daraus, egal welche Rechte am Original hingen. Lade also nur hoch, was die ganze Zielgruppe lesen darf, und halte das [Sharing](#sharing) des Agenten so eng, wie sein Inhalt es verlangt.

Auch als Nutzer trägst du bei. Teile Dateien mit bestimmten Personen statt mit „Jeder“. Prüfe bei alten Sites, ob sie noch jemand braucht. Und wenn Copilot dir etwas zeigt, das du eigentlich nicht sehen solltest, melde es, statt es zu nutzen. Der Eintrag [Datenabfluss](README.de.md#datenabfluss) beschreibt, was passiert, wenn solche Inhalte das Haus verlassen.

_Typischer Irrtum:_ Viele glauben, Copilot sei schuld, wenn vertrauliche Daten auftauchen. Die Freigabe war schon vorher falsch, Copilot hat sie nur schneller gefunden.

_Im Alltag:_

> „Copilot hat mir eben die Bonusliste der Geschäftsführung zusammengefasst. Ich habe gar nicht danach gesucht.“
>
> „Dann liegt die Datei irgendwo mit einem Jeder-Link. Schick mir den Link, ich informiere den Site-Besitzer und die IT. Und bitte nicht weiterleiten.“

### Sensitivity Labels

Englisch: *Sensitivity Labels*

Sensitivity Labels (Vertraulichkeitsbezeichnungen) sind Markierungen wie „Öffentlich“, „Intern“ oder „Streng vertraulich“, die du an Dateien, E-Mails, Teams und SharePoint-Sites hängst. Sie kommen aus Microsoft Purview Information Protection. Ein Label kann nur kennzeichnen oder zusätzlich schützen: mit Wasserzeichen, Kopfzeile oder Verschlüsselung, die festlegt, wer den Inhalt öffnen, bearbeiten oder kopieren darf. Was [Vertraulichkeit](README.de.md#vertraulichkeit) im Umgang mit KI grundsätzlich bedeutet, erklärt der Hauptbegriff.

In [Microsoft Copilot](#microsoft-copilot) wirken Labels an drei Stellen. Erstens bei der Verschlüsselung: Copilot kann einen geschützten Inhalt nur verarbeiten, wenn du selbst die Rechte „Anzeigen“ und „Extrahieren“ hast. Fehlt das Extrahieren-Recht, gibt Copilot nichts aus der Datei wieder. Zweitens bei der Anzeige: In Copilot Chat siehst du neben jeder zitierten Datei ihr Label, und die Antwort selbst trägt das strengste Label aller Quellen. Drittens bei der Vererbung: Erstellst du in Word, PowerPoint oder Outlook mit Copilot etwas aus einer gelabelten Datei, übernimmt das neue Dokument das Label samt Schutz.

Bei [Agenten](README.de.md#agent) entscheiden Labels, was als Wissen taugt. Im [Agent Builder in Copilot](#agent-builder-in-copilot) geben hochgeladene Dateien ihr strengstes Label an den Agenten weiter, und wer dafür das Extrahieren-Recht nicht hat, kann den Agenten nicht nutzen. In [Copilot Studio](#copilot-studio) lassen sich Dateien, die durch ein Label verschlüsselt oder mit einem Passwort geschützt sind, Stand Dezember 2026 nicht als hochgeladenes [Knowledge](#knowledge) verwenden. Die Falle dabei: So eine Datei kann trotzdem den Status „Ready“ zeigen und liefert dann einfach nie eine Antwort. Mit SharePoint als Quelle werden Labels pro Nutzer beachtet, verschlüsselte und passwortgeschützte Dateien liefern aber in der Regel ebenfalls nichts. Labels, die nur kennzeichnen, sind davon nicht betroffen. Wenn dein Agent ein Dokument ignoriert, prüf zuerst das Label, bevor du die Instructions umschreibst.

Ein Label allein nimmt eine Datei nicht aus Copilot heraus. Wenn deine Organisation will, dass „Streng vertraulich“ gar nicht erst als Quelle dient, braucht es eine Regel in [DLP](#dlp), die auf das Label reagiert. Labels liefern die Klassifizierung, DLP die Durchsetzung. Zusammen sind sie der dauerhafte Weg gegen [Oversharing](#oversharing), weil der Schutz an der Datei hängt und nicht am Ablageort.

Als Nutzer gilt: Setz Labels bewusst. Und wenn in einer Copilot-Antwort ein Label „Vertraulich“ auftaucht, überleg kurz, bevor du sie in einen Chat mit vielen Leuten kopierst.

_Typischer Irrtum:_ Viele glauben, ein Label „Vertraulich“ verstecke die Datei vor Copilot. Ohne Verschlüsselung oder DLP-Regel ist sie weiterhin eine Quelle, nur eben markiert.

_Im Alltag:_

> „Copilot hat mir einen Entwurf aus der Vorstandsvorlage gebaut, und jetzt steht auf meinem Dokument ‚Streng vertraulich‘. Kann ich das entfernen?“
>
> „Das Label wurde vererbt, weil die Quelle so markiert ist. Lass es dran. Wenn dein Text nichts Vertrauliches mehr enthält, kannst du es herunterstufen, musst das aber unter Umständen begründen.“

### DLP

Englisch: *Data Loss Prevention*

DLP (Data Loss Prevention, deutsch: Verhinderung von Datenverlust) steht für Regeln, die verhindern, dass vertrauliche Inhalte an Orte gelangen, an die sie nicht gehören. Rund um Copilot begegnet dir der Begriff an zwei Stellen, die leicht verwechselt werden. Microsoft Purview DLP legt fest, welche Inhalte [Microsoft Copilot](#microsoft-copilot) verarbeiten darf. Data Policies (Datenrichtlinien) im Power Platform Admin Center legen fest, woraus ein Agent in [Copilot Studio](#copilot-studio) gebaut werden darf.

Zuerst Purview. Dort gibt es einen eigenen Richtlinienort, der Stand Dezember 2026 „Microsoft Copilot, Copilot Chat, and Copilot Cowork“ heißt. Eine Richtlinie besteht aus Bedingung und Aktion. Die wichtigste Bedingung ist „Inhalt trägt ein bestimmtes Sensitivity Label“, die Aktion „Copilot am Verarbeiten des Inhalts hindern“. Eine Datei mit dem Label „Streng vertraulich“ taucht dann vielleicht noch in den Quellenangaben auf, ihr Inhalt fließt aber nicht in die Antwort ein, und in Word, Excel oder PowerPoint sind die Copilot-Funktionen für sie abgeschaltet. Agenten mit SharePoint-Wissen folgen derselben Regel. Wie Labels funktionieren, steht unter [Sensitivity Labels](#sensitivity-labels). Andere Regeln schauen auf deinen Prompt: Enthält er einen sensiblen Informationstyp, etwa eine Kreditkartennummer, kann die Richtlinie die Websuche sperren oder, in der Vorschau, die ganze Antwort. Ebenfalls in der Vorschau ist eine Regel, die E-Mails externer Absender vom [Grounding](README.de.md#grounding) ausschließt, als Schutz gegen [Prompt Injection](README.de.md#prompt-injection). Eine Lücke: Dateien, die du im Chat hochlädst, werden nicht gescannt, nur der getippte Prompt.

Nun die Data Policies. Ein Admin sortiert Connectors pro [Environment](#environments-und-solutions) in die Gruppen Business, Non-business und Blocked. In Copilot Studio zählt fast alles als Connector: jeder [Power Platform Connector](#power-platform-connectors), der als Tool dient, Wissensquellen wie hochgeladene Dokumente oder SharePoint, die [Channels](#channels), Event Trigger, HTTP-Anfragen und der Chat ohne Anmeldung. Als [Maker](#maker) siehst du das Ergebnis direkt. Ein gesperrter Connector, eine gesperrte Quelle oder ein gesperrter Channel ist ausgegraut, und wenn du mit der Maus darüberfährst, steht dort der Grund. Verstößt ein bestehender Agent gegen eine Richtlinie, scheitert das Veröffentlichen mit einem Fehlerbanner, dessen Details die Regel nennen. Das ist kein Fehler im System. Schick die Details an deinen Admin und frag, ob es eine freigegebene Alternative oder ein anderes Environment für deinen Anwendungsfall gibt.

Beides ersetzt keine saubere Berechtigungspflege. Was eine Person ohne Copilot öffnen darf, darf sie in der Regel weiterhin öffnen, siehe [Oversharing](#oversharing).

_Typischer Irrtum:_ „DLP prüft alles, was ich Copilot gebe.“ Hochgeladene Dateien werden nicht gescannt. Was du hochladen darfst, entscheiden weiterhin du und die Regeln deiner Organisation.

_Im Alltag:_

> „Ich will meinen Agenten in Teams veröffentlichen, aber der Channel ist ausgegraut.“
>
> „Fahr mit der Maus darüber. Wenn dort eine Data Policy steht, hat der Admin diesen Channel für das Environment gesperrt. Schick ihm den Namen der Richtlinie und deinen Anwendungsfall und frag, welches Environment dafür gedacht ist.“

### Enterprise Data Protection

Englisch: *Enterprise Data Protection*

Enterprise Data Protection (EDP, deutsch: Unternehmensdatenschutz) ist der Sammelbegriff für die Schutzzusagen, die Microsoft für Prompts und Antworten in [Microsoft Copilot](#microsoft-copilot) und [Microsoft Copilot Chat](#microsoft-copilot-chat) gibt. Kurz gesagt: Deine Eingaben in Copilot werden so behandelt wie deine E-Mails in Exchange und deine Dateien in SharePoint. Früher hieß das Ganze Commercial Data Protection.

EDP gilt automatisch, sobald du dich mit deinem Firmenkonto (Microsoft Entra) anmeldest. In Copilot Chat erkennst du es am grünen Schild oben im Fenster. Fehlt das Schild, bist du vermutlich mit einem privaten Konto angemeldet, und dann gelten die Verbraucherbedingungen, nicht EDP.

Microsoft fasst EDP in fünf Zusagen zusammen. Erstens: Die Daten sind gesichert, verschlüsselt bei der Übertragung und im Ruhezustand, und von anderen Kunden getrennt. Zweitens: Die Daten sind privat, es gelten das Data Protection Addendum, die DSGVO und die [EU Data Boundary](#eu-data-boundary). Drittens: Deine Zugriffsrechte und Richtlinien gelten auch in Copilot, also Berechtigungen, [Sensitivity Labels](#sensitivity-labels), Aufbewahrung und Audit. Viertens: Du bist gegen KI-Risiken abgesichert, durch Filter für schädliche Inhalte, Schutz vor Prompt Injection und das Customer Copyright Commitment. Fünftens: Deine Prompts, Antworten und Arbeitsdaten werden nicht zum Training der Sprachmodelle verwendet. Das gilt auch für die Modelle von OpenAI und Anthropic, die Microsoft unter denselben Vertragsbedingungen betreibt.

Die Kehrseite: Mit EDP werden Prompts und Antworten im Tenant gespeichert und stehen für Audit, eDiscovery und Aufbewahrungsrichtlinien zur Verfügung. Deine Chats sind also vor Microsoft und vor Dritten geschützt, nicht aber vor den Compliance-Werkzeugen deiner eigenen Organisation. Hochgeladene Dateien liegen in deinem OneDrive.

Drei Fußnoten sind wichtig. Websuchanfragen, die Copilot an Bing schickt, fallen nicht unter das Data Protection Addendum und nicht unter die EU Data Boundary, auch wenn Microsoft für sie eigene Zusagen macht. Agenten können eigene Bedingungen mitbringen, etwa wenn ein Connector Daten an ein System außerhalb von Microsoft schickt. Und EDP schützt deine Daten gegenüber dem Anbieter. Es verhindert nicht, dass du selbst etwas aus einer Antwort kopierst und per Mail an die falsche Person schickst. Gegen diese Art von [Datenabfluss](README.de.md#datenabfluss) helfen [DLP](#dlp) und gesunder Menschenverstand.

_Typischer Irrtum:_ Viele glauben, EDP sei ein Zusatzprodukt oder an die Premium-Lizenz gebunden. Stand Dezember 2026 gilt es für jede [Lizenzstufe](#copilot-lizenzen), auch für Copilot Chat ohne Zusatzlizenz. Nur die verfügbaren Admin-Kontrollen hängen vom Abonnement ab.

_Im Alltag:_

> „Darf ich die Vertragsentwürfe in Copilot Chat einfügen? Ich habe Sorge, dass Microsoft damit trainiert.“
>
> „Solange das grüne Schild da ist, bist du mit dem Firmenkonto drin und EDP gilt: kein Training, die Daten bleiben im Tenant. Was du trotzdem nicht einfügen darfst, regelt unsere [KI-Richtlinie](README.de.md#ki-richtlinie), nicht Microsoft.“

### EU Data Boundary

Englisch: *EU Data Boundary*

Die EU Data Boundary (EUDB, deutsch: EU-Datengrenze) ist Microsofts Zusage, Kundendaten von Organisationen aus der EU und der EFTA innerhalb dieser Region zu speichern und zu verarbeiten. [Microsoft Copilot](#microsoft-copilot) gehört zu den Diensten, für die diese Zusage gilt. Deine Prompts, die Antworten und die Daten aus [Microsoft Graph](#microsoft-graph), die Copilot heranzieht, bleiben also in europäischen Rechenzentren. Auch der [Semantische Index](#semantischer-index) liegt für EU-Kunden in der EU.

Das beantwortet eine häufige Datenschutzfrage: Wohin gehen meine Daten, wenn ich Copilot nutze? Für [DSGVO und KI](README.de.md#dsgvo-und-ki) ist Datenresidenz einer von mehreren Bausteinen. Sie allein macht die Nutzung nicht rechtskonform, aber sie erspart dir im Normalbetrieb die Diskussion über Übermittlungen in Drittländer.

Für den Modellaufruf selbst gibt es eine Ausnahme, die Admins steuern: Flex Routing. Ist es erlaubt, darf die Modellberechnung bei Spitzenlast außerhalb der EU stattfinden, in den USA, Kanada oder Australien. Die Daten bleiben dabei verschlüsselt, die Speicherung bleibt in der EU, nur das Rechnen wandert kurzzeitig. Für Tenants, die nach dem 25. März 2026 angelegt wurden, ist Flex Routing standardmäßig erlaubt. Ältere Tenants sollten die Einstellung im Microsoft 365 Admin Center unter Copilot, Einstellungen prüfen. Für [Copilot Studio](#copilot-studio) gibt es eine eigene Einstellung im Power Platform Admin Center. Sie folgt der Microsoft-365-Einstellung, sofern sie nicht strenger ist.

Vier Ausnahmen solltest du kennen, Stand Dezember 2026. Websuchanfragen gehen an Bing und fallen nicht unter die EUDB. Modelle von Anthropic sind von der EUDB ausgenommen und für Tenants in der EU deshalb standardmäßig abgeschaltet, ein Admin muss sie bewusst freischalten. Das betrifft auch die [Model Selection](#model-selection) für Agenten: Ein Anthropic-Modell ist von der Zusage nicht gedeckt. Eine kleine Menge pseudonymisierter Daten darf für Sicherheit und Betrieb die Grenze verlassen. Und Organisationen mit Multi-Geo-Konfiguration gelten für Microsoft 365 nicht als EUDB-Kunden.

Für Maker: Die Grenze gilt nur für Microsofts Dienste. Ein Connector oder eine HTTP-Anfrage, die Daten an das System eines anderen Anbieters schickt, folgt dessen Regeln.

_Typischer Irrtum:_ „Die Daten bleiben in der EU“ heißt nicht, dass niemand außerhalb der EU darauf zugreifen könnte. Die EUDB ist eine Zusage zum Speicher- und Verarbeitungsort, keine Antwort auf alle Fragen zum Zugriff durch Behörden aus Drittstaaten.

_Im Alltag:_

> „Unser Datenschutzbeauftragter will schriftlich, dass Copilot nichts in die USA schickt.“
>
> „Für Speicherung und Verarbeitung gilt die EU Data Boundary, das steht in den Product Terms. Ganz pauschal stimmt es aber nicht: Websuche geht an Bing, und wenn Flex Routing erlaubt ist, kann die Modellberechnung bei Spitzenlast außerhalb laufen. Prüf die Einstellung, dann könnt ihr das sauber dokumentieren.“

## Kapitel 6: Lizenzen und Kosten

### Copilot-Lizenzen

Englisch: *Copilot Licences*

Copilot-Lizenzen legen fest, was [Microsoft Copilot](#microsoft-copilot) für dich tun darf. Stand Dezember 2026 unterscheidet Microsoft drei Stufen und zusätzlich Funktionen, die nach Verbrauch abgerechnet werden. Deine Stufe siehst du als Label unter deinem Namen in der Copilot-App und in den Office-Apps.

| Label | Was es bedeutet |
|---|---|
| Copilot Chat (Basic) | Keine Zusatzlizenz. Chat mit Webdaten, kein Copilot in Word, Excel, PowerPoint und OneNote |
| Microsoft 365 Copilot (Basic) | Keine Zusatzlizenz, aber Copilot-Funktionen in den Apps. Weiterhin nur Webdaten |
| Microsoft 365 Copilot (Premium) | Die kostenpflichtige Zusatzlizenz. Webdaten und Arbeitsdaten, Copilot vollständig in den Apps |

Copilot Chat (Basic) ist [Microsoft Copilot Chat](#microsoft-copilot-chat), enthalten in geeigneten Microsoft-365-Abos. Inhalte deiner Organisation nutzt er nur, wenn du sie mitgibst: eine hochgeladene Datei, einen eingefügten Text, das geöffnete Element in Outlook oder Teams. Mit Microsoft 365 Copilot (Basic) kannst du zusätzlich in Word entwerfen oder in Excel auswerten, aber Copilot durchsucht deine Arbeitsdaten weiterhin nicht. In beiden Basic-Stufen gelten für manche Funktionen Fair-Use-Grenzen, deren Zahlen Microsoft nicht veröffentlicht.

Premium ist die Zusatzlizenz, die deine Organisation pro Person kauft, eine [Business-Lizenz](README.de.md#business-lizenz) im Sinn dieses Wörterbuchs. Damit erreicht Copilot deine Mails, Dateien, Besprechungen und Chats von selbst, über [Microsoft Graph](#microsoft-graph) und Work IQ ([Work-Grounding](#work-grounding-und-web-grounding)). Enthalten sind [Researcher und Analyst](#researcher-und-analyst) und Agenten, die mit den Daten deiner Organisation arbeiten.

Die Abrechnung nach Verbrauch kommt obendrauf. Cowork, das Aufgaben für dich erledigt, Code und Autopilot werden nach Verbrauch in [Copilot Credits](#copilot-credits) abgerechnet. Laut Microsoft brauchst du dafür die Premium-Lizenz, und eure Admins müssen vorher eine Ausgabenrichtlinie einrichten. Code und Autopilot sind noch Previews. Getrennt davon können Admins Pay-as-you-go einschalten, damit Basic-Nutzer Agenten mit Arbeitsdaten verwenden können. Standardmäßig ist das aus.

[Enterprise Data Protection](#enterprise-data-protection) gilt für alle Stufen, sobald du mit deinem Arbeitskonto angemeldet bist.

Wer täglich mit Mails, Protokollen und Berichten der Organisation arbeitet, braucht Premium. Wer vor allem Texte entwirft, recherchiert und ab und zu eine Datei hochlädt, kommt mit Copilot Chat weit. Baust du einen Agenten, frag zuerst, welche Lizenz deine Nutzer haben. Ein Agent, der für Premium-Nutzer enthalten ist, kann für Basic-Nutzer Credits kosten.

_Typischer Irrtum:_ „Copilot Chat ist die Gratis-Version, also unsicher.“ Die Stufen unterscheiden sich im Zugriff auf Arbeitsdaten und im Funktionsumfang, nicht im Datenschutz.

_Im Alltag:_

> „Copilot findet meine Mails von letzter Woche nicht. Bei dir geht das doch.“
>
> „Schau auf das Label unter deinem Namen. Bei dir steht Copilot Chat (Basic), bei mir Premium. Du musst die Mail öffnen oder hochladen, bei mir sucht Copilot selbst im Postfach.“

### Copilot Credits

Copilot Credits sind die Einheit, in der Microsoft die Nutzung von Agenten und anderen nutzungsbasierten Copilot-Funktionen zählt und abrechnet. In [Copilot Studio](#copilot-studio) hießen sie bis September 2025 „Messages“. Heute ist der Credit die gemeinsame Währung, auch für Cowork und andere Funktionen, die nach Verbrauch abgerechnet werden ([Copilot-Lizenzen](#copilot-lizenzen)).

Auf dem Standard-Harness zählt Microsoft pro Aktivität. Stand November 2026 sind diese Sätze dokumentiert:

| Was der Agent tut | Credits |
|---|---|
| Klassische Antwort aus einem fest gebauten [Topic](#topics) | 1 |
| [Generative Antwort](#generative-answers) | 2 |
| Agent-Aktion, etwa ein Tool-Aufruf oder [Trigger](#trigger) | 5 |
| Grounding in Arbeitsdaten (Tenant Graph Grounding) | 10 |
| Aktionen in einem [Agent Flow](#agent-flows), je 100 | 13 |

Eine Anfrage kann mehrere Sätze zugleich auslösen. Eine generative Antwort aus SharePoint-Wissen kostet 12 Credits: 2 für die Antwort und 10 für das Grounding. Prompt-Tools, Dokumentverarbeitung, Reasoning-Modelle und Sprache haben eigene Sätze. Beim Entwurf eines Agenten entscheidest du also mit, was er verbraucht. Für eine grobe Rechnung bietet Microsoft einen Schätzrechner an.

Die wichtigste Regel ist, was die Lizenz abdeckt. Spricht ein Nutzer mit kostenpflichtiger Copilot-Lizenz in Copilot Chat, Teams oder SharePoint mit einem Agenten, und der Agent läuft unter der Anmeldung dieses Nutzers, werden diese Aktivitäten nicht berechnet. Es gelten Fair-Use-Grenzen. Drei Ausnahmen sind wichtig. Erstens verbrauchen Nutzer ohne Lizenz und Agenten auf einer Website Credits. Zweitens hat ein Lauf, den ein Trigger startet, keinen angemeldeten Nutzer. Er verbraucht deshalb immer Credits, egal welche Lizenzen die Leute haben. Drittens deckt die Lizenz den Microsoft-Copilot-Harness und Computer Use nicht ab. Auf diesem Harness wird nach Tokens und Tools gezählt, und zwar schon beim Bauen ([Harness in Copilot Studio](#harness-in-copilot-studio)).

Eine Organisation bekommt Credits als monatliches Prepaid-Paket, als Pay-as-you-go über ein Azure-Abo oder als Vorauskauf für ein Jahr. Ungenutzte Credits aus einem Monatspaket verfallen. Erreicht der Verbrauch 125 Prozent der Prepaid-Kapazität und ist kein Pay-as-you-go eingerichtet, werden die Agenten im betroffenen [Environment](#environments-und-solutions) gesperrt. Admins können pro Agent ein Monatslimit setzen, ein [Rate Limit](README.de.md#rate-limit) der eigenen Organisation.

_Typischer Irrtum:_ „Wir haben Copilot-Lizenzen, also kosten unsere Agenten nichts.“ Das gilt für lizenzierte Nutzer, die in Copilot Chat, Teams oder SharePoint mit dem Agenten sprechen. Es gilt nicht für Trigger, Websites oder Kolleginnen und Kollegen ohne Lizenz.

_Im Alltag:_

> „Unser Zertifikats-Agent ist für das Team kostenlos. Warum kostet die Variante, die auf eingehende Mails reagiert, Credits?“
>
> „Weil niemand angemeldet ist, wenn ein Trigger sie startet. Jeder Lauf zählt: 2 pro generativem Schritt und 5 pro Aktion. Schätz die Läufe pro Monat und vereinbar mit den Admins ein Limit.“


---

Lizenz: Inhalte [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.de), Code MIT. Microsoft, Microsoft 365, Copilot und Copilot Studio sind Marken der Microsoft Corporation. Diese Erweiterung ist ein unabhängiges Lernmaterial und steht in keiner Verbindung zu Microsoft.
