---
layout: default
---
# Projekt-Quellcodeverwaltung
{: #project-source-control}

Wählen Sie **Git** in der linken Symbolleiste im [Projektmodus](../Projects/), um **Quellcodeverwaltung** zu öffnen. Das Bedienfeld verwendet Git, um Änderungen an den tatsächlichen Dateien in Ihrem Projektordner nachzuverfolgen. Installieren Sie Git und stellen Sie sicher, dass es über den Systempfad verfügbar ist, um diese Steuerelemente zu verwenden.

**Verfügbarkeit.** Das **Git**-Bedienfeld ist im **Projektmodus von TinyCAD v4 Desktop** unter Windows, macOS und Linux verfügbar. TinyCAD Web und TinyCAD v3 verfügen über kein integriertes Bedienfeld für die Quellcodeverwaltung. Git kann gespeicherte lokale Zeichnungsdateien auch über einen externen Git-Client verwalten. Siehe [Funktionsunterschiede](../Feature-Differences/).

![Bedienfeld „Quellcodeverwaltung“ neben einem Verstärkerschaltplan mit aktuellem Branch, gespeicherten Änderungen und Commit-Steuerelementen](/v4/Images/projects/source-control.png)

*Im Bedienfeld werden gespeicherte Dateien unter „Änderungen“, vorgemerkte Dateien unter „Vorgemerkte Änderungen“ und der aktuelle Branch darüber angezeigt.*


## Mit einem vorhandenen Repository beginnen oder eines erstellen
{: #start-with-an-existing-repository-or-create-one}

- Öffnen Sie einen Projektordner, der sich bereits in einem Git-Repository befindet, um den aktuellen Branch und die Änderungen anzuzeigen.
- Wählen Sie **Repository initialisieren**, um Änderungen im geöffneten Projektordner nachzuverfolgen.
- Um mit einem vorhandenen Remote-Repository zu arbeiten, verwenden Sie **Repository-Aktionen → Repository klonen…**. Geben Sie die Quelle und den Namen des neuen Ordners ein und wählen Sie anschließend den Speicherort aus. TinyCAD öffnet den geklonten Ordner im Projektmodus.

## Änderungen prüfen und committen
{: #review-and-commit-changes}

1. Speichern Sie die Dateien, die Git berücksichtigen soll. Verwenden Sie **Alle speichern** oder **Geöffnete Projektdateien speichern**, wenn mehrere Registerkarten Änderungen enthalten.
2. Wählen Sie unter **Änderungen** neben einer Datei **Vormerken**, um sie in den nächsten Commit aufzunehmen. Verwenden Sie unter **Vorgemerkte Änderungen** die Option **Vormerkung aufheben**, um die Datei aus dem Commit zu entfernen, ohne die gespeicherten Änderungen zu verwerfen.
3. Geben Sie eine **Commit-Nachricht** ein, wählen Sie **Commit überprüfen** und prüfen Sie anschließend die vorgemerkten Dateien. Wählen Sie dann **Commit**.

Vormerken und Committen verwenden die gespeicherten Dateiversionen. Wenn eine Registerkarte weitere Änderungen enthält, kann TinyCAD darauf hinweisen, dass diese noch nicht gespeichert sind. Ein Commit speichert den vorgemerkten Snapshot im lokalen Repository. Verwenden Sie **Push**, wenn Sie Ihre Commits an das Remote-Repository senden möchten.

### Videoanleitung
{: #video-walkthrough}

{% include video-player.html src="/v4/videos/projects/project-source-control.mp4" poster="/v4/Images/projects/source-control.png" caption="Eine gespeicherte Änderung an der README vormerken, die Liste der vorgemerkten Dateien prüfen und einen lokalen Commit erstellen." %}


## Branches, Verlauf und Remotes
{: #branches-history-and-remotes}

Wählen Sie **Aktueller Branch**, um **Branches** zu öffnen. Der **Branch-Graph** zeigt, wie die Verläufe der Branches miteinander verbunden sind. Wählen Sie unter **Lokale Branches** einen Branch und dann **Zum ausgewählten wechseln** oder **Ausgewählten in aktuellen zusammenführen**. Geben Sie unter **Branch erstellen** einen Namen ein, um einen Branch ausgehend vom aktuellen Branch zu erstellen. Speichern oder schließen Sie nicht gespeicherte Dateien, bevor Sie Vorgänge ausführen, die Dateien auf dem Datenträger ersetzen können, etwa beim Wechseln des Branches oder beim Abrufen von Änderungen. Meldet Git einen Konflikt, lösen Sie ihn vor dem Committen auf.

Verwenden Sie **Repository-Aktionen → Commit-Verlauf**, um frühere Commits zu prüfen. Über dasselbe Menü stehen, sofern für das Repository zutreffend, auch **Stashes…**, **Worktrees…** und **Branch veröffentlichen…** zur Verfügung.

Öffnen Sie **Repository synchronisieren** neben dem aktuellen Branch, um diese Aktionen aufzurufen.

| Aktion | Funktion |
| --- | --- |
| **Fetch** | Aktualisiert Ihre Ansicht der Remote-Branches, ohne Ihre Arbeitsdateien zu ändern. |
| **Pull** | Übernimmt Änderungen aus dem Tracking-Branch in Ihren lokalen Branch. |
| **Push** | Sendet lokale Commits an den Remote-Tracking-Branch. |
| **Änderungen synchronisieren** | Führt für den aktuellen Branch zuerst einen Pull und dann einen Push aus. |

Richten Sie ein Remote-Repository ein oder veröffentlichen Sie den Branch, bevor Sie Aktionen verwenden, für die ein Tracking-Branch erforderlich ist. Pull aktualisiert den lokalen Branch nur, wenn ein Fast-Forward möglich ist. Wenn beide Branches neue Commits enthalten, führen Sie sie in Git zusammen, bevor Sie es erneut versuchen. Über die Anzahl eingehender und ausgehender Commits werden die entsprechenden Commit-Listen geöffnet.
