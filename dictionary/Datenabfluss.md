---
description: Vertrauliche Daten gelangen über KI-Werkzeuge zu einem Anbieter, ins Training oder zu den falschen Personen
english: Data leakage
aliases: [Data Leakage, Datenleck, Oversharing]
---

Datenabfluss bedeutet, dass vertrauliche Informationen über ein KI-Werkzeug an Stellen gelangen, an die sie nicht gehören. Das kann ein Anbieter sein, der Trainingsdatensatz eines Modells oder die Antwort, die eine andere Person bekommt.

Der häufigste Weg ist das falsche Werkzeug. Du kopierst einen Kundenvertrag, einen Prüfbericht oder eine Kalkulation in eine private KI-App, um eine Zusammenfassung zu bekommen. Viele kennen solche Assistenten aus der privaten Nutzung. Bei privaten Konten darf der Anbieter Eingaben in der Regel zur Verbesserung seiner Modelle verwenden, und deine Organisation hat keinen Vertrag mit ihm. Die Daten liegen dann auf fremden Servern, außerhalb eurer Kontrolle. Eine [Business-Lizenz](./Business-Lizenz.md) verpflichtet den Anbieter vertraglich, Eingaben nicht fürs [Training](./Training.md) zu nutzen. Für Microsoft Copilot in deinem Firmenkonto gibt Microsoft diese Zusage unter dem Namen Enterprise Data Protection. Deshalb sind nur freigegebene Werkzeuge erlaubt, auch wenn ein privates gleich aussieht.

Der zweite Weg sind zu weite Berechtigungen. Copilot zeigt dir alles, worauf dein Konto Zugriff hat. Wenn eine Gehaltsliste seit Jahren auf einer offenen SharePoint-Site liegt, hat sie früher niemand gefunden. Jetzt findet Copilot sie auf die Frage „Was verdient die Abteilungsleitung?“. Die Daten sind nicht neu geflossen, aber die Lücke wird sichtbar. Microsoft nennt das Oversharing.

Der dritte Weg sind Agenten und [Connectoren](./Connector.md). Eine Datei, die du einem Agenten in Copilot Studio als Wissen hochlädst, wird dort als Kopie gespeichert. Ein Agent mit Event Trigger arbeitet mit den Anmeldedaten der Person, die ihn gebaut hat. Seine Nutzer kommen so unter Umständen an Inhalte, die sie selbst nicht öffnen könnten. Teile Agenten deshalb nur mit denen, die sie brauchen, und frag die IT, bevor Kundendokumente unter einer Vertraulichkeitsvereinbarung in einen Agenten wandern.

Einen Abfluss merkst du meist gar nicht, das ist das Problem. Hinweise sind Antworten, die Interna enthalten, die du nie eingegeben hast, oder Kollegen, die über Copilot Dokumente sehen, die nicht für sie gedacht waren. Was du dann tust: An IT oder Datenschutz melden, den Zugriff korrigieren lassen und bei [personenbezogenen Daten](./Personenbezogene Daten.md) die Meldefristen der DSGVO prüfen lassen. Bei Unsicherheit hilft der Blick in die [KI-Richtlinie](./KI-Richtlinie.md).

_Typischer Irrtum:_ „Ich habe den Namen weggelassen, also ist es anonym.“ Ein Vertrag mit Lieferumfang, Preis und Laufzeit lässt sich oft trotzdem zuordnen.

_Im Alltag:_

> „Ich schmeiß das Angebot vom Lieferanten kurz in den Gratis-Chatbot auf meinem Handy, damit ich die Zahlungsbedingungen verstehe.“
>
> „Mach das in Copilot mit deinem Firmenkonto. In einer privaten App kann das ein Datenabfluss sein, und das Angebot ist vertraulich.“
