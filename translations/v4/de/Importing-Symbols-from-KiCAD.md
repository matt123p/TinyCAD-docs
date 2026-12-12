---
layout: default
---
# Symbole aus KiCad importieren
{: #import-symbols-from-kicad}

Der Import von Symbolen aus einer KiCAD-Symbolbibliothek ist eine neue Funktion in TinyCAD v4.

## Hintergrund zu KiCad
{: #kicad-background}

[KiCad](https://www.kicad.org/) ist eine beliebte Open-Source-Suite für den Elektronikentwurf. Der Symbol-Editor speichert Schaltplansymbole in Symbolbibliotheksdateien. In aktuellen KiCad-Versionen verwenden diese Symbolbibliotheken normalerweise das moderne, auf S-Ausdrücken basierende `.kicad_sym`-Format.

## Was TinyCAD importieren kann
{: #what-tinycad-can-import}

TinyCAD importiert derzeit Symbole aus:

- `.kicad_sym`-Dateien

Bei der Datei muss es sich um eine KiCad-Symbolbibliotheksdatei mit einem `kicad_symbol_lib` als Wurzelelement handeln. In der Praxis bedeutet das:

- Unterstützt: moderne KiCad-Symbolbibliotheken, gespeichert als `.kicad_sym`
- Nicht unterstützt: veraltete KiCad-`.lib`-Symbolbibliotheken
- Nicht unterstützt: KiCad-Footprints, PCB-Dateien, Projekte, Schaltpläne oder andere Dateien, die keine Symboldateien sind

## Wo sich der Befehl in der Benutzeroberfläche befindet
{: #where-the-command-is-in-the-ui}

Der Importbefehl heißt **KiCad-Symbole importieren (Import KiCad Symbols)**.

Je nachdem, wie Sie TinyCAD verwenden, finden Sie ihn an einer dieser Stellen:

- Desktop-App (Electron): **Datei (File) > Importieren (Import) > KiCad-Symbole... (KiCad Symbols...)**
- Browser-/Dateisystemmodus: im Symbolleistenmenü **Datei (File)** und dann **KiCad-Symbole importieren (Import KiCad Symbols)**

Wählen Sie eine `.kicad_sym`-Bibliothek und alle zugehörigen SPICE-Dateien aus, die sie benötigt. TinyCAD liest die Bibliothek und zeigt den Importdialog für die aktuelle Zeichnung oder den Bibliothekseditor an.

## Zwei Importmodi
{: #two-import-modes}

Der Import verhält sich unterschiedlich, je nachdem, ob Sie einen Entwurf oder eine Bibliothek bearbeiten.

### In einen Entwurf importieren
{: #import-into-a-design}

Verwenden Sie diese Möglichkeit, wenn Sie ein KiCad-Symbol im aktuellen Schaltplan platzieren möchten, ohne es zuvor in einer TinyCAD-Bibliothek zu speichern.

Ablauf:

- TinyCAD öffnet den Dialog **Symbol importieren (Import Symbol)**.
- Sie können eine Symbol aus der ausgewählten `.kicad_sym`-Datei auswählen.
- Wenn Sie auf **Einfügen (Insert)** klicken, fügt TinyCAD das Symbol direkt in die aktuelle Zeichnung ein.
- Das Symbol wird an der aktuellen Mausposition eingefügt.
- Dadurch wird das Symbol **nicht** zu einer Ihrer externen `.tclib`-Bibliotheken hinzugefügt.

Dies ist der schnellste Weg, wenn Sie ein Symbol nur für den aktuellen Entwurf benötigen.

### In eine Bibliothek importieren
{: #import-into-a-library}

Verwenden Sie diese Möglichkeit, wenn Sie importierte KiCad-Symbole als wiederverwendbare TinyCAD-Bibliothekssymbole behalten möchten.

Ablauf:

- Sie müssen zunächst eine TinyCAD-Bibliothek zur Bearbeitung öffnen.
- TinyCAD öffnet den Dialog **KiCad-Symbole importieren (Import KiCad Symbols)**.
- Alle importierten Symbole sind vorausgewählt.
- Sie können Symbole an- oder abwählen oder **Alle auswählen (Select all)** verwenden.
- Wenn Sie auf **Ausgewählte importieren (Import selected)** klicken, werden diese Symbole in die aktuelle TinyCAD-Bibliothek übernommen.
- TinyCAD öffnet automatisch das zuletzt importierte Symbol im Bibliothekseditor.
- Speichern Sie anschließend die Bibliothek wie gewohnt.

Dies ist der richtige Weg, wenn Sie importierte Symbole in mehreren Zeichnungen wiederverwenden möchten.

## Schritt für Schritt: in einen Entwurf importieren
{: #step-by-step-import-into-a-design}

1. Öffnen Sie den Schaltplanentwurf, den Sie bearbeiten möchten.
2. Führen Sie im Menü „Datei“ den Befehl **KiCad-Symbole importieren (Import KiCad Symbols)** aus.
3. Wählen Sie eine KiCad-`.kicad_sym`-Datei aus.
4. Klicken Sie im Dialog **Symbol importieren (Import Symbol)** auf das gewünschte Symbol.
5. Prüfen Sie die kleine Metadatenzeile, die für jedes Symbol angezeigt wird:
   - das Referenzpräfix, z. B. `U?`
   - die Anzahl der Einheiten bei Symbolen mit mehreren Einheiten
6. Klicken Sie auf **Einfügen (Insert)**.
7. Das Symbol wird an der aktuellen Mausposition in die aktuelle Zeichnung eingefügt.
8. Passen Sie bei Bedarf nach dem Import Text, Sichtbarkeit der Pins oder Grafiken an.

## Schritt für Schritt: in eine Bibliothek importieren
{: #step-by-step-import-into-a-library}

1. Öffnen oder erstellen Sie eine TinyCAD-Bibliothek zur Bearbeitung.
2. Wenn Sie die Desktop-App verwenden, können Sie beispielsweise folgendermaßen vorgehen:
   - Öffnen Sie den Bereich **Bibliotheken (Libraries)**.
   - Verwenden Sie **Hinzufügen (Add)**, um eine vorhandene Bibliothek zu laden, oder **Neu (New)**, um eine zu erstellen.
   - Öffnen Sie die Bibliothek im Bearbeitungsmodus.
3. Führen Sie **KiCad-Symbole importieren (Import KiCad Symbols)** aus.
4. Wählen Sie eine KiCad-`.kicad_sym`-Datei aus.
5. Lassen Sie im Dialog **KiCad-Symbole importieren (Import KiCad Symbols)** alle Symbole ausgewählt, oder heben Sie die Auswahl der nicht benötigten Symbole auf.
6. Klicken Sie auf **Ausgewählte importieren (Import selected)**.
7. Prüfen Sie die importierten Symbole im Bibliothekseditor.
8. Speichern Sie die Bibliothek.

## SPICE-Modelle mit Symbolen importieren
{: #import-spice-models-with-symbols}

TinyCAD liest unterstützte SPICE-Modelle, die in einer modernen KiCad-Symbolbibliothek eingebettet sind. Wählen Sie bei separat gespeicherten Modellen die Modelldateien zusammen mit der `.kicad_sym`-Datei im Dateiauswahldialog aus. Fügen Sie auch alle Modelldateien hinzu, auf die `.include` verweist.

Wenn eine SPICE-Definition nicht importiert werden konnte, zeigt der Dialog **SPICE-Modell übersprungen (SPICE model skipped)** zusammen mit dem Grund an. Sie können das Symbolbild und die Eigenschaften trotzdem importieren. Öffnen Sie die Einstellungen **SPICE → Benutzerdefiniert (Custom)** des importierten Symbols, um die Instanzvorlage und den Modelltext unter **Prolog (Prologue)** zu prüfen. TinyCAD verwendet die KiCad-Pinzuweisungen und Parameterüberschreibungen, um die Definition zu erstellen.

Zu den unterstützten Eingaben gehören Symbole mit einer Einheit und gewöhnlichen Modellkarten oder Subschaltungen, ideale Widerstände, Kondensatoren und Induktivitäten sowie Gleichspannungs- oder Gleichstromquellen. Öffnen und speichern Sie eine veraltete KiCad-SPICE-Definition zunächst in einer aktuellen KiCad-Version. Wenn Sie ein anderes Modell benötigen, verwenden Sie die [mitgelieferte Modellauswahl](../Bundled-SPICE-Models/).

## Unterstützte Symbolfunktionen
{: #supported-symbol-features}

TinyCAD importiert derzeit folgende KiCad-Symbolfunktionen:

- Symbolnamen, Referenzpräfixe und Beschreibungen
- Zusätzliche Symboleigenschaften als TinyCAD-Attribute
- Sichtbarer oder ausgeblendeter Zustand gängiger Felder wie Wert und Referenz
- Pins einschließlich Pin-Namen, Pin-Nummern, Pin-Länge, elektrischem Typ und mehreren Pinformen
- Symbole mit mehreren Einheiten
- Abgeleitete Symbole, die KiCads `extends`-Mechanismus verwenden
- De-Morgan-Varianten, die als separates Symbol mit ` (De Morgan)` im Namen importiert werden
- Grundlegende Grafiken in Symbolkörpern:
  - Rechtecke
  - Kreise
  - Polylinien
  - Bögen
  - Bézierkurven
  - Text
- Grundlegende Linienstile und Füllzustände, sofern TinyCAD ein entsprechendes Format unterstützt

## Was nicht funktioniert oder möglicherweise nicht exakt übernommen wird
{: #what-will-not-work-or-may-not-match-exactly}

Der Importer ist hilfreich, aber keine vollständige Konvertierungsengine von KiCad zu TinyCAD. Dies sind die wichtigsten Einschränkungen der aktuellen Implementierung.

### Einschränkungen des Dateiformats
{: #file-format-limits}

- Es werden nur `.kicad_sym`-Dateien akzeptiert.
- Wenn die Datei leer oder fehlerhaft ist oder keine KiCad-Symbolbibliothek enthält, schlägt der Import fehl.

### Einschränkungen bei Grafiken und Layout
{: #graphics-and-layout-limits}

- Es werden nur die oben aufgeführten grafischen Grundelemente importiert.
- KiCad-Symbolinhalte, die nicht zu den unterstützten Grundelementen gehören, werden ignoriert.
- Importierte Bibliothekssymbole werden neu positioniert, sodass sie mit einem Rand auf der TinyCAD-Seite liegen und möglichst am TinyCAD-Raster ausgerichtet sind.
- Einige Geometrien können leicht anders aussehen, da KiCad und TinyCAD unterschiedliche interne Zeichenmodelle verwenden.
- KiCad-Bögen werden durch Kurvenpunkte in TinyCAD angenähert.

### Einschränkungen bei Text und Formatierung
{: #text-and-styling-limits}

- Die Schriftart wird nicht beibehalten; für importierten Text werden die TinyCAD-Schrifteinstellungen verwendet.
- Feine Textlayoutdetails wie die Ausrichtung werden nicht vollständig übernommen.
- Die Textdrehung wird auf das einfachere Ausrichtungsmodell von TinyCAD reduziert, statt jeden beliebigen Winkel beizubehalten.
- Die Pin-Textfarbe wird nicht beibehalten.

### Unterschiede im Symbolverhalten
{: #symbol-behavior-differences}

- Beim Import in einen Entwurf wird das Symbol nur in die aktuelle Zeichnung eingefügt. Es wird kein wiederverwendbarer Eintrag in einer `.tclib`-Bibliothek erstellt oder aktualisiert.
- Beim Import in eine Bibliothek werden wiederverwendbare TinyCAD-Bibliothekseinträge erstellt; Sie müssen die Bibliothek anschließend jedoch speichern.
- Wenn importierte Symbolnamen mit vorhandenen Namen in der Zielbibliothek kollidieren, benennt TinyCAD die neuen Einträge automatisch um, indem eine numerische Endung hinzugefügt wird.
- Enthält ein KiCad-Symbol eine De-Morgan-Variante, importiert TinyCAD diese als separaten Symboleintrag statt als umschaltbare Darstellungsvariante.

## Praktische Hinweise
{: #practical-advice}

- Wenn Sie ein Symbol nur einmal benötigen, importieren Sie es in den Entwurf.
- Wenn Sie das Symbol voraussichtlich wiederverwenden werden, importieren Sie es in eine Bibliothek.
- Beginnen Sie zunächst mit einer kleinen `.kicad_sym`-Bibliothek, damit Sie prüfen können, wie Liniengrafiken, Text und Pinplatzierung in TinyCAD aussehen.
- Prüfen Sie nach dem Import Symbole mit mehreren Einheiten und De-Morgan-Varianten sorgfältig.
- Wenn ein Symbol nicht richtig aussieht, öffnen Sie es im TinyCAD-Bibliothekseditor und korrigieren Sie Textplatzierung, Liniengrafiken oder Attribute manuell.

## Zusammenfassung
{: #summary}

Der KiCad-Import von TinyCAD ist darauf ausgelegt, moderne KiCad-Symbolbibliotheken schnell in TinyCAD zu übernehmen, insbesondere Standardschaltplansymbole aus Pins, Text und einfachen grafischen Grundelementen. Am besten funktioniert er mit `.kicad_sym`-Dateien und ist besonders praktisch, wenn Sie entweder:

- ein Symbol direkt in die aktuelle Zeichnung einfügen möchten oder
- ausgewählte KiCad-Symbole zur Wiederverwendung in eine TinyCAD-Bibliothek übernehmen möchten

Bei allem, was darüber hinausgeht, sollten Sie nach dem Import eine kurze manuelle Nachbearbeitung einplanen.

## Verwandte Seiten
{: #related-pages}

- [Ein Symbol bearbeiten](../Editing-a-Symbol/)
- [Symbolbibliotheken verwenden](../Using-Symbol-Libraries/)
