---
layout: default
---
# Ergebnisse darstellen, messen und vergleichen
{: #plot-measure-and-compare-results}

Verwenden Sie nach einem [Simulationslauf](../Simulation/) Diagramme, um die Wellenform zu untersuchen, und benannte Messungen, um wiederholbare Größen zu erfassen. Circuit Explorer ergänzt temporäre Anpassungen, wiederholte Läufe, Anforderungen und Studienberichte.

Öffnen Sie **Simulationsblatt → Setup** und scrollen Sie dann zu **Circuit Explorer**. Verwenden Sie **Werkzeuge hinzufügen**, um bei Bedarf Messungen, Anpassen / Sweep, Anforderungen, DC-Überlagerung oder Analysis Lab hinzuzufügen. Konfigurierte Werkzeuge erscheinen in der Liste links. **Werkzeug ausblenden** blendet seine Bedienelemente aus, behält aber die gespeicherten Einstellungen bei. Diagramme bleiben im separaten Bereich rechts.

## Diagramme anzeigen und anordnen
{: #show-and-arrange-charts}

Wählen Sie sowohl im Browser als auch in der Desktop-Version in der Symbolleiste **Simulation → Diagramme anzeigen**. In der Desktop-Version gibt es außerdem **Ansicht → Diagramme anzeigen**. Ziehen Sie am linken Rand des rechten Bereichs **Simulationsdiagramme**, um seine Größe zu ändern. Wählen Sie ein Setup und eine Erfassung aus; verwenden Sie **Starten** oder **Stoppen**, ohne den Schaltplan zu verlassen.

Diagramme für Messpunkte werden automatisch hinzugefügt. Ohne Messpunkte erhält ein Setup ein Ausgabediagramm. Verwenden Sie **Diagramm hinzufügen** für einen weiteren Messpunkt oder eine benutzerdefinierte Ansicht und dann **Signale auswählen**. Diagrammtitel können bearbeitet werden. Eine Analyse mit mehreren Diagrammen, etwa eine Rauschanalyse, verfügt über eine Auswahl für Ergebnisdiagramme.

Klicken Sie auf Legendeneinträge, um Kurven auszublenden. Spannung, Strom und andere Größen verwenden beschriftete Achsen; lesen Sie Stromwerte nicht an der Spannungsskala ab. Bei komplexen AC-Daten können Real- und Imaginärteil, Betrag, dB oder Phase angezeigt werden. Der in dB angezeigte Ausgangsbetrag ist nicht automatisch eine Übertragungsverstärkung, sofern der Eingang nicht entsprechend normiert ist.

Verwenden Sie Mausrad oder Pinch-Geste zum Zoomen, Ziehen zum Verschieben, **Umschalt-Ziehen** für einen Bereich und **Einpassen**, um die Ansicht wiederherzustellen. Numerische Cursor untersuchen Abtastpositionen. Bei großen Ergebnissen werden für eine reaktionsschnelle Übersicht reduzierte Anzeigedaten verwendet; beim Zoomen wird diese Ansicht verfeinert. Kompatible fixierte Referenzverläufe werden als gestrichelte Überlagerungen angezeigt.

### Auskoppeln und exportieren
{: #pop-out-and-export}

**Diagramm auskoppeln** öffnet in beiden Produkten ein unabhängiges Fenster. Mehrere Diagramme können ausgekoppelt werden. Beim Schließen eines ausgekoppelten Fensters wird das Diagramm wieder in den Bereich verschoben; × an einem angedockten Diagramm entfernt es. Ausgekoppelte Diagramme verwenden dieselben aktuellen Ergebnisdaten und starten keine separaten Simulationen.

**CSV herunterladen** exportiert alle gespeicherten Abtastwerte für die ausgewählten Signale und deren Skala, einschließlich Imaginärwerten. Der Export ist unabhängig von Anzeigezoom und Abtastung. Die Hauptdiagramme bieten außerdem einen **PNG**-Download. Geben Sie in einem Bericht das ausgewählte Setup, die Erfassung und die Einheiten an, damit andere Leser erkennen können, welches Experiment die Daten beschreiben.

## Die vorbereitete RC-Untersuchung ausprobieren
{: #try-the-prepared-rc-investigation}

Laden Sie [RC low-pass.dzn](../examples/simulation/rc-low-pass.dzn) herunter, öffnen Sie die Datei über **Datei → Öffnen** und starten Sie sie. Diese Begleitdatei ist vom mitgelieferten Tutorial-Beispiel namens **rc-ac** getrennt. Sie enthält vorbereitete Definitionen für Messungen, Anforderungen und Anpassungen.

Bei R1 = 1 kΩ und C = 1 µF beträgt die nominale Eckfrequenz etwa 159,15 Hz. **Messungen** enthält Grenzfrequenz, Verstärkung bei 100 Hz und Phase an der idealen Eckfrequenz; **Anforderungen** prüft, ob die Grenzfrequenz zwischen 150 und 170 Hz liegt.

![Anpassungsbedienelemente des Circuit Explorer in der RC-Begleitzeichnung](../Images/simulation/explorer-tuning.png)

## Anpassen, ohne die gespeicherte Schaltung zu ändern
{: #tune-without-changing-the-saved-circuit}

Wählen Sie unter **Anpassen / Sweep** eine Komponente und eine numerische Eigenschaft aus und klicken Sie dann auf **Anpassungssteuerung hinzufügen**. Wenn Sie eine Schaltplankomponente auswählen, wird sie in der Auswahl vorab ausgewählt. Sie können außerdem unterstützte Quellen-/Instrumenteneinstellungen und benannte Setup-Parameter zuweisen. Beliebiger Text, Ausdrücke und Inhalte von Modelldateien können nicht als Schiebereglerziele verwendet werden.

Die Bedienelemente unterstützen Einheiten, Grenzen, lineare/logarithmische Skalen und die Rasterung auf E12/E24/E96-Vorzugswerte. Nach einer Änderung wird ein Lauf nach etwa 500 ms angesetzt. Temporäre Werte sind von den gespeicherten Komponentenwerten getrennt.

- **Anpassung rückgängig machen** kehrt zur vorherigen temporären Überschreibung zurück.
- **Zurücksetzen** stellt die ursprünglichen Werte und die Erfassung wieder her.
- **Übernehmen** schreibt die Überschreibungen als eine rückgängig machbare Bearbeitung in die Zeichnung.

Eine numerische Eigenschaft wirkt sich nur dann auf die Schaltung aus, wenn die SPICE-Vorlage der Komponente sie tatsächlich verwendet. Gehen Sie nicht davon aus, dass eine Änderung an einem nicht verwendeten Attribut das Modell verändert.

### Sweeps mit einer Variablen
{: #one-variable-sweeps}

Klappen Sie **Sweep mit einer Variablen** auf und wählen Sie ein Bedienelement aus. Verwenden Sie 2–100 lineare/logarithmische Punkte oder 1–100 explizite Werte, getrennt durch Leerzeichen oder Semikolons. **Sweep starten** führt die ausgewählte Analyse für jeden Wert aus. **Abbrechen** verhindert die Planung weiterer Fälle und erhält abgeschlossene Ergebnisse.

Die RC-Begleitdatei enthält die vorbereiteten Werte 1 kΩ, 2,2 kΩ, 4,7 kΩ, 6,8 kΩ und 10 kΩ. Die idealen Grenzfrequenzen betragen etwa 159,15, 72,34, 33,86, 23,41 und 15,92 Hz. Vergleichen Sie Überlagerungen oder eine benannte Messgröße mit dem Parameterwert. Dies unterscheidet sich von der [DC-Sweep-Analyse](../Simulation-Analyses/#dc-sweep), bei der eine unabhängige Quelle innerhalb einer DC-Analyse variiert wird.

Sweep-Definitionen, Werte, Einheiten, Laufstatus und erfasste Messgrößen werden in `.dzn` gespeichert. **Gespeicherter Sweep** ruft eine Gruppe erneut auf. Beim Entfernen der Rohdaten werden Wellenformüberlagerungen entfernt, erfasste Skartabellen und Berichtmetadaten können jedoch erhalten bleiben. Es werden bis zu 100 Sweep-Gruppen aufbewahrt, vorbehaltlich der üblichen Erfassungs- und Datenlimits.

## Benannte Messungen definieren
{: #define-named-measurements}

Fügen Sie unter **Messungen** einen Namen hinzu, wählen Sie ein Signal/eine Komponente aus und erweitern Sie deren Einstellungen. Legen Sie ein aussagekräftiges Zeit-/Frequenzfenster sowie gegebenenfalls erforderliche Pegel oder Referenzen fest. Zuordnungen zu Komponenten/Messpunkten verwenden Blattidentität und Referenz, sodass sie ein erneutes Öffnen überstehen können.

![Vorbereitete Messungen von Grenzfrequenz, Verstärkung und Phase](../Images/simulation/explorer-measurements.png)

| Messung | Interpretation |
| --- | --- |
| Wert, Minimum, Maximum, Spitze-Spitze | Ein Signalwert an einer Position oder Extremwerte innerhalb des ausgewählten Fensters |
| Mittelwert, Effektivwert, Welligkeits-Effektivwert | Zeitgewichtete Transientenmessgrößen; beim Welligkeits-Effektivwert wird der Mittelwert entfernt |
| Integral | Fläche über die Zeit; die Integration von Watt ergibt Joule |
| Anstiegs-/Abfallzeit | Erster vollständiger Übergang von 10–90 % zwischen den angegebenen niedrigen/hohen Pegeln |
| Periode, Frequenz, Tastverhältnis, Impulsbreite | Erster vollständiger Zyklus/Impuls mit einem expliziten Schwellenwert oder dem mittleren Pegel des Fensters |
| Verzögerung | Erster steigender Nulldurchgang des Ausgangs minus erster Nulldurchgang der Referenz beim selben Schwellenwert |
| Überschwingen/Unterschwingen | Abweichung relativ zu den angegebenen Anfangs-/Endpegeln und der Sprunghöhe |
| Einschwingzeit | Letzter Eintritt in das Toleranzband des Endwerts, gemessen ab Fensterbeginn |
| Zeitkonstante | Erster Übergang durch Anfangswert + (Endwert − Anfangswert) × (1 − 1/e), gemessen ab Fensterbeginn |
| AC-Verstärkung/Phase | Komplexes Verhältnis Ausgang/Eingang bei der ausgewählten Frequenz |
| Grenzfrequenz/Bandbreite | Halb-Leistungs-Durchgänge, −3,0103 dB relativ zur ausgewählten Verstärkungsreferenz |
| Resonanz | Größter innerer Betragspeak; ein Maximum am Rand gilt nicht als nachgewiesene Resonanz |
| Weitere Antwortmessgrößen | Durchlassbereichswelligkeit, Sperrbereichsdämpfung, Betrag der Portimpedanz und Gruppenlaufzeit |

Bei der transienten Integration werden ungleiche Zeitschritte und interpolierte Fensterendpunkte berücksichtigt. Der Effektivwert enthält den Gleichanteil; beim Welligkeits-Effektivwert wird er entfernt. Die Verzögerung kann negativ sein, wenn der Ausgangsübergang vor der Referenz erfolgt. Zeitmessgrößen benötigen einen ausreichenden Teil des betreffenden Übergangs oder Zyklus innerhalb des Fensters.

Geben Sie für Sprungmessgrößen Anfangs-/Endpegel an. Ein falscher Endpegel führt zu irreführenden Einschwing- und Überschwingwerten. Ein nicht eingeschwungener letzter Abtastwert, ein fehlender Übergang, eine mehrdeutige Zuordnung, eine nicht übereinstimmende Einheit oder ein ungültiges Fenster ergibt **nicht verfügbar** und keinen erfundenen Nullwert.

Verwenden Sie für die Grenzfrequenz eine explizite lineare Referenzverstärkung oder **Spitze**. Eine Referenz von eins eignet sich für den einfachen RC-Filter, ein Verstärker mit Verstärkung 20 benötigt jedoch eine andere Referenz. Für die Bandbreite sind zwei gültige Durchgänge erforderlich; die Frequenzinterpolation erfolgt logarithmisch. Ein beliebiger Peak am Rand des Sweeps belegt keine Resonanz.

## Anforderungen und DC-Überlagerungen
{: #requirements-and-dc-overlays}

Verwenden Sie **Anforderungen**, um eine benannte Messung mit **mindestens**, **höchstens** oder einem inklusiven Bereich **zwischen** zu prüfen. Die Einheiten müssen übereinstimmen. Die Ergebnisse lauten **bestanden**, **nicht bestanden** oder **nicht verfügbar**; eine nicht verfügbare Messgröße bedeutet nicht, dass eine Anforderung bestanden wurde.

![Die RC-Grenzfrequenzanforderung mit einem expliziten zulässigen Bereich](../Images/simulation/explorer-requirements.png)

Wählen Sie eine verfügbare Messung aus, um ihre Belege und die anwendbare Hervorhebung im Schaltplan zu prüfen. Bewahren Sie Messdefinitionen, Fenster und Schwellenwerte zusammen mit exportierten Ergebnissen auf. Die allgemeine Hervorhebung zwischen Messpunkten in beide Richtungen ist nicht für alle Signal- oder Modelltypen vollständig verfügbar.

Die DC-Schaltplanüberlagerung benötigt eine aktuelle, abgeschlossene Arbeitspunkt-Erfassung. Die Spannung bezieht sich auf 0; die Stromrichtung folgt der konfigurierten Reihenfolge der Anschlüsse. Die aufgenommene Leistung ist positiv, daher kann eine speisende Quelle eine negative Leistung aufweisen. Der ideale Widerstandsstrom kann aus V/R abgeleitet werden; nicht unterstützte Bauteilströme werden ausgelassen, statt erfunden zu werden.

## Analysis Lab
{: #analysis-lab}

![Workflows des Analysis Lab in Circuit Explorer](../Images/simulation/analysis-lab.png)

### Frequenz- und Verstärkerverhalten
{: #frequency-and-amplifier-response}

Wählen Sie Eingang/Ausgang, Frequenzbereich und Ablesefrequenz aus. Führen Sie AC aus, um Verstärkung, Phase, Grenzfrequenz, Bandbreite, Resonanz, Güte des Bandpasses und Gruppenlaufzeit zu untersuchen. Die Bandpassgüte bedeutet `f₀ / half-power bandwidth`. Übertragungsfunktionsberechnungen verwenden ein explizit benanntes Anregungssignal. Für die Portimpedanz ist eine gezielte Spannungs-/Strom-Testkonfiguration erforderlich; ein beliebiges Knotenverhältnis ist keine Schleifenverstärkungsmessung.

### Toleranzen und Eckfälle
{: #tolerance-and-corners}

Bei einer Monte-Carlo-Studie werden Läufe mit konfigurierten Bauteilverteilungen wiederholt: begrenzte Gleichverteilung mit ± Toleranz oder unbegrenzte Normalverteilung, angegeben durch die Standardabweichung. Legen Sie einen vorzeichenlosen Zufalls-Seed und 2–100 Fälle fest. Durch Wiederverwendung des Seeds und Setups ist die Stichprobenziehung reproduzierbar. Vollständig positiv korrelierte Gruppen verwenden dieselbe standardisierte Ziehung und müssen denselben Verteilungstyp nutzen.

Nichtpositive abgetastete physikalische Widerstands-, Kapazitäts-, Induktivitäts- oder Frequenzwerte gelten als fehlgeschlagene Fälle. Untersuchen Sie Fehler, statt sie stillschweigend auszuschließen. Mittelwert, Stichprobenstandardabweichung und Histogramme beschreiben die gezogenen Stichproben, nicht alle möglicherweise gefertigten Bauteile.

Bei der Eckfallsuche werden bis zu sechs unabhängige Variablen beziehungsweise 64 Eckfälle aufgezählt. Monte-Carlo-Korrelationsgruppen werden ignoriert. Das gemeldete schlechteste beobachtete Ergebnis ist kein Beweis für den globalen schlechtesten Fall zwischen den Eckfällen. Der Ertrag ist unter den eingegebenen Modell-/Verteilungsannahmen illustrativ; eine Studie ohne auswertbare Anforderungen liefert keine Ertragsschätzung.

### Testfälle
{: #test-cases}

Erfassen Sie eine Analyse, Parameter, Definitionen und Zuordnungen für Kurven/Messungen/Anforderungen als Fall. Geben Sie den Fällen unterschiedliche Temperatur- oder Parameter-, Anregungs- und Lastüberschreibungen und führen Sie dann die Testsuite aus. Die Fälle verwenden den **aktuellen Schaltplan und die aktuellen Modelle gemeinsam**; sie sind keine unabhängigen historischen Schaltungsrevisionen. Jeder Lauf zeichnet die Identität seiner Eingaben auf.

JSON-Berichte enthalten Bedingungen, Ergebnisse und Studienverlauf. Studien werden nacheinander ausgeführt und können abgebrochen werden; fehlgeschlagene oder nicht konvergierte Fälle bleiben sichtbar. Definitionen, Seed, Fallbedingungen und Gruppenreferenzen bleiben in `.dzn` erhalten. Die letzten 100 Studiengruppen werden innerhalb der üblichen Ergebnislimits aufbewahrt.

### Leistung, Wirkungsgrad und Belastung
{: #power-efficiency-and-stress}

Wählen Sie unterstützte Leistungssignale von Komponenten und explizite Grenzwerte für Spitzen-Spannung, -Strom oder -Leistung aus. Messungen von Mittelwert/Effektivwert/Integral liefern Durchschnittsleistung, Effektivstrom und Energie. Für den Wirkungsgrad sind eine korrekt vorzeichenbehaftete speisende Eingangsgrenze und eine verbrauchende Nutzlastgrenze erforderlich. Nicht unterstützte oder mehrdeutige Bauteilströme führen dazu, dass das Ergebnis nicht verfügbar ist.

Kleinsignal-AC ist kein Großsignal-Belastungstest. Ein in TinyCAD eingegebener numerischer Grenzwert fügt weder ein thermisches Gehäusemodell noch eine Impulsbelastbarkeit oder einen Schutzmechanismus hinzu. Verwenden Sie für die Fragestellung geeignete Transientenbedingungen und Modelle und dokumentieren Sie deren Annahmen im Bericht.

## Aktuelle Einschränkungen
{: #current-limits}

Die implementierten Workflows umfassen keine FFT-/Klirrfaktoranalyse, automatische Fehlereinbringung, uneingeschränkte mehrdimensionale Sweeps, automatische Optimierung oder gemeinschaftliche Live-/Pause-Funktion. Prüfen Sie bei der Auswertung von Ergebnissen den Status des Laufs (abgeschlossen/gestoppt/fehlgeschlagen) und die tatsächliche Datenverfügbarkeit. Siehe [Fehlerbehebung](../Simulation-Troubleshooting/), wenn eine Messgröße oder Erfassung nicht verfügbar ist.
