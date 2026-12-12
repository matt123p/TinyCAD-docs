---
layout: default
---
# SPICE-Modelle finden und zuweisen
{: #find-and-attach-spice-models}

TinyCAD enthält einen Offline-Katalog mit SPICE-Modellen. Verwenden Sie ein mitgeliefertes Modell, um eine Komponente mit ngspice zu simulieren, mögliche Bauteile zu vergleichen oder ein benutzerdefiniertes Modell (Custom model) aus einer bekannten, funktionierenden Definition zu erstellen. Modelle sind sowohl in TinyCAD Web als auch in der Desktop App verfügbar. Die Modellauswahl wird lokal ausgeführt, nachdem die Anwendung geladen wurde.

<aside class="manual-ai-callout" markdown="1">

**KI-Assistent · TinyCAD Desktop**

**SPICE-Modelle mit KI vergleichen**

Nennen Sie dem Assistenten eine Bauteilreferenz und eine Teilenummer. Fragen Sie nach der Modellquelle, der Anschlussreihenfolge und Einschränkungen. Vergleichen Sie die vorgeschlagene Zuordnung mit dem Datenblatt des genauen Bauteils.

**KI kann Fehler machen. Verlassen Sie sich bei kritischem Schaltungsdesign nicht auf KI.**
{: .manual-ai-warning}

[KI-Assistent verbinden](../AI-Setup/)
[SPICE-Modell finden und prüfen](../AI-Tasks/#find-or-attach-a-spice-model)

</aside>

## Mit einem modellierten Symbol beginnen
{: #start-with-a-modelled-symbol}

Öffnen Sie **Standard → SPICE essentials** im Seitenbereich oder verwenden Sie **Simulation → SPICE components** in der Symbolleiste. Wählen Sie **More…**, um die vollständige Symbolbibliothek zu durchsuchen. Alle 29 Symbole unter SPICE essentials haben ein mitgeliefertes Modell und eine voreingestellte Anschlusszuordnung. Die meisten verwenden ein **TinyCAD Basic**-Modell. Für LM358 und LM324 werden vollständige OpenJellyBean-Gehäusemodelle verwendet.

Platzieren Sie ein Symbol, wählen Sie es in der Zeichnung aus und öffnen Sie **SPICE** im unteren Bereich **Symbol**. **Bundled** zeigt das verknüpfte Modell und seine Quelle an. Gewöhnliche Symbolfelder wie **Value**, **Wiper** und **Initial Voltage** steuern weiterhin TinyCAD Basic-Modelle, die diese Felder verwenden. Legen Sie beispielsweise für einen Widerstand **Value** auf `10k` fest, um mit seinem Standardmodell **Ideal resistor** 10 kΩ zu simulieren.

![Der SPICE-Tab des platzierten Symbols zeigt, dass Bundled ausgewählt ist, sowie Links zum TinyCAD Basic-Modell der gelben LED.](/v4/Images/simulation/bundled-spice-properties.png)

Um dies in einer vollständigen Schaltung auszuprobieren, wählen Sie **Open Example → SPICE tutorial → divider** und wählen Sie einen der Widerstände aus. Der Tab **SPICE** zeigt den Link **Ideal resistor**. Ändern Sie den Widerstandswert und führen Sie dann die Betriebs­punktanalyse des Beispiels erneut aus. Das beibehaltene Ergebnis stellt die Schaltung vor Ihrer Änderung dar.

## Modell auswählen und zuweisen
{: #choose-and-attach-a-model}

1. Öffnen Sie den Tab **SPICE** des Symbols. Wählen Sie **Bundled** und dann **Find SPICE model…**.
2. Geben Sie eine Teilenummer, einen Alias, eine Modell-ID oder eine Bauteilfamilie ein. Löschen Sie den Suchbegriff, um die verfügbaren Optionen für dieses Symbol anzuzeigen.
3. Wählen Sie eine Zeile aus. Die Details unterhalb der Tabelle zeigen die Modellbeschreibung, Quelle, Anschlussreihenfolge und anpassbare Parameter. Klappen Sie **View SPICE definition** auf, um die Instanzvorlage und gegebenenfalls verwendete Modellkarten oder Subcircuits anzuzeigen. Wählen Sie den Quelllink, um die ursprüngliche Definition oder das vorgelagerte Archiv und den Dateinamen des enthaltenen Elements aufzurufen.
4. Prüfen Sie die Anschlusszuordnung und legen Sie gegebenenfalls Parameterüberschreibungen fest. Wählen Sie **Select SPICE model**. In einer Zeichnung wird dadurch die ausgewählte Platzierung geändert; die Änderung kann rückgängig gemacht werden.

![Dialog „Find SPICE model“ für eine gelbe LED. Das ausgewählte circsim-Modell zeigt seine Quelle sowie die geprüften Anoden- und Kathoden-Pinnummern.](/v4/Images/simulation/bundled-spice-picker.png)

**SPICE essentials-Symbole** zeigen nur Modelle mit geprüften Zuordnungen für die Pinbelegung des jeweiligen Symbols an. Manche Symbole bieten nur das Basic-Standardmodell. Eine gelbe LED bietet beispielsweise ihr Basic-Modell und die gelbe LED von circsim. Für einen Standard-NPN-Transistor kann das generische Modell oder eine Alternative wie das `2N3904_OJ` von OpenJellyBean verwendet werden; Kollektor, Basis und Emitter sind dabei bereits den Pins 3, 1 und 2 zugeordnet.

**Andere Symbole**, einschließlich älterer Platzierungen ohne Bibliotheksidentität, können den vollständigen Katalog der jeweiligen Edition durchsuchen. Prüfen Sie die vorgeschlagenen Treffer und wählen Sie für jeden Modellanschluss einen eigenen physischen Pin aus. Berücksichtigen Sie auch Versorgungspins, selbst wenn sie im Schaltplan verborgen sind. Verwenden Sie die geprüfte Gehäuse-Pinbelegung des Symbols und die Anschlussreihenfolge des Modells. Lassen Sie physische Pins, die im Modell nicht vorkommen, außerhalb der Zuordnung. Ein temporäres Symbol mit falscher Pinanzahl oder falscher Pin-Funktion muss korrigiert werden, bevor es das Bauteil darstellen kann.

![Manuelle Pinzuordnung für ein 741-Symbol in einer benutzerdefinierten Bibliothek. Die fünf circsim-LM741-Anschlüsse sind den physischen Pins 3, 2, 6, 7 und 4 zugeordnet.](/v4/Images/simulation/bundled-spice-pin-mapping.png)

Das Beispiel ordnet das circsim-Modell `LM741` einem 741-Symbol mit den Pins 3 (nichtinvertierend), 2 (invertierend), 6 (Ausgang), 7 (positive Versorgung) und 4 (negative Versorgung) zu. Das Modell berücksichtigt die Offset-Null-Pins nicht. Bei einem Bibliothekssymbol mit mehreren Einheiten bietet TinyCAD die Pinnummern an, die von den Einheiten gemeinsam verwendet werden, für die die Vorlage gilt. Wählen Sie ein vollständiges Gehäusemodell, wenn Ihr Symbol und die Simulation das gesamte Gehäuse benötigen.

Wenn die Modellauswahl **No models match this search** anzeigt, löschen Sie den Suchbegriff oder versuchen Sie einen allgemeineren Begriff. Ein markiertes Symbol bietet möglicherweise nur geprüfte Optionen. Um ein anderes Modell zu verwenden, prüfen Sie die Pinbelegung des Bauteils und verwenden Sie ein geeignetes [benutzerdefiniertes Bibliothekssymbol](../Custom-symbol-libraries/) oder eine benutzerdefinierte Definition (Custom).

## Den passenden Detaillierungsgrad wählen
{: #choose-the-right-level-of-detail}

| Was Sie herausfinden möchten | Mit welchem Modell Sie beginnen sollten |
| --- | --- |
| Einen Spannungsteiler, eine RC-Zeitkonstante oder grundlegendes Schaltungsverhalten prüfen | Verwenden Sie TinyCAD Basic. Idealmodelle sind nützlich, wenn parasitäre Effekte und Toleranzen für die Fragestellung keine Rolle spielen. |
| Arbeitspunkt, Verstärkung, Durchlassspannung einer Diode oder Schalten mit einem bestimmten Bauteil untersuchen | Suchen Sie nach dem genauen Bauteil oder einem dokumentierten Äquivalent. Prüfen Sie die Beschreibung und Modellannahmen bei Ihrer Spannung, Ihrem Strom, Ihrer Temperatur und Frequenz. |
| Einen Ersatz untersuchen, wenn kein genaues Modell verfügbar ist | Verwenden Sie einen dokumentierten Drop-in-Ersatz oder ein generisches Modell für die Bauteilfamilie. Prüfen Sie Gehäuse-Pinfunktionen, Versorgungspolarität und Betriebsgrenzwerte gesondert. Halten Sie fest, welche Eigenschaften näherungsweise abgebildet werden. |
| Eine Grenze wie Rauschen, Eingangs-Gleichtaktbereich, Temperaturdrift oder eine Prozessecke untersuchen | Prüfen Sie, ob das Modell den Effekt ausdrücklich abbildet. Verwenden Sie bei Bedarf ein geeignetes Hersteller- oder Prozessmodell als [benutzerdefinierte Definition (Custom)](../SPICE-output/#models-templates-and-pin-order). |

Mitgelieferte Modelle beschreiben typisches Verhalten. Das circsim-741-Modell stellt beispielsweise nominale Verstärkung, Bandbreite, Anstiegsgeschwindigkeit, Offset und Versorgungsstrom dar. Es verwendet eine hochohmige Eingangsstufe. Das circsim-Modell der gelben LED bildet das elektrische Verhalten um einen angepassten Wert von 2,10 V bei 20 mA ab. Lichtausbeute, Bauteilnennwerte und Verhalten im ungünstigsten Fall benötigen eigene Nachweise.

## Bibliotheksstandard festlegen oder eine benutzerdefinierte Kopie bearbeiten
{: #set-a-library-default-or-edit-a-custom-copy}

- **Für zukünftige Platzierungen** öffnen Sie eine bearbeitbare `.tclib`-Bibliothek und wählen das Symbol aus. Öffnen Sie den Tab **SPICE** und verwenden Sie dieselbe Modellauswahl. Speichern Sie die Bibliothek. Die ausgewählte Definition wird zum Standard für künftige Platzierungen dieses Bibliothekseintrags. Vorhandene Platzierungen behalten ihre gespeicherten Definitionen.
- **Für eine einzelne Platzierung** wählen Sie das Symbol im Schaltplan aus und ändern dessen **SPICE**-Eigenschaften. Das ist nützlich, um zwei Modelle in derselben Zeichnung direkt miteinander zu vergleichen.
- **Um den Modelltext zu bearbeiten**, wählen Sie bei einem verknüpften Symbol **Custom**. TinyCAD kopiert die Instanzvorlage und alle erforderlichen Definitionen mit den zugeordneten Pins in bearbeitbare Felder. Bei Modellen mit Definitionen verwendet die lokale Kopie auf die Platzierung begrenzte Namen, sodass sie neben dem mitgelieferten Original ausgeführt werden kann. Für einen idealen Widerstand genügt die Instanzvorlage allein.

Durch Zurückschalten auf **Bundled** wird das verknüpfte Modell wiederhergestellt. Wechseln Sie erneut zu **Custom**, um Ihre Änderungen abzurufen. Der ausgewählte Modus bestimmt, welche Definition verwendet wird; beide Einstellungen bleiben beim Speichern und erneuten Öffnen erhalten. **Remove attached model** entfernt die Verknüpfung und stellt die vorherige Vorlage wieder her, sofern eine gespeichert war.

Ein unterstützter [KiCad-SPICE-Import](../Importing-Symbols-from-KiCAD/#import-spice-models-with-symbols) wird unter **Custom** angezeigt. Wenn Sie die importierte Definition für zukünftige Platzierungen beibehalten möchten, importieren Sie sie in eine bearbeitbare Bibliothek und speichern Sie diese.

## Ausführen, speichern und teilen
{: #run-save-and-share}

1. Verbinden Sie die zugeordneten Pins und Versorgungen, einschließlich eines Anschlusses an SPICE-Masse **0**.
2. Erstellen oder öffnen Sie ein [Simulationsblatt](../Simulation/), wählen Sie die Analyse unter **Setup** aus und wählen Sie **Run**. Die aktiven mitgelieferten Modelle werden automatisch aufgelöst. Verwenden Sie **Setup → SPICE models**, um zusätzliche Dateien anzuhängen, die ein benutzerdefiniertes Modell benötigt.
3. Öffnen Sie **Diagnostics → Generate circuit text**, um die erweiterten Instanzzeilen und Modellreferenzen zu prüfen. Kontrollieren Sie die Pinreihenfolge und Versorgungsnetze, falls ein Ergebnis falsch aussieht.

Zeichnungen speichern die Revision jedes Modells, zugeordnete Pins und Parametereinstellungen sowie jeweils eine Kopie jedes referenzierten Pakets. Speichern Sie die Zeichnung, um die Schaltung samt Modelldefinitionen zu teilen. XSPICE-Modelle, die nur in der Desktop App verfügbar sind, benötigen zum Ausführen weiterhin die Desktop-Engine. **Generate Spice NetList** bettet die referenzierten mitgelieferten Definitionen in die SPICE-Ausgabe ein. Unter [SPICE-Modelle und Netlist-Ausgabe](../SPICE-output/#inspect-and-export-a-spice-netlist) finden Sie Exportoptionen und den Unterschied zwischen einem Simulationsdeck und einer Zeichnung.

## Kataloginhalt und Quellen
{: #catalog-contents-and-sources}

TinyCAD Web enthält 97 Katalogmodelle. Die Desktop App ergänzt drei Definitionen, die natives XSPICE benötigen. Verwenden Sie den Link in den Details jedes Modells, um die genaue Modellquelle aufzurufen. TinyCAD liefert die Lizenzhinweise mit den Paketen aus; sie sind auch unter **About TinyCAD** verfügbar.

| Paket | Modelle | Beispiele |
| --- | ---: | --- |
| TinyCAD Basic | 20 | Ideale Widerstände, Kondensatoren und Induktivitäten, unabhängige Quellen, Potentiometer- und Transformatormodelle, generische Halbleiter, 741 und Resonatoren |
| OpenJellyBean | 42 | BJTs, MOSFETs, JFETs, Signal- und Schottky-Dioden, Zenerdioden, LEDs, Operationsverstärkerkanäle und -gehäuse sowie ein Potentiometer |
| circsim | 15 | LM741, gelbe LED, LM393, LM339, NE5532, NE555, Optokoppler, Spannungsregler und Leistungs-MOSFETs |
| Spice_Files | 14 | Generische Dioden und LEDs, Gleichrichterbrücke, Optokoppler, Schalter, Relais, 16-MHz-Quarz und 10:1-Transformator |
| ngspice-Sondermodelle | 1 | ICL8038-Signalgenerator |
| ngspice-Sondermodelle (Desktop) | 3 | LTC1044HV-Spannungsinverter, LR8-Spannungsregler und dessen Hilfsoperationsverstärker |
| SkyWater SKY130 | 1 | Nominales integriertes PNP-Transistor-Modell mit Substratanschluss |
| GlobalFoundries GF180MCU | 3 | Nominale MIM-Kondensatoren mit 1,0, 1,5 und 2,0 fF/µm² |
| IHP SG13G2 | 1 | Nominaler integrierter pnpMPA-Transistor |

Die Foundry-Einträge sind ausgewählte Nominalmodelle. Vollständige Prozess-Kits enthalten separate Modellbäume, Ecken und Simulator-Setup. Informationen zum Quellbestand, zu Lizenzen und geprüften Alternativen für SPICE essentials finden Sie in der [Katalogreferenz](https://github.com/matt123p/TinyCADv4/blob/main/docs/bundled-spice-models.md#catalog-sources).

## Desktop-KI-Assistenten fragen
{: #ask-the-desktop-ai-assistant}

Wenn Sie ausdrücklich um SPICE-Unterstützung bitten, kann der [Desktop-KI-Assistent](../AI-Assistant/) den lokalen Katalog durchsuchen, Modelltext und Quellen prüfen und die Zuordnung zu Ihrem Symbol überprüfen. Er kann einem platzierten Bauteil ein Modell zuweisen oder beim Hinzufügen eines neuen Bibliotheksteils ein Modell als Standard speichern. Bevor er eine vorhandene benutzerdefinierte Vorlage ersetzt, fragt er nach. Bei gewöhnlicher Schaltplan- oder Symbolbearbeitung bleiben die vorgegebenen Standardwerte erhalten.

Für einen schreibgeschützten Vergleich können Sie fragen: „Finde ein mitgeliefertes SPICE-Modell für Q1. Vergleiche seine Anschlussreihenfolge und Einschränkungen mit dem vorgesehenen Bauteil. Lass die Zeichnung unverändert.“

Um eine Änderung anzufordern, können Sie fragen: „Weise Q1 das mitgelieferte 2N3904-Modell zu, nachdem du seine physische Pinzuordnung geprüft hast. Zeige mir die Quelle und alle Annahmen.“
