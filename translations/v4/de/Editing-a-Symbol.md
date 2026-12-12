---
layout: default
---
# Symbol erstellen oder bearbeiten
{: #create-or-edit-a-symbol}

## Funktionsweise von Symbolen in TinyCAD
{: #how-symbols-work-in-tinycad}

Zeichnen Sie den Umriss mit den üblichen Grafikwerkzeugen und fügen Sie **Pins** an den Stellen hinzu, an denen Drähte angeschlossen werden sollen. Ein Draht- oder Versorgungselement, das innerhalb eines Symbols als Grafik verwendet wird, hat keine elektrische Funktion. Ein Symbol kann kein weiteres Symbol enthalten.

Speichern Sie die Definition zur Wiederverwendung in einer **.tclib**-Bibliothek. Um einen Wert in einer einzelnen Zeichnung zu ändern, [bearbeiten Sie die platzierte Komponente](../Component-properties/).

<aside class="manual-ai-callout" markdown="1">

**KI-Assistent · TinyCAD Desktop**

**Komponentensymbol generieren**

Fügen Sie das Datenblatt an und geben Sie das genaue Gehäuse an. Bitten Sie den Assistenten, das Symbol zu zeichnen und seine Pins zu beschriften. Prüfen Sie anschließend die Pinbelegung, bevor Sie es verdrahten.

[KI-Assistenten verbinden](../AI-Setup/)
[Symbol aus einem Datenblatt erstellen](../AI-Tasks/#create-a-symbol-from-a-datasheet)

</aside>

## Bevor Sie beginnen
{: #before-you-start}

Auf dieser Seite wird vorausgesetzt, dass Sie bereits eine Bibliothek zur Bearbeitung geöffnet haben. Die Schritte zum
Öffnen oder Erstellen einer Bibliothek hängen davon ab, ob Sie TinyCAD Web oder
die Desktop-Anwendung verwenden. Beginnen Sie daher mit [Benutzerdefinierte Symbolbibliotheken](../Custom-symbol-libraries/).

Wenn Sie Symbole durchsuchen und platzieren statt bearbeiten möchten, lesen Sie [Symbolbibliotheken verwenden](../Using-Symbol-Libraries/).

## Symbol öffnen oder erstellen
{: #open-or-create-the-symbol}

1. Öffnen Sie die Bibliothek.
2. Um ein vorhandenes Symbol zu bearbeiten, klicken Sie in der Symbol-Liste der Bibliothek darauf.
3. Um ein neues Symbol zu erstellen, klicken Sie in der Symbol-Liste auf die Schaltfläche `+`.
4. Das ausgewählte oder neue Symbol wird auf die Editor-Leinwand geladen.

Anschließend können Sie die Grafiken, Pins und Symbolattribute ändern.

{% include video-player.html
	src="/v4/Images/video/Video 12.mp4"
	width=1532
	height=978
	caption="Videoanleitung zum Bearbeiten einer Bibliothek."
%}

## Symbolkontur zeichnen (Grafiken)
{: #drawing-the-symbol-shape-graphics}

Verwenden Sie die standardmäßigen Zeichenwerkzeuge, um die Symbolkontur zu erstellen:

- Linien/Polylinien für Gehäusekanten,
- Rechtecke/Ellipsen/Bögen für gängige Gehäusekonturen,
- Text für optionale interne Beschriftungen.

Achten Sie darauf, dass das Symbol bei normaler Schaltplanvergrößerung gut lesbar ist. Einfache Formen sind meist besser geeignet
als aufwendig dekorative Grafiken.

## Pins hinzufügen
{: #adding-pins}

[Pins hinzufügen und ihre elektrischen Typen festlegen](../Symbol-pins/). Wenn Sie beispielsweise anhand eines Datenblatts einen zweipoligen Steckverbinder erstellen, zeichnen Sie seine Kontur, fügen Sie zwei passive Pins am Raster hinzu und stimmen Sie ihre Nummern mit der Steckverbinderzeichnung ab. Beschriften Sie Pin 1 deutlich, damit die Ausrichtung nach dem Platzieren überprüft werden kann.

## Mehrteilige Symbole (Einheiten pro Gehäuse)
{: #multi-part-symbols-parts-per-package}

Wenn sich mehrere Gatter oder Verstärker ein Gehäuse teilen, [definieren Sie die Einheiten und prüfen Sie deren Nummerierung](../Multi-part-symbols/).

## Symbolattribute und Eigenschaften
{: #symbol-attributes-and-properties}

Sie können die Attribute des Symbols im Bereich **Symbol** im **unteren Bereich** bearbeiten.

Legen Sie zusätzlich zu Grafiken und Pins die Symbolattribute sorgfältig fest:

- Primärer Symbolname (und gegebenenfalls Aliase),
- Standardformat für **Ref** (zum Beispiel `U?`, `R?`, `C?`),
- Standardwert für **Name/Wert**,
- Zusätzliche Attribute/Parameter (zum Beispiel Gehäuse/Fußabdruck, Simulations-	modellfelder oder projektspezifische Metadaten).

## SPICE-Modell festlegen
{: #set-a-spice-model}

Wählen Sie das Symbol in einer bearbeitbaren Bibliothek aus und öffnen Sie die Registerkarte **SPICE**. Wählen Sie **Gebündelt (Bundled) → SPICE-Modell suchen… (Find SPICE model…)**, um ein Modell zu verknüpfen und dessen Pinzuordnung zu überprüfen, oder **Benutzerdefiniert (Custom)**, um die Instanzvorlage und den Modelltext zu bearbeiten. Speichern Sie die Bibliothek, damit die Vorgabe für zukünftige Platzierungen übernommen wird. Siehe [Gebündelte SPICE-Modelle](../Bundled-SPICE-Models/#set-a-library-default-or-edit-a-custom-copy) zu Auswahlfenster, Modellauswahl und benutzerdefinierten Kopien.

## Speichern, duplizieren, umbenennen, löschen
{: #save-duplicate-rename-delete}

Gängige Aktionen zur Symbolverwaltung beim Bearbeiten einer Bibliothek:

- **Speichern/Aktualisieren (Save/update)** des aktuellen Symbols, um Änderungen zu übernehmen.
- **Duplizieren (Duplicate)**, um Varianten zu erstellen (empfohlen, statt ein Basissymbol
	verändernd zu bearbeiten).
- **Umbenennen (Rename)** zur Vereinheitlichung der Benennung.
- **Löschen (Delete)** veralteter Symbole (bei versehentlichem Löschen rückgängig machen).

Verwenden Sie Duplikate für Varianten mit unterschiedlichen Gehäusen/Werten, die dieselben Grafiken, aber andere
Vorgaben haben.

## Prüfliste vor der Veröffentlichung eines Symbols
{: #validation-checklist-before-publishing-a-symbol}

Prüfen Sie vor der breiten Verwendung eines Symbols Folgendes:

1. Die Pins liegen auf dem Raster und lassen sich einfach verdrahten.
2. Die Pinnummern sind vollständig und pro Einheit eindeutig.
3. Die elektrischen Typen sind für alle Pins korrekt festgelegt.
4. Das Verhalten von Versorgungs-/verborgenen Pins ist beabsichtigt.
5. Die Konfiguration mehrteiliger Symbole (falls vorhanden) ist korrekt.
6. Namens- und Referenzvorgaben sind sinnvoll.
7. Das Symbol ist bei normaler Zeichnungsvergrößerung gut lesbar.

Platzieren Sie das Symbol in einem Testschaltplan. Führen Sie in Desktop die [Prüfung der Entwurfsregeln (Design Rules Check)](../Design-Rules-Check/) aus.

## Tipps zur Fehlerbehebung
{: #troubleshooting-tips}

- **Drähte werden nicht mit dem Symbol verbunden:** Überprüfen Sie die Position der Pin-Endpunkte und die
	Ausrichtung am Raster.
- **Unerwartete DRC-Fehler:** Überprüfen Sie den elektrischen Typ jedes Pins.
- **Falsches Verhalten bei mehrteiligen Symbolen:** Überprüfen Sie die Einheiten-Auswahl und Pinnummerierung
	für jede Einheit erneut.
- **Versorgung wird nicht automatisch verbunden:** Prüfen Sie, ob die Namen der Versorgungspins mit den vorgesehenen
	Netznamen übereinstimmen.

## Verwandte Seiten
{: #related-pages}

- [Benutzerdefinierte Symbolbibliotheken](../Custom-symbol-libraries/)
- [Symbolbibliotheken verwenden](../Using-Symbol-Libraries/)
- [Symbole](../Symbols/)
- [Prüfung der Entwurfsregeln](../Design-Rules-Check/)

[Eine Testkopie platzieren](../Symbols/) in einer neuen Zeichnung. Vergleichen Sie die Pins in der [Netzlistenansicht](../Netlist-Editor/) mit dem Datenblatt, bevor Sie die Bibliothek weitergeben.
