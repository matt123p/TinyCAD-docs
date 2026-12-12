---
layout: default
---
# Pins und elektrische Eigenschaften festlegen
{: #define-pins-and-electrical-properties}

[Öffnen Sie das Bibliothekssymbol](../Editing-a-Symbol/#open-or-create-the-symbol) und legen Sie die Gehäusezeichnung aus dem Datenblatt neben den Editor. Prüfen Sie, ob sie die Ansicht von oben oder von unten zeigt.

## Pins hinzufügen
{: #adding-pins}

Pins sind der einzige elektrisch aktive Teil eines Symbols.

Legen Sie für jeden Pin Folgendes fest:

- **Pinnummer** (erforderlich und innerhalb eines Bauteils eindeutig),
- **Pinname** (optional, aber sehr empfehlenswert),
- **Elektrischer Typ** (für eine genaue DRC erforderlich),
- **Pin-Stil/-Form** (visueller Stil),
- **Sichtbarkeit** des Pinname-/Pinnummerntexts nach Bedarf.

Platzieren Sie Pins sorgfältig am Raster, damit die Verdrahtung im Schaltplan unkompliziert ist.

{% include video-player.html
	src="/v4/Images/video/Video 13.mp4"
	width=1532
	height=978
	caption="Videoanleitung zum Hinzufügen von Pins."
%}

## Pin-Bereich
{: #pin-panel}

Öffnen Sie im Bibliothekseditor **Pins**. Ordnen Sie die Nummer neben jedem Anschlusspunkt der Gehäusezeichnung zu. In diesem DB9-Beispiel ist Pin 1 der Anschluss oben links und sein elektrischer Typ ist **Passiv**.

![DB9-Steckverbinder mit Pin 1 oben links sowie seiner Nummer und dem Typ Passiv in der Pins-Tabelle](/v4/Images/tasks/db-pin.png)

Sie können Pins im Bereich **Pin** im Bereich **unteres Bedienfeld** bearbeiten.

Die Änderungen im Pin-Bereich werden **sofort übernommen**: Jede Feldänderung löst unmittelbar eine Pin-Aktualisierung aus (kein separater Schritt mit OK/Übernehmen).

Abschnitte des Pin-Bereichs:

1. **Name**
	- Kontrollkästchen „Anzeigen“ (`show_name`)
	- Texteingabefeld für den Namen (`name`)
	- Kontrollkästchen „Auf Pin zentrieren“ (`centre_name`)
2. **Nummer**
	- Kontrollkästchen „Anzeigen“ (`show_number`)
	- Texteingabefeld für die Nummer (`number`)
	- Numerisches Feld für den Versatz (`number_pos`)
3. **Typ**
	- Dropdown-Menü „Form“ (`which`)
	- Dropdown-Menü „Elektrisch“ (`elec`)
	- Numerisches Feld für die Länge (`length`, UI-Bereich 5..50)

Hinweise:

- Die Form bestimmt das Aussehen des Symbols und einige besondere visuelle Verhaltensweisen.
- Die Form `Cross` und der elektrische Typ `Not Connected` zeichnen beide ein Kreuz als Markierung.
- Die Formstile `Power` und `Hidden` werden mit der Farbgebung für ausgeblendete Pins dargestellt.

## Elektrische Pin-Typen und DRC-Verhalten
{: #pin-electrical-types-and-drc-behavior}

Die Auswahl des richtigen elektrischen Typs ist entscheidend. DRC verwendet diese Typen, um Verdrahtungsfehler zu erkennen.

Aktuelle Werte im TinyCAD-v4-Quellcode (`elec`):

- `0` Eingang
- `1` Ausgang
- `2` Tri-State
- `3` Open Collector
- `4` Passiv
- `5` Ein-/Ausgang
- `6` Nicht verbunden
- `7` Frei
- `8` Nicht angegeben
- `9` Spannungseingang
- `10` Spannungsausgang
- `11` Open Emitter

Allgemeine Hinweise:

- Kennzeichnen Sie tatsächlich getriebene Signale als **Ausgang**.
- Kennzeichnen Sie ausschließlich empfangende Signale als **Eingang**.
- Verwenden Sie **Spannungseingang/Spannungsausgang**, wenn die Versorgungstreiber-Semantik für DRC relevant ist.
- Verwenden Sie **Nicht verbunden** nur für Pins, die absichtlich als nicht verbunden definiert sind.
- Verwenden Sie **Frei**/**Nicht angegeben** mit Bedacht und einheitlich innerhalb einer Bibliothek.

Praktische Auswirkungen auf DRC:

- Eine falsche Typisierung von Pins kann zu falschen DRC-Fehlern führen (oder echte Fehler verbergen).
- Die Namen von Versorgungspins müssen den vorgesehenen Versorgungsnamen entsprechen, damit das automatische Verhalten funktioniert.

## Versorgungs- und ausgeblendete Pins
{: #power-and-hidden-pins}

Versorgungs- und ausgeblendete Pins werden beim Bearbeiten des Symbols angezeigt, sind jedoch normalerweise ausgeblendet, wenn das Symbol in einer Zeichnung platziert wird.

Speziell für **Versorgungspins** gilt:

- Der Pinname dient als Name des Versorgungsnetzes.
- Bei übereinstimmenden Versorgungsnamen wird automatisch eine Verbindung hergestellt.
- Im platzierten Symbol werden normalerweise keine Drähte direkt zu diesen ausgeblendeten Versorgungspins gezeichnet.

Für **ausgeblendete Pins** gilt:

- Sie bleiben elektrisch aktiv.
- Verwenden Sie sie, wenn Sie die Pinform und Pinbeschriftungen selbst zeichnen möchten.

Platzieren Sie eine Testkopie und verdrahten Sie jeden sichtbaren Pin. [Prüfen Sie die Pinnummern in der Netzlistenansicht](../Netlist-Editor/), einschließlich der Versorgungen. Kehren Sie zur [Validierungscheckliste zurück](../Editing-a-Symbol/#validation-checklist-before-publishing-a-symbol).
