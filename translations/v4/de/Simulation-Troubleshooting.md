---
layout: default
---
# Simulationen beheben
{: #troubleshoot-simulations}

Lesen Sie den Erfassungsstatus und die Diagnoseausgabe, bevor Sie Einstellungen ändern. Unterscheiden Sie zwischen **einem fehlgeschlagenen Lauf**, **einem gültigen Lauf mit unerwartetem Verhalten** und **einer Messung, die im ausgewählten Ergebnis nicht verfügbar ist**. Dafür sind unterschiedliche Prüfungen erforderlich.

## Die Simulation startet nicht
{: #the-simulation-will-not-start}

| Symptom | Prüfung |
| --- | --- |
| Masse fehlt / schwebender Stromkreis | Verbinden Sie ein Stromversorgungssymbol oder ein Label mit dem Wert **0**. Ein separates GND-Label ist nicht automatisch Knoten 0. Prüfen Sie Quellenrückleitungen und isolierte Teilschaltungen. |
| Komponentenmodell fehlt | Wählen Sie das Symbol aus und prüfen Sie **SPICE**. Verwenden Sie ein modelliertes Bibliothekselement oder [fügen Sie eine mitgelieferte oder benutzerdefinierte Definition hinzu](../Bundled-SPICE-Models/). |
| Keine Modelle entsprechen der Suche | Löschen Sie den Suchbegriff oder versuchen Sie es mit einem Bauteilalias oder einer Gerätefamilie. Ein SPICE-Essentials-Symbol zeigt nur seine verifizierten Modelle an. |
| Attribute fehlen oder ungültige Pinzuordnung | Prüfen Sie die SPICE-Eigenschaften der Komponente und die tatsächliche Anschlussreihenfolge des Modells. Instanzüberschreibungen können die Standardwerte ändern. |
| Modell/Include nicht gefunden | Fügen Sie den Modelltext und seine Abhängigkeiten mit übereinstimmenden logischen Dateinamen zum Simulation-Blatt hinzu. Ein lokaler absoluter Pfad oder eine Web-URL wird nicht automatisch abgerufen. |
| Analysedirektiven in einer Komponente | Entfernen Sie veraltete `.op`, `.tran`, `.ac`, `.end` und Laufsteuerungstext aus Komponentenattributen. Das integrierte Simulation-Blatt verwaltet die Analyseinstellungen. |
| XSPICE-Modell im Browser nicht verfügbar | Öffnen Sie die Zeichnung in Desktop, um einen neuen nativen Lauf durchzuführen. Gespeicherte Ergebnisse können weiterhin im Browser untersucht werden. |
| Ungültige Quelle oder ungültiger Bereich | Prüfen Sie Wellenformfelder, ansteigende PWL-Zeitwerte, Start-/Stoppwerte, Sweep-Richtung und positive Frequenz-/Zeitgrößen. |

## Ein Ergebnis ist falsch oder der Solver konvergiert nicht
{: #a-result-is-wrong-or-the-solver-does-not-converge}

**Prüfen Sie zuerst die Schaltung.** Eine Leitung, die über einen Drahtendpunkt hinausragt, oder eine unbenutzte Buchse kann eine unbeabsichtigte Verbindung erzeugen. Prüfen Sie T-Verbindungen, tatsächliche Pinspitzen, Netzlabels und verborgene Versorgungsspannungen. Eine Stromsonde oder ein Messgerät parallel zu einer Quelle kann einen Kurzschluss verursachen. Prüfen Sie anhand der erzeugten Netzliste, was der Simulator erhalten hat.

Prüfen Sie Ausrichtung und Reihenfolge der Modellanschlüsse: Diodenpolarität, Kollektor/Basis/Emitter des BJT, Versorgungspins des Operationsverstärkers und Pinreihenfolge der Teilschaltung. Verwenden Sie aussagekräftige, eindeutige Referenzbezeichnungen und stellen Sie sicher, dass die Quellenreferenz in einer Sweep-/Rausch-/Übertragungseinstellung auf die beabsichtigte Quelle verweist.

Überprüfen Sie den DC-Arbeitspunkt mit Operating Point, bevor Sie die AC-Analyse untersuchen. Schleifen idealer Quellen, schwebende Knoten, abrupte ideale Übergänge und unangemessene Modellparameter können die Lösung einer Schaltung erschweren oder unmöglich machen. Fügen Sie einen physikalisch begründeten Widerstand oder endliche Flankenzeiten hinzu, wenn diese das reale Experiment beschreiben. Reduzieren Sie eine komplexe Schaltung auf den kleinsten fehlerhaften Abschnitt, bevor Sie numerische Optionen ändern.

Prüfen Sie numerische Suffixe: **1M in SPICE-Text bedeutet 1 Milli-Einheit, nicht eine Mega-Einheit**; verwenden Sie `1Meg` für Mega. Prüfen Sie Temperatur, DC-Wert der Quelle und Transienten-/AC-Einstellungen getrennt. Die Transientenamplitude einer Quelle wird nicht automatisch zu ihrer Kleinsignal-AC-Amplitude.

## Die Wellenform sieht unvollständig aus
{: #the-waveform-looks-incomplete}

- Verlängern Sie die Transientendauer, wenn sich der Einschwingvorgang noch nicht stabilisiert hat oder der benötigte Zyklus außerhalb des Laufs liegt.
- Verringern Sie die maximale Schrittweite, um schnelle Flanken oder schmale Impulse aufzulösen. Durch Vergrößern der Anzeige lassen sich fehlende Abtastwerte nicht wiederherstellen.
- Prüfen Sie die ausgewählte Einstellung, Erfassung, Ergebnisdarstellung, Legendenanzeige, Einheiten und Achsenbereiche.
- Verwenden Sie für AC genügend Punkte im Bereich einer schmalen Resonanz und das richtige Eingangs-/Ausgangsverhältnis.
- Wurde der Lauf angehalten oder ist er fehlgeschlagen, prüfen Sie die tatsächliche Datenverfügbarkeit; eine teilweise Kurve ist kein abgeschlossenes Experiment.

## Diagramme oder Messwerte der Sonden sind veraltet
{: #charts-or-probe-readings-are-stale}

Änderungen an Verdrahtung, Werten, Modelltext oder Einstellungen erfordern einen weiteren **Run**. Gespeicherte Erfassungen beziehen sich auf ihre ursprünglichen Eingaben. Die Auswahl im Verlauf macht Änderungen an der Zeichnung nicht rückgängig. Ein mitgeliefertes Tutorial kann mit einem gespeicherten Referenzergebnis geöffnet werden, bevor Sie selbst einen Lauf ausführen.

Verwenden Sie **Simulation → Diagramme anzeigen (Show charts)** oder in Desktop **Ansicht (View) → Diagramme anzeigen (Show Charts)**, wenn der Bereich ausgeblendet ist. Wenn Sie ein automatisch erstelltes Sondendiagramm entfernen, bleibt es entfernt, bis Sie es ausdrücklich erneut hinzufügen. Ein als Pop-out geöffnetes Diagramm kehrt beim Schließen zum Bereich zurück.

## Eine Messung ist nicht verfügbar
{: #a-measurement-is-unavailable}

Prüfen Sie die Signalzuordnung, Einheit, das Zeitfenster, den Schwellenwert und die ausdrücklich festgelegten Anfangs-/Endpegel. Zeitmessungen benötigen vollständige Durchgänge/Zyklen. Eine Einschwingmessung muss innerhalb des angegebenen Endbands enden. Für die Grenzfrequenz werden der angeforderte Schnittpunkt und die Verstärkungsreferenz benötigt; für die Bandbreite sind zwei Schnittpunkte erforderlich. Eine Resonanz an der Sweep-Grenze ist nicht aufgelöst. Nicht unterstützte Geräte-Strom-/Leistungsvektoren werden nicht geschätzt.

Eine nicht verfügbare Anforderung gilt nicht als bestanden. Exportieren Sie die Bedingungen und den Fehlerstatus mit den Studienberichten und lassen Sie nicht konvergierte Toleranzfälle sichtbar. Wenn eine Studie keine auswertbaren Anforderungen enthält, gibt es für sie keine Ertragsschätzung.

## Eine Untersuchung speichern und reproduzieren
{: #saving-and-reproducing-an-investigation}

Bewahren Sie Zeichnung, Modellanhänge, Analyse- und Quelleinstellungen, Temperatur sowie die relevanten Erfassungen zusammen auf. Wenn Sie ohne numerische Ergebnisse gespeichert oder diese zum Verringern der Dateigröße entfernt haben, führen Sie die Simulation erneut aus, um die Diagramme wiederherzustellen. Beibehaltene Skalar- und Berichtsschnappschüsse stellen die fehlenden Wellenformarrays nicht wieder her.

Ein reproduzierbarer Bericht nennt seine Modellannahmen, die Engine, das Messfenster und die Bedingungen. Vergleichen Sie beim Eingrenzen eines Problems mit der Simulatorsprache die [erwarteten Werte des Tutorials](../Simulation-Tutorials/) und dem offiziellen [ngspice-Handbuch](https://ngspice.sourceforge.io/docs.html).
