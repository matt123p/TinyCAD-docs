---
layout: default
---
# Mitgelieferte SPICE-Modelle
{: #bundled-spice-models}

<aside class="manual-ai-callout" markdown="1">

[SPICE-Modelle mit KI finden und zuweisen](../AI-Assistant/#find-or-attach-a-spice-model)

Wenn Sie eine Schaltung für die Simulation vorbereiten, bitten Sie den TinyCAD-Assistenten, die Bauteile in Ihrem Entwurf mit mitgelieferten SPICE-Modellen abzugleichen. Er kann die Anschlusszuordnung prüfen und die Modelle Ihren Symbolen zuweisen. Bitten Sie ihn, Bauteile zu markieren, für die noch ein Modell benötigt wird.

</aside>

TinyCAD enthält einen Offline-Katalog mit SPICE-Modellen. Verwenden Sie ein mitgeliefertes Modell, um ein Bauteil mit ngspice zu simulieren, mögliche Bauteile zu vergleichen oder ein benutzerdefiniertes Modell (Custom model) auf Grundlage einer bekannten, funktionierenden Definition zu erstellen. Die Modelle sind sowohl in TinyCAD Web als auch in der Desktop-App verfügbar. Nach dem Laden der Anwendung läuft die Modellauswahl lokal.

## Mit einem modellierten Symbol beginnen
{: #start-with-a-modelled-symbol}

Öffnen Sie **Standard → SPICE-Grundlagen** im Seitenbereich oder verwenden Sie **Simulation → SPICE-Komponenten** in der Symbolleiste. Wählen Sie **Mehr…**, um die gesamte Symbolbibliothek zu durchsuchen. Alle 29 Symbole unter SPICE-Grundlagen verfügen über ein mitgeliefertes Modell und eine voreingestellte Anschlusszuordnung. Die meisten verwenden ein **TinyCAD Basic**-Modell. Der LM358 und der LM324 verwenden vollständige OpenJellyBean-Gehäusemodelle.

Platzieren Sie ein Symbol, wählen Sie es in der Zeichnung aus und öffnen Sie **SPICE** im unteren Bereich **Symbol**. Unter **Mitgeliefert** wird das verknüpfte Modell mit seiner Quelle angezeigt. Gewöhnliche Symbolfelder wie **Wert**, **Schleifer** und **Anfangsspannung** steuern weiterhin TinyCAD-Basic-Modelle, die diese Felder verwenden. Setzen Sie zum Beispiel den **Wert** eines Widerstands auf `10k`, um mit dem Standardmodell **Idealer Widerstand** 10 kΩ zu simulieren.

![Der SPICE-Reiter des platzierten Symbols zeigt „Mitgeliefert“ als ausgewählt und enthält einen Link zum TinyCAD-Basic-Modell für eine gelbe LED.](/v4/Images/simulation/bundled-spice-properties.png)

Um dies in einer vollständigen Schaltung auszuprobieren, wählen Sie **Beispiel öffnen → SPICE-Lernprogramm → Spannungsteiler** und wählen Sie einen der Widerstände aus. Sein Reiter **SPICE** zeigt den Link **Idealer Widerstand**. Ändern Sie den Widerstandswert und führen Sie dann die Arbeitspunktanalyse des Beispiels erneut aus. Das gespeicherte Ergebnis stellt die Schaltung vor Ihrer Änderung dar.

## Ein Modell auswählen und zuweisen
{: #choose-and-attach-a-model}

1. Öffnen Sie den Reiter **SPICE** des Symbols. Wählen Sie **Mitgeliefert** und anschließend **SPICE-Modell suchen…**.
2. Geben Sie eine Teilenummer, einen Alias, eine Modell-ID oder eine Gerätefamilie ein. Löschen Sie den Suchbegriff, um die für dieses Symbol verfügbaren Optionen anzuzeigen.
3. Wählen Sie eine Zeile aus. Die Details unterhalb der Tabelle zeigen die Modellbeschreibung, die Quelle, die Anschlussreihenfolge und gegebenenfalls anpassbare Parameter. Klappen Sie **SPICE-Definition anzeigen** auf, um die Instanzvorlage sowie verwendete Modellkarten oder Subschaltungen anzuzeigen. Wählen Sie den Quellenlink, um die ursprüngliche Definition oder das vorgelagerte Archiv und den Dateinamen des Eintrags aufzurufen.
4. Prüfen Sie die Anschlusszuordnung und legen Sie gegebenenfalls Parameterüberschreibungen fest. Wählen Sie **SPICE-Modell auswählen**. In einer Zeichnung wird dadurch die ausgewählte Platzierung geändert; dieser Vorgang kann rückgängig gemacht werden.

![Dialog „SPICE-Modell suchen“ für eine gelbe LED. Beim ausgewählten circsim-Modell werden die Quelle sowie die verifizierten Anoden- und Kathoden-Pinnummern angezeigt.](/v4/Images/simulation/bundled-spice-picker.png)

**Symbole unter SPICE-Grundlagen** führen nur Modelle mit verifizierten Zuordnungen für das Pin-Layout des jeweiligen Symbols auf. Bei einigen Symbolen gibt es nur das Basic-Standardmodell. Eine gelbe LED bietet beispielsweise ihr Basic-Modell und das gelbe LED-Modell von circsim. Für einen Standard-NPN-Transistor kann das generische Modell oder eine Alternative wie OpenJellyBeans `2N3904_OJ` verwendet werden; Kollektor, Basis und Emitter sind bereits den Pins 3, 1 und 2 zugeordnet.

**Andere Symbole**, einschließlich älterer Platzierungen ohne Bibliotheksidentität, können den vollständigen Katalog für ihre Edition durchsuchen. Prüfen Sie die vorgeschlagenen Treffer und wählen Sie für jeden Modellanschluss einen eigenen physischen Pin. Beziehen Sie Versorgungspins ein, auch wenn sie im Schaltplan ausgeblendet sind. Verwenden Sie die verifizierte Pinbelegung des Symbols und die Anschlussreihenfolge des Modells. Lassen Sie physische Pins, die im Modell nicht vorkommen, außerhalb der Zuordnung. Ein temporäres Symbol mit einer falschen Anzahl oder Funktion von Pins muss korrigiert werden, bevor es das Bauteil darstellen kann.

![Manuelle Pinzuordnung für ein 741-Symbol in einer benutzerdefinierten Bibliothek; die fünf circsim-LM741-Anschlüsse sind den physischen Pins 3, 2, 6, 7 und 4 zugeordnet.](/v4/Images/simulation/bundled-spice-pin-mapping.png)

Im Beispiel wird das circsim-Modell `LM741` einem 741-Symbol zugeordnet, wobei die Pins 3 (nichtinvertierender Eingang), 2 (invertierender Eingang), 6 (Ausgang), 7 (positive Versorgung) und 4 (negative Versorgung) verwendet werden. Das Modell lässt die Offset-Null-Pins aus. Bei einem Bibliothekssymbol mit mehreren Bauteilen bietet TinyCAD die Pinnummern an, die von den Bauteilen gemeinsam verwendet werden, für die die Vorlage gilt. Wählen Sie ein vollständiges Gehäusemodell, wenn Ihr Symbol und Ihre Simulation das gesamte Gehäuse benötigen.

Wenn die Modellauswahl **Keine Modelle entsprechen dieser Suche** anzeigt, löschen Sie den Suchbegriff oder versuchen Sie einen allgemeineren Begriff. Ein markiertes Symbol bietet möglicherweise nur seine verifizierten Optionen an. Um ein anderes Modell zu verwenden, prüfen Sie die Pinbelegung des Bauteils und verwenden Sie ein geeignetes [Symbol aus einer benutzerdefinierten Bibliothek](../Custom-symbol-libraries/) oder eine benutzerdefinierte Definition (Custom).

## Den passenden Detailgrad wählen
{: #choose-the-right-level-of-detail}

| Was Sie herausfinden möchten | Mit welchem Modell Sie beginnen sollten |
| --- | --- |
| Einen Spannungsteiler, eine RC-Zeitkonstante oder grundlegendes Schaltungsverhalten prüfen | Verwenden Sie TinyCAD Basic. Idealmodelle sind nützlich, wenn parasitäre Effekte und Toleranzen für die Fragestellung keine Rolle spielen. |
| Arbeitspunkt, Verstärkung, Durchlassspannung einer Diode oder Schaltverhalten eines bestimmten Bauteils untersuchen | Suchen Sie nach dem genauen Bauteil oder einem dokumentierten Äquivalent. Prüfen Sie die Beschreibung und Modellannahmen für Ihre Spannung, Ihren Strom, Ihre Temperatur und Ihre Frequenz. |
| Einen Ersatz untersuchen, wenn kein genaues Modell verfügbar ist | Verwenden Sie einen dokumentierten, direkt einsetzbaren Ersatzkandidaten oder ein generisches Modell der Gerätefamilie. Überprüfen Sie Gehäuse-Pinfunktionen, Versorgungspolarität und Betriebsgrenzwerte separat. Halten Sie fest, welches Verhalten Sie näherungsweise abbilden. |
| Eine Grenze wie Rauschen, Gleichtaktbereich des Eingangs, Temperaturdrift oder eine Prozessecke untersuchen | Prüfen Sie, ob das Modell den betreffenden Effekt ausdrücklich abdeckt. Verwenden Sie bei Bedarf ein geeignetes Hersteller- oder Prozessmodell als [benutzerdefinierte Definition](../SPICE-output/#models-templates-and-pin-order). |

Mitgelieferte Modelle beschreiben das typische Verhalten. So bildet das circsim-741-Modell nominale Verstärkung, Bandbreite, Anstiegsgeschwindigkeit, Offset und Versorgungsstrom ab. Es verwendet eine hochohmige Eingangsstufe. Das gelbe LED-Modell von circsim bildet das elektrische Verhalten anhand einer Anpassung auf 2,10 V bei 20 mA ab. Für Lichtleistung, Bauteilnennwerte und Verhalten im ungünstigsten Fall sind eigene Nachweise erforderlich.

## Einen Bibliotheksstandard festlegen oder eine benutzerdefinierte Kopie bearbeiten
{: #set-a-library-default-or-edit-a-custom-copy}

- **Für zukünftige Platzierungen** öffnen Sie eine bearbeitbare `.tclib`-Bibliothek und wählen das Symbol aus. Öffnen Sie den Reiter **SPICE** und verwenden Sie dieselbe Modellauswahl. Speichern Sie die Bibliothek. Die gewählte Definition wird zum Standard für zukünftige Platzierungen dieses Eintrags. Vorhandene Platzierungen behalten ihre gespeicherten Definitionen.
- **Für eine einzelne Platzierung** wählen Sie diese im Schaltplan aus und ändern ihre **SPICE**-Eigenschaften. Das ist nützlich, um zwei Modelle in derselben Zeichnung direkt miteinander zu vergleichen.
- **Um den Modelltext zu bearbeiten**, wählen Sie bei einem verknüpften Symbol **Benutzerdefiniert**. TinyCAD kopiert die Instanzvorlage und alle erforderlichen Definitionen mit den zugeordneten Pins in bearbeitbare Felder. Bei Modellen mit Definitionen verwendet die lokale Kopie auf die Platzierung beschränkte Namen, damit sie parallel zum mitgelieferten Original ausgeführt werden kann. Bei einem idealen Widerstand genügt die Instanzvorlage allein.

Wenn Sie zurück zu **Mitgeliefert** wechseln, wird das verknüpfte Modell wiederhergestellt. Wechseln Sie erneut zu **Benutzerdefiniert**, um Ihre Bearbeitungen wieder aufzurufen. Der ausgewählte Modus bestimmt, welche Definition verwendet wird; beide Einstellungen bleiben nach dem Speichern und erneuten Öffnen erhalten. **Zugewiesenes Modell entfernen** entfernt die Verknüpfung und stellt die vorherige Vorlage wieder her, sofern eine gespeichert wurde.

Ein unterstützter [KiCad-SPICE-Import](../Importing-Symbols-from-KiCAD/#import-spice-models-with-symbols) wird unter **Benutzerdefiniert** angezeigt. Wenn Sie diese importierte Definition für zukünftige Platzierungen beibehalten möchten, importieren Sie sie in eine bearbeitbare Bibliothek und speichern Sie diese.

## Ausführen, speichern und teilen
{: #run-save-and-share}

1. Verbinden Sie die zugeordneten Pins und Versorgungen, einschließlich einer Verbindung zur SPICE-Masse **0**.
2. Erstellen oder öffnen Sie ein [Simulationsblatt](../Simulation/), wählen Sie die Analyse unter **Einrichtung** und klicken Sie auf **Ausführen**. Die aktiven mitgelieferten Modelle werden automatisch aufgelöst. Verwenden Sie **Einrichtung → SPICE-Modelle**, um zusätzliche Dateien einzubinden, die ein benutzerdefiniertes Modell benötigt.
3. Öffnen Sie **Diagnose → Schaltungstext erzeugen**, um die erweiterten Instanzzeilen und Modellreferenzen zu prüfen. Überprüfen Sie die Pinreihenfolge und Versorgungsnetze, wenn ein Ergebnis falsch aussieht.

Zeichnungen speichern Revision, zugeordnete Pins und Parametereinstellungen jedes Modells sowie je eine gespeicherte Kopie jedes referenzierten Pakets. Speichern Sie die Zeichnung, um die Schaltung und ihre Modelldefinitionen weiterzugeben. XSPICE-Modelle, die nur auf dem Desktop verfügbar sind, benötigen zum Ausführen weiterhin die Desktop-Engine. **SPICE-Netzliste erzeugen** bettet die referenzierten mitgelieferten Definitionen in die SPICE-Ausgabe ein. Unter [SPICE-Modelle und Netzlistenausgabe](../SPICE-output/#inspect-and-export-a-spice-netlist) finden Sie Exportoptionen und Erläuterungen zum Unterschied zwischen einem Simulationsdeck und einer Zeichnung.

## Kataloginhalt und Quellen
{: #catalog-contents-and-sources}

TinyCAD Web enthält 97 Katalogmodelle. Die Desktop-App ergänzt drei Definitionen, die natives XSPICE benötigen. Über den Link in den Details jedes Modells gelangen Sie zur genauen Modellquelle. TinyCAD liefert die Lizenzhinweise zusammen mit den Paketen aus; diese Hinweise sind auch unter **Über TinyCAD** verfügbar.

| Paket | Modelle | Beispiele |
| --- | ---: | --- |
| TinyCAD Basic | 20 | Ideale Widerstände, Kondensatoren und Induktivitäten, unabhängige Quellen, Potentiometer- und Transformatormodelle, generische Halbleiter, 741 und Resonatoren |
| OpenJellyBean | 42 | BJTs, MOSFETs, JFETs, Signal- und Schottky-Dioden, Zenerdioden, LEDs, Operationsverstärkerkanäle und -gehäuse sowie ein Potentiometer |
| circsim | 15 | LM741, gelbe LED, LM393, LM339, NE5532, NE555, Optokoppler, Spannungsregler und Leistungs-MOSFETs |
| Spice_Files | 14 | Generische Dioden und LEDs, Brückengleichrichter, Optokoppler, Schalter, Relais, 16-MHz-Quarz und 10:1-Transformator |
| ngspice-Spezialmodelle | 1 | ICL8038-Signalgenerator |
| ngspice-Spezialmodelle (Desktop) | 3 | LTC1044HV-Spannungsinverter, LR8-Spannungsregler und der zugehörige Hilfsoperationsverstärker |
| SkyWater SKY130 | 1 | Nominaler integrierter PNP-Transistor mit Substratanschluss |
| GlobalFoundries GF180MCU | 3 | Nominale MIM-Kondensatoren mit 1,0, 1,5 und 2,0 fF/µm² |
| IHP SG13G2 | 1 | Nominaler integrierter PNP-Transistor pnpMPA |

Die Foundry-Einträge sind ausgewählte nominale Modelle. Vollständige Prozess-Kits enthalten separate Modellbäume, Ecken und eine Simulatorkonfiguration. Im [Katalogverzeichnis](https://github.com/matt123p/TinyCADv4/blob/main/docs/bundled-spice-models.md#catalog-sources) finden Sie eine Übersicht der Quellen, Lizenzen und verifizierten Alternativen für SPICE-Grundlagen.

## Den KI-Assistenten der Desktop-App nutzen
{: #ask-the-desktop-ai-assistant}

Wenn Sie ausdrücklich um SPICE-Unterstützung bitten, kann der [KI-Assistent der Desktop-App](../AI-Assistant/) den lokalen Katalog durchsuchen, Modelltext und Quellen prüfen sowie die Zuordnung zu Ihrem Symbol kontrollieren. Er kann einem platzierten Bauteil ein Modell zuweisen oder ein Modell beim Hinzufügen eines neuen Bibliotheksteils als Standard speichern. Bevor er eine vorhandene benutzerdefinierte Vorlage ersetzt, fragt er nach. Bei gewöhnlichen Arbeiten an Schaltplänen oder Symbolen behält er die bereitgestellten Standardwerte bei.

Für einen schreibgeschützten Vergleich können Sie fragen: „Finde ein mitgeliefertes SPICE-Modell für Q1. Vergleiche dessen Anschlussreihenfolge und Einschränkungen mit dem vorgesehenen Bauteil. Ändere die Zeichnung nicht.“

Um eine Änderung anzufordern, versuchen Sie: „Weise Q1 das mitgelieferte 2N3904-Modell zu, nachdem du die physische Pinzuordnung geprüft hast. Zeige mir die Quelle und alle Annahmen.“
