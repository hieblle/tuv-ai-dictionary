<!-- Diese Datei wird generiert. Änderungen bitte in internal/templates/ oder dictionary/ vornehmen. -->

# KI-Wörterbuch · TÜV AUSTRIA: Erweiterung Agentic AI vertieft

**Begriffe für alle, die Agenten bauen oder betreiben, von Harness bis Evals.** Erweiterung zum [KI-Wörterbuch · TÜV AUSTRIA](README.de.md) bereitgestellt von [dbrains academy](https://dbrains.academy). [English version](README-agentic.md).

Das Hauptwörterbuch erklärt, was ein Agent ist und wie man mit ihm arbeitet. Diese Erweiterung geht einen Schritt weiter: Sie richtet sich an Menschen, die Agenten in Copilot Studio, Claude, ChatGPT oder Automatisierungswerkzeugen selbst zusammenbauen, testen und betreiben. Die Begriffe stammen aus den Dokumentationen von Anthropic, OpenAI und Microsoft und aus dem Dictionary of AI Coding.

Stand dieser Erweiterung: **November 2026**.

In der [Graph-Ansicht](https://hieblle.github.io/tuv-ai-dictionary/?lang=de&ext=agentic) lassen sich die Kapitel der Erweiterung über die Kapitelliste rechts unten einblenden.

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

Das erklärt, warum dasselbe Modell in verschiedenen Produkten unterschiedlich gut arbeitet. Claude im Chat, Claude in einem Agenten-Werkzeug und ein Copilot Agent können auf demselben Modell laufen und sich trotzdem anders verhalten, weil der Harness andere Werkzeuge, andere Anweisungen und andere Grenzen setzt. Wer einen Agenten verbessern will, dreht meist am Harness und nicht am Modell: bessere Anweisungen, passendere Werkzeuge, strengere Freigaben.

Im Alltag begegnet dir der Begriff zunehmend direkt in der Oberfläche. In Copilot Studio wählst du beim Erstellen eines Agenten einen Harness aus, etwa einen für Kundengespräche oder einen allgemeinen (Stand Oktober 2026). Damit legst du fest, welche Grundausstattung dein Agent bekommt, bevor du eigene Anweisungen und Wissensquellen ergänzt. Das Modell dahinter bleibt dasselbe. Auch [Compaction](#compaction), also das Zusammenfassen des Verlaufs, wenn das Kontextfenster voll wird, übernimmt der Harness und nicht das Modell.

_Typischer Irrtum:_ Wenn ein Agent schlecht arbeitet, liegt es selten am Modell. Meist fehlen im Harness die richtigen Werkzeuge oder klare Anweisungen.

_Im Alltag:_

> „In Copilot Studio soll ich einen Harness auswählen. Was ist das?“
>
> „Die Grundausstattung um das Modell herum: Werkzeuge, Regeln, Freigaben. Du wählst damit, was für einen Arbeitsplatz dein Agent bekommt. Das Modell ist bei allen dasselbe.“

### Skill

Ein Skill (Fähigkeit) ist eine verpackte Anleitung, die ein [Agent](README.de.md#agent) bei Bedarf lädt: eine Schrittfolge, Beispiele, Regeln, oft auch Vorlagen oder kleine Hilfsprogramme. Ein Skill „Angebot nach Firmenvorlage erstellen“ enthält zum Beispiel die Vorlage, die Preislogik, drei gute Musterangebote und die Regel, dass Rabatte über zehn Prozent eine [Freigabe](README.de.md#freigabe) brauchen.

Der Unterschied zur [Prompt-Vorlage](README.de.md#prompt-vorlage) liegt im Zeitpunkt. Eine Prompt-Vorlage ist ein statischer Text, den du selbst kopierst und einfügst. Ein Skill liegt in einer Bibliothek, und der Agent entscheidet selbst, wann er ihn braucht: Erkennt er, dass du ein Angebot willst, lädt er den Skill und arbeitet danach. Du musst nicht wissen, dass er existiert. Der Unterschied zum Werkzeug ([Tool Use](README.de.md#tool-use)) liegt in der Art: Ein Tool gibt Zugriff auf ein System, etwa SharePoint oder das CRM. Ein Skill sagt dem Agenten, wie er mit diesem Zugriff eine konkrete Aufgabe richtig erledigt. Tools sind die Hände, Skills das Wissen, wie man sie benutzt.

Im Alltag begegnen dir Skills in Claude, wo du sie als Dateien anlegst oder fertige aus einem Katalog aktivierst, etwa für Excel-Auswertungen oder Präsentationen. Bei Microsoft 365 Copilot übernehmen Anweisungen und Wissensquellen im [Agent Builder](README.de.md#agent-builder) eine ähnliche Rolle, ChatGPT kennt das Prinzip über Custom GPTs. Die Idee ist überall dieselbe: Wissen, wie etwas bei euch gemacht wird, einmal aufschreiben, statt es in jedem Chat neu zu erklären.

Skills baut, wer die Aufgabe am besten kennt, nicht die IT. Die Vertriebskollegin, die seit Jahren Angebote schreibt, beschreibt den Ablauf, hängt die Vorlage und zwei gelungene Beispiele an und testet mit einem echten Fall. Geteilt wird im Team über einen gemeinsamen Ordner, eine Bibliothek im Produkt oder den Admin, der den Skill firmenweit freigibt. Wichtig: Ein Skill braucht einen Verantwortlichen, der ihn pflegt. Ändert sich die Firmenvorlage, muss auch der Skill nachziehen, sonst produziert der Agent monatelang Angebote im alten Format.

_Typischer Irrtum:_ Ein Skill macht den Agenten nicht klüger. Er gibt ihm nur das Wissen, das bisher nur in den Köpfen der Kolleginnen und Kollegen lag.

_Im Alltag:_

> „Ich erkläre dem Agenten jedes Mal neu, wie unsere Angebote aufgebaut sind. Das nervt.“
>
> „Pack das in einen Skill: Vorlage, zwei Beispiele, die Rabattregel. Dann lädt er das selbst, sobald jemand ein Angebot will, und das ganze Team kann ihn nutzen.“

### Context Engineering

Context Engineering (Kontextgestaltung) bedeutet, bewusst zu steuern, welche Informationen die KI für eine Aufgabe bekommt: welche Dokumente, welche Vorgaben, welche Beispiele, welche Vorgeschichte. Beim [Prompt Engineering](README.de.md#prompt-engineering) geht es um die Formulierung deiner Anfrage. Beim Context Engineering geht es um alles, was drumherum im [Kontext](README.de.md#kontext) liegt.

Der Begriff ist entstanden, weil die Grenzen des Prompts sichtbar wurden. Bei einer kurzen Frage reicht ein guter Satz. Bei einer Aufgabe wie „Erstelle den Quartalsbericht für den Vertrieb“ entscheidet nicht die Formulierung, sondern das Material: die richtigen Zahlen, die Berichtsvorlage vom letzten Quartal, die Liste der Kunden, die der Chef sehen will, und der Hinweis, dass zwei Zahlen vertraulich sind. Fehlt das, kann der beste Prompt nichts retten. Ist es da, reicht ein schlichter Auftrag.

Im Arbeitsalltag heißt Context Engineering vor allem auswählen. Nicht alles hochladen, was es gibt, sondern das, was für die Aufgabe zählt. Ein [Kontextfenster](README.de.md#kontextfenster) ist begrenzt, und zu viel Material führt zu [Kontextverlust](README.de.md#kontextverlust): Die KI übersieht dann genau den Absatz, auf den es ankommt. Gute Praxis ist, Material zu kürzen, Veraltetes wegzulassen und wichtige Vorgaben an den Anfang oder das Ende zu stellen. In Microsoft 365 Copilot steuerst du den Kontext, indem du konkrete Dateien und Mails anhängst, statt Copilot in allem suchen zu lassen.

Bei Agenten wird Context Engineering zur Hauptaufgabe. Ein [Agent](README.de.md#agent) arbeitet über viele Schritte, und bei jedem Schritt entscheidet sich, was er gerade sieht: den [Systemprompt](README.de.md#systemprompt), die passenden [Skills](#skill), Suchergebnisse aus dem Firmenwissen über [RAG](README.de.md#rag), den bisherigen Verlauf. Wer einen Agenten baut, verbringt mehr Zeit damit, diese Zusammenstellung richtig zu machen, als mit dem Prompt selbst.

Für dich als Nutzerin oder Nutzer ist die Regel einfach: Bevor du am Prompt feilst, prüf, ob die KI das Material hat, das ein Mensch für die Aufgabe bräuchte. Meistens liegt der Fehler dort.

_Typischer Irrtum:_ Viele glauben, eine schlechte Antwort liege am falschen Prompt-Wortlaut. Häufiger fehlt schlicht das richtige Material im Kontext, oder es ist von zu viel Unwichtigem umgeben.

_Im Alltag:_

> „Ich hab den Prompt für die Angebotszusammenfassung jetzt fünfmal umformuliert, das Ergebnis bleibt oberflächlich.“
>
> „Lass den Prompt in Ruhe und schau auf den Kontext. Häng das Angebot als PDF an, dazu unsere Preisliste und die Mail vom Kunden mit seinen Anforderungen. Das ist Context Engineering, und das bringt mehr als jede Formulierung.“

### MCP

Englisch: *Model Context Protocol*

MCP steht für Model Context Protocol. Es ist ein offener Standard, der festlegt, wie ein KI-System Werkzeuge und Datenquellen anbindet. Man kann es sich wie USB vorstellen: ein Stecker, der an viele Geräte passt.

Das Problem davor war die Vielfalt. Jedes KI-Produkt brauchte für jedes Zielsystem eine eigene Anbindung. SharePoint an Copilot, SharePoint an Claude, SharePoint an ChatGPT, jedes Mal anders. Mit MCP stellt der Anbieter eines Systems einmal einen MCP-Server bereit, und jede KI, die den Standard spricht, kann ihn nutzen. Der Server beschreibt, welche Werkzeuge er anbietet, etwa „Datei suchen“, „Datei lesen“ oder „Ticket anlegen“, und welche Angaben sie brauchen. Die KI liest diese Beschreibung und weiß dann, wie sie den Aufruf formulieren muss. Das Prinzip dahinter ist [Tool Use](README.de.md#tool-use).

Für dich als Mitarbeitende zeigt sich MCP in den Einstellungen. In Claude heißen diese Anbindungen [Connectors](README.de.md#connector), in ChatGPT Apps oder Connectors, in Microsoft 365 Copilot findest du sie unter Connectors oder Plugins. Dahinter steckt oft ein MCP-Server. Du siehst eine Liste wie „SharePoint“, „Jira“, „Salesforce“ oder „Firmenwiki“, aktivierst, was du brauchst, und die KI kann ab diesem Moment dort lesen oder schreiben.

Ein Beispiel aus der Verwaltung: Deine IT stellt einen MCP-Server für das Ticketsystem bereit. Du aktivierst ihn in Claude oder Copilot und fragst: „Welche offenen Tickets der Abteilung Einkauf sind älter als zwei Wochen?“ Die KI ruft über den Server die Ticketliste ab und fasst sie zusammen. Ohne MCP müsstest du die Liste exportieren und hochladen.

Mit der Anbindung kommt Verantwortung. Ein MCP-Server gibt der KI Zugriff auf Daten, manchmal auch Schreibrechte. Welche Server freigegeben sind und mit welchen Rechten, sollte die IT als [Guardrails](README.de.md#guardrails) festlegen, nicht jeder Einzelne. Ein Server aus unbekannter Quelle kann zu [Datenabfluss](README.de.md#datenabfluss) führen oder versteckte Anweisungen mitschicken. Darum gilt: nur Connectors nutzen, die dein Unternehmen freigegeben hat, und beim ersten Einsatz prüfen, was die KI tatsächlich liest.

_Typischer Irrtum:_ MCP ist kein Produkt und keine KI. Es ist nur die Steckverbindung. Ob ein Agent gut mit dem angebundenen System arbeitet, hängt vom Modell, seinen Anweisungen und seinen [Skills](#skill) ab.

_Im Alltag:_

> „In den Claude-Einstellungen steht jetzt ein Connector für unser CRM. Was ist das?“
>
> „Das ist ein MCP-Server, den die IT freigegeben hat. Wenn du ihn aktivierst, kann Claude direkt im CRM nachsehen, statt dass du Exporte hochlädst.“

### Computer Use

Computer Use (Computer-Agent) bedeutet, dass ein [Agent](README.de.md#agent) Websites und Programme so bedient, wie ein Mensch es tun würde: Er sieht den Bildschirm, klickt auf Schaltflächen, tippt in Felder und liest, was danach erscheint.

Die Mechanik läuft in einer Schleife aus Sehen und Handeln. Der Agent macht einen Screenshot oder liest die Struktur der Seite, überlegt, was der nächste sinnvolle Schritt ist, und führt ihn aus, zum Beispiel „klicke auf Anmelden“ oder „tippe die Rechnungsnummer in das Suchfeld“. Dann schaut er wieder hin und prüft, ob das Erwartete passiert ist. Das wiederholt sich, bis die Aufgabe erledigt ist. Technisch ist das eine besondere Form von [Tool Use](README.de.md#tool-use), bei der Maus, Tastatur und Bildschirm die Werkzeuge sind. Geht es nur um Websites, spricht man auch von einem Browser-Agenten (Browser Use). In ChatGPT hieß die Funktion zuerst Operator und ist heute Teil von ChatGPT Agent.

Der große Vorteil liegt bei Systemen ohne Schnittstelle. Viele Unternehmen haben alte Programme, ein Lieferantenportal oder eine Behördenwebsite, die sich nur über die Oberfläche bedienen lassen. Ein Agent mit Computer Use braucht dafür keine technische Anbindung, er nutzt dieselbe Oberfläche wie du. Beispiele: Lieferscheine aus einem Portal herunterladen, Daten aus einem Altsystem in Excel übertragen, Preise auf fünf Händlerseiten vergleichen. ChatGPT Agent, Claude und Copilot bieten solche Funktionen in unterschiedlicher Tiefe an.

Die Risiken sind größer als beim Chat. Der Agent bedient echte Systeme mit deinen Rechten. Klickt er falsch, hat er etwas bestellt, gelöscht oder abgeschickt. Dazu kommt, dass er alles liest, was auf dem Bildschirm steht, auch versteckte Anweisungen auf einer fremden Website. Das macht ihn anfällig für [Prompt Injection](README.de.md#prompt-injection). Deshalb gilt: Computer Use nur mit eingeschränkten Konten oder in einer [Sandbox](#sandbox) laufen lassen, Passwörter und Zahlungsdaten selbst eingeben und kritische Aktionen über eine [Freigabe](README.de.md#freigabe) absichern. Beobachte die ersten Durchläufe am Bildschirm, bevor du dem Agenten eine Aufgabe unbeaufsichtigt überlässt. Agenten mit Computer Use sind außerdem langsam und brechen ab, wenn sich eine Website anders verhält als erwartet, etwa durch ein Pop-up oder eine Bot-Abfrage.

_Typischer Irrtum:_ Computer Use ist kein Makro, das immer dieselben Klicks wiederholt. Der Agent entscheidet bei jedem Schritt neu anhand dessen, was er sieht. Das macht ihn flexibler, aber auch weniger vorhersehbar.

_Im Alltag:_

> „Unser Lieferantenportal hat keine Schnittstelle. Könnte da ein Agent die Lieferscheine für uns holen?“
>
> „Ja, mit Computer Use bedient ein Agent das Portal über die Oberfläche wie du. Richte ihm aber ein eigenes Konto nur mit Leserechten ein und schau beim ersten Lauf zu.“

### Sandbox

Eine Sandbox (Testumgebung) ist ein abgeschirmter Bereich, in dem ein [Agent](README.de.md#agent) arbeiten kann, ohne echte Systeme zu erreichen. Er bekommt Testdaten statt Kundendaten, eingeschränkte Rechte statt deiner Rechte und keinen Zugang zu Produktivsystemen wie dem echten SharePoint, dem CRM oder dem Mailserver.

Der Name kommt vom Sandkasten: Was darin passiert, bleibt darin. Macht der Agent einen Fehler, löscht er den falschen Ordner oder schickt eine Mail an alle, dann trifft das Kopien, Testadressen oder ein leeres Konto. Nichts davon hat Folgen für Kunden, Kollegen oder die Buchhaltung. Das begrenzt den Schaden auf den Bereich, in dem ein Fehler nichts kostet, und genau dort probierst du Neues aus.

Ein Beispiel: Die Personalabteilung will einen Agenten, der Bewerbungen aus dem Postfach sortiert und im Bewerberordner ablegt. Statt ihn gleich im echten SharePoint laufen zu lassen, richtet die IT einen Test-Tenant ein, also eine zweite, getrennte Microsoft-365-Umgebung mit zwanzig erfundenen Bewerbungen und einem Testpostfach. Dort läuft der Agent zwei Wochen. Legt er Dateien falsch ab oder verwechselt Namen, sieht man es, ohne dass echte Bewerberdaten betroffen sind. Erst danach bekommt er Zugriff auf das echte System, zunächst nur mit Leserechten.

Technisch gibt es Sandboxes auf mehreren Ebenen. Coding-Agenten wie Claude Code oder GitHub Copilot führen Programme in einem abgeschotteten Container aus, der nach dem Lauf verschwindet. [Computer Use](#computer-use) läuft idealerweise in einem eigenen Browser mit eigenem Konto. Copilot Studio und Microsoft 365 bieten Testumgebungen für Agenten, bevor sie für die Firma veröffentlicht werden. Immer gilt dasselbe Prinzip: getrennte Daten, getrennte Rechte, getrennte Wirkung.

Die Sandbox ist der natürliche erste Schritt, bevor der [Autonomiegrad](README.de.md#autonomiegrad) steigt. Was in der Sandbox zuverlässig funktioniert, darf nach und nach an echte Daten, am besten zuerst nur lesend und mit [Freigabe](README.de.md#freigabe) für alles, was schreibt. Eine Sandbox gehört deshalb zu den wichtigsten [Guardrails](README.de.md#guardrails).

_Typischer Irrtum:_ Eine Kopie der echten Kundendatenbank ist keine Sandbox. Die Rechte sind zwar eingeschränkt, aber die [personenbezogenen Daten](README.de.md#personenbezogene-daten) sind echt, und ein [Datenabfluss](README.de.md#datenabfluss) wäre genauso schlimm wie im Produktivsystem.

_Im Alltag:_

> „Können wir den Rechnungsagenten nicht einfach im echten SharePoint testen? Dann sehen wir gleich, ob er funktioniert.“
>
> „Lieber im Test-Tenant mit Kopien von zehn alten Rechnungen. Wenn er dort etwas falsch ablegt, kostet das nichts. Im echten System suchen wir danach wochenlang.“

## Kapitel 2: Mehrere Agenten

### Multi-Agent-System

Englisch: *Multi-agent system*

Ein Multi-Agent-System besteht aus mehreren [Agenten](README.de.md#agent), die sich eine Aufgabe teilen. Einer koordiniert, die anderen übernehmen Teilaufgaben wie Recherchieren, Schreiben oder Prüfen.

Die Rollen haben feste Namen. Der Orchestrator ist der Agent, der die Aufgabe entgegennimmt, sie in Teile zerlegt, diese Teile verteilt und am Ende die Ergebnisse zusammensetzt. Ein Subagent ist ein Agent, der einen solchen Teil erledigt und sein Ergebnis an den Orchestrator zurückgibt. Jeder Subagent hat eigene Anweisungen, oft eigene Werkzeuge und einen eigenen [Kontext](README.de.md#kontext), also sein eigenes Gedächtnis für diese eine Teilaufgabe. Der Orchestrator sieht nicht jeden Zwischenschritt, sondern nur den Bericht.

Ein Beispiel aus dem Vertrieb macht die Arbeitsteilung sichtbar. Die Aufgabe lautet: „Bereite eine Unterlage für das Erstgespräch mit der Firma Huber Maschinenbau vor.“ Der Orchestrator schickt einen Subagenten auf Websuche nach Unternehmensdaten und aktuellen Nachrichten, einen zweiten in das CRM nach bisherigen Kontakten, einen dritten in SharePoint nach ähnlichen Angeboten. Ein vierter schreibt aus den drei Berichten die Unterlage, ein fünfter prüft sie auf Lücken und Widersprüche. Du bekommst das fertige Dokument. [Deep Research](README.de.md#deep-research) in ChatGPT oder Gemini und manche Copilot Agents arbeiten intern so.

Aufteilen hilft aus zwei Gründen. Erstens bleibt jeder Agent bei seiner Sache, statt eine riesige Aufgabe in einem einzigen [Kontextfenster](README.de.md#kontextfenster) zu verwalten, wo wichtige Details verloren gehen. Zweitens können mehrere Subagenten gleichzeitig arbeiten, was Zeit spart. Ein Prüfer, der den Text nicht selbst geschrieben hat, findet außerdem eher Fehler als der Autor.

Unübersichtlich wird es, wenn niemand mehr nachvollziehen kann, wer was entschieden hat. Ein Subagent kann einen Fehler machen, den der Orchestrator ungeprüft übernimmt und der Schreiber ausformuliert. Dann steht die falsche Zahl selbstbewusst in der fertigen Unterlage. Je mehr Agenten beteiligt sind, desto wichtiger ist, dass das System seine Quellen und Zwischenergebnisse zeigt und du das Endergebnis stichprobenartig prüfst. Mehr Agenten bedeuten auch mehr Kosten und längere Laufzeit, oft ohne besseres Ergebnis, wenn die Aufgabe gar nicht teilbar ist.

_Typischer Irrtum:_ Mehrere Agenten sind nicht automatisch klüger als einer. Sie sind sinnvoll, wenn eine Aufgabe sich sauber in Teile zerlegen lässt, die unabhängig voneinander bearbeitet werden können.

_Im Alltag:_

> „Die Recherche hat zehn Minuten gedauert und dann kam ein 20-seitiges Dossier. Was ist da im Hintergrund passiert?“
>
> „Das war ein Multi-Agent-System. Ein Orchestrator hat mehrere Subagenten losgeschickt, die parallel gesucht haben, und einer hat am Ende alles zusammengeschrieben. Prüf die Zahlen trotzdem.“

### Subagent

Englisch: *Subagent*

Ein Subagent ist ein [Agent](README.de.md#agent), den ein anderer Agent für eine Teilaufgabe startet. Der Hauptagent beschreibt die Aufgabe, der Subagent erledigt sie in einem eigenen [Kontextfenster](README.de.md#kontextfenster) und gibt am Ende einen Bericht zurück. Was dazwischen passiert, welche Dateien er gelesen und welche Suchen er gemacht hat, sieht der Hauptagent nicht.

Das eigene Kontextfenster ist der Kern. Stell dir vor, du bittest eine Kollegin, aus 40 Lieferantenverträgen die Kündigungsfristen herauszusuchen. Sie liest alle 40 Verträge, du bekommst eine Tabelle mit 40 Zeilen. Die Verträge selbst landen nicht auf deinem Schreibtisch. Genauso arbeitet ein Subagent: Er nimmt die langen Dokumente, die vielen Suchergebnisse und die Zwischenschritte in seinen eigenen Kontext auf, und beim Hauptagenten kommt nur das Ergebnis an. So bleibt dessen Kontext sauber und das Hauptziel geht nicht in Details unter.

Der zweite Vorteil ist Tempo. Mehrere Subagenten können gleichzeitig arbeiten: einer durchsucht das CRM, einer die Mails, einer die Ablage. Ein einzelner Agent würde das nacheinander tun. Der Hauptagent wartet, sammelt die Berichte ein und macht daraus das Endergebnis. Das ist die Arbeitsteilung, die ein [Multi-Agent-System](#multi-agent-system) ausmacht, und der Subagent ist das ausführende Teil darin. Anders als beim [Handoff](#handoff) behält der Hauptagent die Kontrolle. Der Subagent übernimmt nicht das Gespräch, er liefert zu.

Genau daraus entstehen die Risiken. Der Hauptagent sieht nur die Zusammenfassung und kann nicht prüfen, ob der Subagent gründlich war oder nach der Hälfte aufgehört hat. Ein Fehler im Bericht pflanzt sich fort: Der Subagent liest eine falsche Frist, der Hauptagent übernimmt sie ungeprüft, und am Ende steht sie selbstbewusst im fertigen Dokument. Wer einen Subagenten losschickt, sollte deshalb den Auftrag genau formulieren, eine klare Rückgabe verlangen („Tabelle mit Vertrag, Frist, Fundstelle“) und bei wichtigen Zahlen stichprobenartig in den [Trace](#trace) des Subagenten schauen, sofern das Werkzeug ihn zeigt.

In Produkten begegnet dir das unter verschiedenen Namen. Claude Code startet Subagents für Recherche oder Codeprüfung, jeder mit eigenem Kontext und eigenem Werkzeugsatz. In Copilot Studio heißen sie Child Agents und bündeln einen Teilbereich eines größeren Agenten. Im OpenAI Agents SDK kann ein Agent andere Agenten wie Werkzeuge aufrufen. Das Prinzip ist überall dasselbe: eine Teilaufgabe, ein eigener Kontext, ein Bericht zurück.

_Typischer Irrtum:_ Ein Subagent ist kein zweites Modell mit mehr Wissen. Er läuft meist auf demselben Modell wie der Hauptagent und weiß nur, was in seinem Auftrag steht.

_Im Alltag:_

> „Der Agent hat die Recherche an einen Subagenten gegeben. Warum sehe ich dann nicht, welche Seiten der gelesen hat?“
>
> „Weil der Subagent seinen eigenen Kontext hat und nur den Bericht zurückgibt. Wenn dir eine Zahl komisch vorkommt, klapp seine Schritte auf oder frag gezielt nach der Quelle.“

### Handoff

Englisch: *Handoff*

Ein Handoff (Übergabe) ist der Moment, in dem ein [Agent](README.de.md#agent) eine Aufgabe oder ein Gespräch weitergibt: an einen anderen Agenten, der auf diesen Teil spezialisiert ist, oder an einen Menschen, wenn der Agent nicht weiterkommt oder nicht entscheiden darf. Mit übergeben wird der bisherige [Kontext](README.de.md#kontext), also was die Person wollte, was schon geklärt ist und was noch offen ist.

Die Übergabe an einen Menschen heißt oft Eskalation. Ein Support-Agent beantwortet Fragen zur Rechnung, erkennt aber eine Beschwerde über einen Mitarbeiter und reicht das Gespräch an eine Kollegin weiter. Gut gemacht sieht die Kollegin den bisherigen Verlauf und eine kurze Zusammenfassung und muss nicht von vorn beginnen. Schlecht gemacht fängt der Kunde zum dritten Mal an, sein Anliegen zu erklären. In Copilot Studio legst du für einen Agenten fest, auf welchem Weg er an eine Person übergibt und wann, etwa bei bestimmten Stichworten, nach zwei erfolglosen Versuchen oder auf Wunsch des Kunden.

Die Übergabe an einen anderen Agenten ist das Grundprinzip vieler Systeme mit mehreren Agenten. Ein Agent für den Erstkontakt klärt, worum es geht, und reicht dann an den Agenten für Reisekosten, für IT-Störungen oder für Vertragsfragen weiter. Der Unterschied zum [Multi-Agent-System](#multi-agent-system) mit zentraler Steuerung: Dort behält ein Orchestrator die Kontrolle und sammelt die Ergebnisse ein. Beim Handoff wechselt die Kontrolle. Der neue Agent führt das Gespräch weiter, der alte ist raus.

Vom Handoff zu unterscheiden ist die [Freigabe](README.de.md#freigabe). Bei der Freigabe fragt der Agent dich kurz und macht dann selbst weiter. Beim Handoff gibt er die Aufgabe ab. Beides sind Formen von [Human-in-the-Loop](README.de.md#human-in-the-loop), aber mit unterschiedlicher Rolle für dich: einmal bestätigst du, einmal übernimmst du.

Für dich zählt vor allem, was bei einer Übergabe ankommt. Prüfe bei einem Agenten, der an dein Team eskaliert, ob der Kontext vollständig mitkommt und ob der Kunde erfährt, dass jetzt ein Mensch übernimmt. Und lege fest, wer zuständig ist, wenn der Agent übergibt und gerade niemand da ist.

_Typischer Irrtum:_ Ein Handoff ist kein Scheitern des Agenten. Ein Agent, der im richtigen Moment abgibt, ist besser als einer, der jede Frage selbst beantwortet.

_Im Alltag:_

> „Der Support-Agent hat mir das Gespräch zugeschoben, aber ich sehe nur die letzte Nachricht des Kunden.“
>
> „Dann fehlt beim Handoff die Zusammenfassung. Das lässt sich im Agenten einstellen, damit du beim Übernehmen den ganzen Verlauf siehst.“

### Agent-Identität

Englisch: *Agent identity*

Die Agent-Identität beantwortet die Frage, mit wessen Rechten ein [Agent](README.de.md#agent) handelt: mit deinem Benutzerkonto, mit dem Konto der Person, die ihn gebaut hat, oder mit einem eigenen Konto, das wie das eines Mitarbeitenden verwaltet wird. Davon hängt ab, welche Dateien der Agent lesen, welche Mails er senden und welche Systeme er verändern darf.

Die einfachste Form kennst du vom [Connector](README.de.md#connector): Der Agent arbeitet mit deinem Konto und sieht genau das, was du siehst. Das ist für persönliche Helfer sinnvoll. Er kann nicht mehr als du, und was er tut, läuft unter deinem Namen.

Schwieriger wird es bei Agenten, die für ein ganzes Team gebaut sind. Läuft ein Agent mit dem Konto seines Erstellers, bekommen alle Nutzer Antworten aus Dokumenten, die der Ersteller öffnen darf, auch wenn sie selbst keinen Zugriff hätten. Ein Agent für Fragen zur Gehaltsrichtlinie, den eine HR-Kollegin gebaut hat, verrät dann unter Umständen Einzelgehälter an jeden, der fragt. Das ist eine häufige Ursache für [Datenabfluss](README.de.md#datenabfluss) innerhalb des Unternehmens, ohne dass jemand etwas Böses wollte.

Deshalb bekommen Agenten zunehmend ein eigenes Konto mit eigenen, bewusst zugeschnittenen Rechten. Microsoft nennt das Entra Agent ID: Der Agent erscheint im Verzeichnis wie ein Mitarbeitender, mit Verantwortlichem, Rollen und Zugriffsrechten, die sich prüfen und entziehen lassen. In Copilot Studio ist das die Voraussetzung dafür, dass ein Agent selbstständig arbeitet, etwa nachts Anträge vorsortiert, ohne dass gerade ein Mensch angemeldet ist. Ein Agent mit eigenem Konto ist auch im [Trace](#trace) als eigener Akteur erkennbar.

Ein eigenes Konto bringt Pflichten mit. Jemand muss für den Agenten verantwortlich sein, so wie eine Führungskraft für einen Mitarbeitenden. Seine Rechte gehören ins Berechtigungskonzept und in die regelmäßige Prüfung durch die KI-Governance. Und es braucht einen Austrittsprozess: Wird der Agent abgeschaltet oder wechselt der Verantwortliche, müssen die Rechte entzogen oder übergeben werden, sonst arbeitet ein vergessenes Konto mit weitreichendem Zugriff weiter.

Für dich heißt das: Frag bei jedem Agenten, den du nutzt oder baust, mit wessen Rechten er läuft. Die Antwort entscheidet, was er sehen kann und wer verantwortlich ist, wenn etwas schiefgeht.

_Typischer Irrtum:_ Ein Agent mit eigenem Konto hat nicht automatisch mehr Rechte. Meist hat er weniger, dafür genau die passenden, und alle wissen, welche.

_Im Alltag:_

> „Unser Richtlinien-Agent hat einem Kollegen den Entwurf für die neue Bonusregelung gezeigt. Der liegt in einem Ordner, auf den nur HR Zugriff hat.“
>
> „Dann läuft der Agent mit dem Konto der Person, die ihn gebaut hat. Er braucht eine eigene Identität mit Zugriff nur auf die freigegebenen Richtlinien.“

## Kapitel 3: Betrieb und Qualität

### Trace

Englisch: *Trace*

Ein Trace ist das Protokoll der Schritte, die ein [Agent](README.de.md#agent) auf dem Weg zu seinem Ergebnis gemacht hat: welche Werkzeuge er mit welchen Angaben aufgerufen hat, was zurückkam, wie er das bewertet hat und was er daraufhin als Nächstes tat. Beim Chat prüfst du eine Antwort. Beim Agenten prüfst du mit dem Trace auch den Weg dorthin.

Im Alltag siehst du Traces meist als aufklappbare Zwischenschritte. Microsoft 365 Copilot zeigt „Durchsucht SharePoint“ oder „Liest Datei“, ChatGPT Agent und Claude zeigen, welche Seite sie geöffnet und welchen Befehl sie ausgeführt haben. In Copilot Studio heißt die ausführliche Ansicht Activity Map: Dort siehst du pro Lauf, welche Wissensquelle der Agent befragt hat, welche Aktion er ausgelöst hat und an welcher Stelle er abgebrochen ist.

Der Trace hilft dir in drei Situationen. Erstens beim Prüfen eines Ergebnisses: Hat der Agent wirklich die aktuelle Preisliste gelesen oder eine Version von vor zwei Jahren? Beim [Tool Use](README.de.md#tool-use) steht im Trace genau, welche Datei geöffnet wurde. Zweitens bei der Fehlersuche: Liefert ein Agent regelmäßig falsche Zahlen, zeigt der Trace, ob er die falsche Quelle nimmt, die richtige falsch liest oder richtig liest und falsch rechnet. Jeder dieser Fälle braucht eine andere Korrektur. Drittens bei der Sicherheit: Bei einer [Prompt Injection](README.de.md#prompt-injection) tut der Agent plötzlich etwas, das nicht im Auftrag stand, etwa eine Mail an eine fremde Adresse senden. Im Trace fällt so ein Schritt auf, im Endergebnis oft nicht.

Für Unternehmen ist der Trace außerdem Teil der KI-Governance. Wer im Nachhinein erklären muss, warum ein Agent eine Bestellung ausgelöst oder einen Antrag abgelehnt hat, braucht das Protokoll. Für bestimmte Anwendungen verlangt der [EU AI Act](README.de.md#eu-ai-act) eine solche Aufzeichnung ausdrücklich. Kläre deshalb, wie lange Traces aufbewahrt werden und wer sie einsehen darf, denn sie enthalten oft dieselben vertraulichen Daten wie die Aufgabe selbst.

Du musst nicht jeden Trace lesen. Aber wenn ein Ergebnis überrascht, ist er der erste Ort, an dem du nachsiehst.

_Typischer Irrtum:_ Ein Trace zeigt, was der Agent getan hat, nicht, ob es richtig war. Das Prüfen bleibt bei dir.

_Im Alltag:_

> „Der Agent sagt, der Liefertermin ist der 12. März. Woher hat er das?“
>
> „Klapp die Schritte auf. Im Trace steht, welche Datei er gelesen hat. Wenn es die alte Auftragsliste ist, weißt du, wo der Fehler liegt.“

### Evals

Englisch: *Evals*

Evals (kurz für Evaluations) sind systematische Tests für einen [Agenten](README.de.md#agent) oder einen Prompt. Du stellst eine feste Sammlung von Beispielaufgaben zusammen, legst fest, wie eine gute Antwort aussieht, und lässt den Agenten alle Aufgaben durchlaufen. Das Ergebnis ist eine Zahl: Wie viele der 50 Testfälle hat er richtig gelöst? Diesen Durchlauf wiederholst du vor und nach jeder Änderung.

Ohne Evals bleibt Qualitätsprüfung beim Gefühl: „Hab ich dreimal ausprobiert, ging.“ Das reicht wegen des [Nicht-Determinismus](README.de.md#nicht-determinismus) nicht. Dieselbe Aufgabe kann beim vierten Mal anders ausgehen, und drei Versuche sagen wenig darüber, wie der Agent bei 500 echten Anfragen im Monat abschneidet. Ein Testset mit 30 bis 100 typischen Fällen, darunter bewusst schwierige und Grenzfälle, zeigt das deutlich klarer.

Ein Beispiel aus HR: Ein Agent beantwortet Fragen zur Reisekostenrichtlinie. Das Testset enthält 40 echte Fragen aus dem Postfach, mit der jeweils richtigen Antwort aus der Richtlinie. Dazu fünf Fragen, auf die die Richtlinie keine Antwort gibt, bei denen der Agent sagen soll, dass er es nicht weiß, statt zu raten ([Halluzination](README.de.md#halluzination)). Nach jeder Änderung an den Anweisungen oder Wissensquellen läuft das Testset durch. Wird die Trefferquote schlechter, hat die Änderung geschadet, auch wenn sie sich beim Ausprobieren gut angefühlt hat.

Die Bewertung übernimmt entweder ein Mensch, der die Antworten durchsieht, oder ein zweites Modell, das anhand von Kriterien prüft. Letzteres ist schneller, braucht aber Stichproben durch Menschen, damit der Prüfer nicht dieselben Fehler macht wie der Geprüfte. Copilot Studio bietet dafür Agent Evaluations an: Du lädst ein Testset hoch, wählst Bewertungskriterien und bekommst eine Auswertung je Durchlauf. Ähnliche Funktionen gibt es auf den Entwicklerplattformen von OpenAI, Anthropic und Google.

Evals sind der Schritt, an dem viele Pilot-Projekte scheitern oder nicht in den Regelbetrieb kommen. Beim [Iterieren](README.de.md#iterieren) an einem Agenten zeigen sie, ob eine Änderung wirklich eine Verbesserung ist. Das Testset baut idealerweise, wer die Aufgabe kennt: echte Fälle sammeln, richtige Antworten festhalten und das Set pflegen, wenn sich die Richtlinie ändert.

_Typischer Irrtum:_ Evals sind kein einmaliger Abnahmetest. Sie laufen bei jeder Änderung erneut, sonst merkt niemand, wenn der Agent schleichend schlechter wird.

_Im Alltag:_

> „Wir haben die Anweisungen vom Reisekosten-Agenten umgeschrieben. Fühlt sich besser an.“
>
> „Lass das Testset durchlaufen, bevor es live geht. Letztes Mal hat sich eine Änderung auch gut angefühlt, und die Trefferquote ist von 90 auf 70 Prozent gefallen.“

### Compaction

Englisch: *Compaction*

Compaction bedeutet, dass der [Harness](#harness) den bisherigen Verlauf eines Agenten zusammenfasst, wenn das [Kontextfenster](README.de.md#kontextfenster) voll wird. Der [Agent](README.de.md#agent) arbeitet danach mit der Kurzfassung weiter statt mit dem vollständigen Verlauf. Das passiert oft mitten in der Aufgabe und ohne dass du es ausgelöst hast.

Der Grund: Ein Agent läuft länger als ein Chat. Jeder Werkzeugaufruf, jede gelesene Datei und jedes Zwischenergebnis landet im Kontext. Bei einer Aufgabe mit 40 Schritten ist das Fenster irgendwann voll. Statt abzubrechen, lässt der Harness das Modell den Verlauf zusammenfassen: Was war die Aufgabe, was ist erledigt, was ist offen. Die Zusammenfassung ersetzt den alten Verlauf, und es ist wieder Platz. Manche Produkte zeigen das an, etwa Claude mit einem kurzen Hinweis, dass der Verlauf komprimiert wurde. Andere machen es still im Hintergrund.

Bei jeder Zusammenfassung gehen Details verloren. Eine Vorgabe aus deiner zweiten Nachricht, etwa „alle Beträge in Euro ohne Nachkommastellen“, überlebt die Kurzfassung vielleicht nicht. Das Symptom kennst du vom [Kontextverlust](README.de.md#kontextverlust): Der Agent ändert plötzlich das Format, wechselt die Anrede, stellt eine Frage, die längst beantwortet war, oder beginnt einen erledigten Schritt von vorn. Der Unterschied: Beim Kontextverlust im Chat ist das lange Gespräch selbst die Ursache. Bei Compaction entscheidet der Harness, und du siehst den Verlauf noch vollständig, obwohl der Agent nur noch die Kurzfassung kennt.

Was du dagegen tust: Lege wichtige Vorgaben dort ab, wo sie die Zusammenfassung überleben. Das ist eine Datei, die der Agent erneut lesen kann, das [Memory](README.de.md#memory) oder die Anweisungen des Agenten selbst, nicht eine Nachricht im Verlauf. Schneide große Aufgaben in kleinere Läufe, jeder mit frischem Kontext und klarem Ziel. Wenn du merkst, dass ein Lauf lang wird, lass den Agenten den Stand in eine Datei schreiben und starte bewusst neu, statt auf die automatische Zusammenfassung zu warten. Und prüfe nach einem langen Lauf das Ergebnis gezielt auf die Vorgaben vom Anfang.

_Typischer Irrtum:_ Compaction ist kein Fehler, sondern eine Notlösung, damit der Agent überhaupt weiterarbeiten kann. Das Problem ist nicht, dass sie passiert, sondern dass Vorgaben nur im Verlauf standen.

_Im Alltag:_

> „Der Agent hat die ersten zwanzig Rechnungen sauber in Euro gebucht, ab der einundzwanzigsten plötzlich mit Cent-Beträgen und auf Englisch.“
>
> „Da war Compaction im Spiel: Der Verlauf wurde zusammengefasst und die Formatvorgabe ist rausgefallen. Schreib das Format in die Anweisungen des Agenten, nicht in den Chat.“

### Rate Limit

Englisch: *Rate limit*

Ein Rate Limit (Nutzungslimit) ist eine Obergrenze dafür, wie viel du von einem KI-Dienst in einem bestimmten Zeitraum nutzen darfst: Nachrichten pro Tag, [Token](README.de.md#token) pro Minute oder Credits pro Monat. Ist die Grenze erreicht, bekommst du eine Meldung wie „Du hast dein Limit erreicht, versuch es in zwei Stunden wieder“, oder der Dienst schaltet auf ein kleineres Modell um.

Was gezählt wird, unterscheidet sich je nach Produkt. ChatGPT und Claude zählen Nachrichten oder Token in einem Zeitfenster, das sich laufend verschiebt. Microsoft 365 Copilot zeigt im Chat selten Grenzen, rechnet aber Agenten aus Copilot Studio und automatische Aktionen über Credits ab, die das Unternehmen einkauft. Welche Grenzen für dich gelten, hängt von der [Business-Lizenz](README.de.md#business-lizenz) ab, die dein Unternehmen hat. Die Limits von Einzelkonten und Firmenkonten unterscheiden sich oft deutlich.

Mit Agenten wird das Thema wichtiger. Ein [Agent](README.de.md#agent) stellt nicht eine Anfrage, sondern viele: Jeder Schritt seiner Schleife ist ein eigener Aufruf des Modells, und jede gelesene Datei zählt als Eingabe. Eine Aufgabe, die dir wie eine Frage vorkommt, kann im Hintergrund aus 30 oder 50 Anfragen bestehen. Ein [Multi-Agent-System](#multi-agent-system) vervielfacht das noch einmal. Deshalb erreichst du mit Agenten ein Limit, das dir im Chat nie aufgefallen ist, und deshalb dauert ein Agentenlauf Minuten statt Sekunden.

Du merkst ein Rate Limit daran, dass der Agent mitten in der Aufgabe stehen bleibt, eine Fehlermeldung zeigt oder deutlich langsamer wird. Manche Produkte warten automatisch und machen später weiter, andere brechen ab. Prüfe in diesem Fall, was bis dahin erledigt wurde, bevor du den Lauf neu startest, sonst macht der Agent die ersten Schritte doppelt.

Was du tun kannst: Fasse mehrere kleine Fragen in einen Auftrag zusammen, statt den Agenten zehnmal einzeln loszuschicken. Gib ihm die passenden Dateien direkt mit, statt ihn danach suchen zu lassen, denn jede Suche kostet Anfragen. Plane große Läufe nicht kurz vor einem Termin ein. Und wenn dein Team regelmäßig an Grenzen stößt, ist das ein Hinweis für Einkauf oder IT, dass die Lizenz nicht mehr zur Nutzung passt.

_Typischer Irrtum:_ Ein Rate Limit sagt nichts über die Qualität des Modells. Es ist eine Mengenregel des Anbieters, keine Schwäche der KI.

_Im Alltag:_

> „Der Agent ist bei der Auswertung nach der Hälfte stehen geblieben. Gestern ging das noch.“
>
> „Wahrscheinlich das Rate Limit. Der Lauf besteht aus Dutzenden Anfragen, da ist das Kontingent schneller voll als im Chat. Schau, was schon fertig ist, und lass ihn in einer Stunde den Rest machen.“


---

Lizenz: Inhalte [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.de), Code MIT.
