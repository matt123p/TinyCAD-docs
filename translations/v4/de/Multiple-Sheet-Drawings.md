---
layout: default
---
# Mehrere Blätter in einer Datei verwenden
{: #use-multiple-sheets-in-one-file}

Eine TinyCAD-Zeichnung kann mehrere Schaltplanblätter in **einer Datei** enthalten. Jedes Blatt hat einen eigenen Zeichenbereich und eine Registerkarte unterhalb der Zeichenfläche. Verwenden Sie die Registerkarten, um jeweils auf einem Blatt zu arbeiten; gemeinsam beschreiben die Schaltplanblätter einen Stromkreis.

## Warum mehrere Blätter verwenden?
{: #why-use-multiple-sheets}

Mit mehreren Blättern können Sie einen Entwurf in übersichtliche Abschnitte gliedern, anstatt alles auf eine überfüllte Seite zu quetschen. Zum Beispiel:

| Blatt | Mögliche Inhalte |
| --- | --- |
| **Power** | Eingangsstecker, Schutzschaltungen, Spannungsregler und Versorgungsschienen |
| **Control** | Prozessor, Takt, Reset und Programmieranschlüsse |
| **Sensors** | Messeingänge und ihre Schnittstellenschaltungen |
| **Outputs** | Treiber, Relais, Motoren, Anzeigen oder externe Anschlüsse |

So lässt sich jeder Abschnitt leichter zeichnen, prüfen und in gut lesbarer Größe drucken. Sie können zusammengehörige Bauteile beieinander halten, jeder Seite einen klaren Zweck geben und die Seiten in eine sinnvolle Lesereihenfolge bringen. Bei einem kleinen Entwurf ist ein einzelnes Blatt möglicherweise dennoch übersichtlicher.

Ein Blatt ist Teil der aktuellen Zeichnung. Im Projektmodus können Sie mehrere Blätter mit [hierarchischen Entwürfen](../Hierarchical-Designs/) kombinieren. Platzieren Sie verknüpfte untergeordnete Zeichnungen auf einem beliebigen Schaltplanblatt des übergeordneten Entwurfs. Jedes untergeordnete Dokument kann ebenfalls mehrere Blätter enthalten.

## Blätter erstellen und wechseln
{: #create-and-switch-sheets}

1. Öffnen Sie Ihre Zeichnung und suchen Sie die Blattregisterkarten unterhalb der Zeichenfläche.
2. Wählen Sie **+** neben den Registerkarten. Der Tooltip lautet **Add new sheet** (Neues Blatt hinzufügen).
3. Geben Sie einen **Sheet Name** (Blattnamen) ein, z. B. `Control`, und wählen Sie **Add** (Hinzufügen).
4. Das neue Blatt wird aktiv. Platzieren Sie dort Bauteile und Leitungen oder verschieben Sie ausgewählte Elemente mit Ausschneiden und Einfügen von einem anderen Blatt.
5. Wählen Sie die Registerkarte eines beliebigen Blatts, um zu diesem zurückzukehren. Beim Wechseln zwischen Blättern geht deren Inhalt nicht verloren.

Verwenden Sie eindeutige, aussagekräftige Namen, damit Leser des Schaltplans den benötigten Abschnitt finden können.

## Ein Blatt umbenennen
{: #rename-a-sheet}

1. Wählen Sie die Registerkarte des Blatts.
2. Öffnen Sie das kleine Pfeilmenü neben dem Namen.
3. Wählen Sie **Rename** (Umbenennen), geben Sie den neuen **Sheet Name** (Blattnamen) ein und wählen Sie dann im Dialogfeld **Rename** (Umbenennen).

Durch das Umbenennen ändert sich der Seitenname. Bauteilkennzeichnungen oder Netzbezeichnungen werden dadurch nicht umbenannt, und elektrische Verbindungen bleiben unverändert.

## Blattreihenfolge ändern
{: #change-the-sheet-order}

Ziehen Sie eine Blattregisterkarte auf eine andere Registerkarte, um sie an diese Position zu verschieben. Sie können auch eine Registerkarte auswählen, ihr Pfeilmenü öffnen und **Move left** (Nach links verschieben) oder **Move right** (Nach rechts verschieben) wählen, um sie jeweils um eine Position zu verschieben.

Durch die Neuanordnung ändert sich die Seitenfolge, nicht aber die Bauteile oder die Verbindungen des Stromkreises. Verwenden Sie diese Funktion, um den Versorgungsabschnitt an den Anfang zu stellen, zusammengehörige Funktionen zu gruppieren oder ergänzende Seiten hinter dem Hauptstromkreis anzuordnen. Ziehen Sie die **Registerkarte**, wenn Sie Seiten neu anordnen möchten; beim Ziehen eines Bauteils wird stattdessen dieses Bauteil verschoben.

## Video: Blätter organisieren und mit Bezeichnungen verbinden
{: #video-organise-sheets-and-connect-them-with-labels}

Die Anleitung beginnt mit **Open Example → SPICE tutorial → divider**. Sie benennt das Blatt Circuit in Power um, erstellt Control, ordnet die Registerkarten neu und verschiebt anschließend R2 nach Control. Übereinstimmende Bezeichnungen OUT und Masseverbindungen mit dem Namen 0 verbinden den Spannungsteiler über die beiden Schaltplanblätter hinweg. Die Netzlistenansicht bestätigt, dass R1 und R2 dasselbe Netz OUT verwenden.

{% include video-player.html src="/v4/videos/simulation/multiple-sheets.mp4" poster="/v4/videos/simulation/multiple-sheets.jpg" caption="Blätter erstellen, umbenennen und neu anordnen; anschließend einen Spannungsteiler mit übereinstimmenden Bezeichnungen über Power und Control hinweg verbinden." %}

Das Beispiel enthält außerdem ein mit einem Uhrsymbol gekennzeichnetes Blatt Simulation. Dieses Blatt speichert Analyse-Einstellungen und Ergebnisse; es unterscheidet sich von einer Schaltplanseite. Alle Schaltplanblätter tragen weiterhin zum selben simulierten Stromkreis bei.

## Verbindungen zwischen Blättern herstellen
{: #make-connections-between-sheets}

Eine Leitung kann nicht physisch auf einer anderen Seite fortgeführt werden. Verwenden Sie stattdessen **elektrisch wirksame Bezeichnungen mit demselben Namen** an den Punkten, die Sie verbinden möchten. TinyCAD behandelt diese Punkte auf allen Schaltplanblättern der Zeichnung als ein Netz.

Zum Beispiel kann ein mit `+3V3` bezeichneter Reglereingang auf Power einen mit `+3V3` bezeichneten Prozessoreingang auf Control versorgen. Ein mit `RESET` bezeichnetes Signal kann eine Reset-Schaltung auf einem Blatt mit einem Prozessor auf einem anderen verbinden. Die Bezeichnungen müssen an den vorgesehenen Leitungen oder Pins angebracht sein.

### Gemeinsame Netzbezeichnung platzieren
{: #place-a-shared-net-label}

1. Zeichnen Sie auf dem ersten Blatt wie gewohnt die lokale Leitung zum Bauteil-Pin.
2. Wählen Sie das Werkzeug **Label** (Bezeichnung) und platzieren Sie dessen elektrischen Verbindungspunkt auf der Leitung oder dem Pin. Text in der Nähe reicht nicht aus.
3. Bearbeiten Sie den Bezeichnungstext und vergeben Sie einen eindeutigen Namen, z. B. `RESET` oder `I2C_SDA`. Wählen Sie den Bezeichnungstext aus, um ihn zu bearbeiten; ersetzen Sie den Standardtext `Label`.
4. Wechseln Sie zum anderen Blatt und platzieren Sie dort eine weitere Bezeichnung auf der Leitung oder dem Pin, die bzw. der mit demselben Netz verbunden werden soll.
5. Geben Sie **genau denselben Namen** ein, einschließlich Schreibweise, Leerzeichen und Groß-/Kleinschreibung.
6. Wiederholen Sie den Vorgang auf weiteren Blättern, wo dasselbe elektrische Netz benötigt wird.

Verwenden Sie das [Werkzeug „Label“](../Labels/) statt des [Werkzeugs „Text“](../Text/). Eine Notiz mit dem Text RESET dokumentiert die Zeichnung; eine Bezeichnung mit dem Text RESET stellt eine elektrische Verbindung her.

### Beispiel: Spannungsteiler auf zwei Blättern
{: #worked-example-a-divider-on-two-sheets}

Teilen Sie den einfachen 5-V-Spannungsteiler in einen Versorgungsabschnitt und einen Lastabschnitt auf:

| Blatt | Bauteile | Gemeinsame Verbindungen |
| --- | --- | --- |
| **Power** | V1 = 5 V und R1 = 1 kΩ | Die Ausgangsleitung von R1 ist mit **OUT** bezeichnet; der Rückleiter von V1 ist mit Masse **0** verbunden. |
| **Control** | R2 = 1 kΩ | Der obere Pin von R2 ist mit **OUT** bezeichnet und der untere Pin mit einem Masse-Versorgungssymbol namens **0** verbunden. |

OUT verbindet R1 und R2 über die Blätter hinweg. Die übereinstimmenden Massennamen verbinden den Rückleiter von R2 mit Masse 0 auf Power. Zwischen den Seiten ist keine Leitung eingezeichnet, aber der elektrische Stromkreis lautet weiterhin V1 → R1 → R2 → Rückleiter. Mit den ursprünglichen Werten bleibt die Ausgangsspannung im Arbeitspunkt 2,5 V.

Im Video wird R2 mit **Cut and Paste** (Ausschneiden und Einfügen) verschoben, sodass seine Bauteilkennzeichnung erhalten bleibt und kein zweites R2 entsteht. Achten Sie beim Hinzufügen weiterer Bauteile darauf, dass die Kennzeichnungen innerhalb der Zeichnung eindeutig sind, damit Netzlisten und Berichte das vorgesehene Bauteil identifizieren.

## Bezeichnungsnamen gelten für die gesamte Zeichnung
{: #label-names-apply-to-the-whole-drawing}

Gemeinsame Namen sind nützlich, aber es kann dadurch auch leicht passieren, dass nicht zusammengehörige Abschnitte versehentlich verbunden werden. Eine Bezeichnung namens `OUT` auf drei verschiedenen Blättern verbindet alle drei Stellen; sie gilt nicht nur lokal für die jeweilige Seite. Verwenden Sie spezifischere Namen wie `SENSOR_OUT` und `AUDIO_OUT`, wenn die Signale getrennt bleiben sollen.

Blattnamen und Registerkartenreihenfolge bewirken keine elektrische Trennung. Auch die Form einer Bezeichnung ist lediglich eine visuelle Konvention: Einfache Bezeichnungen sowie Eingangs-, Ausgangs- und bidirektionale Bezeichnungen mit demselben Namen gehören zum selben Netz. Wählen Sie Formen, die Lesern helfen, der vorgesehenen Signalrichtung zu folgen, und Namen, die die Verbindungen festlegen.

[Versorgungssymbole](../Power-symbols/) stellen ebenfalls gemeinsame benannte Versorgungsverbindungen her. Achten Sie auf einheitliche Namen: `+3V3` und `3V3` sind unterschiedliche Namen. Verwenden Sie für SPICE eine echte Verbindung zum Knoten **0**; ein separates Netz namens GND ist nicht automatisch die Masse-Referenz des Simulators.

## Blattübergreifende Verbindungen prüfen
{: #check-the-cross-sheet-connections}

Verwenden Sie das Modusmenü im unteren Listenbereich, um von **Symbols** (Symbole) zu **Netlist** (Netzliste) zu wechseln. Suchen Sie die gemeinsame Bezeichnung und prüfen Sie die verbundenen Bauteilkennzeichnungen und Pin-Nummern. Die Spalte Sheet benennt das Hauptelement, das durch die Zeile dargestellt wird; die Spalte Symbols kann Bauteile aus anderen Blättern am selben Netz enthalten. Im Beispiel enthält OUT sowohl R1 als auch R2.

Falls die Verbindung fehlt, prüfen Sie den Verbindungspunkt der Bezeichnung und den genauen Text auf beiden Seiten. Falls nicht zusammengehörige Bauteile dasselbe Netz verwenden, suchen Sie an anderer Stelle in der Zeichnung nach einem wiederverwendeten Bezeichnungsnamen. Die [Design Rules Check](../Design-Rules-Check/) kann helfen, elektrische Probleme zu erkennen, aber nicht entscheiden, ob zwei gleichnamige Netze getrennt bleiben sollten.

Weitere Informationen finden Sie unter [Netlist Editor](../Netlist-Editor/) und [Labels](../Labels/). Führen Sie in einer Simulationszeichnung die Analyse nach einer Änderung des Stromkreises erneut aus, damit das Ergebnis alle aktuellen Schaltplanblätter berücksichtigt.

## Gesamte Zeichnung speichern
{: #save-the-complete-drawing}

Mit **Save** (Speichern) werden alle Blätter gemeinsam gespeichert. Für gewöhnliche Zeichnungen wird `.dsn` verwendet; Zeichnungen mit Simulationsinhalten verwenden [`.dzn`](../Simulation/#dzn-simulation-drawings). Sie müssen nicht jedes Blatt einzeln speichern.
