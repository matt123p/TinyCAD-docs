---
layout: default
---
# Zeichnungen öffnen, speichern und teilen
{: #open-save-and-share-drawings}

Verwenden Sie **Neue Zeichnung (New drawing)** für ein leeres Blatt oder **Datei → Öffnen (File → Open)** für eine vorhandene Datei. Wenn Sie Änderungen ausprobieren möchten, ohne das Original zu verändern, wählen Sie **Speichern unter (Save As)** und geben Sie der Kopie vor der Bearbeitung einen anderen Namen.

## Wo wird die Datei gespeichert?
{: #where-will-the-file-go}

| Edition | Zeichnung speichern | Erneut öffnen |
| --- | --- | --- |
| TinyCAD Desktop | Wählen Sie **Datei → Speichern unter (File → Save As)**, wählen Sie einen Ordner aus und geben Sie einen Dateinamen ein. Verwenden Sie **Speichern (Save)** für spätere Änderungen. | Wählen Sie **Datei → Öffnen (File → Open)** oder die Zeichnung aus den zuletzt verwendeten Dateien aus. |
| TinyCAD Web mit lokalen Dateien | Verwenden Sie **Speichern (Save)** oder **Speichern unter (Save As)**. Wenn kein direkter Dateizugriff möglich ist, lädt der Browser eine Kopie herunter. | Wählen Sie **Datei öffnen… → Lokale Datei (Open file… → Local file)** und wählen Sie die neueste Kopie aus. Suchen Sie im Ordner „Downloads“ nach nummerierten Kopien. |
| TinyCAD Web mit Cloud-Speicher | [Stellen Sie eine Verbindung zu einem Anbieter](../Cloud-storage/) her und wählen Sie beim Speichern den Speicherort aus. | Öffnen Sie die Datei über dasselbe Konto. Prüfen Sie die zugänglichen Ordner des Anbieters, falls die Datei fehlt. |
| Workspace | Speichern Sie die Datei im Server-Dateisystem, das in Ihrem Workspace verfügbar ist. | Öffnen Sie die Datei erneut oder [das Projekt](../Projects/) in diesem Workspace. |

In einem Projekt gilt **Speichern (Save)** für die aktive Datei. **Alle speichern (Save All)** übernimmt Änderungen in allen geöffneten Dateien. Prüfen Sie die Punkte auf den Dateireitern, bevor Sie zwischen Projekten wechseln.

<details markdown="1">
<summary>Vergleich eines Browser-Downloads mit dem Speichern in einem Workspace</summary>

**Lokaler Browser-Download**

Wenn der Browser eine Kopie herunterlädt, öffnen Sie die Download-Liste des Browsers. Verwenden Sie die Ordnerschaltfläche neben der neuesten Datei, um ihren Speicherort zu öffnen. Dieses Beispiel stammt aus einer lokalen TinyCAD-Websitzung.

![Die Download-Liste des Browsers zeigt LED.dzn und eine Schaltfläche zum Öffnen des zugehörigen Ordners](/v4/Images/tasks/download-list.png)

**Workspace**

Wählen Sie **Speichern unter (Save As)**, wählen Sie den Speicherort unter **Workspace**, geben Sie einen Dateinamen ein und wählen Sie **Speichern (Save)**. Öffnen Sie die Datei erneut aus diesem Workspace.

![Dialogfeld „Datei speichern“ im Workspace mit Indicator.dsn im Feld für den Dateinamen](/v4/Images/tasks/workspace-save.png)

</details>

## Eine Kopie senden
{: #send-a-copy}

1. Speichern Sie die Zeichnung. Öffnen Sie die gespeicherte Datei erneut und prüfen Sie eine kürzlich vorgenommene Änderung.
2. Senden Sie die Datei **.dsn** oder **.dzn** zur Bearbeitung. Behalten Sie die von TinyCAD gewählte Erweiterung bei. Informationen zu einer kleineren Simulationsdatei finden Sie unter [ohne Ergebnisse speichern](../Simulation/#save-and-share-results).
3. Für verknüpfte Zeichnungen [teilen Sie das vollständige Projekt](../Share-projects/). Für Leser, die die Zeichnung nur ansehen müssen, [exportieren Sie eine PDF- oder SVG-Datei](../Printing/).

Erstellen Sie eine separate Sicherungskopie, bevor Sie einen vorhandenen Entwurf ersetzen. Unter [Dateiformate](../File-formats/) erfahren Sie, welche Dateien TinyCAD erneut öffnen kann.
