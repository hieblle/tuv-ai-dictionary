---
description: Kanäle, über die Nutzer einen veröffentlichten Copilot-Studio-Agenten erreichen, etwa Teams, Copilot oder eine Website
english: Channels
aliases: [Kanäle, Publish, Veröffentlichen, Teams and Microsoft Copilot channel, Availability options, Demo website, Custom website]
---

Channels (Kanäle) sind die Orte, an denen Nutzer mit einem Agenten aus [Copilot Studio](./Copilot Studio.md) sprechen. Solange du nur im Test Panel arbeitest, sieht niemand den Agenten. Erst „Publish“ rechts oben macht den aktuellen Stand live. Vor dem ersten Veröffentlichen kannst du keinen Kanal verbinden, und nach jeder Änderung musst du erneut veröffentlichen, sonst läuft draußen die alte Version weiter.

Der wichtigste Kanal im Unternehmen heißt „Teams and Microsoft Copilot“. Du wählst ihn auf der Seite Channels, lässt „Make agent available in Microsoft Copilot“ angehakt und wählst „Add channel“. Der Agent funktioniert dann als App in Teams und in [Microsoft Copilot](./Microsoft Copilot.md), wo Nutzer ihn mit @ ansprechen. Voraussetzung sind die [Authentication](./Authentication.md) mit Microsoft und das [Sharing](./Sharing.md) mit den Personen oder Gruppen, die ihn nutzen sollen.

Unter „Availability options“ entscheidest du, wie andere den Agenten finden. „Copy link“ gibt dir einen Installationslink für eine Pilotgruppe. „Show to my teammates and shared users“ zeigt ihn allen, mit denen du ihn geteilt hast, im Agent Store unter „Shared with you“. „Show to everyone in my org“ reicht ihn zur Genehmigung beim Admin ein. Danach erscheint er in Teams unter „Built for your org“ und im Agent Store unter „Built by your org“, und Admins können ihn vorinstallieren und anheften.

Weitere Kanäle: die Demo-Website, eine von Microsoft gehostete Seite für Rückmeldungen von Kolleginnen und Kollegen, nicht für den Produktivbetrieb gedacht. Die Custom Website, bei der ein Code-Schnipsel den Agenten in eure eigene Website oder ins Intranet einbettet. Der SharePoint-Kanal, der den Agenten auf eine Site bringt. Dazu WhatsApp, mobile Apps und weitere Messaging-Kanäle. Welche Kanäle erlaubt sind, steuern Admins. Ein gesperrter Kanal ist ausgegraut, und das Info-Symbol daneben nennt den Grund.

Der Kanal beeinflusst auch die Kosten. In Teams und Microsoft Copilot ist die Nutzung durch Kolleginnen und Kollegen mit Microsoft 365 Copilot-Lizenz in der Regel durch die Lizenz abgedeckt. Auf einer Website wird die Nutzung in [Copilot Credits](./Copilot Credits.md) abgerechnet, egal welche Lizenz jemand hat.

Zwei Stolperfallen: Verbundene Kanäle wandern nicht mit, wenn du den Agenten zwischen [Environments](./Environments und Solutions.md) verschiebst. Du verbindest sie in der Zielumgebung neu. Und derselbe Agent aus Entwicklung und Produktion trägt in Teams denselben Namen. Ein Namenszusatz pro Umgebung, Stand Dezember 2026 in der Vorschau, verhindert Verwechslungen.

_Typischer Irrtum:_ Veröffentlichen heißt nicht, dass alle im Unternehmen den Agenten sehen. Wer ihn nutzen darf, entscheidet das Sharing. Der Kanal legt nur fest, wo.

_Im Alltag:_

> „Ich habe den Agenten veröffentlicht, aber im Team findet ihn niemand in Teams.“
>
> „Hast du den Kanal ‚Teams and Microsoft Copilot‘ hinzugefügt und den Agenten mit der Abteilung geteilt? Dann schick ihnen den Link aus den ‚Availability options‘. Für das ganze Unternehmen braucht es die Genehmigung vom Admin.“
