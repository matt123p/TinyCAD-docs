---
layout: default
---
# Änderungen mit Git nachverfolgen
{: #track-changes-with-git}

Wählen Sie **Git** in der linken Symbolleiste im [Projektmodus (Project mode)](../Projects/) aus, um **Quellcodeverwaltung (Source Control)** zu öffnen. Das Bedienfeld verwendet Git, um Änderungen an den tatsächlichen Dateien in Ihrem Projektordner nachzuverfolgen. Installieren Sie Git und stellen Sie sicher, dass es über den Systempfad verfügbar ist, um diese Steuerelemente zu verwenden.

**Verfügbarkeit.** Das **Git**-Bedienfeld ist in **TinyCAD v4 Desktop im Projektmodus (Project mode)** unter Windows, macOS und Linux verfügbar. TinyCAD Web und TinyCAD v3 verfügen über kein integriertes Bedienfeld für die Quellcodeverwaltung. Git kann gespeicherte lokale Zeichnungsdateien auch über einen externen Git-Client verwalten. Siehe [Funktionsunterschiede (Feature Differences)](../Feature-Differences/).

![Bedienfeld „Quellcodeverwaltung“ neben einem Verstärkerschaltplan mit aktuellem Branch, gespeicherten Änderungen und Commit-Steuerelementen](/v4/Images/projects/source-control.png)

*Das Bedienfeld zeigt gespeicherte Dateien unter „Änderungen“, bereitgestellte Dateien unter „Bereitgestellte Änderungen“ und den aktuellen Branch darüber an.*

## Mit einem vorhandenen Repository beginnen oder eines erstellen
{: #start-with-an-existing-repository-or-create-one}

- Öffnen Sie einen Projektordner, der sich bereits in einem Git-Repository befindet, um den aktuellen Branch und seine Änderungen anzuzeigen.
- Wählen Sie **Repository initialisieren (Initialize Repository)**, um mit der Nachverfolgung von Änderungen im geöffneten Projektordner zu beginnen.
- Um mit einem vorhandenen Remote-Repository zu arbeiten, verwenden Sie **Repository-Aktionen (Repository actions) → Repository klonen… (Clone Repository…)**. Geben Sie die Quelle und den Namen des neuen Ordners ein und wählen Sie dann aus, wo er erstellt werden soll. TinyCAD öffnet den geklonten Ordner im Projektmodus.

## Änderungen prüfen und committen
{: #review-and-commit-changes}

1. Speichern Sie die Dateien, die Git erfassen soll. Verwenden Sie **Alle speichern (Save All)** oder **Geöffnete Projektdateien speichern (Save open project files)**, wenn mehrere Registerkarten Änderungen enthalten.
2. Verwenden Sie unter **Änderungen (Changes)** neben einer Datei **Bereitstellen (Stage)**, um sie in den nächsten Commit aufzunehmen. Verwenden Sie unter **Bereitgestellte Änderungen (Staged Changes)** die Option **Bereitstellung aufheben (Unstage)**, um die Datei aus dem Commit zu entfernen und die gespeicherten Änderungen beizubehalten.
3. Geben Sie eine **Commit-Nachricht (Commit message)** ein, wählen Sie **Commit überprüfen (Review Commit)**, prüfen Sie anschließend die bereitgestellten Dateien und wählen Sie **Committen (Commit)**.

Bereitstellen und Committen verwenden die gespeicherten Dateiversionen. Wenn eine Registerkarte weitere Änderungen enthält, kann TinyCAD darauf hinweisen, dass diese noch nicht gespeichert wurden. Ein Commit zeichnet den bereitgestellten Schnappschuss im lokalen Repository auf. Verwenden Sie **Push**, wenn Sie Ihre Commits an das Remote-Repository senden möchten.

### Videoanleitung
{: #video-walkthrough}

{% include video-player.html src="/v4/videos/projects/project-source-control.mp4" poster="/v4/Images/projects/source-control.png" caption="Stellen Sie eine gespeicherte Änderung an der README bereit, prüfen Sie die Liste der bereitgestellten Dateien und erstellen Sie einen lokalen Commit." %}

## Branches, Verlauf und Remotes
{: #branches-history-and-remotes}

Wählen Sie **Aktueller Branch (Current branch)**, um **Branches** zu öffnen. Der **Branch-Graph (Branch graph)** zeigt, wie die Verläufe der Branches miteinander verbunden sind. Wählen Sie unter **Lokale Branches (Local branches)** einen Branch aus und wählen Sie **Zum ausgewählten wechseln (Switch to selected)** oder **Ausgewählten in aktuellen zusammenführen (Merge selected into current)**. Geben Sie unter **Branch erstellen (Create a branch)** einen Namen ein, um vom aktuellen Branch aus einen neuen Branch zu erstellen. Speichern oder schließen Sie nicht gespeicherte Dateien vor Vorgängen, die Dateien auf der Festplatte ersetzen können, etwa beim Wechseln des Branches oder beim Abrufen von Änderungen. Wenn Git einen Konflikt meldet, lösen Sie ihn vor dem Committen.

Verwenden Sie **Repository-Aktionen (Repository actions) → Commit-Verlauf (Commit History)**, um frühere Commits zu prüfen. Dasselbe Menü bietet **Stashes…**, **Worktrees…** und **Branch veröffentlichen… (Publish Branch…)**, sofern diese Optionen für das Repository verfügbar sind.

Öffnen Sie **Repository synchronisieren (Synchronize repository)** neben dem aktuellen Branch, um diese Aktionen aufzurufen.

| Aktion | Funktion |
| --- | --- |
| **Fetch** | Aktualisiert Ihre Ansicht der Remote-Branches, ohne Ihre Arbeitsdateien zu ändern. |
| **Pull** | Übernimmt Änderungen aus dem Tracking-Branch in Ihren lokalen Branch. |
| **Push** | Sendet lokale Commits an den Remote-Tracking-Branch. |
| **Änderungen synchronisieren (Sync Changes)** | Führt für den aktuellen Branch zuerst einen Pull und anschließend einen Push aus. |

Richten Sie ein Remote-Repository ein oder veröffentlichen Sie den Branch, bevor Sie Aktionen verwenden, die einen Tracking-Branch voraussetzen. Pull aktualisiert den lokalen Branch nur, wenn ein Fast-Forward möglich ist. Wenn beide Branches neue Commits enthalten, führen Sie den Abgleich in Git durch, bevor Sie es erneut versuchen. Über die Anzahl eingehender und ausgehender Commits werden die entsprechenden Commit-Listen geöffnet.
