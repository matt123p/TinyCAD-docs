---
layout: default
---
# Hierarchische Entwürfe
{: #hierarchical-designs}

Mit einem hierarchischen Schaltplan können Sie eine Schaltung einmal zeichnen, in einer eigenen Datei speichern und als Block in einem anderen Schaltplan verwenden. Der **übergeordnete Schaltplan** ist die Zeichnung, die den Block und die darum verlaufenden Drähte zeigt. Die **untergeordnete Zeichnung** ist die verknüpfte Datei mit den Bauteilen und Drähten innerhalb dieses Blocks. Die Pins des Blocks legen fest, mit welchen Verbindungen der untergeordneten Zeichnung der übergeordnete Schaltplan verdrahtet werden kann.

Mehrdateien-Hierarchien, das Fenster **Hierarchy** und **Child Design files** sind im [Projektmodus](../Projects/) in **TinyCAD v4 Desktop**, der dateisystembasierten Workspace-Edition und **TinyCAD Web mit Google Drive, Microsoft OneDrive oder Dropbox** verfügbar. Die Browser-Edition für lokale Dateien unterstützt [mehrere Blätter](../Multiple-Sheet-Drawings/) in einer einzelnen Zeichnung.

## Was eine Hierarchie bietet
{: #what-a-hierarchy-gives-you}

Im Beispiel eines Stereo-Verstärkers zeigt der übergeordnete Schaltplan die beiden Audiopfade. Jeder Pfad führt durch einen **MONO AMP**-Block. Beide Blöcke, **U1** und **U2**, verweisen auf `Mono amplifier.dsn`. Der linke Eingang ist mit U1 und der rechte Eingang mit U2 verdrahtet. Wenn Sie den Wert eines Widerstands in der Mono-Zeichnung ändern, verwenden beide Kanäle den aktualisierten Wert. Ihre Audiosignale folgen den getrennten Drähten im übergeordneten Schaltplan. Ein dritter Block, **U3**, ist mit einer separaten Netzteilzeichnung verknüpft und versorgt beide Kanäle.

![Stereo-Schaltplan mit zwei MONO AMP-Blöcken und dem Fenster Hierarchy, in dem Mono amplifier.dsn zweimal als U1 und U2 aufgeführt ist](/v4/Images/projects/hierarchy.png)

*Der übergeordnete Schaltplan zeigt das gesamte System. Der Hierarchiebaum identifiziert jede verknüpfte Zeichnung. Mit **+** in der Kopfzeile **Child Design files** wird dem aktiven Schaltplan ein Symbolblatt hinzugefügt.*


Wenn TinyCAD aus dem übergeordneten Schaltplan eine Netzliste erstellt, folgt es den Verknüpfungen und nimmt die Bauteile der untergeordneten Zeichnung für jede Platzierung auf. Ein Pin namens `IN` im Symbol der untergeordneten Zeichnung verbindet den Draht des übergeordneten Schaltplans an diesem Pin mit dem Netz der untergeordneten Zeichnung, das mit `IN` beschriftet ist. Eine untergeordnete Zeichnung kann auf dieselbe Weise mit einer weiteren untergeordneten Zeichnung verknüpft werden, wenn Sie eine weitere Detailebene benötigen.

## Wann sollte man sie verwenden?
{: #when-to-use-it}

| Wenn Sie … benötigen | Verwenden Sie … |
| --- | --- |
| Eine Schaltung auf mehrere Seiten verteilen möchten | [Mehrere Blätter](../Multiple-Sheet-Drawings/) in einer Zeichnung. Beschriftungen mit übereinstimmenden Namen verbinden diese Blätter miteinander. |
| Mehrere unabhängige Zeichnungen zusammenhalten möchten | Einen Projektordner mit gewöhnlichen Zeichnungen. Jede Zeichnung kann eigenständig geöffnet und bearbeitet werden. |
| Dieselbe Schaltung wiederverwenden oder ein Teilsystem als Block darstellen möchten | Einen hierarchischen Entwurf. Geben Sie dem Teilsystem eine eigene Zeichnung und definieren Sie seine Verbindungen mit benannten Pins. |

Hierarchien eignen sich gut für wiederholte Verstärker-, Sensor- oder Treiberkanäle. Sie sind auch für einmalige Teilsysteme hilfreich, etwa ein Netzteil, wenn ein Schaltplan auf oberster Ebene leichter lesbar ist, weil die Schaltungsdetails in einer separaten Zeichnung stehen. Mehrblattzeichnungen lassen sich mit einer Mehrdateien-Hierarchie kombinieren. Sowohl übergeordnete als auch untergeordnete Zeichnungen können mehrere Schaltplanblätter enthalten. Zum Beispiel kann ein übergeordneter Schaltplan verknüpfte Sensorschaltungen auf einem Blatt „Inputs“ und ein verknüpftes Netzteil auf einem Blatt „Power“ platzieren. Jede untergeordnete Zeichnung kann für ihre eigene Schaltung mehrere Blätter verwenden.

## Untergeordnete Zeichnung erstellen
{: #create-a-child-drawing}

1. Öffnen oder erstellen Sie den Schaltplan der untergeordneten Zeichnung im Projektordner. Zeichnen Sie die Schaltung auf den üblichen Schaltplanblättern.
2. Öffnen Sie das Fenster **Hierarchy** und wählen Sie **+** in der Kopfzeile **Child Design files**. Der Tooltip lautet **Add Hierarchical Symbol**. Die Schaltfläche erscheint nur, wenn die aktive Zeichnung kein Symbolblatt enthält. TinyCAD fügt am Anfang der Zeichnung ein Blatt **Hierarchical Symbol** ein.
3. Zeichnen Sie auf diesem ersten Blatt einen Umriss für den Block und fügen Sie für jede vom übergeordneten Schaltplan benötigte Verbindung einen Pin hinzu. Geben Sie jedem Pin einen eindeutigen Namen, zum Beispiel `IN`, `OUT` oder `VCC`.
4. Fügen Sie auf den üblichen Schaltplanblättern der untergeordneten Zeichnung jeder entsprechenden Schaltungsverbindung eine [Netzbeschriftung](../Labels/) mit demselben Namen hinzu. Stimmen Sie den Pin-**Namen** exakt auf die Netzbeschriftung ab, einschließlich Schreibweise und Groß-/Kleinschreibung. Verwenden Sie **Save**, damit TinyCAD die Verknüpfung zur untergeordneten Datei herstellen kann.

Das Symbolblatt definiert, was im übergeordneten Schaltplan zu sehen ist. Die üblichen Schaltplanblätter legen fest, was sich elektrisch innerhalb des Blocks befindet. Eine Änderung an der Schaltung in der untergeordneten Zeichnung gilt für jede Platzierung. Signale einer Platzierung sind nur über die tatsächlichen Schaltungsverbindungen mit einer anderen Platzierung verbunden.

![Das Blatt Hierarchical Symbol von Mono amplifier.dsn mit dem Verstärkerblock und seinen benannten Pins](/v4/Images/projects/child-symbol.png)

*Das Blatt Hierarchical Symbol definiert die Pins und die Grafik, die im übergeordneten Schaltplan erscheinen. Das andere Schaltplanblatt enthält die Bauteile und Drähte.*

## Untergeordnete Zeichnung in einem übergeordneten Schaltplan platzieren
{: #place-the-child-in-a-parent}

1. Öffnen Sie die übergeordnete Zeichnung und wählen Sie das Schaltplanblatt aus, auf dem Sie den Block platzieren möchten.
2. Wählen Sie **Hierarchy** in der linken Werkzeugleiste. Wählen Sie unter **Child Design files** den Dateinamen der untergeordneten Zeichnung aus, um deren Symbolvorschau anzuzeigen.
3. Ziehen Sie die Vorschau auf den Schaltplan. Sie können auch auf die Vorschau und anschließend auf den Schaltplan klicken, um das Symbol zu platzieren. Eine weitere Möglichkeit bietet **Files**: Klicken Sie mit der rechten Maustaste auf die untergeordnete Zeichnung und wählen Sie **Insert as Hierarchical Symbol**.
4. Verdrahten Sie die Pins des neuen Symbols mit der Schaltung im übergeordneten Schaltplan und speichern Sie. Platzieren Sie eine zweite Instanz, wenn Sie eine weitere Kopie derselben Schaltung benötigen. Verdrahten Sie jede Instanz mit den Netzen, die sie verwenden soll.

TinyCAD speichert jede Verknüpfung relativ zur übergeordneten Zeichnung und löst sie innerhalb des Projektordners auf. Um den Entwurf zu verschieben oder weiterzugeben, kopieren Sie den gesamten Projektordner und behalten Sie dessen interne Ordnerstruktur bei.

## Hierarchie durchsuchen
{: #browse-the-hierarchy}

Wählen Sie eine Zeichnung aus und öffnen Sie dann **Hierarchy**, um den oder die Bäume anzuzeigen, in denen sie enthalten ist. Klappen Sie eine Zeile auf, um ihre untergeordneten Zeichnungen anzuzeigen, und klicken Sie auf einen Dateinamen, um die entsprechende Zeichnung zu öffnen. Doppelklicken Sie im übergeordneten Schaltplan auf ein hierarchisches Symbol, um die verknüpfte Zeichnung auf ihrem Schaltungsblatt zu öffnen. Wird eine untergeordnete Zeichnung zweimal verwendet, erscheint sie zweimal mit ihren jeweils eigenen Referenzbezeichnungen. **Search hierarchy** filtert den Baum nach Dateiname, Pfad oder Referenz und filtert außerdem **Child Design files** nach Name oder Pfad. Löschen Sie den Suchtext, um wieder alle Einträge anzuzeigen.

Der Baum berücksichtigt Änderungen an noch geöffneten und nicht gespeicherten Zeichnungen. TinyCAD durchsucht die Projektzeichnungen und verwendet den Index für unveränderte Dateien erneut. In Desktop überspringt die Suche Pfade, die von `.gitignore` ignoriert werden. Verwenden Sie **Refresh hierarchy**, nachdem Sie Änderungen außerhalb von TinyCAD vorgenommen haben. Wenn das Fenster eine Suchbegrenzung meldet, öffnen Sie einen kleineren Projektordner, der die betreffenden Zeichnungen enthält.

## Symbole aktualisieren und Verknüpfungen reparieren
{: #update-symbols-and-repair-links}

TinyCAD lädt verknüpfte Symbole beim Öffnen des übergeordneten Schaltplans neu. Speichern Sie nach der Bearbeitung des Symbolblatts einer untergeordneten Zeichnung diese und überprüfen Sie den übergeordneten Schaltplan. Um eine Platzierung in einem geöffneten übergeordneten Schaltplan zu aktualisieren, klicken Sie mit der rechten Maustaste darauf und wählen **Reload Linked Schematic**. Wenn Sie einen Pin verschoben, umbenannt oder entfernt haben, überprüfen Sie, ob die Drähte im übergeordneten Schaltplan weiterhin die vorgesehenen Pins erreichen und die Beschriftungen der untergeordneten Zeichnung übereinstimmen.

| Anzeige | Was ist zu überprüfen? |
| --- | --- |
| Ein **?** anstelle eines Symbols | Die verknüpfte Datei ist möglicherweise nicht vorhanden oder nicht lesbar, oder ihr hierarchisches Symbolblatt wurde entfernt. Stellen Sie die Datei oder das Symbolblatt wieder her, oder klicken Sie mit der rechten Maustaste auf den Block und wählen Sie **Change Linked Schematic…**, um die richtige Zeichnung auszuwählen. |
| **Cycle detected** im Baum | Eine Verknüpfung verweist auf eine Zeichnung zurück, die sich bereits in diesem Zweig befindet. Der Baum endet an dieser Verknüpfung. Entfernen oder ersetzen Sie eine Verknüpfung, um die Schleife zu unterbrechen. Dieselbe untergeordnete Zeichnung in zwei getrennten Zweigen zu verwenden, ist zulässig. |
| Einem hierarchischen Pin fehlt eine passende Beschriftung | Überprüfen Sie den Pin-Namen auf dem Symbolblatt und die Beschriftung des Netzes in der Schaltung der untergeordneten Zeichnung. |

Lesen Sie Verknüpfungsfehler im Fenster **Hierarchy**. In Desktop können Sie außerdem [Design Rules Check](../Design-Rules-Check/) vom übergeordneten Schaltplan ausführen, um nicht aufgelöste Verknüpfungen und nicht übereinstimmende Anschlüsse zu finden. [Generate Netlist](../Generate-Netlist/) wird angehalten, wenn eine Verknüpfung nicht aufgelöst werden kann. Beheben Sie die gemeldeten Probleme, bevor Sie die Netzliste erneut erstellen.

## Stereo-Verstärker-Projekt ausprobieren
{: #try-the-stereo-amplifier-project}

Öffnen Sie [Gebündelte Beispiele](../Bundled-Examples/#stereo-transistor-headphone-amplifier-project) in Desktop, Workspace oder einem verbundenen Cloud-Anbieter im Browser. Wählen Sie **Electronics → Stereo transistor headphone amplifier → Open project**. TinyCAD kopiert das Beispiel in einen Projektordner und öffnet den Stereo-Schaltplan.

Klappen Sie in **Hierarchy** den Eintrag **Stereo amplifier.dsn** auf. Die Referenzen **U1** und **U2** öffnen beide **Mono amplifier.dsn**, während **U3** **Power supply.dsn** öffnet. Vergleichen Sie die linke und rechte Verdrahtung im übergeordneten Schaltplan, um zu sehen, wie ein untergeordneter Entwurf zwei unabhängige Kanäle versorgt.

{% include video-player.html src="/v4/videos/projects/project-hierarchy.mp4" poster="/v4/Images/projects/hierarchy.png" caption="Doppelklicken Sie auf einen Mono-Verstärkerblock, um seine Schaltung zu öffnen, suchen Sie im Baum nach U2 und verwenden Sie anschließend die Plus-Schaltfläche unter Child Design files, um einer neuen Zeichnung ein Symbolblatt hinzuzufügen." %}
