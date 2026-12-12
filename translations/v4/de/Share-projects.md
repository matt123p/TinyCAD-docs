---
layout: default
---
# Projekte verschieben und freigeben
{: #move-and-share-projects}

Eine übergeordnete Zeichnung kann von untergeordneten Zeichnungen in anderen Ordnern abhängen. Behalten Sie die relativen Pfade bei, damit sich dasselbe Projekt auf einem anderen Computer öffnen lässt.

## Eine vorhandene Zeichnung in ein Projekt aufnehmen
{: #bring-an-existing-drawing-into-a-project}

1. [Öffnen Sie einen Projektordner](../Projects/#open-switch-or-close-a-project). Erstellen Sie unter **Dateien** alle benötigten Unterordner.
2. Ziehen Sie lokale Dateien aus Ihrem Dateimanager auf den Zielordner unter **Dateien**. Um den Inhalt eines Ordners zu kopieren, erstellen Sie den Ordner in TinyCAD und ziehen Sie die darin enthaltenen Dateien hinein. Behalten Sie die Originale, bis Sie die Kopie überprüft haben.
3. Öffnen Sie die Kopie unter **Dateien**. Eine außerhalb des Projekts geöffnete Datei kann in einem separaten Fenster oder Tab erscheinen.
4. Kopieren Sie gemeinsam genutzte **.tclib**-Dateien in das Projekt. Klicken Sie unter **Dateien** mit der rechten Maustaste auf jede Datei und wählen Sie **Zu benutzerdefinierten Bibliotheken hinzufügen**. [Projektbibliotheken](../Projects/#project-libraries) erläutert, wie TinyCAD diese Pfade speichert.

## Die Übergabe vorbereiten
{: #prepare-the-handover}

- Verwenden Sie **Alle speichern**. Nehmen Sie die übergeordnete Zeichnung, alle verknüpften untergeordneten Zeichnungen, gegebenenfalls die **.tcproject**-Datei des Projekts sowie alle Bibliotheken und unterstützenden Dateien auf, die der Empfänger benötigt. Achten Sie beim Kopieren auf versteckte Dateien.
- Kennzeichnen Sie die übergeordnete Zeichnung in einer kurzen README-Datei. Listen Sie alle externen Abhängigkeiten auf und geben Sie an, welche Ergebnisse oder Exporte aktuell sind.
- Prüfen Sie den Ordner auf private Notizen und nicht zugehörige Inhalte. Für eine Momentaufnahme kopieren Sie die Projektdateien samt Unterordnern in einen separaten Ordner und archivieren ihn. Lassen Sie den Git-Verlauf weg, sofern Sie ihn nicht freigeben möchten. Informationen zur laufenden Zusammenarbeit finden Sie unter [Versionsverwaltung](../Project-Source-Control/).
- Beachten Sie bei Cloud-Speichern die [Zugriffsbeschränkungen des Anbieters](../Cloud-storage/#which-files-can-tinycad-access). Wenn Sie Dateien einzeln herunterladen, stellen Sie die Ordnerstruktur wieder her, bevor Sie das Projekt erneut öffnen.

## Die Kopie testen
{: #test-the-copy}

Öffnen Sie den kopierten Ordner als Projekt und anschließend die übergeordnete Zeichnung. Klappen Sie **Hierarchie** auf und öffnen Sie jedes untergeordnete Element. Wenn ein Symbol **?** anzeigt, [reparieren Sie die Verknüpfung](../Hierarchical-Designs/#update-symbols-and-repair-links). Prüfen Sie, ob die benutzerdefinierten Bibliotheken angezeigt werden, und vergleichen Sie die [Stückliste der übergeordneten Zeichnung](../Bill-Of-Materials/#project-mode) mit dem Original, bevor Sie die Kopie weitergeben.

![Kopiertes Stereoprojekt mit Audio.tclib, der Stereo-übergeordneten Zeichnung, Mono amplifier.dsn und Power supply.dsn unter Dateien](/v4/Images/tasks/stereo-files.png)

In dieser Kopie befinden sich die übergeordnete Zeichnung und beide untergeordneten Dateien neben der gemeinsam genutzten Bibliothek. **Hierarchie** zeigt zwei Verwendungen derselben Mono-Verstärkerdatei, U1 und U2. U3 ist mit der Stromversorgung verknüpft.

![Der erneut geöffnete Stereo-Verstärker enthält zwei Mono-Verstärkerinstanzen und eine untergeordnete Stromversorgung](/v4/Images/tasks/stereo-tree.png)
