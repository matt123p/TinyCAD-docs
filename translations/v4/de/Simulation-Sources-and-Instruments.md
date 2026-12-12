---
layout: default
---
# Quellen, Tastköpfe und Messgeräte hinzufügen
{: #add-sources-probes-and-instruments}

Das Menü **Simulation** der Symbolleiste enthält Einfügewerkzeuge für **SPICE** und **Lab Equipment**. Wählen Sie ein Werkzeug aus und platzieren Sie es auf einem Schaltplan. Klicken Sie mit der rechten Maustaste oder drücken Sie Escape, um die Platzierung abzubrechen. Werkzeuge, die auf einem Simulationsblatt ausgewählt werden, wechseln zum Platzieren auf einen Schaltplan; ihre Definitionen werden in die Zeichnung eingebettet.

## Unabhängige Quellen
{: #independent-sources}

Wählen Sie **Simulation → SPICE → Insert Source**. Vor dem Platzieren wird der Editor geöffnet. Wählen Sie Spannung oder Strom und einen Signaltyp aus. Wählen Sie den Körper einer platzierten Quelle aus, um den Editor am unteren Rand erneut zu öffnen.

| Signaltyp | Geeignet für | Zu prüfende Einstellungen |
| --- | --- | --- |
| DC | Arbeitspunkteinstellung und konstante Versorgung | DC-Wert und Polarität |
| Sinus | Periodischer analoger Eingang | Offset, Spitzenamplitude, Frequenz, Phase, Verzögerung und Dämpfung |
| Rechteck/Impuls | Schaltvorgänge und Zeitverhalten | Niedriger/hoher Pegel, Verzögerung, Anstiegs-/Abfallzeit, Impulsbreite und Periode |
| Dreieck | Sich wiederholende Rampe | Pegel, Periode und Rampenzeitverlauf |
| Stückweise linear (PWL) | Vorgegebene Abfolge | Aufsteigende Zeit-/Wertepaare, ein Paar pro Zeile |
| Exponentiell | Geformter Übergang | Pegel, Verzögerungen und Zeitkonstanten |
| FM | Frequenzmodulation | Träger- und Modulationseinstellungen |

![Editor der Sinusquelle und Wellenformvorschau](../Images/simulation/source-settings.png)

Die Vorschau entspricht den numerischen Wellenformeinstellungen. Verwenden Sie sie, um einen unerwarteten Offset, Spitzenwert oder Zeitverlauf vor dem Start zu erkennen. Ungültige Einstellungen verhindern den Start. Das Symbol einer Quelle ändert sich je nach Wellenform; eine Stromquelle behält ihren Richtungspfeil bei.

**AC-Amplitude und -Phase sind separate Einstellungen** für die Kleinsignal-Frequenzanalyse. Sie sind unabhängig von der Sinusamplitude der Transientenanalyse. Auch der DC-Vorspannungswert der Quelle und die transiente Wellenform müssen bewusst gewählt werden. Siehe [Analysen](../Simulation-Analyses/) und [das Tutorial zu Quellen](../SPICE-Tutorial-03/).

Neue Quellen und Tastköpfe verwenden einen kompakten Anschlussabstand von 8 mm. Bei älteren, großen Bedienelementen steht im Editor am unteren Rand **Use compact symbol** zur Verfügung. Bei der Umwandlung bleibt der erste Anschluss verankert; vorhandene Verbindungen werden in einem einzigen rückgängig zu machenden Bearbeitungsschritt bis zu den verschobenen Anschlüssen verlängert. Prüfen Sie diese Verbindungen nach der Größenänderung.

## Tastköpfe und Masse
{: #probes-and-ground}

| Werkzeug unter **Simulation → SPICE** | Anschluss | Bedeutung |
| --- | --- | --- |
| **Insert Probe** | Eine Spitze an einem Netz | Spannung relativ zu Masse 0 |
| **Insert Differential Probe** | + und − an zwei Netzen | `V(+) − V(−)` |
| **Insert Current Probe** | In Reihe in einem Zweig | Strom von + nach − |
| **Insert Ground** | Am Bezugsnetz der Schaltung | Verbindet das Stromversorgungssymbol Earth mit dem Wert 0 |

Beim Einfügen eines Tastkopfs/einer Masse wird an einem Draht eingerastet und dieser am Verbindungspunkt aufgetrennt. Prüfen Sie die tatsächliche Position der Spitze und die Polarität. Ein Stromtastkopf ist eine **ideale Spannungsquelle mit null Volt**: Er muss in Reihe geschaltet werden. Wird er parallel zu einer Versorgung angeschlossen, entsteht ein Kurzschluss. Entfernen oder unterbrechen Sie beim Einfügen einer Reihenmessung den ursprünglichen parallelen Draht.

In den Tastkopffeldern werden Erfassung und Anzeigemodus ausgewählt. Arbeitspunkt-Signale können Skalarwerte anzeigen; komplexe AC-Ergebnisse können als Realteil, Betrag, dB und Phase dargestellt werden. Wenn das erforderliche Ergebnis fehlt oder zu einer geänderten Schaltung gehört, erklärt das Feld, warum es nicht verfügbar ist oder erneut berechnet werden muss.

### Gesteuerte Quellen
{: #controlled-sources}

**Insert Controlled Source** stellt eine spannungsgesteuerte Spannungsquelle (**E**) oder eine spannungsgesteuerte Stromquelle (**G**) bereit. Die Ausgangsanschlüsse sind +/− und mit 1/2 nummeriert; die Steuereingänge sind C+/C− und mit 3/4 nummeriert. Schließen Sie beide Seiten des Steuereingangs an und prüfen Sie die Übertragungskennlinie im Editor. Ein Steueranschluss ist kein Ausgangsversorgungsanschluss.

## Virtuelle Laborgeräte
{: #virtual-laboratory-equipment}

Wählen Sie diese unter **Simulation → Lab Equipment** aus. Es handelt sich um Betriebsmodelle mit Erfassungssteuerungen. Die ähnlich benannten Symbole unter **Standard → Test & Measurement** dienen Zeichnungen für den Aufbau eines realen Prüfstands und führen keine Simulationsmessungen durch.

Laden Sie für eine fertig verdrahtete Schaltung [Virtual laboratory.dzn](../examples/simulation/virtual-laboratory.dzn) herunter und verwenden Sie **File → Open**. Dies ist eine zugehörige Demonstrationsdatei und kein benannter Eintrag im integrierten Beispielbrowser.

### Oszilloskop
{: #oscilloscope}

Das Oszilloskop verfügt über zwei Differenzkanäle: **1 A+**, **2 A−**, **3 B+**, **4 B−**. Schließen Sie neben dem positiven Eingang auch jeweils den negativen Eingang an. Die standardmäßige Eingangsimpedanz beträgt **1 MΩ**; dies kann sich auf eine hochohmige Schaltung auswirken.

Verwenden Sie Zeit/div und Volt/div mit der Anzeige von zehn horizontalen und acht vertikalen Teilungen. Die Trigger-Modi sind **Auto**, **Normal** und **Single**. **Acquire** fordert transiente Daten über zehn Zeitteilungen mit einer maximalen Schrittweite von ungefähr Zeit/div geteilt durch 100 an. Wenn Sie die Anzeigeskala nach einem Lauf ändern, wird dadurch keine neue Erfassung erzeugt und es werden keine fehlenden Flanken ergänzt.

Bei AC-Kopplung wird der zeitgewichtete Mittelwert aus dem angezeigten Signal entfernt; dies ist kein physikalisches analoges Hochpass-Eingangsmodell. Bei GND-Kopplung wird null angezeigt, während die Gerätebelastung weiterhin angeschlossen ist. Die Zeit-/Pegelregler des Oszilloskops erleichtern die Untersuchung von Daten; sie machen aus einem unterabgetasteten Lauf keine gültige Zeitmessung.

### Multimeter
{: #multimeter}

Verwenden Sie **VΩ und COM** für Spannung oder Widerstand und **A und COM** für Strom. Eine Strommessung muss in Reihe erfolgen. Der standardmäßige Spannungseingang beträgt **10 MΩ**; im Strommodus wird ein **Bürdenwiderstand von 1 Ω** und eine Messspannungsquelle mit null Volt verwendet. Ein Moduswechsel verändert daher die Schaltungsbelastung und erfordert einen neuen Lauf.

DC zeigt die entsprechende stationäre bzw. mittlere Größe an. AC verwendet den zeitgewichteten Effektivwert ohne DC-Anteil. Bei einem Wert außerhalb des Messbereichs wird **OL** angezeigt. Hierbei handelt es sich um modelliertes Geräteverhalten ohne Simulation von Sicherungs- oder thermischem Ausfall.

Die Widerstandsmessung ist eine separate, vorübergehende Messung ohne Versorgung. Unabhängige Quellen werden unterdrückt und die Geräteanschlüsse für die Messung getrennt. Das unterstützte Netzwerk umfasst R/C/L und Tastköpfe: Kondensatoren sind bei DC offen, Induktivitäten kurzgeschlossen. Aktive Bauteile oder nicht unterstützte Vorlagen machen die Widerstandsmessung nicht verfügbar. Interpretieren Sie sie nicht als Widerstandsmessung an einem beliebigen, unter Spannung stehenden elektronischen Gerät im Stromkreis.

### Funktionsgenerator
{: #function-generator}

Der Generator stellt Sinus-, Impuls-/Rechteck-, Dreieck- und PWL-Wellenformen mit Reglern für Amplitude, Offset, Frequenz und Zeitverlauf bereit. Seine Vorschau zeigt die Wellenform im **Leerlauf**. Durch den standardmäßigen **Ausgangswiderstand von 50 Ω** kann die Amplitude an den Anschlüssen bei angeschlossener Last geringer ausfallen.

Output Off entspricht näherungsweise einem offenen Anschluss mit einer Leckimpedanz von **1 TΩ**. Die Kleinsignal-AC-Amplitude ist weiterhin von der transienten Amplitude getrennt. Prüfen Sie vor dem Vergleich der programmierten Wellenform mit einem Messwert, ob die erforderliche Amplitude als Spitzenwert, Spitze-Spitze-Wert oder Effektivwert angegeben ist.

### Labornetzteil
{: #bench-supply}

Stellen Sie Spannung, Strombegrenzung, Ausgangswiderstand, Aktivierung und optionale Anstiegszeit ein. Das Modell verwendet eine geglättete Verhaltens-Strombegrenzung und einen endlichen Widerstand; das Feld zeigt die gemessenen Werte für V/I und den Betrieb als **CV/CC** an. Wird die Strombegrenzung unter den Lastbedarf abgesenkt, sinkt die gelieferte Spannung.

Das Netzteil kann innerhalb derselben Begrenzung Strom liefern oder aufnehmen. Es handelt sich weder um ein Schaltreglermodell eines Herstellers noch um ein thermisches Modell. Bei deaktiviertem Ausgang wird eine Leckimpedanz von 1 TΩ angenähert. Die Rampenfunktion wirkt sich auf die Transientenanalyse aus; für den DC-Arbeitspunkt wird die zuletzt programmierte Spannung verwendet.

Die numerischen Eigenschaften von Generator und Netzteil können an [Circuit Explorer](../Simulation-Charts-and-Measurements/) gebunden werden, um vorübergehende Einstellungen oder Testbedingungen vorzunehmen. In der Desktop-Version können Gerätefelder in separate Fenster ausgelagert werden; Diagramme lassen sich in beiden Produkten in separate Fenster auslagern.

## Die Belastung ist Teil des Experiments
{: #loading-is-part-of-the-experiment}

Eine ideale Spannungsmessung und ein belasteter Oszilloskopeingang ergeben nicht dieselbe Schaltung. Berücksichtigen Sie vor dem Ergebnisvergleich die Generatorimpedanz, den Bürdenwiderstand des Messgeräts, die Belastung durch den Oszilloskopeingang und gemeinsame Rückleitungen. Verwenden Sie eine Differenzmessung, wenn kein Ende des Signals auf Masse liegt. Schlägt der Lauf nach dem Hinzufügen eines Messgeräts fehl, prüfen Sie dessen Verdrahtung und Modus, bevor Sie die Solvereinstellungen ändern.
