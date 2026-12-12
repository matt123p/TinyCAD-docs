---
layout: default
---
# Eine Analyse auswählen
{: #choose-an-analysis}

Wählen Sie im Tab **Setup** eines [Simulationsblatts](../Simulation/) eine Analyse aus. Wählen Sie sie entsprechend der Frage aus, die Sie beantworten möchten. Eine zeitabhängige Sinuswelle und ein AC-Frequenzdurchlauf sind unterschiedliche Experimente, selbst wenn sie dasselbe Quellensymbol verwenden.

| Analyse | Frage | Hauptausgabe |
| --- | --- | --- |
| **Arbeitspunkt** | Wie lauten die DC-Vorspannungen und -Ströme? | Skalarwerte |
| **Transient** | Was geschieht nach einer Änderung oder über wiederholte Zyklen hinweg? | Signale über der Zeit |
| **AC** | Wie ändert sich ein Kleinsignal mit der Frequenz? | Komplexe Signale über der Frequenz |
| **DC-Sweep** | Wie ändert sich das DC-Verhalten, wenn eine unabhängige Quelle variiert wird? | Signale über dem Quellenwert |
| **Rauschen** | Welches Rauschen erreicht den gewählten Ausgang? | Spektrale und integrierte Rauschdiagramme |
| **Übertragungsfunktion** | Wie lautet die DC-Kleinsignalübertragung einer benannten Quelle? | Verstärkung sowie Eingangs-/Ausgangswiderstand |
| **Pol-Nullstellen** | Wo liegen die Pole und Nullstellen der konfigurierten Übertragung? | Komplexe Pol-/Nullstellen-Ergebnisse |

## Arbeitspunkt
{: #operating-point}

Die Arbeitspunktanalyse ermittelt eine stationäre DC-Lösung. Ideale Kondensatoren sind bei DC Unterbrechungen und ideale Induktivitäten Kurzschlüsse. Nichtlineare Bauelemente wie Dioden und Transistoren werden unter ihren Vorspannungsbedingungen berechnet. Prüfen Sie diese Analyse, bevor Sie den Frequenzgang eines Transistorverstärkers untersuchen: Ein falsch vorgespannter Transistor wird um den falschen Zustand linearisiert.

Verwenden Sie **Data** für Knotenspannungen und Zweigströme. Die Spannung bezieht sich auf Masse 0. Das Vorzeichen des Stroms folgt der festgelegten Anschlussreihenfolge des Bauelements; ein negativer Versorgungsstrom kann einfach bedeuten, dass die Versorgung Leistung abgibt. Das [DC-Tutorial](../SPICE-Tutorial-02/) behandelt Spannung, Strom und Leistung.

![Skalarwerte für Spannung und Strom aus dem aktuellen Arbeitspunktlauf des Spannungsteilers](../Images/simulation/simulation-data.png)

## Transient: Verhalten über die Zeit
{: #transient-behaviour-over-time}

Legen Sie die **Dauer** so fest, dass sie das Ereignis und den Teil der Antwort umfasst, den Sie messen möchten. Legen Sie den **Maximalschritt** so klein fest, dass das schnellste wesentliche Merkmal aufgelöst wird. Bei einem Impuls kann das seine Flanke sein und nicht seine Wiederholperiode. Eine glatt wirkende Anzeige kann Übergänge, die der Solver nicht aufgelöst hat, nicht wiederherstellen.

Für einen ladenden RC-Kreis ist die Zeitkonstante `τ = R × C`. Etwa fünf Zeitkonstanten zeigen den größten Teil des Einschwingvorgangs eines Systems erster Ordnung. Simulieren Sie bei Welligkeit oder Effektivwert genügend Zyklen, bis ein stationärer Zustand erreicht ist, und messen Sie ein späteres Zeitfenster, statt unbeabsichtigt den Einschaltvorgang einzubeziehen.

Der Solver verwendet adaptive Zeitschritte. Der Maximalschritt begrenzt die Schrittweite; er garantiert kein gleichmäßig verteiltes Abtastzeitgitter. Messalgorithmen berücksichtigen die tatsächlichen Abtastzeitpunkte. Das Zoomen im Diagramm ändert die Anzeige, nicht den Abtastzeitschritt der Datenerfassung.

Standardmäßig ermittelt ein transienter Lauf zunächst einen DC-Arbeitspunkt. Die Option für Anfangsbedingungen, mit der dieser Schritt übersprungen wird, entspricht SPICE **UIC**. Verwenden Sie sie gezielt, wenn der festgelegte Anfangszustand Teil des Experiments ist; sie ist keine allgemeine Abhilfe für einen falsch angeschlossenen Schaltkreis. Siehe [Aufladen eines RC-Kreises](../SPICE-Tutorial-04/) und [Gleichrichtung und Welligkeit](../SPICE-Tutorial-06/).

## AC: Kleinsignal-Frequenzgang
{: #ac-small-signal-frequency-response}

Die AC-Analyse ermittelt zunächst den Arbeitspunkt, linearisiert dort nichtlineare Bauelemente und berechnet die Antwort auf eine kleine sinusförmige Störung. Sie durchläuft **keinen** großen transienten Sinus bis zur Begrenzung. Verwenden Sie die transiente Analyse für Begrenzung, Verzerrung und Großsignalauslenkungen.

Legen Sie Start- und Stoppfrequenz sowie die Anzahl der Punkte pro Dekade fest. Ein logarithmischer Durchlauf ist nützlich, wenn mehrere Größenordnungen untersucht werden. Erhöhen Sie die Frequenzauflösung in der Nähe einer schmalen Resonanz oder eng beieinanderliegender Knickfrequenzen.

Legen Sie die **AC-Amplitude** und Phase der Quelle getrennt von ihren Einstellungen für die transiente Wellenform fest. Eine AC-Amplitude von **1 V** mit einer Phase von **0°** erleichtert die Interpretation einer Spannungsübertragung mit einem Eingang. Eine transiente Sinusamplitude allein aktiviert keine AC-Anregung. Berechnen Sie für einen allgemeinen Eingang das komplexe Verhältnis `V(out) / V(in)`; die Ausgangsspannung allein entspricht nicht immer der Verstärkung.

![Einstellungen für den AC-Durchlauf des mitgelieferten RC-Filters](../Images/simulation/ac-setup.png)

Für einen Tiefpass erster Ordnung mit R = 1 kΩ und C = 1 µF gilt `fc = 1 / (2πRC) ≈ 159.15 Hz`. Bei dieser Frequenz hat ein Filter mit Einheitsverstärkung im Durchlassbereich eine Verstärkung von etwa 0,707 oder −3,0103 dB und eine Phase von etwa −45°. Das [Filter-Tutorial](../SPICE-Tutorial-05/) zeigt Betrag, dB und Phase.

![Tatsächliche AC-Ergebnisse aus einem aktuellen Browserlauf des RC-Beispiels](../Images/simulation/ac-charts.png)

## DC-Sweep
{: #dc-sweep}

Wählen Sie die **Quellenreferenz**, beispielsweise `V1`, und geben Sie Start-, Stopp- und Schrittwerte ein. Die Referenz bezeichnet eine unabhängige Spannungs- oder Stromquelle; sie ist kein Netzlabel. Wählen Sie einen Schritt, der vom Start- zum Stoppwert führt.

Ein DC-Sweep berechnet nacheinander eine Reihe von Vorspannungszuständen. Er eignet sich für die I-V-Kennlinie einer Diode oder die statische Übertragungskennlinie eines Verstärkers. Er modelliert weder, wie schnell sich die Quelle ändert, noch die während einer Rampe gespeicherte Ladung. Verwenden Sie dafür eine zeitabhängige Wellenform und eine transiente Analyse.

Diese Analyse unterscheidet sich von einem **Einparametervariationslauf im Circuit Explorer**, bei dem eine ausgewählte Analyse wiederholt ausgeführt und dabei ein numerischer Bauteil- oder Setup-Parameter geändert wird. Variieren Sie beispielsweise R1 über fünf Werte und wiederholen Sie eine AC-Analyse, um die Knickfrequenzen des Filters zu vergleichen.

## Rauschen
{: #noise}

Geben Sie die Eingangsquelle und die Ausgangs-/Referenzknoten sowie den Frequenzbereich und die Auflösung an. Der Ausgang ist eine Spannungsdifferenz; prüfen Sie die gewählte Referenz. Die Rauschanalyse verwendet Kleinsignal-Rauschbeiträge um den Arbeitspunkt. Sie benötigt rauschtaugliche Bauelementmodelle; einem idealen, rauschfreien Verhaltensblock wird nicht automatisch das Rauschspektrum eines realen Bauelements zugeordnet.

Wählen Sie das richtige Ergebnisdiagramm aus: **spektrale** und **integrierte** Rauschgrößen sind unterschiedliche Größen. Beachten Sie die dargestellten Einheiten; eine Amplitudendichte in V/√Hz ist erst nach der Integration über eine definierte Bandbreite eine Spannung. Siehe [Untersuchungen im Entwurf](../SPICE-Tutorial-10/).

## Übertragungsfunktion und Pol-Nullstellen
{: #transfer-function-and-pole-zero}

**Übertragungsfunktion** (`.tf`) verwendet eine explizit benannte unabhängige Quelle und einen Ausgangsanschluss, um die DC-Kleinsignalverstärkung sowie den Eingangs- und Ausgangswiderstand zu berechnen. Sie ist nicht der vollständige Frequenzdurchlauf einer AC-Analyse. Prüfen Sie die Quellenreferenz und ob der Ausgang relativ zum richtigen Knoten gemessen wird.

Die **Pol-Nullstellen-Analyse** untersucht die Pole und Nullstellen der konfigurierten Kleinsignalübertragung. Anschluss und Übertragungsfunktion sind entscheidend: Es handelt sich nicht um eine Suche nach jedem möglichen Verhalten eines Schaltplans. Interpretieren Sie die Ergebnisse in der komplexen Ebene zusammen mit den AC- und Transient-Ergebnissen, statt sie als Ersatz für ein korrekt vorgespanntes Modell zu betrachten.

## Temperatur, Einheiten und Parameter
{: #temperature-units-and-parameters}

Die Setup-Temperatur wird in **°C** angegeben. Sie beeinflusst Bauelemente, deren Modelle eine Temperaturabhängigkeit implementieren; sie fügt einem idealen Bauteil keine thermische Physik hinzu. Benannte Setup-Parameter ermöglichen die Wiederverwendung eines numerischen Werts in kompatiblen SPICE-Ausdrücken und Explorationsbindungen.

Numerische Steuerelemente akzeptieren technische Schreibweisen wie `5ms`, `10us` und `1kHz`. In **SPICE-Text** gelten für Suffixe die SPICE-Regeln: `k` bedeutet Kilo, `u` Mikro, `n` Nano und **`m` oder `M` bedeutet Milli**. Schreiben Sie **`Meg`** für Mega, beispielsweise `1Meg` für ein Megaohm. Gehen Sie nicht davon aus, dass `1M` eine Million bedeutet.

Eine einfache Berechnung der Zeitkonstante oder Knickfrequenz ist eine nützliche Plausibilitätsprüfung. Sie ersetzt jedoch nicht die Berücksichtigung der Belastung: Der Ausgangswiderstand eines Generators, der Eingangswiderstand eines Messgeräts oder eine nachfolgende Stufe können die tatsächliche Antwort verändern.

Die vollständige Syntax der Analysen und das Verhalten der Modelle finden Sie im offiziellen [ngspice-Handbuch](https://ngspice.sourceforge.io/docs.html). Informationen zu TinyCAD-Steuerelementen finden Sie unter [Quellen und Messgeräte](../Simulation-Sources-and-Instruments/) oder [Diagramme und Messungen](../Simulation-Charts-and-Measurements/).
