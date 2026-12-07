---
layout: default
---
# TinyCAD Web-Schnellstart
{: #tinycad-web-quick-start}

TinyCAD für das Web läuft ohne Installation in Ihrem Browser. Es öffnet `.dsn`- und komprimierte `.dzn`-Zeichnungen sowie `.tclib`-Bibliotheken, die mit TinyCAD Desktop kompatibel sind.

## Vor dem Start
{: #before-you-start}

Verwenden Sie einen aktuellen Browser. Chrome oder Edge ermöglichen den direkten Zugriff auf lokale Dateien, sofern der Browser dies unterstützt; in anderen Browsern können Sie Dateien lokal hoch- und herunterladen. Erlauben Sie beim Verbinden mit Cloud-Speichern das Anmelde-Popup des Anbieters. Lesen Sie die [Nutzungsbedingungen](https://www.tinycad.net/TCs) und die [Datenschutzerklärung](https://www.tinycad.net/Privacy).

## TinyCAD öffnen
{: #open-tinycad}

Rufen Sie <https://online.tinycad.net/fs> auf. Sie können mit einer lokalen Zeichnung arbeiten oder Google Drive, Microsoft OneDrive oder Dropbox im selben Browser-Editor verbinden. Die ältere Adresse `/ga` ist nicht erforderlich, um Google Drive auszuwählen.

Auf der Begrüßungsseite stehen **Neue Zeichnung** und **Datei öffnen…** zur Verfügung. Projektfunktionen werden verfügbar, sobald ein Cloud-Anbieter verbunden ist. Hilfe erhalten Sie über [TinyCAD Discord](https://discord.gg/bdXnjhrSYQ).

## Eine lokale Zeichnung speichern
{: #save-a-local-drawing}

Wählen Sie **Neue Zeichnung** oder **Datei öffnen… → Lokale Datei**. Speichern Sie die Datei über den Dateiauswahldialog des Browsers, sofern verfügbar; andernfalls laden Sie die gespeicherte Kopie herunter. Für einzelne lokale Dateien ist keine Cloud-Verbindung erforderlich. Die Browser-Ausgabe für lokale Dateien erstellt kein projektbasiertes Dateisystem.

## In einem Cloud-Speicher speichern
{: #save-in-cloud-storage}

1. Öffnen Sie **Cloud-Verbindungen** in der Titelleiste und wählen Sie einen Anbieter aus.
2. Lesen Sie die Erläuterung zum Zugriff im Verbindungsdialog und wählen Sie **Anmelden**.
3. Schließen Sie die Anmeldung und Zustimmung beim Anbieter ab und kehren Sie dann zu TinyCAD zurück.
4. Wählen Sie **Datei → Öffnen**, um eine lokale Datei oder einen verbundenen Anbieter auszuwählen. Speichern Sie Cloud-Dateien wieder bei diesem Anbieter.
5. Klicken Sie auf den Namen des verbundenen Kontos, um die Verbindung zu trennen oder den Anbieter zu wechseln. Bei der Anmeldung bei Google Drive werden Sie außerdem gefragt, ob **Mit TinyCAD öffnen** zu Drive hinzugefügt werden darf.

TinyCAD kann jeweils nur mit einem Cloud-Anbieter verbunden sein. OneDrive und Dropbox sind auf den speziellen App-Ordner von TinyCAD und dessen Unterordner beschränkt. Google Drive zeigt Dateien an, die TinyCAD erstellt oder hochgeladen hat, sowie Dateien, die Sie ausdrücklich mit TinyCAD öffnen. Einzelheiten zu Berechtigungen finden Sie unter [Cloud-Speicher](../Cloud-storage/).

## Ein Projekt starten
{: #start-a-project}

Wählen Sie nach dem Verbinden **Datei → Projekt öffnen…**. Wählen Sie im Projektdialog den Anbieter aus und öffnen Sie dann einen vorhandenen Ordner oder wählen Sie **Neues Projekt → Erstellen und öffnen**. Projektfunktionen sind deaktiviert, wenn der Browser nicht verbunden ist. Informationen zu Ordneroperationen, freigegebenen Bibliotheken und verknüpften Schaltplänen finden Sie unter [Projekte](../Projects/).

Bei geöffnetem Projekt beziehen sich **Öffnen** und **Zuletzt geöffnet** auf Zeichnungen innerhalb dieses Projekts. Dateien außerhalb des Projekts werden in einem separaten TinyCAD-Fenster oder -Tab geöffnet, sodass das aktuelle Projekt erhalten bleibt.

## Datenschutz
{: #privacy}

Beim Bearbeiten lokaler Zeichnungen wird die Zeichnung nicht über die Cloud-Speicher-Integration hochgeladen. Bei Cloud-Vorgängen werden Dateiinhalte und Metadaten vorübergehend über das TinyCAD-Backend weitergeleitet; TinyCAD speichert keine serverseitigen Kopien von Cloud-Dateien und prüft deren Inhalte nicht manuell. Die Passwörter der Anbieter gelangen niemals zu TinyCAD. Autorisierungstoken und grundlegende Profildaten werden in einem verschlüsselten Browser-Cookie gespeichert, nicht in der Kontodatenbank von TinyCAD. Lesen Sie [Datenschutz bei Cloud-Speichern](../Cloud-storage/#privacy-and-connection-cookies) und die [vollständige Datenschutzerklärung](https://www.tinycad.net/Privacy#cloud-storage).

Optionale Onlinesuchen, Analysen, öffentliche Uploads und KI-Funktionen unterliegen eigenen Datenflüssen. Wenn Sie eine lokale Datei auswählen, werden diese Funktionen dadurch nicht automatisch deaktiviert.

## Nächster Schritt
{: #next-step}

Fahren Sie mit [Ihre erste Zeichnung](../Your-first-drawing/) fort oder kehren Sie zu [Erste Schritte](../Getting-started/) zurück.
