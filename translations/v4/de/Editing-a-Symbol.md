---
layout: default
---
# Ein Symbol bearbeiten
{: #editing-a-symbol}

<aside class="manual-ai-callout" markdown="1">

[Mit AI ein Symbol beginnen](../AI-Assistant/#create-a-symbol-from-a-datasheet)

Bitten Sie den TinyCAD-Assistenten, ein bearbeitbares Symbol für Ihr Bauteil und Gehäuse zu erstellen. Fügen Sie ein Datenblatt bei oder bitten Sie ihn, über eine webfähige ChatGPT-Verbindung eines zu finden. Verfeinern Sie anschließend das Symbol mit den Werkzeugen auf dieser Seite.

</aside>

## So funktionieren Symbole in TinyCAD
{: #how-symbols-work-in-tinycad}

Symbole werden aus den normalen Objekten der Werkzeugleiste erstellt. Sie können
alle diese Objekte enthalten, außer anderen Symbolen.

Enthält ein Symbol Objekte mit Sonderfunktionen (z. B. ein Versorgungselement
oder eine Leitung), werden diese Objekte wie Anmerkungen behandelt.

Ihre Sonderfunktionen gehen bei der Verwendung in einem Symbol verloren. Nur **Pins** definieren
elektrische Verbindungspunkte.

Zusammenfassung:
- Ein Symbol ist eine wiederverwendbare Grafik mit Attributen.
- Die elektrische Verbindung wird durch **Pins** definiert.
- Symbole werden in **Bibliotheken** gespeichert (`.tclib`)

## Bevor Sie beginnen
{: #before-you-start}

Auf dieser Seite wird vorausgesetzt, dass Sie bereits eine Bibliothek zur Bearbeitung geöffnet haben. Die Schritte zum
Öffnen oder Erstellen einer Bibliothek hängen davon ab, ob Sie TinyCAD Web oder
die Desktopanwendung verwenden. Beginnen Sie daher mit [Benutzerdefinierte Symbolbibliotheken](../Custom-symbol-libraries/).

Wenn Sie Symbole durchsuchen und platzieren möchten, statt sie zu bearbeiten, lesen Sie [Symbolbibliotheken verwenden](../Using-Symbol-Libraries/).

## Symbol öffnen oder erstellen
{: #open-or-create-the-symbol}

1. Öffnen Sie die Bibliothek.
2. Um ein vorhandenes Symbol zu bearbeiten, klicken Sie in der Symbolliste der Bibliothek darauf.
3. Um ein neues Symbol zu erstellen, klicken Sie in der Symbolliste auf die Schaltfläche `+`.
4. Das ausgewählte oder neue Symbol wird auf die Editor-Arbeitsfläche geladen.

Anschließend können Sie die Grafiken, Pins und Symbolattribute ändern.

{% include video-player.html
	src="/v4/Images/video/Video 12.mp4"
	width=1532
	height=978
	caption="Videoanleitung zum Bearbeiten einer Bibliothek."
%}


## Symbolumriss zeichnen (Grafiken)
{: #drawing-the-symbol-shape-graphics}

Verwenden Sie die üblichen Zeichenwerkzeuge, um den Symbolumriss zu erstellen:

- Linien/Polylinien für Gehäusekanten,
- Rechtecke/Ellipsen/Bögen für gängige Gehäuseumrisse,
- Text für optionale interne Beschriftungen.

Achten Sie darauf, dass das Symbol bei normaler Zoomstufe im Schaltplan gut lesbar ist. Einfache Formen sind meist
besser als stark dekorative Grafiken.

## Pins hinzufügen
{: #adding-pins}

Pins sind der einzige elektrisch aktive Teil eines Symbols.

Legen Sie für jeden Pin Folgendes fest:

- **Pinnummer** (erforderlich und innerhalb eines Bauteils eindeutig),
- **Pinname** (optional, aber dringend empfohlen),
- **Elektrischer Typ** (für eine genaue DRC erforderlich),
- **Pin-Stil/-Form** (visueller Stil),
- **Sichtbarkeit** des Pinname-/Pinnummer-Texts nach Bedarf.

Platzieren Sie Pins sorgfältig am Raster, damit sich Leitungen im Schaltplan einfach anschließen lassen.

{% include video-player.html
	src="/v4/Images/video/Video 13.mp4"
	width=1532
	height=978
	caption="Videoanleitung zum Hinzufügen von Pins."
%}


## Pin-Bereich
{: #pin-panel}

Sie können Pins im Bereich **Pin** im **unteren Bedienfeld** bearbeiten.

Änderungen im Pin-Bereich werden **sofort übernommen**: Jede Feldänderung löst unmittelbar
eine Pin-Aktualisierung aus (kein separater Schritt mit OK/Übernehmen).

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
	- Dropdown-Menü für die Form (`which`)
	- Dropdown-Menü für den elektrischen Typ (`elec`)
	- Numerisches Feld für die Länge (`length`, UI-Bereich 5..50)

Hinweise:

- Die Form bestimmt das Erscheinungsbild des Symbols und einige besondere visuelle Eigenschaften.
- Die Form `Cross` und der elektrische Typ `Not Connected` zeichnen beide eine Kreuzmarkierung.
- Die Formen `Power` und `Hidden` werden mit der Farbe für ausgeblendete Pins dargestellt.

## Elektrische Pin-Typen und DRC-Verhalten
{: #pin-electrical-types-and-drc-behavior}

Die Auswahl des richtigen elektrischen Typs ist entscheidend. DRC verwendet diese Typen, um
Verbindungsfehler zu erkennen.

Aktuelle Werte im TinyCAD-v4-Quellcode (`elec`):

- `0` Eingang
- `1` Ausgang
- `2` Tri-State
- `3` Open Collector
- `4` Passiv
- `5` Eingang/Ausgang
- `6` Nicht verbunden
- `7` Frei
- `8` Nicht angegeben
- `9` Versorgungseingang
- `10` Versorgungsausgang
- `11` Open Emitter

Allgemeine Hinweise:

- Kennzeichnen Sie tatsächlich getriebene Signale als **Ausgang**.
- Kennzeichnen Sie Signale, die ausschließlich empfangen, als **Eingang**.
- Verwenden Sie **Versorgungseingang/Versorgungsausgang**, wenn die Versorgungstreiber-Semantik für DRC relevant ist.
- Verwenden Sie **Nicht verbunden** nur für Pins, die absichtlich als nicht verbunden gekennzeichnet sind.
- Verwenden Sie **Frei**/**Nicht angegeben** umsichtig und konsistent innerhalb einer Bibliothek.

Praktische Auswirkungen auf DRC:

- Falsche Pin-Typen können zu falschen DRC-Fehlern führen (oder echte Fehler verbergen).
- Namen von Versorgungspins müssen den vorgesehenen Versorgungsnamen entsprechen, damit das automatische Verhalten funktioniert.

## Versorgungs- und ausgeblendete Pins
{: #power-and-hidden-pins}

Versorgungs- und ausgeblendete Pins werden beim Bearbeiten des Symbols angezeigt, sind aber normalerweise
in einer Zeichnung ausgeblendet, wenn das Symbol dort platziert ist.

Insbesondere für **Versorgungspins** gilt:

- Der Pinname dient als Name des Versorgungsnetzes.
- Stimmen die Versorgungsnamen überein, wird automatisch eine Verbindung hergestellt.
- In der Ansicht des platzierten Symbols werden normalerweise keine Leitungen direkt zu diesen ausgeblendeten Versorgungspins gezeichnet.

Für **ausgeblendete Pins** gilt:

- Sie sind weiterhin elektrisch aktiv.
- Verwenden Sie sie, wenn Sie die Pinform und Pinbeschriftungen selbst zeichnen möchten.

## Mehrteilige Symbole (Bauteileinheiten pro Gehäuse)
{: #multi-part-symbols-parts-per-package}

TinyCAD unterstützt Bauteile mit mehreren logischen Einheiten in einem Gehäuse (zum
Beispiel Vierfachgatter).

Es gibt zwei Arten mehrteiliger Symbole:

1. **Homogene** mehrteilige Symbole:
	 - Die Teile haben denselben Umriss.
	 - Sie unterscheiden sich normalerweise nur durch die Pinnummern.
2. **Heterogene** mehrteilige Symbole:
	 - Die Teile können unterschiedliche Umrisse haben.
	 - Die Teile können auch unterschiedliche Pinbelegungen/Funktionen haben.

Verwenden Sie homogene Symbole, wenn die Teile austauschbar sind; verwenden Sie heterogene Symbole, wenn jedes Teil
eine eigene Funktion hat.

### Arbeitsablauf für mehrteilige Symbole
{: #multi-part-workflow}

1. Entscheiden Sie zuerst, ob das Symbol homogen oder heterogen sein soll.
2. Legen Sie die Anzahl der Teile pro Gehäuse fest.

Für homogene Teile:
- Das erste Teil definiert die Form des Symbols und die Anordnung der Pins.

Für heterogene Teile:
- Sie können für jedes Teil eine andere Form zeichnen.

## Symbolattribute und -eigenschaften
{: #symbol-attributes-and-properties}

Sie können die Attribute des Symbols im Bereich **Symbol** im **unteren Bedienfeld** bearbeiten.

Legen Sie zusätzlich zu Grafiken und Pins die Symbolattribute sorgfältig fest:

- Primärer Symbolname (und gegebenenfalls Aliase),
- Standardformat für **Ref** (zum Beispiel `U?`, `R?`, `C?`),
- Standardwert für **Name/Wert**,
- Zusätzliche Attribute/Parameter (z. B. Gehäuse/Footprint, Felder für
	Simulationsmodelle oder projektspezifische Metadaten).

## SPICE-Modell festlegen
{: #set-a-spice-model}

Wählen Sie das Symbol in einer bearbeitbaren Bibliothek aus und öffnen Sie die Registerkarte **SPICE**. Wählen Sie **Gebündelt → SPICE-Modell suchen… (Bundled → Find SPICE model…)**, um ein Modell zu verknüpfen und dessen Pinzuordnung zu überprüfen, oder **Benutzerdefiniert (Custom)**, um die Instanzvorlage und den Modelltext zu bearbeiten. Speichern Sie die Bibliothek, damit der Standardwert für zukünftige Platzierungen übernommen wird. Siehe [Gebündelte SPICE-Modelle](../Bundled-SPICE-Models/#set-a-library-default-or-edit-a-custom-copy) für die Auswahl, Modellauswahl und benutzerdefinierten Kopien.

## Speichern, duplizieren, umbenennen, löschen
{: #save-duplicate-rename-delete}

Übliche Aktionen zur Symbolverwaltung beim Bearbeiten einer Bibliothek:

- **Speichern/Aktualisieren (Save/update)** des aktuellen Symbols, um Änderungen zu übernehmen.
- **Duplizieren (Duplicate)**, um Varianten zu erstellen (empfohlen, statt ein Basissymbol
	direkt zu verändern).
- **Umbenennen (Rename)**, wenn Sie die Benennung vereinheitlichen.
- Veraltete Symbole **löschen (Delete)** (machen Sie den Vorgang rückgängig, falls Sie versehentlich ein Symbol gelöscht haben).

Verwenden Sie Duplikate für Gehäuse-/Wertvarianten, die dieselben Grafiken, aber andere
Standardwerte haben.

## Prüfliste vor der Veröffentlichung eines Symbols
{: #validation-checklist-before-publishing-a-symbol}

Prüfen Sie vor der breiten Verwendung eines Symbols Folgendes:

1. Die Pins liegen am Raster und lassen sich einfach verdrahten.
2. Die Pinnummern sind vollständig und innerhalb jedes Teils eindeutig.
3. Die elektrischen Typen aller Pins sind korrekt festgelegt.
4. Das Verhalten der Versorgungs-/ausgeblendeten Pins ist beabsichtigt.
5. Die Einrichtung mehrteiliger Symbole ist (falls vorhanden) korrekt.
6. Standardwerte für Name/Referenz sind sinnvoll.
7. Das Symbol ist bei normaler Zoomstufe in der Zeichnung gut lesbar.

Platzieren Sie das Symbol anschließend in einem Testschaltplan und führen Sie DRC aus.

## Tipps zur Fehlerbehebung
{: #troubleshooting-tips}

- **Leitungen werden nicht mit dem Symbol verbunden:** Prüfen Sie die Platzierung der Pin-Endpunkte und die
	Ausrichtung am Raster.
- **Unerwartete DRC-Fehler:** Überprüfen Sie den elektrischen Typ jedes Pins.
- **Falsches Verhalten von Teilen in mehrteiligen Symbolen:** Überprüfen Sie erneut die Teilauswahl und die Pinnummerierung
	jedes Teils.
- **Versorgung wird nicht automatisch verbunden:** Prüfen Sie, ob die Namen der Versorgungspins den vorgesehenen Netznamen entsprechen.

## Verwandte Seiten
{: #related-pages}

- [Benutzerdefinierte Symbolbibliotheken](../Custom-symbol-libraries/)
- [Symbolbibliotheken verwenden](../Using-Symbol-Libraries/)
- [Symbole](../Symbols/)
- [Design Rules Check](../Design-Rules-Check/)

- Zurück zu [Symbole und Bibliotheken](../Symbols-and-Libraries/)
- Zurück zu [Inhaltsverzeichnis v4](../CONTENTS/)
