---
layout: default
---
# Zeichnungen mit mehreren Blättern
{: #multiple-sheet-drawings}

Eine TinyCAD-Zeichnung kann mehrere Schaltplanblätter in **einer Datei** enthalten. Jedes Blatt hat einen eigenen Zeichenbereich und eine Registerkarte unterhalb der Zeichenfläche. Verwenden Sie die Registerkarten, um jeweils an einem Blatt zu arbeiten; zusammen beschreiben die Schaltplanblätter einen Stromkreis.

## Warum mehrere Blätter verwenden?
{: #why-use-multiple-sheets}

Mit mehreren Blättern können Sie einen Entwurf in übersichtliche Abschnitte gliedern, statt alles auf einer überladenen Seite zusammenzudrängen. Zum Beispiel:

| Blatt | Möglicher Inhalt |
| --- | --- |
| **Power** | Eingangsstecker, Schutzschaltung, Spannungsregler und Versorgungsschienen |
| **Control** | Prozessor, Takt, Reset und Programmieranschlüsse |
| **Sensors** | Messeingänge und ihre Schnittstellenschaltungen |
| **Outputs** | Treiber, Relais, Motoren, Anzeigen oder externe Anschlüsse |

Dadurch lässt sich jeder Abschnitt leichter zeichnen, überprüfen und in gut lesbarer Größe drucken. Sie können zusammengehörige Bauteile beieinanderhalten, jeder Seite einen klaren Zweck geben und die Seiten in eine zweckmäßige Leserichtung bringen. Bei einem kleinen Entwurf kann ein einzelnes Blatt dennoch übersichtlicher sein.

Ein Blatt ist Teil der aktuellen Zeichnung. Im Projektmodus können Sie mehrere Blätter mit [hierarchischen Entwürfen](../Hierarchical-Designs/) kombinieren. Platzieren Sie verknüpfte untergeordnete Zeichnungen auf einem beliebigen Schaltplanblatt im übergeordneten Entwurf. Jedes untergeordnete Element kann ebenfalls mehrere Blätter haben.

## Blätter erstellen und wechseln
{: #create-and-switch-sheets}

1. Öffnen Sie Ihre Zeichnung und suchen Sie die Blattregisterkarten unterhalb der Zeichenfläche.
2. Wählen Sie **+** neben den Registerkarten. Der Tooltip lautet **Add new sheet**.
3. Geben Sie einen **Sheet Name** ein, zum Beispiel `Control`, und wählen Sie **Add**.
4. Das neue Blatt wird aktiv. Platzieren Sie dort Bauteile und Leitungen oder verschieben Sie ausgewählte Elemente mit Ausschneiden und Einfügen von einem anderen Blatt.
5. Wählen Sie die Registerkarte eines beliebigen Blatts, um zu diesem zurückzukehren. Beim Wechseln zwischen Blättern geht deren Inhalt nicht verloren.

Verwenden Sie eindeutige, aussagekräftige Namen, damit Leser des Schaltplans den benötigten Abschnitt finden können.

## Blatt umbenennen
{: #rename-a-sheet}

1. Wählen Sie die Registerkarte des Blatts aus.
2. Öffnen Sie das kleine Pfeilmenü neben seinem Namen.
3. Wählen Sie **Rename**, geben Sie den neuen **Sheet Name** ein und wählen Sie dann im Dialogfeld **Rename**.

Beim Umbenennen wird der Seitenname geändert. Bauteilkennzeichnungen und Netzbezeichnungen werden dadurch nicht umbenannt, und elektrische Verbindungen bleiben unverändert.

## Blattreihenfolge ändern
{: #change-the-sheet-order}

Ziehen Sie eine Blattregisterkarte auf eine andere Registerkarte, um sie an diese Position zu verschieben. Sie können auch eine Registerkarte auswählen, ihr Pfeilmenü öffnen und **Move left** oder **Move right** wählen, um sie jeweils um eine Position zu verschieben.

Durch die Neuanordnung ändert sich die Seitenfolge, nicht aber die Bauteile oder die Verbindungen des Stromkreises. Verwenden Sie diese Funktion, um den Versorgungsabschnitt an den Anfang zu setzen, zusammengehörige Funktionen zu gruppieren oder ergänzende Seiten nach dem Hauptstromkreis anzuordnen. Ziehen Sie die **Registerkarte**, wenn Sie Seiten neu anordnen möchten; durch Ziehen eines Bauteils wird dieses stattdessen verschoben.

## Video: Blätter organisieren und mit Bezeichnungen verbinden
{: #video-organise-sheets-and-connect-them-with-labels}

Die Anleitung beginnt mit **Open Example → SPICE tutorial → divider**. Sie benennt das Blatt Circuit in Power um, erstellt Control, ordnet die Registerkarten neu an und verschiebt dann R2 nach Control. Übereinstimmende Bezeichnungen OUT und Masseanschlüsse mit dem Namen 0 verbinden den Spannungsteiler über die beiden Schaltplanblätter hinweg erneut. Die Netlist-Ansicht bestätigt, dass R1 und R2 dasselbe Netz OUT verwenden.

{% include video-player.html src="/v4/videos/simulation/multiple-sheets.mp4" poster="/v4/videos/simulation/multiple-sheets.jpg" caption="Blätter erstellen, umbenennen und neu anordnen. Verwenden Sie dann übereinstimmende Bezeichnungen, um einen Spannungsteiler über Power und Control hinweg zu verbinden." %}

Das Beispiel enthält außerdem ein mit einem Taktsymbol gekennzeichnetes Blatt Simulation. Auf diesem Blatt werden Analyse-Einstellungen und Ergebnisse gespeichert; es unterscheidet sich von einer Schaltplanseite. Alle Schaltplanblätter tragen weiterhin zum selben simulierten Stromkreis bei.

## Verbindungen zwischen Blättern herstellen
{: #make-connections-between-sheets}

Eine Leitung kann nicht physisch auf einer anderen Seite fortgesetzt werden. Verwenden Sie stattdessen **elektrisch wirksame Bezeichnungen mit demselben Namen** an den Punkten, die Sie verbinden möchten. TinyCAD behandelt diese Punkte in allen Schaltplanblättern der Zeichnung als ein Netz.

Beispielsweise kann ein mit `+3V3` bezeichneter Reglersausgang auf Power einen mit `+3V3` bezeichneten Prozessoreingang auf Control versorgen. Ein mit `RESET` bezeichnetes Signal kann einen Resetschaltkreis auf einem Blatt mit einem Prozessor auf einem anderen verbinden. Die Bezeichnungen müssen an den vorgesehenen Leitungen oder Pins angebracht sein.

### Gemeinsame Netzbezeichnung platzieren
{: #place-a-shared-net-label}

1. Zeichnen Sie auf dem ersten Blatt wie gewohnt die lokale Leitung zum Bauteil-Pin.
2. Wählen Sie das Werkzeug **Label** und platzieren Sie dessen elektrischen Verbindungspunkt auf dieser Leitung oder diesem Pin. Daneben platzierter Text reicht nicht aus.
3. Bearbeiten Sie den Bezeichnungstext und geben Sie einen aussagekräftigen Namen ein, zum Beispiel `RESET` oder `I2C_SDA`. Wählen Sie den Bezeichnungstext aus, um ihn zu bearbeiten; ersetzen Sie den Standardtext `Label`.
4. Wechseln Sie zum anderen Blatt und platzieren Sie ein weiteres Label auf der Leitung oder dem Pin, der mit demselben Netz verbunden werden soll.
5. Geben Sie **genau denselben Namen** ein, einschließlich Schreibweise, Leerzeichen und Groß-/Kleinschreibung.
6. Wiederholen Sie dies auf weiteren Blättern, wo dasselbe elektrische Netz benötigt wird.

Verwenden Sie das [Label-Werkzeug](../Labels/) statt des [Text-Werkzeugs](../Text/). Eine Notiz mit der Aufschrift RESET dokumentiert die Zeichnung; ein Label mit der Aufschrift RESET stellt eine elektrische Verbindung her.

### Beispiel: Spannungsteiler auf zwei Blättern
{: #worked-example-a-divider-on-two-sheets}

Teilen Sie den gewöhnlichen 5-V-Spannungsteiler in einen Versorgungsabschnitt und einen Lastabschnitt auf:

| Blatt | Bauteile | Gemeinsame Verbindungen |
| --- | --- | --- |
| **Power** | V1 = 5 V und R1 = 1 kΩ | Die Ausgangsleitung von R1 ist mit **OUT** bezeichnet; der Rückleiter von V1 ist mit Masse **0** verbunden. |
| **Control** | R2 = 1 kΩ | Der obere Pin von R2 ist mit **OUT** bezeichnet und der untere Pin ist mit einem Masse-Symbol mit dem Namen **0** verbunden. |

OUT verbindet R1 und R2 über die Blätter hinweg. Die übereinstimmenden Massebezeichnungen verbinden den Rückleiter von R2 mit Masse 0 auf Power. Zwischen den Seiten ist keine Leitung eingezeichnet, aber der elektrische Stromkreis lautet weiterhin V1 → R1 → R2 → Rückleiter. Bei den ursprünglichen Werten bleibt die Betriebspunkt-Ausgangsspannung 2.5 V.

Im Video wird R2 mit **Cut and Paste** verschoben; dabei bleibt seine Kennzeichnung erhalten, statt ein zweites R2 zu erzeugen. Achten Sie beim Hinzufügen weiterer Bauteile darauf, dass die Kennzeichnungen in der gesamten Zeichnung eindeutig sind, damit Netzlisten und Berichte das vorgesehene Bauteil identifizieren.

## Bezeichnungsnamen gelten für die gesamte Zeichnung
{: #label-names-apply-to-the-whole-drawing}

Gemeinsame Namen sind nützlich, aber dadurch können auch versehentlich nicht zusammengehörige Abschnitte verbunden werden. Eine Bezeichnung namens `OUT` auf drei verschiedenen Blättern verbindet alle drei Stellen; sie gilt nicht nur lokal auf jeder Seite. Verwenden Sie spezifischere Namen wie `SENSOR_OUT` und `AUDIO_OUT`, wenn die Signale getrennt bleiben sollen.

Blattnamen und Registerkartenreihenfolge sorgen nicht für elektrische Trennung. Auch die Form einer Bezeichnung ist lediglich eine visuelle Konvention: Bezeichnungen im Stil plain, input, output und bidirectional mit demselben Namen gehören zum selben Netz. Wählen Sie die Formen so, dass Leser der vorgesehenen Signalrichtung folgen können, und die Namen so, dass sie die Verbindung festlegen.

[Power-Symbole](../Power-symbols/) stellen ebenfalls gemeinsame benannte Versorgungsanschlüsse bereit. Achten Sie auf einheitliche Namen: `+3V3` und `3V3` sind unterschiedliche Namen. Verwenden Sie für SPICE eine echte Verbindung zum Knoten **0**; ein separates Netz namens GND ist nicht automatisch der Massebezug des Simulators.

## Verbindungen zwischen Blättern überprüfen
{: #check-the-cross-sheet-connections}

Verwenden Sie das Modusmenü im unteren Listenbereich, um von **Symbols** zu **Netlist** zu wechseln. Suchen Sie die gemeinsame Bezeichnung und prüfen Sie die verbundenen Bauteilkennzeichnungen und Pin-Nummern. In der Spalte Sheet wird das Hauptelement der Zeile benannt; die Spalte Symbols kann Bauteile anderer Blätter desselben Netzes enthalten. Im Beispiel enthält OUT sowohl R1 als auch R2.

Falls die Verbindung fehlt, prüfen Sie den Anschlusspunkt der Bezeichnung und den genauen Text auf beiden Seiten. Falls nicht zusammengehörige Bauteile dasselbe Netz verwenden, suchen Sie an anderer Stelle in der Zeichnung nach einer wiederverwendeten Bezeichnung. [Design Rules Check](../Design-Rules-Check/) kann bei der Erkennung elektrischer Probleme helfen, aber nicht entscheiden, ob Sie zwei gleich benannte Netze getrennt halten wollten.

Weitere Informationen finden Sie unter [Netlist Editor](../Netlist-Editor/) und [Labels](../Labels/). Führen Sie in einer Simulationszeichnung die Analyse nach einer Änderung des Stromkreises erneut aus, damit das Ergebnis alle aktuellen Schaltplanblätter berücksichtigt.

## Gesamte Zeichnung speichern
{: #save-the-complete-drawing}

**Save** speichert alle Blätter zusammen. Gewöhnliche Zeichnungen verwenden `.dsn`; Zeichnungen mit Simulationsinhalten verwenden [`.dzn`](../Simulation/#dzn-simulation-drawings). Sie müssen nicht jedes Blatt einzeln speichern.

- Zurück zu [Drawing](../User-guide/)
