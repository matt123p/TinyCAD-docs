---
layout: default
---

# Symbole
{: #symbols}

Symbole sind die grundlegenden Bausteine eines TinyCAD-Schaltplans. Sie platzieren Symbole aus Bibliotheken, legen ihre Attribute fest und verbinden anschließend ihre Pins, um einen elektrisch gültigen Entwurf zu erstellen.

Die Bibliotheksauswahl links bietet drei Quellen: **Standard** für mitgelieferte Bibliotheken, **Online** für die Suche auf TinyCAD.net und **Meine Bibliotheken** für Ihre eigenen Bibliotheksdateien.

Der [KI-Assistent](../AI-Assistant/) kann ebenfalls ein Symbol anhand eines Datenblatts finden oder erstellen und es direkt in der Zeichnung platzieren. Öffnen Sie eine benutzerdefinierte Bibliothek zur Bearbeitung, wenn Sie darin wiederverwendbare Bibliothekskomponenten erstellen lassen möchten.

## Ein Symbol finden
{: #find-a-symbol}

### Die mitgelieferten Bibliotheken verwenden
{: #use-the-bundled-libraries}

Wählen Sie **Standard** und anschließend unter **Standardbibliothek auswählen** eine Sammlung aus. Durchsuchen Sie deren Komponenten oder geben Sie unter **Bibliotheken durchsuchen...** einen Namen ein, um die ausgewählte Sammlung zu filtern. Sie können zwischen Sammlungen wechseln, ohne bereits in Ihrer Zeichnung platzierte Symbole zu entfernen.

Die [mitgelieferten Bibliotheken](../Bundled-Libraries/) enthalten sowohl modellierte Schaltungskomponenten als auch physische Geräte für Netzwerk-, Embedded-, Audio-, Labor-, Bewegungssteuerungs- und Solaranlagen-Layouts. Sie werden zusammen mit TinyCAD sowohl im Browser als auch in der Desktop-App bereitgestellt; weder ein Konto noch ein separater Download oder Bibliotheksimport ist erforderlich. Im Bibliotheksleitfaden finden Sie Informationen zu Inhalt und Zweck der einzelnen Sammlungen.

### Online suchen
{: #search-online}

Falls die mitgelieferten Sammlungen nicht das enthalten, was Sie benötigen, wählen Sie **Online** und geben Sie unter **Bibliotheken durchsuchen...** einen Komponentennamen oder eine Teilenummer ein. TinyCAD durchsucht die Symbolsammlung auf TinyCAD.net und zeigt passende Symbole mit Vorschauen der Grafiken an. Für die Online-Suche ist eine Internetverbindung erforderlich.

Wählen Sie ein Ergebnis aus, um dessen Vorschau und Beschreibung anzusehen, und ziehen Sie anschließend die Grafik in Ihre Zeichnung. Sie müssen zuvor keine separate Bibliothek herunterladen. Prüfen Sie, ob Pinnamen und -nummern mit der vorgesehenen Komponente und dem vorgesehenen Gehäuse übereinstimmen.

### Wenn Sie das gewünschte Symbol nicht finden
{: #if-you-cannot-find-the-symbol-you-want}

Verwenden Sie [Benutzerdefinierte Symbolbibliotheken](../Custom-symbol-libraries/), um eine `.tclib`-Bibliothek zu erstellen oder eine vorhandene zu öffnen. Ihre Bibliotheken sind in der Auswahl unter **Meine Bibliotheken** verfügbar.

Sie können ein neues Symbol zeichnen oder eine geeignete vorhandene Vorlage anpassen; siehe [Ein Symbol bearbeiten](../Editing-a-Symbol/), um mehr über Grafik, Pins und Eigenschaften zu erfahren. Sie können auch [Symbole aus KiCad importieren](../Importing-Symbols-from-KiCAD/) und in eine benutzerdefinierte Bibliothek übernehmen. Mitgelieferte Bibliotheken sind schreibgeschützt. Speichern Sie Ihre eigenen Definitionen daher in einer benutzerdefinierten Bibliothek.

## Das ausgewählte Symbol platzieren
{: #place-the-chosen-symbol}

1. Wählen Sie **Standard**, **Online** oder **Meine Bibliotheken** und durchsuchen oder durchsuchen Sie dann diese Quelle.
2. Wählen Sie ein Ergebnis aus, um dessen größere Vorschau und Beschreibung anzusehen.
3. Ziehen Sie die Grafik des Symbols aus der Liste oder Vorschau in die Zeichnung und positionieren Sie sie anschließend auf dem Raster.
4. Drücken Sie **Escape** oder klicken Sie mit der rechten Maustaste, wenn Sie das Platzieren von Kopien beendet haben.

Das folgende Video zeigt, wie Sie ein Symbol finden und platzieren. Weitere Informationen zum Durchsuchen und Verwalten der Auswahl finden Sie unter [Symbolbibliotheken verwenden](../Using-Symbol-Libraries/).

{% include video-player.html
	src="/v4/Images/video/Video 6.mp4"
	width=1280
	height=822
	caption="Videoanleitung zum Finden und Platzieren eines Symbols."
%}



## Ausrichtung beim Platzieren
{: #orientation-while-placing}

Legen Sie beim Platzieren eines Symbols die Ausrichtung über die Dreh- und Spiegelungsschaltflächen in der Symbolleiste fest.

<img src="/v4/Images/media/image5.png" alt="Rotate and flip controls used to change symbol orientation" />


## Symboltext bearbeiten und verschieben
{: #editing-and-moving-symbol-text}

Nach dem Platzieren können Sie das gesamte Symbol durch Ziehen verschieben.

Sie können auch Textfelder des Symbols (zum Beispiel Wert/Name/Referenz) unabhängig verschieben, indem Sie das Symbol auswählen und jedes Feld an eine geeignetere Position ziehen.

Sie können den Text bearbeiten, indem Sie darauf klicken.

{% include video-player.html
	src="/v4/Images/video/Video 1.mp4"
	width=284
	height=248
	caption="Videoanleitung zum Bearbeiten und Neupositionieren von Symboltext."
%}

## Symbolattribute in einem Schaltplan
{: #symbol-attributes-in-a-schematic}

Platzierte Symbole enthalten üblicherweise die folgenden wichtigen Attribute:

- **Name/Wert**: Bezeichnung des Bauteils (zum Beispiel `10k`, `100nF`, Gerätetyp)
- **Referenz**: eindeutige Kennzeichnung im Blatt/Projekt (zum Beispiel `R1`, `U3`)
- **Gehäuse** (optional): Footprint-/Gehäusekennung für nachgelagerte Exportabläufe

Referenzfelder müssen eindeutig bleiben. TinyCAD-Werkzeuge können bei Bedarf Referenzen automatisch erzeugen oder neu annotieren.

Bei Bedarf können Sie zusätzliche Attribute für Projektmetadaten, den PCB-Ablauf oder Simulationsmetadaten hinzufügen.

## Schriftart und Größe von Symbolattributen ändern
{: #change-the-font-and-size-of-symbol-attributes}

1. Wählen Sie ein platziertes Symbol aus und öffnen Sie unten im Editor im Bereich **Symboleigenschaften** die Registerkarte **Textgröße**.
2. Wählen Sie für jedes zu formatierende Attribut eine **Schriftart** oder passen Sie dessen **Größe** an. Die Registerkarte führt nur Attribute auf, die im Schaltplan angezeigt werden. Um ein ausgeblendetes Attribut einzubeziehen, aktivieren Sie zunächst in der Eigenschaftsliste das Kontrollkästchen **Anzeigen**.
3. Wählen Sie in der Zeile eines Attributs **Zurücksetzen**, um sowohl die Standardschriftart als auch die Standardgröße der Zeichnung für dieses Attribut wiederherzustellen.

Änderungen werden während der Bearbeitung übernommen; Text und Position des Attributs bleiben erhalten. Um mehrere Symbole gleichzeitig zu formatieren, wählen Sie diese gemeinsam aus und öffnen Sie **Textgröße**. **Gemischt** kennzeichnet unterschiedliche Einstellungen. Wenn Sie eine Zeile bearbeiten, wird die Änderung auf passende sichtbare Attribute der ausgewählten Symbole angewendet.

![Registerkarte „Textgröße“ für einen ausgewählten Transistor, bei dem Ref auf Größe 18 eingestellt ist und Name die Zeichnungsstandardeinstellung 12 übernimmt](../Images/symbol-attribute-fonts/symbol-text-size.png)

### Standardeinstellungen für die Zeichnung festlegen
{: #set-defaults-for-the-drawing}

1. Wählen Sie neben den Registerkarten für **Textgröße** die Option **Standardwerte** oder wählen Sie **Einstellungen → Standardschriftarten für Symbolattribute**.
2. Legen Sie für jedes zu ändernde Attribut **Schriftart** und **Größe** fest. Im Dialogfeld werden Attribute aufgeführt, die auf mindestens einem Blatt sichtbar sind.
3. Wählen Sie **OK**, um die Änderungen auf alle Blätter anzuwenden.

Vorhandene und neu platzierte Symbole übernehmen diese Einstellungen. Wenn Sie für ein Symbol nur die Schriftart oder nur die Größe überschreiben, übernimmt es weiterhin die jeweils andere Einstellung. Standardwerte und Überschreibungen werden mit der Zeichnung gespeichert.

![Dialogfeld „Standardschriftarten für Symbolattribute“ mit Größe 14 für Ref und Größe 12 für Name](../Images/symbol-attribute-fonts/symbol-font-defaults.png)

## Verwandte Seiten
{: #related-pages}

- [Drähte](../Wires/)
- [Beschriftungen](../Labels/)
- [Keine Verbindungen](../No-Connects/)
- [Ein Symbol bearbeiten](../Editing-a-Symbol/)

- Zurück zu [Zeichnen](../User-guide/)
- Zurück zu [Inhalt von v4](../CONTENTS/)
