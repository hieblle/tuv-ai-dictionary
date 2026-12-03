<!-- Diese Datei wird generiert. Änderungen bitte in internal/templates/ oder dictionary/ vornehmen. -->

# KI-Wörterbuch · TÜV AUSTRIA: Erweiterung Agentic AI vertieft

**Begriffe für alle, die Agenten bauen oder betreiben, von Harness bis Evals.** Erweiterung zum [KI-Wörterbuch · TÜV AUSTRIA](README.de.md) bereitgestellt von [dbrains academy](https://dbrains.academy). [English version](README-agentic.md).

Das Hauptwörterbuch erklärt, was ein Agent ist und wie man mit ihm arbeitet. Diese Erweiterung geht einen Schritt weiter: Sie richtet sich an Menschen, die Agenten in Copilot Studio, Claude, ChatGPT oder Automatisierungswerkzeugen selbst zusammenbauen, testen und betreiben. Die Begriffe stammen aus den Dokumentationen von Anthropic, OpenAI und Microsoft und aus dem Dictionary of AI Coding.

Stand dieser Erweiterung: **Dezember 2026**.

In der [Graph-Ansicht](https://hieblle.github.io/tuv-ai-dictionary/?lang=de&ext=copilot_agentic) lassen sich die Kapitel der Erweiterung über die Kapitelliste rechts unten einblenden.

## Inhalt

<details>
<summary><strong>Kapitel 1: Bausteine</strong> (6 Begriffe)</summary>

- [Harness](#harness)
- [Skill](#skill)
- [Context Engineering](#context-engineering)
- [MCP](#mcp)
- [Computer Use](#computer-use)
- [Sandbox](#sandbox)

</details>

<details>
<summary><strong>Kapitel 2: Mehrere Agenten</strong> (4 Begriffe)</summary>

- [Multi-Agent-System](#multi-agent-system)
- [Subagent](#subagent)
- [Handoff](#handoff)
- [Agent-Identität](#agent-identität)

</details>

<details>
<summary><strong>Kapitel 3: Betrieb und Qualität</strong> (4 Begriffe)</summary>

- [Trace](#trace)
- [Evals](#evals)
- [Compaction](#compaction)
- [Rate Limit](#rate-limit)

</details>


## Kapitel 1: Bausteine

### Harness

Englisch: *Harness*

Ein Harness ist die Software um das Sprachmodell herum, die aus dem Modell einen [Agenten](README.de.md#agent) macht. Das Modell selbst kann nur Text lesen und Text schreiben. Alles andere, was ein Agent braucht, liefert der Harness: den Systemprompt, die Werkzeuge, die Verwaltung des Kontexts, die Freigaben und die Schleife, die das Ganze am Laufen hält.

Du kannst dir das wie das Verhältnis zwischen einer Fachkraft und ihrem Arbeitsplatz vorstellen. Das [Sprachmodell](README.de.md#sprachmodell) ist die Fachkraft, die denkt und formuliert. Der Harness ist der Arbeitsplatz: die Stellenbeschreibung ([Systemprompt](README.de.md#systemprompt)), der Zugang zu Programmen und Daten ([Tool Use](README.de.md#tool-use)), die Regel, wann vor einer Aktion eine [Freigabe](README.de.md#freigabe) nötig ist, und der Ablauf, der nach jedem Schritt entscheidet, was als Nächstes passiert. Der Harness ruft das Modell auf, führt aus, was das Modell vorschlägt, und zeigt dem Modell das Ergebnis. Dann geht es von vorn los, bis die Aufgabe erledigt ist.

Das erklärt, warum dasselbe Modell in verschiedenen Produkten unterschiedlich gut arbeitet. Microsoft Copilot Chat, ein Agent aus dem Agent Builder und ein Agent aus Copilot Studio können auf demselben Modell laufen und sich trotzdem anders verhalten, weil der Harness andere Werkzeuge, andere Anweisungen und andere Grenzen setzt. Wer einen Agenten verbessern will, dreht meist am Harness und nicht am Modell: bessere Anweisungen, passendere Werkzeuge, strengere Freigaben.

In [Copilot Studio](README.de.md#copilot-studio) steht das Wort direkt im Produkt. Stand Dezember 2026 nennt Microsoft drei Harnesses. Der Standard-Harness folgt den Topics und Regeln, die du festlegst, und passt für vorhersehbare, regelbasierte Agenten. Der Microsoft Copilot Harness, der in älteren Unterlagen noch GitHub Copilot Harness heißt, nimmt ein Ziel, zerlegt es in Schritte und versucht einen anderen Weg, wenn ein Schritt scheitert. Er arbeitet mit Dateien, unterstützt [Skills](#skill) und ein Gedächtnis und führt jede Aufgabe in einer [Sandbox](#sandbox) aus. Der Customer Conversation Harness ist für Kundengespräche über Chat und Telefon gebaut. Die Wahl entscheidet, welche Funktionen du bekommst und wie abgerechnet wird, und ein Agent auf dem Microsoft Copilot Harness lässt sich nicht auf den Standard-Harness zurückverschieben. Die Einzelheiten stehen unter [Harness in Copilot Studio](README.de.md#harness-in-copilot-studio). Das Modell wählst du getrennt davon.

Auch was mit einem langen Gespräch passiert, ist Sache des Harness. Ob alte Nachrichten zusammengefasst ([Compaction](#compaction)) oder einfach weggelassen werden, entscheidet der Harness und nicht das Modell.

_Typischer Irrtum:_ Wenn ein Agent schlecht arbeitet, liegt es selten am Modell. Meist fehlen im Harness die richtigen Werkzeuge oder klare Anweisungen.

_Im Alltag:_

> „Copilot Studio bietet mir für den neuen Agenten mehrere Harnesses an. Was ist das?“
>
> „Die Grundausstattung um das Modell herum: Werkzeuge, Regeln, die Schleife. Für einen Auskunftsagenten mit klaren Regeln reicht der Standard-Harness. Der Microsoft Copilot Harness ist für lange, mehrstufige Aufgaben gedacht, und dort kann schon das Testen Copilot Credits verbrauchen.“

### Skill

Englisch: *Skill*

Ein Skill (Fähigkeit) ist eine verpackte Anleitung, die ein [Agent](README.de.md#agent) bei Bedarf lädt: eine Schrittfolge, Beispiele, Regeln, oft auch Vorlagen oder kleine Hilfsprogramme. Ein Skill „Auditfeststellung formulieren“ enthält zum Beispiel den Aufbau einer Feststellung, die Bewertungsskala, zwei gelungene Musterfeststellungen und die Regel, dass eine Hauptabweichung die [Freigabe](README.de.md#freigabe) der leitenden Auditorin braucht.

Der Unterschied zur [Prompt-Vorlage](README.de.md#prompt-vorlage) liegt im Zeitpunkt. Eine Prompt-Vorlage ist ein statischer Text, den du selbst kopierst und einfügst. Ein Skill liegt in einer Bibliothek, und der Agent entscheidet selbst, wann er ihn braucht: Erkennt er, dass du eine Feststellung formulieren willst, lädt er den Skill und arbeitet danach. Der Unterschied zum Werkzeug ([Tool Use](README.de.md#tool-use)) liegt in der Art: Ein Tool gibt Zugriff auf ein System, etwa SharePoint oder das CRM. Ein Skill sagt dem Agenten, wie er eine konkrete Aufgabe richtig erledigt. Tools sind die Hände, Skills das Wissen, wie man sie benutzt.

Das Format stammt von Anthropic und ist inzwischen eine offene Spezifikation, die auch Microsoft verwendet. In Copilot Studio gibt es Skills für Agenten auf dem Microsoft Copilot Harness und dem Customer Conversation Harness (Stand Dezember 2026, siehe [Harness in Copilot Studio](README.de.md#harness-in-copilot-studio)). Ein Skill hat einen Namen, eine Beschreibung und Anweisungen in Markdown. Du schreibst ihn selbst, lässt ihn von KI erzeugen oder lädst eine Datei hoch. Der Agent aktiviert ihn, wenn eine Anfrage zur Beschreibung passt. Für Regeln, die jedes Mal gelten müssen, kennt dieser Harness zusätzlich Hooks: Ein Hook startet an einer festen Stelle einen Workflow, zum Beispiel vor jedem Werkzeugaufruf.

Agenten auf dem Standard-Harness haben solche Skills nicht. Dort schreibst du das Wissen in die [Instructions](README.de.md#instructions), baust feste Abläufe als [Topics](README.de.md#topics) und legst wiederkehrende Umformungen im [Prompt Tool](README.de.md#prompt-tool) ab. Im [Agent Builder](README.de.md#agent-builder) übernehmen Anweisungen und Wissensquellen diese Rolle.

Skills schreibt, wer die Aufgabe am besten kennt, nicht die IT. Der Auditor, der seit Jahren Feststellungen formuliert, beschreibt den Ablauf, hängt zwei gelungene Beispiele an und testet mit einem echten Fall. Ein Skill braucht einen Verantwortlichen, der ihn pflegt. Ändert sich die Vorlage, muss der Skill nachziehen, sonst liefert der Agent monatelang das alte Format.

_Typischer Irrtum:_ Ein Skill macht den Agenten nicht klüger. Er gibt ihm nur das Wissen, das bisher nur in den Köpfen der Kolleginnen und Kollegen lag.

_Im Alltag:_

> „Ich erkläre dem Agenten jedes Mal neu, wie unsere Auditfeststellungen aufgebaut sind.“
>
> „Auf dem Microsoft Copilot Harness packst du das in einen Skill: Aufbau, zwei Beispiele, die Bewertungsregel. Auf dem Standard-Harness schreibst du es in die Instructions.“

### Context Engineering

Englisch: *Context engineering*

Context Engineering bedeutet, gezielt zu steuern, welche Informationen die KI für eine Aufgabe bekommt: welche Dokumente, welche Vorgaben, welche Beispiele, welchen Verlauf. Beim [Prompt Engineering](README.de.md#prompt-engineering) geht es darum, wie du deine Anfrage formulierst. Beim Context Engineering geht es um alles, was rundherum im [Kontext](README.de.md#kontext) steht.

Der Begriff ist entstanden, weil die Grenzen des Prompts sichtbar wurden. Für eine kurze Frage reicht ein guter Satz. Bei einer Aufgabe wie „Erstelle den Quartalsbericht für das Labor“ entscheidet nicht die Formulierung, sondern das Material: die richtigen Zahlen, die Berichtsvorlage vom letzten Quartal und der Hinweis, dass zwei Zahlen vertraulich sind. Fehlt das, hilft auch der beste Prompt nicht. Ist es da, reicht eine schlichte Anweisung.

Im Alltag heißt Context Engineering vor allem auswählen. Nicht alles hochladen, was es gibt, sondern das, was für die Aufgabe zählt. Ein [Kontextfenster](README.de.md#kontextfenster) ist begrenzt, und zu viel Material führt zu [Kontextverlust](README.de.md#kontextverlust): Die KI übersieht dann genau den Absatz, auf den es ankommt. Gute Praxis ist, Material zu kürzen, Veraltetes wegzulassen und wichtige Vorgaben an den Anfang oder ans Ende zu stellen. In Microsoft Copilot Chat steuerst du den Kontext, indem du die konkreten Dateien und Mails anhängst oder auf sie verweist, statt Copilot alles durchsuchen zu lassen.

Bei Agenten wird Context Engineering zur Hauptarbeit. Ein [Agent](README.de.md#agent) arbeitet über viele Schritte, und bei jedem Schritt entscheidet sich, was er gerade sieht. In Copilot Studio haben die Teile Namen: die [Instructions](README.de.md#instructions), die Wissensquellen ([Knowledge](README.de.md#knowledge)), die per [RAG](README.de.md#rag) durchsucht werden, die [Tools](README.de.md#tools), auf dem neueren Harness auch [Skills](#skill), und der bisherige Gesprächsverlauf. Der Agent wählt Quellen und Werkzeuge nach ihrem Namen und ihrer Beschreibung aus. „Audit-Checkliste 2026: die Fragen, die wir je ISO-9001-Abschnitt stellen“ wird gefunden, „Checkliste“ nicht. Diese Beschreibungen gut zu schreiben, ist ebenfalls Context Engineering. In langen Gesprächen sieht der Agent nur den jüngeren Teil des Verlaufs (siehe [Compaction](#compaction)). Dauerhafte Regeln gehören deshalb in die Instructions.

Für dich als Anwenderin oder Anwender gilt eine einfache Regel: Bevor du am Prompt feilst, prüfe, ob die KI das Material hat, das ein Mensch für die Aufgabe bräuchte. Meist liegt dort das Problem.

_Typischer Irrtum:_ Viele glauben, eine schwache Antwort liege an der falschen Formulierung im Prompt. Häufiger fehlt im Kontext schlicht das richtige Material, oder es geht in zu viel Unwichtigem unter.

_Im Alltag:_

> „Ich habe den Prompt für die Zusammenfassung des Prüfberichts jetzt fünfmal umformuliert, und das Ergebnis bleibt oberflächlich.“
>
> „Lass den Prompt in Ruhe und schau auf den Kontext. Häng den Bericht an, dazu die Checkliste, nach der geprüft wurde, und die Mail des Kunden mit seinen Fragen. Das ist Context Engineering, und es bringt mehr als jede Formulierung.“

### MCP

Englisch: *Model Context Protocol*

MCP steht für Model Context Protocol. Es ist ein offener Standard, der festlegt, wie ein KI-System Werkzeuge und Datenquellen anbindet. Du kannst es dir wie USB vorstellen: ein Stecker, der an viele Geräte passt. Den Standard hat Anthropic 2024 veröffentlicht, inzwischen unterstützen ihn Microsoft und andere Hersteller.

Vor MCP war die Vielfalt das Problem. Jedes KI-Produkt brauchte für jedes Zielsystem eine eigene Anbindung. Mit MCP stellt der Anbieter eines Systems einen MCP-Server bereit, und jede KI, die den Standard spricht, kann ihn nutzen. Der Server beschreibt, welche Werkzeuge er anbietet, etwa „Ticket suchen“, „Ticket lesen“ oder „Ticket anlegen“, und welche Angaben jedes braucht. Der [Agent](README.de.md#agent) liest diese Beschreibung und weiß dann, wie er den Aufruf formulieren muss ([Tool Use](README.de.md#tool-use)).

In einer Microsoft-Umgebung begegnet dir MCP vor allem, wenn du Agenten baust. In Copilot Studio ist ein MCP-Server eine der Arten von [Tools](README.de.md#tools): Du fügst ein Tool hinzu, wählst Model Context Protocol und verbindest einen bestehenden Server über einen Assistenten. Ab dann stehen deinem Agenten alle Werkzeuge zur Verfügung, die der Server veröffentlicht, und Änderungen am Server kommen automatisch an. Stand Dezember 2026 braucht das [Generative Orchestration](README.de.md#generative-orchestration), und Copilot Studio unterstützt die Tools und Resources eines Servers. Die Einzelheiten stehen unter [MCP in Copilot Studio](README.de.md#mcp-in-copilot-studio). Als Nutzerin oder Nutzer in Copilot Chat oder Teams siehst du von MCP nichts.

Ein Beispiel: Eure IT betreibt einen MCP-Server für das Ticketsystem. Ein Kollege bindet ihn in Copilot Studio an den Helpdesk-Agenten an. Du fragst den Agenten in Teams: „Welche offenen Tickets aus dem Einkauf sind älter als zwei Wochen?“ Der Agent holt die Liste über den Server und fasst sie zusammen.

Anbindung bringt Verantwortung. Ein MCP-Server gibt dem Agenten Zugriff auf Daten, manchmal auch mit Schreibrechten. Microsoft rät, nur Server anzubinden, denen du vertraust: Sieh dir an, welche Werkzeuge der Server anbietet, kläre, wer ihn betreibt, und prüfe ihn regelmäßig, denn der Betreiber kann die Werkzeuge ändern. Ein Server aus unbekannter Quelle kann zu [Datenabfluss](README.de.md#datenabfluss) führen oder versteckte Anweisungen einschleusen. Welche Server erlaubt sind, sollte die IT als [Guardrails](README.de.md#guardrails) festlegen, nicht jeder Maker für sich.

_Typischer Irrtum:_ MCP ist kein Produkt und keine KI. Ob ein Agent mit dem angebundenen System gut arbeitet, hängt vom Modell, seinen Anweisungen und den Beschreibungen der Werkzeuge ab.

_Im Alltag:_

> „In Copilot Studio gibt es einen Tool-Typ namens Model Context Protocol. Brauche ich den für unser Ticketsystem?“
>
> „Wenn die IT dafür einen MCP-Server betreibt, ja. Du verbindest den Server einmal, und der Agent bekommt alle seine Werkzeuge. Schau vorher nach, welche davon Daten ändern können.“

### Computer Use

Englisch: *Computer use*

Computer Use bedeutet, dass ein [Agent](README.de.md#agent) Websites und Programme so bedient, wie ein Mensch es tun würde: Er sieht den Bildschirm, klickt auf Schaltflächen, tippt in Felder und liest, was danach erscheint.

Die Mechanik läuft in einer Schleife aus Sehen und Handeln. Der Agent nimmt ein Bildschirmfoto auf, überlegt, welcher Schritt als nächster sinnvoll ist, und führt ihn aus, etwa „Klick auf Anmelden“ oder „Tippe die Zertifikatsnummer ins Suchfeld“. Danach schaut er wieder hin und prüft, ob passiert ist, was er erwartet hat. Technisch ist das eine besondere Form von [Tool Use](README.de.md#tool-use), bei der Maus, Tastatur und Bildschirm die Werkzeuge sind.

Der große Vorteil liegt bei Systemen ohne technische Schnittstelle. Viele Organisationen haben alte Programme, ein Lieferantenportal oder eine Behördenwebsite, die sich nur über die Oberfläche bedienen lassen. Beispiele: Lieferscheine aus einem Portal herunterladen, Messwerte aus einem alten Laborsystem nach Excel übertragen, ein Webformular mit Daten aus einem Prüfbericht ausfüllen.

In Copilot Studio ist Computer Use ein Tool, das du einem Agenten hinzufügst. Stand Dezember 2026 ist es auf dem Standard-Harness verfügbar und für den Microsoft Copilot Harness geplant. Du beschreibst die Aufgabe in normaler Sprache, und das Tool führt sie mit virtueller Maus und Tastatur auf einem Windows-Rechner aus, der dafür eingerichtet wurde, nicht in deinem eigenen Browser. Es arbeitet mit Websites und Desktop-Programmen, und seine Schritte werden in [Copilot Credits](README.de.md#copilot-credits) abgerechnet. Die Einrichtung steht unter [Computer Use in Copilot Studio](README.de.md#computer-use-in-copilot-studio).

Die Risiken sind größer als beim Chat. Der Agent bedient echte Systeme. Klickt er falsch, hat er etwas bestellt, gelöscht oder abgeschickt. Er liest außerdem alles, was auf dem Bildschirm steht, auch versteckte Anweisungen auf einer fremden Website, und ist damit anfällig für [Prompt Injection](README.de.md#prompt-injection). Deshalb gilt: Gib ihm einen eigenen Rechner und ein Konto mit möglichst wenigen Rechten, beschränke ihn auf die Websites und Programme, die er braucht, lege Passwörter im Anmeldedatenspeicher des Tools ab und nie in den Anweisungen, und sichere kritische Aktionen über eine [Freigabe](README.de.md#freigabe) ab. Schau bei den ersten Durchläufen zu, bevor du den Agenten allein lässt. Computer Use ist außerdem langsam und kann abbrechen, wenn sich eine Website anders verhält als erwartet.

_Typischer Irrtum:_ Computer Use ist kein Makro. Ein Desktop Flow in [Power Automate](README.de.md#power-automate) wiederholt dieselben aufgezeichneten Klicks. Computer Use entscheidet bei jedem Schritt neu anhand dessen, was es sieht.

_Im Alltag:_

> „Unser Lieferantenportal hat keine technische Schnittstelle. Könnte ein Agent die Lieferscheine für uns holen?“
>
> „Ja, mit dem Computer-Use-Tool in Copilot Studio. Gib ihm aber einen eigenen Rechner und ein eigenes Konto mit Leserechten, beschränke es auf die Adresse des Portals und schau beim ersten Durchlauf zu.“

### Sandbox

Englisch: *Sandbox*

Eine Sandbox ist ein abgeschirmter Bereich, in dem ein [Agent](README.de.md#agent) arbeiten kann, ohne echte Systeme zu erreichen. Er bekommt dort Testdaten statt Kundendaten, eingeschränkte Rechte statt deiner Rechte und keinen Zugang zu Produktivsystemen wie dem echten SharePoint, dem CRM oder dem Mailserver.

Der Name kommt vom Sandkasten: Was darin passiert, bleibt darin. Wenn der Agent einen Fehler macht, einen falschen Ordner löscht oder eine Mail an alle schickt, trifft das Kopien, Testadressen oder ein leeres Konto. Genau dort probierst du Neues aus.

Ein Beispiel: Die Zertifizierungsstelle möchte einen Agenten, der eingehende Anträge aus dem Postfach sortiert und im richtigen Kundenordner ablegt. Statt ihn gleich auf die echten Daten loszulassen, stellt die IT eine eigene Umgebung in Copilot Studio bereit, dazu eine Test-Site in SharePoint mit zwanzig erfundenen Anträgen und ein Testpostfach. Dort läuft der Agent zwei Wochen. Legt er Dokumente falsch ab oder verwechselt er Namen, siehst du das, ohne dass ein echter Kunde betroffen ist. Erst danach bekommt er Zugriff auf das echte System, zunächst nur mit Leserechten.

In der Microsoft-Welt gibt es Sandboxes auf mehreren Ebenen. Power Platform kennt einen Umgebungstyp, der tatsächlich Sandbox heißt: eine Nicht-Produktionsumgebung für Entwicklung und Test, die sich kopieren und zurücksetzen lässt. Agenten aus Copilot Studio werden am besten dort gebaut und erst dann in die Produktion übernommen (siehe [Environments und Solutions](README.de.md#environments-und-solutions)). Der Microsoft Copilot Harness führt jede Aufgabe in einer eigenen Sandbox aus, einem abgeschotteten Container, in dem der Agent Dateien bearbeitet und Code ausführt (Stand Dezember 2026). Und [Computer Use](#computer-use) läuft auf einem eigens eingerichteten Rechner, nicht auf deinem PC. Das Prinzip ist immer gleich: getrennte Daten, getrennte Rechte, getrennte Wirkung.

Die Sandbox ist der natürliche erste Schritt, bevor der [Autonomiegrad](README.de.md#autonomiegrad) steigt. Was in der Sandbox zuverlässig funktioniert, darf schrittweise an echte Daten, am besten zuerst lesend und mit [Freigabe](README.de.md#freigabe) für alles, was schreibt. Damit gehört die Sandbox zu den grundlegenden [Guardrails](README.de.md#guardrails).

_Typischer Irrtum:_ Das Test Panel in Copilot Studio ist keine Sandbox. Ein Tool, das der Agent im Test aufruft, läuft wirklich, eine Testmail wird also wirklich verschickt und ein Testeintrag wirklich geschrieben. Erst eine eigene Umgebung mit Testdaten und Testverbindungen schirmt den Agenten ab.

_Im Alltag:_

> „Können wir den Rechnungsagenten nicht einfach in der echten SharePoint-Bibliothek testen? Dann sehen wir gleich, ob es klappt.“
>
> „Lieber in der Testumgebung, auf einer Test-Site mit Kopien von zehn alten Rechnungen. Wenn er dort etwas falsch ablegt, kostet es nichts. In der echten Bibliothek suchen wir danach wochenlang.“

## Kapitel 2: Mehrere Agenten

### Multi-Agent-System

Englisch: *Multi-agent system*

Ein Multi-Agent-System besteht aus mehreren [Agenten](README.de.md#agent), die sich eine Aufgabe teilen. Einer koordiniert, die anderen übernehmen Teilaufgaben wie Recherchieren, Schreiben oder Prüfen.

Der Orchestrator ist der Agent, der die Aufgabe entgegennimmt, sie in Teile zerlegt, diese Teile verteilt und am Ende die Ergebnisse zusammenführt. Ein [Subagent](#subagent) ist ein Agent, der einen solchen Teil erledigt und sein Ergebnis an den Orchestrator zurückmeldet. Jeder Subagent hat eigene Anweisungen, oft eigene Werkzeuge und einen eigenen [Kontext](README.de.md#kontext). Der Orchestrator sieht nicht jeden Zwischenschritt, sondern nur den Bericht.

Ein Beispiel: „Bereite das Briefing für das Überwachungsaudit bei Huber Maschinenbau vor.“ Der Orchestrator schickt einen Subagenten in SharePoint zu den letzten Auditberichten und offenen Feststellungen, einen zweiten ins CRM zu Ansprechpersonen und Reklamationen, einen dritten zu den Änderungen der Norm seit dem letzten Audit. Ein vierter schreibt aus den drei Berichten das Briefing, ein fünfter prüft es auf Lücken und Widersprüche. Recherchefunktionen wie [Deep Research](README.de.md#deep-research) arbeiten intern oft so.

Die Aufteilung hilft aus zwei Gründen. Erstens bleibt jeder Agent bei seiner Sache, statt eine riesige Aufgabe in einem einzigen [Kontextfenster](README.de.md#kontextfenster) zu verwalten, in dem Wichtiges untergeht. Zweitens wählt ein Hauptagent mit weniger Möglichkeiten zuverlässiger aus. Microsofts Faustregel für Copilot Studio: Hat ein Agent mehr als etwa 30 bis 40 Tools, Topics und andere Agenten zur Auswahl, greift er häufiger daneben.

In Copilot Studio baust du ein solches System auf der Seite „Agents“ deines Agenten. Ein Child Agent lebt innerhalb deines Agenten und bündelt einen Bereich mit eigenen Anweisungen, eigenem Wissen und eigenen Tools. Ein Connected Agent ist ein eigenständiger Agent, an den dein Agent Aufgaben weitergibt ([Child Agents und Connected Agents](README.de.md#child-agents-und-connected-agents)).

Unübersichtlich wird es, wenn niemand mehr nachvollziehen kann, wer was entschieden hat. Ein Subagent kann einen Fehler machen, den der Orchestrator ungeprüft übernimmt und der Schreiber ausformuliert. Dann steht das falsche Datum im fertigen Briefing. Prüfe in der [Activity Map](README.de.md#test-panel-und-activity-map), welcher Agent wofür aufgerufen wurde, und kontrolliere das Endergebnis in Stichproben. Mehr Agenten bedeuten außerdem langsamere Antworten und mehr Aufwand beim Testen und Verwalten, oft ohne besseres Ergebnis, wenn sich die Aufgabe gar nicht sinnvoll teilen lässt.

_Typischer Irrtum:_ Mehrere Agenten sind nicht automatisch klüger als einer. Sie lohnen sich, wenn sich eine Aufgabe sauber in Teile zerlegen lässt, die unabhängig voneinander bearbeitet werden können.

_Im Alltag:_

> „Unser Zertifizierungsagent hat inzwischen über vierzig Tools und greift ständig zum falschen.“
>
> „Dann mach ein Multi-Agent-System daraus. Ein Child Agent für die Terminplanung, einer für Normenfragen, einer für Berichtsentwürfe. Der Hauptagent entscheidet nur noch, wer die Anfrage bekommt.“

### Subagent

Englisch: *Subagent*

Ein Subagent ist ein [Agent](README.de.md#agent), den ein anderer Agent startet, um eine Teilaufgabe zu erledigen. Der Hauptagent beschreibt den Auftrag, der Subagent arbeitet ihn in einem eigenen [Kontextfenster](README.de.md#kontextfenster) ab und gibt am Ende einen Bericht zurück. Was dazwischen passiert, sieht der Hauptagent nicht.

Der eigene Kontext ist der Kern. Stell dir vor, du bittest eine Kollegin, aus 40 Kalibrierscheinen die Ablaufdaten herauszusuchen. Sie liest alle 40 Scheine, du bekommst eine Tabelle mit 40 Zeilen. Genauso arbeitet ein Subagent: Die langen Dokumente, die vielen Suchergebnisse und die Zwischenschritte bleiben bei ihm, nur das Ergebnis kommt beim Hauptagenten an. Dessen Kontext bleibt sauber, und das eigentliche Ziel geht nicht in Details unter.

Der zweite Nutzen ist Ordnung. Jeder Subagent hat nur die Anweisungen, das Wissen und die Werkzeuge für seinen Bereich. Der Hauptagent wählt dann zwischen wenigen klar beschriebenen Spezialisten statt zwischen Dutzenden Tools. Das ist die Arbeitsteilung im [Multi-Agent-System](#multi-agent-system). Anders als bei einem vollständigen [Handoff](#handoff) behält der Hauptagent die Kontrolle. Der Subagent übernimmt nicht, er liefert zu.

Genau daraus ergeben sich die Risiken. Der Hauptagent sieht nur die Zusammenfassung und kann nicht beurteilen, ob der Subagent gründlich war oder auf halbem Weg aufgehört hat. Ein Fehler im Bericht wandert weiter: Der Subagent liest ein Datum falsch, der Hauptagent übernimmt es, und es steht im fertigen Dokument. Formuliere den Auftrag deshalb präzise, verlange ein klares Rückgabeformat („Tabelle mit Kalibrierschein, Ablaufdatum, Seite“) und prüfe wichtige Zahlen stichprobenartig im [Trace](#trace).

Microsoft verwendet Subagent als allgemeines Wort. In Copilot Studio heißt die eingebaute Form Child Agent: ein leichtgewichtiger Agent innerhalb deines Hauptagenten. Standardmäßig bekommt er seinen Auftrag vom Hauptagenten in normaler Sprache und gibt eine Zusammenfassung dessen zurück, was er getan hat. Brauchst du mehr Kontrolle, legst du feste Eingaben und Ausgaben fest. Die eigenständige Variante ist der Connected Agent, der eigene Einstellungen hat und getrennt veröffentlicht werden kann ([Child Agents und Connected Agents](README.de.md#child-agents-und-connected-agents)). Eine dokumentierte Grenze, Stand Dezember 2026: Quellenangaben bleiben nicht immer erhalten, wenn ein Ergebnis an den aufrufenden Agenten zurückgegeben wird.

_Typischer Irrtum:_ Ein Subagent ist kein zweites Modell mit mehr Wissen. Er läuft meist auf demselben Modell wie der Hauptagent und kennt nur, was in seinem Auftrag und seinen eigenen Quellen steht.

_Im Alltag:_

> „Der Hauptagent hat die Frage an den Child Agent für Normen gegeben. Warum hat die Antwort keine Quellen?“
>
> „Weil nur die Zusammenfassung zurückkommt, und Quellenangaben können auf dem Weg verloren gehen. Öffne die Activity Map und schau nach, was der Child Agent tatsächlich durchsucht hat.“

### Handoff

Englisch: *Handoff*

Ein Handoff (Übergabe) ist der Moment, in dem ein [Agent](README.de.md#agent) eine Aufgabe oder ein Gespräch weitergibt: an einen spezialisierten Agenten oder an einen Menschen, wenn der Agent nicht weiterkommt oder nicht entscheiden darf. Mitgegeben wird der bisherige [Kontext](README.de.md#kontext): was die Person wollte, was schon geklärt ist und was noch offen ist.

Den Handoff an einen Menschen nennt man oft Eskalation. Ein Service-Agent beantwortet Fragen zu Rechnungen, erkennt eine Beschwerde und übergibt das Gespräch an eine Kollegin. Gut gemacht, sieht die Kollegin den Verlauf und eine kurze Zusammenfassung und muss nicht von vorn anfangen. Schlecht gemacht, erklärt der Kunde sein Anliegen zum dritten Mal.

In Copilot Studio haben Agenten auf dem Standard-Harness ein System-Topic namens Escalate (siehe [Topics](README.de.md#topics)). Dorthin geht der Agent, wenn jemand nach einem Menschen fragt oder wenn er nicht erkennt, was die Person will. Von Haus aus schickt es nur eine kurze Nachricht, die du so anpassen kannst, dass sie eine Ansprechperson nennt oder auf ein Ticketformular verweist. Für eine echte Übergabe fügst du einen Knoten „Transfer conversation“ ein. Er gibt das ganze Gespräch, seine Variablen und auf Wunsch eine private Nachricht an einen Engagement Hub wie Dynamics 365 Customer Service weiter, wo ein Mensch übernimmt. Der Customer Conversation Harness gibt jedem seiner Sub-Agenten einen eigenen Eskalationsweg (Stand Dezember 2026). Hinter den meisten internen Agenten in Teams steht kein solcher Hub. Dort heißt Handoff, dass der Agent sagt, an wen man sich wendet, oder mit einem Tool seine Zusammenfassung an das zuständige Team schickt.

Übergibt ein Agent an einen anderen, wechselt in der reinen Form die Kontrolle: Der neue Agent führt das Gespräch weiter, der alte ist raus. In einem [Multi-Agent-System](#multi-agent-system) mit Orchestrator behält der Hauptagent die Kontrolle und sammelt die Ergebnisse ein. Copilot Studio arbeitet auf die zweite Art: Dein Agent gibt eine Aufgabe an einen Child Agent oder Connected Agent und macht weiter, sobald sie erledigt ist ([Child Agents und Connected Agents](README.de.md#child-agents-und-connected-agents)).

Ein Handoff ist etwas anderes als eine [Freigabe](README.de.md#freigabe). Bei der Freigabe fragt der Agent dich kurz und arbeitet dann selbst weiter. Beim Handoff gibt er die Aufgabe ab. Beides sind Formen von [Human-in-the-Loop](README.de.md#human-in-the-loop). Lege außerdem fest, wer übernimmt, wenn gerade niemand da ist.

_Typischer Irrtum:_ Ein Handoff ist kein Versagen des Agenten. Ein Agent, der im richtigen Moment übergibt, ist besser als einer, der jede Frage selbst beantwortet.

_Im Alltag:_

> „Der Service-Agent hat mir das Gespräch rübergeschoben, aber ich sehe nur die letzte Nachricht des Kunden.“
>
> „Dann fehlt beim Handoff der Kontext. Der Knoten Transfer conversation kann das ganze Gespräch und eine private Notiz für dich mitgeben.“

### Agent-Identität

Englisch: *Agent identity*

Die Agent-Identität beantwortet die Frage, mit wessen Rechten ein [Agent](README.de.md#agent) handelt: mit deinem Benutzerkonto, mit dem Konto der Person, die ihn gebaut hat, oder mit einer eigenen Identität. Davon hängt ab, welche Dateien der Agent lesen, welche Mails er senden und welche Systeme er verändern darf.

In der einfachsten Form arbeitet der Agent mit deinem Konto und sieht genau das, was du siehst. So arbeiten Agenten aus dem [Agent Builder](README.de.md#agent-builder) und Tools in Copilot Studio, die auf End user credentials eingestellt sind. Der Agent kann nicht mehr als du, und was er tut, läuft unter deinem Namen.

Schwieriger wird es, wenn ein Agent mit dem Konto seines Makers läuft, in Copilot Studio Maker-provided credentials genannt. Dann bekommen alle Nutzer, was der Maker öffnen darf, auch wenn sie selbst keinen Zugriff hätten. Ein Richtlinien-Agent, den eine HR-Kollegin gebaut hat, verrät dann unter Umständen Einzelgehälter an jeden, der fragt. Das ist eine häufige Ursache für [Datenabfluss](README.de.md#datenabfluss) innerhalb einer Organisation. Läufe, die ein [Event Trigger](README.de.md#event-trigger) startet, nutzen Stand Dezember 2026 immer die Anmeldedaten des Makers (siehe [Authentication](README.de.md#authentication)).

Deshalb bekommen Agenten zunehmend eine eigene Identität, bei Microsoft die Microsoft Entra Agent ID. Copilot Studio legt sie für jeden neuen Agenten automatisch an: einen Eintrag im Verzeichnis mit dem Maker als Sponsor, damit die IT jeden Agenten sehen, Zugriffsregeln auf ihn anwenden und ihn sperren kann. Eine Agent ID allein ändert nicht, mit wessen Anmeldedaten die Tools arbeiten. Dafür braucht es den nächsten Schritt, den Microsoft Stand Dezember 2026 in einem Vorschauprogramm erprobt: ein Agent-Konto mit eigenem Postfach und eigenen Zugriffsrechten. Microsoft Agent 365 ist die passende Sicht für Admins: ein Verzeichnis aller Agenten mit Verantwortlichem, Nutzung und Risiken.

Eine eigene Identität bringt Pflichten mit. Jemand muss für den Agenten verantwortlich sein, seine Rechte gehören in die regelmäßige Berechtigungsprüfung, und wenn der Agent abgeschaltet wird oder die verantwortliche Person geht, müssen die Rechte entzogen oder übergeben werden.

Frag bei jedem Agenten, den du nutzt oder baust, mit wessen Rechten er läuft. Die Antwort entscheidet, was er sehen kann und wer verantwortlich ist, wenn etwas schiefgeht.

_Typischer Irrtum:_ Ein Agent mit eigener Identität hat nicht automatisch mehr Rechte. Im besten Fall hat er weniger, dafür genau die passenden, und alle wissen, welche.

_Im Alltag:_

> „Unser Richtlinien-Agent hat einem Kollegen den Entwurf für die neue Bonusregelung gezeigt. Der liegt in einem Ordner, auf den nur HR Zugriff hat.“
>
> „Dann läuft ein Tool mit den Anmeldedaten des Makers, oder die Datei wurde als Kopie hochgeladen. Nimm SharePoint als Wissensquelle und End user credentials, dann bekommt jeder nur, was er selbst öffnen darf.“

## Kapitel 3: Betrieb und Qualität

### Trace

Englisch: *Trace*

Ein Trace ist das Protokoll der Schritte, die ein [Agent](README.de.md#agent) auf dem Weg zu seinem Ergebnis gegangen ist: welche Werkzeuge er mit welchen Eingaben aufgerufen hat, was zurückkam, wie er das bewertet hat und was er als Nächstes tat. Beim Chat prüfst du eine Antwort. Beim Agenten kannst du mit dem Trace auch den Weg dorthin prüfen.

Als Nutzerin oder Nutzer siehst du meist nur die Quellen unter einer Antwort. Der vollständige Trace ist für die Person gedacht, die den Agenten baut. In Copilot Studio heißt er Activity Map. Während du einen Agenten auf dem Standard-Harness testest, zeigt die Karte den Plan Schritt für Schritt: welche Wissensquelle der Agent mit welcher Suchanfrage durchsucht hat, welches Tool er mit welchen Eingaben aufgerufen hat, wie lange jeder Schritt gedauert hat und wo ein Fehler aufgetreten ist. Vergangene Läufe stehen auf der Seite „Activity“, auch solche, die ein Trigger gestartet hat. Standardmäßig siehst du dort nur deine eigenen Gespräche. Auf dem Microsoft Copilot Harness heißt dieselbe Ansicht Activity Trace (Stand Dezember 2026). Mehr dazu unter [Test Panel und Activity Map](README.de.md#test-panel-und-activity-map).

Der Trace hilft dir in drei Situationen. Erstens beim Prüfen eines Ergebnisses: Hat der Agent die aktuelle Preisliste gelesen oder eine Version von vor zwei Jahren? Bei [Tool Use](README.de.md#tool-use) steht im Trace genau, welche Quelle verwendet wurde. Zweitens bei der Fehlersuche: Liefert ein Agent regelmäßig falsche Zahlen, zeigt der Trace, ob er die falsche Quelle wählt, die richtige falsch liest oder richtig liest und falsch rechnet. Drittens bei der Sicherheit: Bei einer [Prompt Injection](README.de.md#prompt-injection) tut der Agent plötzlich etwas, das nicht zur Aufgabe gehört, etwa eine Mail an eine externe Adresse senden. Im Trace fällt dieser Schritt auf, im Endergebnis oft nicht.

Für Organisationen ist der Trace außerdem ein Teil der KI-Governance. Wer später erklären muss, warum ein Agent eine Mahnung verschickt oder einen Antrag abgelehnt hat, braucht das Protokoll. Für Hochrisiko-Anwendungen verlangt der [EU AI Act](README.de.md#eu-ai-act) in der Regel eine automatische Protokollierung. Lass prüfen, ob das für euren Fall gilt. Klärt auch, wie lange Traces aufbewahrt werden und wer sie einsehen darf, denn sie enthalten oft dieselben vertraulichen Daten wie die Aufgabe selbst.

Du musst nicht jeden Trace lesen. Aber wenn dich ein Ergebnis überrascht, schau dort zuerst nach.

_Typischer Irrtum:_ Ein Trace zeigt, was der Agent getan hat, nicht ob es richtig war. Die Prüfung bleibt deine Aufgabe.

_Im Alltag:_

> „Der Agent sagt, der Kalibrierschein sei bis März gültig. Woher hat er das?“
>
> „Öffne die Activity Map zu dieser Antwort. Der Wissensschritt zeigt die Suchanfrage und die Datei, die er verwendet hat. Wenn es die Liste vom Vorjahr ist, weißt du, woher der Fehler kommt.“

### Evals

Englisch: *Evals*

Evals (kurz für Evaluations) sind systematische Tests für einen [Agenten](README.de.md#agent) oder einen Prompt. Du stellst eine feste Sammlung von Beispielaufgaben zusammen, legst fest, wie eine gute Antwort aussieht, und lässt den Agenten alle Aufgaben durcharbeiten. Am Ende steht eine Zahl: Wie viele der 50 Testfälle hat er richtig gelöst? Diesen Durchlauf wiederholst du vor und nach jeder Änderung.

Ohne Evals bleibt die Qualitätsprüfung ein Gefühl: „Ich habe es dreimal ausprobiert, es hat funktioniert.“ Das reicht wegen des [Nicht-Determinismus](README.de.md#nicht-determinismus) nicht. Dieselbe Aufgabe kann beim vierten Mal anders ausgehen, und drei Versuche sagen wenig über 500 echte Anfragen im Monat. Ein Testset mit 30 bis 100 typischen Fällen, darunter schwierige und Grenzfälle, zeigt das deutlicher.

Ein Beispiel: Ein Agent beantwortet Fragen zur Audit-Checkliste. Das Testset enthält 40 Fragen von Auditorinnen und Auditoren, jeweils mit der richtigen Antwort aus der Checkliste. Dazu fünf Fragen, die die Checkliste nicht beantwortet und bei denen der Agent sagen soll, dass er es nicht weiß, statt zu raten ([Halluzination](README.de.md#halluzination)). Nach jeder Änderung an den Anweisungen oder den Wissensquellen läuft das Testset erneut. Sinkt die Erfolgsquote, hat die Änderung geschadet, auch wenn sie sich beim Ausprobieren gut angefühlt hat.

Die Bewertung übernimmt entweder ein Mensch, der die Antworten durchsieht, oder ein zweites Modell, das nach Kriterien prüft. Das zweite ist schneller, braucht aber Stichproben durch Menschen.

In Copilot Studio ist das die Seite „Evaluation“ deines Agenten (siehe [Agent Evaluations](README.de.md#agent-evaluations)). Ein Testset fasst bis zu 100 Testfälle. Du schreibst sie selbst, importierst sie aus einer Tabelle oder lässt sie aus dem Wissen des Agenten erzeugen. Dann wählst du Testmethoden: „General quality“ lässt ein Modell Relevanz, Quellenbezug und Vollständigkeit bewerten, „Compare meaning“ vergleicht mit deiner erwarteten Antwort. Ein dokumentierter Stolperstein: General quality kann ein berechtigtes „Das weiß ich nicht“ als Schwäche werten. Für solche Fälle empfiehlt Microsoft die Methode „Classification“ mit eigenen Kriterien. Auf dem Microsoft Copilot Harness ist die Evaluation Stand Dezember 2026 in der Vorschau.

Beim [Iterieren](README.de.md#iterieren) an einem Agenten zeigen Evals, ob eine Änderung wirklich eine Verbesserung ist. Das Testset bauen am besten die Leute, die die Aufgabe kennen: echte Fälle sammeln, die richtige Antwort festhalten und das Set pflegen, wenn sich die Checkliste ändert.

_Typischer Irrtum:_ Evals sind kein einmaliger Abnahmetest. Sie laufen bei jeder Änderung erneut, sonst merkt niemand, wenn der Agent schleichend schlechter wird.

_Im Alltag:_

> „Wir haben die Anweisungen für den Checklisten-Agenten umgeschrieben. Fühlt sich besser an.“
>
> „Lass vor dem Veröffentlichen das Testset auf der Seite Evaluation laufen. Beim letzten Mal hat sich die Änderung auch gut angefühlt, und die Erfolgsquote ist von 90 auf 70 Prozent gefallen.“

### Compaction

Englisch: *Compaction*

Compaction bedeutet, dass der [Harness](#harness) den bisherigen Verlauf eines Agenten zusammenfasst, wenn das [Kontextfenster](README.de.md#kontextfenster) voll wird. Der [Agent](README.de.md#agent) arbeitet danach mit der Kurzfassung weiter statt mit dem vollständigen Verlauf. Das passiert oft mitten in der Aufgabe und ohne dass du es ausgelöst hast.

Der Grund: Ein Agent läuft länger als ein Chat. Jeder Werkzeugaufruf, jede gelesene Datei und jedes Zwischenergebnis landet im Kontext. Bei einer Aufgabe mit 40 Schritten ist das Fenster irgendwann voll. Statt abzubrechen, lässt der Harness das Modell den Verlauf zusammenfassen: Was war die Aufgabe, was ist erledigt, was ist offen. Die Zusammenfassung ersetzt den alten Verlauf, und es ist wieder Platz. Der Begriff kommt von Coding-Agenten, deren Läufe Stunden dauern können.

Nicht jeder Harness fasst zusammen. Manche schneiden einfach ab. Für Copilot Studio dokumentiert Microsoft Stand Dezember 2026 diesen zweiten Weg: Ein Agent auf dem Microsoft Copilot Harness behält die letzten 100 Nachrichten eines Gesprächs und lässt die ältesten fallen. Ein Agent auf dem Standard-Harness mit [Generative Orchestration](README.de.md#generative-orchestration) sieht nur den jüngeren Teil des Gesprächs, eine Zahl nennt Microsoft dafür nicht. Für dich ist die Wirkung dieselbe wie bei Compaction, nur härter: Was abgeschnitten wurde, ist nicht gekürzt, sondern weg.

In beiden Fällen gehen Details verloren. Eine Vorgabe aus deiner zweiten Nachricht, etwa „alle Beträge in Euro ohne Nachkommastellen“, ist dann vielleicht nicht mehr da. Das Symptom kennst du vom [Kontextverlust](README.de.md#kontextverlust): Der Agent ändert plötzlich das Format, wechselt die Anrede, stellt eine Frage, die längst beantwortet war, oder beginnt einen erledigten Schritt von vorn. Das Tückische: Du siehst auf deinem Bildschirm noch das ganze Gespräch, obwohl der Agent nur noch einen Teil davon kennt.

Was du dagegen tust: Lege wichtige Vorgaben dort ab, wo sie erhalten bleiben. In Copilot Studio sind das die [Instructions](README.de.md#instructions) des Agenten, die bei jedem Schritt gelten, oder eine Wissensquelle, die der Agent erneut lesen kann, nicht eine Nachricht im Chat. Ein Agent mit [Memory](README.de.md#memory) kann Fakten auch über ein Gespräch hinaus behalten. Schneide große Aufgaben in kleinere Läufe, jeder mit frischem Gespräch und klarem Ziel. Und prüfe nach einem langen Lauf das Ergebnis auf die Vorgaben vom Anfang.

_Typischer Irrtum:_ Compaction ist kein Fehler, sondern eine Notlösung, damit der Agent überhaupt weiterarbeiten kann. Das Problem ist nicht, dass sie passiert, sondern dass Vorgaben nur im Verlauf standen.

_Im Alltag:_

> „Der Agent hat die ersten zwanzig Rechnungen sauber in Euro aufgelistet, ab der einundzwanzigsten plötzlich mit Cent-Beträgen und auf Englisch.“
>
> „Der Anfang des Gesprächs wurde zusammengefasst oder abgeschnitten, und deine Formatvorgabe ist mit rausgefallen. Schreib das Format in die Instructions des Agenten, nicht in den Chat.“

### Rate Limit

Englisch: *Rate limit*

Ein Rate Limit ist eine Obergrenze dafür, wie viel du von einem KI-Dienst in einem bestimmten Zeitraum nutzen darfst: Nachrichten pro Tag, [Token](README.de.md#token) pro Minute oder Credits pro Monat. Erreichst du sie, bekommst du eine Meldung wie „Versuch es später noch einmal“.

Was gezählt wird, unterscheidet sich je nach Produkt. In Microsoft Copilot Chat gelten für einige Funktionen Fair-Use-Limits, die von deiner Lizenz abhängen (siehe [Copilot-Lizenzen](README.de.md#copilot-lizenzen)). Für Agenten aus Copilot Studio gibt es Stand Dezember 2026 drei Arten von Grenzen. Quotas begrenzen die Anfragen pro Minute und pro Stunde in einer Umgebung. Ist eine erreicht, sieht die Person im Chat eine Fehlermeldung. Kapazität ist die Menge an [Copilot Credits](README.de.md#copilot-credits), die eure Organisation gekauft hat. Ist sie aufgebraucht und keine Abrechnung nach Verbrauch eingerichtet, werden die Agenten dieser Umgebung gesperrt, und Nutzer lesen: „This agent is currently unavailable. It has reached its usage limit.“ Ein Admin kann außerdem ein Monatslimit für einen einzelnen Agenten setzen. Und Laufzeitgrenzen auf dem Microsoft Copilot Harness beenden einen einzelnen Durchgang nach 90 Minuten oder 200 Werkzeugaufrufen.

Ein [Agent](README.de.md#agent) stellt nicht eine Anfrage, sondern viele: Jeder Schritt seiner Schleife ist ein eigener Aufruf an das Modell, und jede gelesene Datei zählt als Eingabe. Eine Aufgabe, die für dich wie eine einzige Frage aussieht, kann im Hintergrund aus 30 oder 50 Anfragen bestehen. Ein [Multi-Agent-System](#multi-agent-system) vervielfacht das noch einmal. Deshalb stoßen Agenten an eine Grenze, die du im Chat nie bemerkt hast.

Du merkst eine Grenze daran, dass der Agent mitten in der Aufgabe stehen bleibt, eine Fehlermeldung zeigt oder gar nicht mehr antwortet. Prüfe, was schon erledigt wurde, bevor du den Lauf neu startest, sonst wiederholt der Agent die ersten Schritte.

Was du tun kannst: Bündle mehrere kleine Fragen zu einem Auftrag, statt den Agenten zehnmal einzeln loszuschicken. Gib ihm die richtigen Dateien direkt mit, statt ihn suchen zu lassen, denn jede Suche kostet Anfragen. Und bevor du einen Agenten veröffentlichst, vereinbare mit eurem Admin ein Credit-Limit. Stößt ein Team regelmäßig an Grenzen, ist das ein Signal, dass Kapazität oder Lizenzen nicht mehr zur Arbeitsweise passen.

_Typischer Irrtum:_ Ein Rate Limit sagt nichts über die Qualität des Modells. Es ist eine Mengenregel des Anbieters oder eures eigenen Admins, keine Schwäche der KI.

_Im Alltag:_

> „Unser Agent in Teams meldet nur, er sei derzeit nicht verfügbar und habe sein Nutzungslimit erreicht. Gestern lief er noch.“
>
> „Dann sind die Copilot Credits der Umgebung aufgebraucht, oder der Agent hat sein Monatslimit erreicht. Bitte den Admin, im Power Platform Admin Center nach der Kapazität zu sehen.“


---

Lizenz: Inhalte [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.de), Code MIT.
