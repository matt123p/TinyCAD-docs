---
layout: default
---
# Cloud-Speicher
{: #cloud-storage}

Der Browser-Editor kann Zeichnungen und Projekte auf **Google Drive**, **Microsoft OneDrive** oder **Dropbox** speichern. Sie können auch einzelne lokale Dateien öffnen und speichern, ohne ein Cloud-Konto zu verbinden. Die Desktop- und Workspace-Editionen verwenden ihren Dateisystemspeicher; diese Cloud-Verbindungen werden dort nicht angeboten.

## Einen Anbieter verbinden
{: #connect-a-provider}

Um eine Cloud-Datei zu öffnen, wählen Sie **Datei → Öffnen (File → Open)** und anschließend einen Anbieter. Wenn dieser Anbieter nicht verbunden ist, fordert TinyCAD Sie zur Anmeldung auf und öffnet nach dem Verbinden die Dateiauswahl. Sie können jederzeit auch über die Symbolleiste eine Verbindung herstellen.

1. Öffnen Sie [TinyCAD in Ihrem Browser](https://online.tinycad.net/fs).
2. Öffnen Sie oben rechts **Cloud-Verbindungen (Cloud connections)**. Bei bestehender Verbindung zeigt dieselbe Schaltfläche den Anbieter und Ihren Kontonamen an. Klicken Sie auf den Namen, um die Aktionen direkt anzuzeigen; es gibt kein zusätzliches Untermenü.
3. Wählen Sie **Mit Google Drive verbinden (Connect to Google Drive)**, **Mit Microsoft OneDrive verbinden (Connect to Microsoft OneDrive)** oder **Mit Dropbox verbinden (Connect to Dropbox)**.

   ![Menü „Cloud-Verbindungen“ mit Optionen zum Verbinden mit Google Drive, Microsoft OneDrive oder Dropbox](/v4/Images/cloud-storage/cloud-connections.png){: width="346" }

4. Lesen Sie die Erläuterung zum Zugriff und die verlinkte [TinyCAD-Datenschutzerklärung](https://www.tinycad.net/Privacy#cloud-storage) und wählen Sie dann **Anmelden (Sign in)**.

   ![Der Dialog „Mit Dropbox verbinden“ von TinyCAD erläutert den Zugriff auf den App-Ordner und zeigt die Schaltfläche „Anmelden“](/v4/Images/cloud-storage/dropbox-sign-in.png){: width="632" }

5. Schließen Sie die Anmeldung und Zustimmung beim Anbieter im anderen Fenster ab. Erlauben Sie Anmelde-Pop-ups, falls Ihr Browser sie blockiert. Kehren Sie zu TinyCAD zurück, sobald die Verbindung hergestellt ist.

Es kann jeweils nur ein Cloud-Anbieter mit TinyCAD verbunden sein. Wenn Sie einen anderen Anbieter verbinden, werden die übrigen TinyCAD-Cloud-Verbindungen getrennt. Dadurch werden Sie weder von der Website des Anbieters abgemeldet noch Ihre Dateien gelöscht.

## Auf welche Dateien kann TinyCAD zugreifen?
{: #which-files-can-tinycad-access}

| Anbieter | Zugängliche Dateien |
| --- | --- |
| **Microsoft OneDrive** | Der dedizierte App-Ordner von TinyCAD, normalerweise unter `Apps/<application name>`, sowie dessen Unterordner. TinyCAD kann nicht auf Dateien außerhalb dieses Ordners zugreifen. |
| **Dropbox** | Der dedizierte TinyCAD-App-Ordner und dessen Unterordner. Die Integration verwendet den Zugriffstyp **App-Ordner (App folder)** von Dropbox und nicht **Vollständiger Dropbox-Zugriff (Full Dropbox)**. Dateien außerhalb des speziellen Ordners sind nicht zugänglich. |
| **Google Drive** | Dateien und Ordner, die von TinyCAD erstellt oder hochgeladen wurden, sowie Dateien, die Sie ausdrücklich mit TinyCAD öffnen. TinyCAD kann Ihre anderen Drive-Dateien nicht durchsuchen. Google Drive speichert außerdem die anwendungsspezifischen Einstellungen von TinyCAD. |

Verschieben oder kopieren Sie bei OneDrive und Dropbox eine vorhandene Zeichnung mithilfe des Dateimanagers Ihres Anbieters in den speziellen App-Ordner. Bei Google Drive wird durch das Erstellen eines Projektordners nicht automatisch der Zugriff auf alle darin bereits vorhandenen Dateien gewährt. Sie können lokale Zeichnungen in ein Projekt kopieren, indem Sie sie in den Bereich **Dateien (Files)** von TinyCAD ziehen. Wenn Sie sich bei Google Drive anmelden, bittet TinyCAD um die Berechtigung, im Menü **Öffnen mit (Open with)** von Drive angezeigt zu werden. Sobald Sie diese Berechtigung erteilt haben, können Sie unterstützte Dateien direkt aus Drive öffnen.

Im Anmeldedialog werden die Berechtigungen erläutert, bevor Sie sie erteilen. Wenn Dropbox statt des App-Ordners den Zugriff **Vollständiger Dropbox-Zugriff (Full Dropbox)** anfordert, brechen Sie den Vorgang ab und wenden Sie sich an den Betreiber von TinyCAD. Diese Zugriffstypen werden von Dropbox separat konfiguriert.

## Projekte und normale Dateien
{: #projects-and-ordinary-files}

Wählen Sie **Datei → Projekt öffnen… (File → Open project…)** und im Projektauswahldialog einen Anbieter. Falls Sie sich anmelden müssen, verwenden Sie im Dialog die Schaltfläche **Verbinden mit (Connect to)** des Anbieters. Nach dem Verbinden können Sie ein vorhandenes Projekt öffnen oder ein neues erstellen.

Der Projektauswahldialog listet die Ordner der obersten Ebene im zugänglichen Speicher des verbundenen Anbieters auf. Google-Drive-Projekte befinden sich direkt in **Meine Ablage (My Drive)**; OneDrive- und Dropbox-Projekte befinden sich im App-Ordner von TinyCAD. Projekte können Unterordner enthalten. Informationen zum Erstellen, Öffnen und Löschen von Projektordnern finden Sie unter [Projekte](../Projects/).

![Dialog „Projekt öffnen“ mit ausgewähltem Microsoft OneDrive und dem Beispielordner „Stereo amplifier“, der zum Öffnen bereitsteht](/v4/Images/cloud-storage/onedrive-project-picker.png){: width="592" }

**Datei → Öffnen (File → Open)** bleibt verfügbar, wenn ein Projekt geöffnet ist. Eine Zeichnung innerhalb des Projekts wird zusammen mit den Dateien des Projekts geöffnet. Eine Datei außerhalb des Projekts wird in einem separaten TinyCAD-Fenster oder Browser-Tab geöffnet; das aktuelle Projekt und seine nicht gespeicherten Änderungen bleiben dabei erhalten. Für **Zuletzt geöffnet (Open Recent)** gilt dieselbe Regel. Dieses Verhalten gilt auch für die Desktop- und Workspace-Editionen, die ihre Dateisysteme verwenden.

Ein kleiner Drehindikator in der Titelleiste zeigt an, dass ein Cloud-Vorgang läuft. Er verdeckt oder sperrt den Editor nicht. Warten Sie, bis ein Speichervorgang abgeschlossen ist, bevor Sie das Fenster schließen.

## Verbindung trennen
{: #disconnect}

Klicken Sie auf den Kontonamen und wählen Sie **Verbindung trennen (Disconnect)<provider>**. TinyCAD löscht sein Verbindungscookie. Ihre Cloud-Dateien verbleiben beim Anbieter. Die Zustimmung beim Anbieter kann bestehen bleiben, bis Sie sie separat in den Kontoeinstellungen des Anbieters widerrufen.

## Datenschutz und Verbindungscookies
{: #privacy-and-connection-cookies}

Die Anmeldung wird direkt vom Anbieter abgewickelt. TinyCAD erhält oder speichert niemals Ihr Anbieterpasswort. TinyCAD erhält jedoch Autorisierungstokens und grundlegende Kontodaten, etwa Ihren Anzeigenamen und Ihre Konto-ID, um die von Ihnen angeforderten Vorgänge auszuführen.

Diese Angaben werden ab dem Zeitpunkt der Verbindung bis zu 30 Tage lang in einem verschlüsselten, sicheren Browsercookie mit den Attributen Secure und HttpOnly gespeichert. Ein separates Cookie für den Anmeldevorgang ist bis zu 10 Minuten gültig. Das Backend entschlüsselt das Cookie vorübergehend für Anfragen an den Anbieter; diese Cloud-Anmeldedaten oder -profile werden nicht in der TinyCAD-Kontendatenbank gespeichert.

Inhalte und Metadaten von Cloud-Dateien werden vorübergehend über das TinyCAD-Backend geleitet, um die von Ihnen angeforderten Vorgänge auszuführen. TinyCAD speichert keine serverseitigen Kopien von Cloud-Dateien, prüft deren Inhalte nicht manuell und verwendet sie nicht für nicht damit zusammenhängende Analysen, Werbung oder Modelltraining. Ihr Anbieter speichert die Dateien gemäß seinen eigenen Richtlinien. Ihr Browser kann zuletzt verwendete Pfade, Anbietereinstellungen und den Zustand der Projektoberfläche speichern, bis Sie dessen Speicher löschen.

Weitere Informationen zu Aufbewahrung und Protokollierung sowie zu den separaten Datenflüssen für öffentliche Uploads und optionale KI-Werkzeuge finden Sie in der [TinyCAD-Datenschutzerklärung](https://www.tinycad.net/Privacy#cloud-storage).
