---
layout: default
---
# Schaltungen wiederverwenden und Verknüpfungen reparieren
{: #reuse-circuits-and-repair-links}

Ein hierarchischer Schaltplan ermöglicht es Ihnen, eine Schaltung einmal zu zeichnen, in einer eigenen Datei zu speichern und sie als Block in einem anderen Schaltplan zu verwenden. Der **übergeordnete Schaltplan** ist die Zeichnung, die den Block und die umgebenden Leitungen zeigt. Die **untergeordnete Zeichnung** ist die verknüpfte Datei mit den Bauteilen und Leitungen innerhalb dieses Blocks. Die Pins des Blocks legen fest, mit welchen Verbindungen der untergeordneten Zeichnung der übergeordnete Schaltplan verdrahtet werden kann.

Hierarchien mit mehreren Dateien, der Bereich **Hierarchy** und **Child Design files** sind im [Project-Modus](../Projects/) in **TinyCAD v4 Desktop**, der dateisystembasierten Workspace-Edition, sowie in **TinyCAD Web mit Google Drive, Microsoft OneDrive oder Dropbox** verfügbar. Die Browser-Edition mit lokalen Dateien unterstützt [mehrere Blätter](../Multiple-Sheet-Drawings/) in einer einzelnen Zeichnung.

## Was eine Hierarchie ermöglicht
{: #what-a-hierarchy-gives-you}

Im Beispiel des Stereo-Verstärkers zeigt der übergeordnete Schaltplan die beiden Audiokanäle. Jeder Kanal führt durch einen **MONO AMP**-Block. Beide Blöcke, **U1** und **U2**, verweisen auf `Mono amplifier.dsn`. Der linke Eingang ist mit U1 und der rechte Eingang mit U2 verdrahtet. Wenn Sie einen Widerstandswert in der Mono-Zeichnung ändern, verwenden beide Kanäle den aktualisierten Wert. Ihre Audiosignale folgen den getrennten Leitungen im übergeordneten Schaltplan. Ein dritter Block, **U3**, ist mit einer separaten Netzteilzeichnung verknüpft und versorgt beide Kanäle.

![Stereo-Schaltplan mit zwei MONO-AMP-Blöcken und dem Bereich Hierarchy, der Mono amplifier.dsn zweimal als U1 und U2 auflistet](/v4/Images/projects/hierarchy.png)

*Der übergeordnete Schaltplan zeigt das ganze System. Der Hierarchiebaum kennzeichnet jede verknüpfte Zeichnung. Mit dem **+** in der Kopfzeile **Child Design files** wird dem aktiven Schaltplan ein Symbolblatt hinzugefügt.*

Wenn TinyCAD aus dem übergeordneten Schaltplan eine Netzliste erzeugt, folgt es den Verknüpfungen und berücksichtigt die Bauteile der untergeordneten Zeichnung für jede Platzierung. Ein Pin mit der Bezeichnung `IN` auf dem Symbol der untergeordneten Zeichnung verbindet die übergeordnete Leitung an diesem Pin mit dem Netz `IN` in der untergeordneten Zeichnung. Eine untergeordnete Zeichnung kann auf dieselbe Weise mit einer weiteren untergeordneten Zeichnung verknüpft werden, wenn Sie eine zusätzliche Detailebene benötigen.

## Wann Sie es verwenden sollten
{: #when-to-use-it}

| Wenn Sie Folgendes benötigen … | Verwenden Sie … |
| --- | --- |
| Eine Schaltung auf mehrere Seiten verteilen | [Mehrere Blätter](../Multiple-Sheet-Drawings/) in einer Zeichnung. Bezeichnungen mit identischen Namen verbinden diese Blätter miteinander. |
| Mehrere unabhängige Zeichnungen zusammenhalten | Einen Projektordner mit gewöhnlichen Zeichnungen. Jede Zeichnung lässt sich einzeln öffnen und bearbeiten. |
| Dieselbe Schaltung wiederholen oder ein Teilsystem als Block darstellen | Einen hierarchischen Schaltplan. Legen Sie für das Teilsystem eine eigene Zeichnung an und definieren Sie dessen Verbindungen mit benannten Pins. |

Eine Hierarchie eignet sich gut für wiederholte Verstärker-, Sensor- oder Treiberkanäle. Sie ist auch für einmalige Teilsysteme hilfreich, etwa ein Netzteil, wenn ein Schaltplan der obersten Ebene leichter lesbar ist, sobald die Schaltungsdetails in einer separaten Zeichnung stehen. Sie können Zeichnungen mit mehreren Blättern mit einer Hierarchie aus mehreren Dateien kombinieren. Sowohl übergeordnete als auch untergeordnete Zeichnungen können mehrere Schaltplanblätter enthalten. Beispielsweise kann ein übergeordneter Schaltplan auf einem Blatt namens Inputs verknüpfte Sensorschaltungen und auf einem Blatt namens Power ein verknüpftes Netzteil platzieren. Jede untergeordnete Zeichnung kann für ihre eigene Schaltung mehrere Blätter verwenden.

## Eine untergeordnete Zeichnung erstellen
{: #create-a-child-drawing}

<aside class="manual-ai-callout" markdown="1">

**KI-Assistent · TinyCAD Desktop**

**Einen wiederverwendbaren Unterblock erzeugen**

Bitten Sie den Assistenten, die Schaltung in einem untergeordneten Schaltplan zu zeichnen und ihre Verbindungen zu beschriften. Stimmen Sie diese Bezeichnungen mit den Pins ab, die Sie dem hierarchischen Symbol hinzufügen.

[KI-Assistenten verbinden](../AI-Setup/)
[Unterblock erstellen und wiederverwenden](../AI-Tasks/#create-a-reusable-sub-block)

</aside>

1. Öffnen Sie den Schaltplan der untergeordneten Zeichnung im Projektordner oder erstellen Sie ihn dort. Zeichnen Sie die Schaltung auf den gewöhnlichen Schaltplanblättern.
2. Öffnen Sie den Bereich **Hierarchy** und wählen Sie **+** in der Kopfzeile **Child Design files**. Der Tooltip lautet **Add Hierarchical Symbol**. Die Schaltfläche wird nur angezeigt, wenn die aktive Zeichnung kein Symbolblatt enthält. TinyCAD fügt am Anfang der Zeichnung ein Blatt **Hierarchical Symbol** hinzu.
3. Zeichnen Sie auf diesem ersten Blatt den Umriss des Blocks und fügen Sie für jede Verbindung, die der übergeordnete Schaltplan benötigt, einen Pin hinzu. Geben Sie jedem Pin einen eindeutigen Namen, zum Beispiel `IN`, `OUT` oder `VCC`.
4. Fügen Sie auf den gewöhnlichen Schaltplanblättern der untergeordneten Zeichnung jeder entsprechenden Schaltungsverbindung eine [Netzbezeichnung](../Labels/) mit demselben Namen hinzu. Stimmen Sie den **Namen** des Pins mit der Netzbezeichnung ab, einschließlich Schreibweise und Groß-/Kleinschreibung. Verwenden Sie **Save**, damit TinyCAD die Verknüpfung zur untergeordneten Datei herstellen kann.

Das Symbolblatt legt fest, was im übergeordneten Schaltplan zu sehen ist. Die gewöhnlichen Schaltplanblätter legen fest, was sich elektrisch innerhalb des Blocks befindet. Eine Änderung an der Schaltung in der untergeordneten Zeichnung gilt für jede Platzierung. Signale einer Platzierung sind nur über die tatsächlichen Schaltungsverbindungen mit Signalen einer anderen Platzierung verbunden.

![Das Blatt Hierarchical Symbol von Mono amplifier.dsn mit dem Verstärkerblock und seinen benannten Pins](/v4/Images/projects/child-symbol.png)

*Das Blatt Hierarchical Symbol definiert die Pins und die Grafik, die im übergeordneten Schaltplan angezeigt werden. Das andere Schaltplanblatt enthält die Bauteile und Leitungen.*

## Die untergeordnete Zeichnung im übergeordneten Schaltplan platzieren
{: #place-the-child-in-a-parent}

1. Öffnen Sie den übergeordneten Schaltplan und wählen Sie das Schaltplanblatt aus, auf dem Sie den Block platzieren möchten.
2. Wählen Sie **Hierarchy** in der linken Werkzeugleiste. Wählen Sie unter **Child Design files** den Dateinamen der untergeordneten Zeichnung aus, um eine Symbolvorschau anzuzeigen.
3. Ziehen Sie die Vorschau auf den Schaltplan. Sie können auch auf die Vorschau und anschließend auf den Schaltplan klicken, um das Symbol zu platzieren. Alternativ können Sie unter **Files** mit der rechten Maustaste auf die untergeordnete Zeichnung klicken und **Insert as Hierarchical Symbol** auswählen.
4. Verdrahten Sie die Pins des neuen Symbols mit der Schaltung des übergeordneten Schaltplans und speichern Sie ihn. Platzieren Sie eine zweite Instanz, wenn Sie eine weitere Kopie derselben Schaltung benötigen. Verdrahten Sie jede Instanz mit den Netzen, die sie verwenden soll.

TinyCAD speichert jede Verknüpfung relativ zur übergeordneten Zeichnung und löst sie innerhalb des Projektordners auf. Um das Design zu verschieben oder weiterzugeben, kopieren Sie den gesamten Projektordner und erhalten Sie dessen interne Ordnerstruktur.

## Die Hierarchie durchsuchen
{: #browse-the-hierarchy}

Wählen Sie eine Zeichnung aus und öffnen Sie **Hierarchy**, um den oder die Hierarchiebäume anzuzeigen, in denen sie enthalten ist. Klappen Sie einen Eintrag auf, um seine untergeordneten Zeichnungen anzuzeigen, und klicken Sie auf einen Dateinamen, um die betreffende Zeichnung zu öffnen. Doppelklicken Sie im übergeordneten Schaltplan auf ein hierarchisches Symbol, um die verknüpfte Zeichnung auf ihrem Schaltungsblatt zu öffnen. Wird eine untergeordnete Zeichnung zweimal verwendet, erscheint sie zweimal mit jeweils eigener Referenz. **Search hierarchy** filtert den Baum nach Dateiname, Pfad oder Referenz und filtert **Child Design files** ebenfalls nach Name oder Pfad. Löschen Sie den Suchtext, um wieder alle Einträge anzuzeigen.

Der Baum berücksichtigt auch Änderungen in Zeichnungen, die noch geöffnet und ungespeichert sind. TinyCAD durchsucht die Projektzeichnungen und verwendet seinen Index für unveränderte Dateien erneut. In Desktop überspringt die Suche Pfade, die durch `.gitignore` ignoriert werden. Verwenden Sie **Refresh hierarchy**, nachdem Sie Änderungen außerhalb von TinyCAD vorgenommen haben. Wenn der Bereich eine Suchbegrenzung meldet, öffnen Sie einen kleineren Projektordner, der die relevanten Zeichnungen enthält.

## Symbole aktualisieren und Verknüpfungen reparieren
{: #update-symbols-and-repair-links}

TinyCAD lädt verknüpfte Symbole erneut, wenn der übergeordnete Schaltplan geöffnet wird. Nachdem Sie das Symbolblatt einer untergeordneten Zeichnung bearbeitet haben, speichern Sie diese und überprüfen Sie den übergeordneten Schaltplan. Um eine Platzierung in einem geöffneten übergeordneten Schaltplan zu aktualisieren, klicken Sie mit der rechten Maustaste darauf und wählen Sie **Reload Linked Schematic**. Wenn Sie einen Pin verschoben, umbenannt oder entfernt haben, prüfen Sie, ob die Leitungen des übergeordneten Schaltplans noch die vorgesehenen Pins erreichen und die Bezeichnungen der untergeordneten Zeichnung übereinstimmen.

| Was Sie sehen | Was zu überprüfen ist |
| --- | --- |
| Ein **?** anstelle eines Symbols | Die verknüpfte Datei fehlt möglicherweise, ist nicht lesbar oder ihr hierarchisches Symbolblatt wurde entfernt. Stellen Sie die Datei oder ihr Symbolblatt wieder her, oder klicken Sie mit der rechten Maustaste auf den Block und wählen Sie **Change Linked Schematic…**, um die richtige Zeichnung auszuwählen. |
| **Cycle detected** im Baum | Eine Verknüpfung führt zurück zu einer Zeichnung, die bereits in diesem Zweig enthalten ist. Der Baum endet an dieser Verknüpfung. Entfernen oder ersetzen Sie eine Verknüpfung, um die Schleife zu unterbrechen. Dieselbe untergeordnete Zeichnung in zwei getrennten Zweigen zu verwenden, ist zulässig. |
| Ein hierarchischer Pin hat keine passende Bezeichnung | Überprüfen Sie den Pinnamen auf dem Symbolblatt und die Bezeichnung des Netzes in der Schaltung der untergeordneten Zeichnung. |

Lesen Sie Verknüpfungsfehler im Bereich **Hierarchy**. In Desktop können Sie außerdem [Design Rules Check](../Design-Rules-Check/) im übergeordneten Schaltplan ausführen, um nicht aufgelöste Verknüpfungen und nicht zugeordnete Anschlüsse zu finden. [Generate Netlist](../Generate-Netlist/) wird angehalten, wenn eine Verknüpfung nicht aufgelöst werden kann. Beheben Sie die gemeldeten Probleme, bevor Sie die Netzliste erneut erstellen.

## Das Projekt „Stereo amplifier“ ausprobieren
{: #try-the-stereo-amplifier-project}

Öffnen Sie [Bundled examples](../Bundled-Examples/#stereo-transistor-headphone-amplifier-project) in Desktop, Workspace oder bei einem verbundenen Cloud-Anbieter im Browser. Wählen Sie **Electronics → Stereo transistor headphone amplifier → Open project**. TinyCAD kopiert das Beispiel in einen Projektordner und öffnet den Stereo-Schaltplan.

Klappen Sie in **Hierarchy** den Eintrag **Stereo amplifier.dsn** auf. Die Referenzen **U1** und **U2** öffnen beide **Mono amplifier.dsn**, während **U3** **Power supply.dsn** öffnet. Vergleichen Sie die Verdrahtung des linken und rechten Kanals im übergeordneten Schaltplan, um zu sehen, wie eine untergeordnete Zeichnung zwei unabhängige Kanäle versorgt.

{% include video-player.html src="/v4/videos/projects/project-hierarchy.mp4" poster="/v4/Images/projects/hierarchy.png" caption="Doppelklicken Sie auf einen Mono-Verstärkerblock, um dessen Schaltung zu öffnen, suchen Sie im Baum nach U2 und verwenden Sie anschließend die Plus-Schaltfläche in Child Design files, um einer neuen Zeichnung ein Symbolblatt hinzuzufügen." %}

Bevor Sie das Design versenden, [testen Sie eine Kopie des gesamten Projekts](../Share-projects/).
