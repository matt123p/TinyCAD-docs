---
layout: default
---
# TinyCAD Web starten
{: #start-tinycad-web}

TinyCAD für das Web läuft ohne Installation in Ihrem Browser. Es öffnet `.dsn`- und komprimierte `.dzn`-Zeichnungen sowie `.tclib`-Bibliotheken, die mit TinyCAD Desktop kompatibel sind.

## Bevor Sie beginnen
{: #before-you-start}

Verwenden Sie einen aktuellen Browser. Chrome oder Edge bieten direkten Zugriff auf lokale Dateien, sofern der Browser dies unterstützt; andere Browser können den Ablauf zum Hochladen und Herunterladen lokaler Dateien verwenden. Erlauben Sie das Anmelde-Popup des Anbieters, wenn Sie eine Verbindung mit Cloud-Speicher herstellen. Lesen Sie die [Nutzungsbedingungen](https://www.tinycad.net/TCs) und die [Datenschutzerklärung](https://www.tinycad.net/Privacy).

## TinyCAD öffnen
{: #open-tinycad}

Rufen Sie <https://online.tinycad.net/fs> auf. Sie können mit einer lokalen Zeichnung arbeiten oder Google Drive, Microsoft OneDrive oder Dropbox im selben Browser-Editor verbinden. Die ältere Adresse `/ga` ist nicht erforderlich, um Google Drive auszuwählen.

Auf der Willkommensseite finden Sie **Neue Zeichnung (New drawing)** und **Datei öffnen… (Open file…)**. Die Projektsteuerungen werden verfügbar, nachdem eine Verbindung zu einem Cloud-Anbieter hergestellt wurde. Hilfe erhalten Sie auf [TinyCAD Discord](https://discord.gg/bdXnjhrSYQ).

## Eine lokale Zeichnung speichern
{: #save-a-local-drawing}

Wählen Sie **Neue Zeichnung (New drawing)** oder **Datei öffnen… (Open file…) → Lokale Datei (Local file)**. Speichern Sie über die Dateiauswahl des Browsers, sofern verfügbar; andernfalls laden Sie die gespeicherte Kopie herunter. Für einzelne lokale Dateien ist keine Cloud-Verbindung erforderlich. Die Browser-Version für lokale Dateien erstellt kein Projekt mit Dateisystemzugriff.

## In einem Cloud-Speicher speichern
{: #save-in-cloud-storage}

1. Öffnen Sie **Cloud-Verbindungen (Cloud connections)** in der Titelleiste und wählen Sie einen Anbieter.
2. Lesen Sie die Erläuterung zu den Zugriffsrechten im Verbindungsdialog und wählen Sie **Anmelden (Sign in)**.
3. Schließen Sie die Anmeldung und Zustimmung beim Anbieter ab und kehren Sie dann zu TinyCAD zurück.
4. Wählen Sie **Datei (File) → Öffnen (Open)**, um eine lokale Datei oder einen verbundenen Anbieter auszuwählen. Speichern Sie Cloud-Dateien wieder bei diesem Anbieter.
5. Klicken Sie auf den Namen des verbundenen Kontos, um die Verbindung zu trennen oder den Anbieter zu wechseln. Bei der Anmeldung bei Google Drive werden Sie außerdem aufgefordert, **Mit TinyCAD öffnen (Open with TinyCAD)** zu Drive hinzuzufügen.

TinyCAD kann jeweils nur mit einem Cloud-Anbieter verbunden sein. OneDrive und Dropbox sind auf den speziellen App-Ordner von TinyCAD und dessen Unterordner beschränkt. Google Drive zeigt Dateien an, die TinyCAD erstellt oder hochgeladen hat, sowie Dateien, die Sie ausdrücklich mit TinyCAD öffnen. Einzelheiten zu Berechtigungen finden Sie unter [Cloud-Speicher](../Cloud-storage/).

## Ein Projekt starten
{: #start-a-project}

Wählen Sie nach dem Verbinden **Datei (File) → Projekt öffnen… (Open project…)**. Wählen Sie im Projektdialog den Anbieter aus und öffnen Sie dann einen vorhandenen Ordner oder wählen Sie **Neues Projekt (New project) → Erstellen und öffnen (Create and open)**. Die Projektsteuerungen sind deaktiviert, solange die Verbindung des Browsers getrennt ist. Informationen zu Ordneraktionen, freigegebenen Bibliotheken und verknüpften Schaltplänen finden Sie unter [Projekte](../Projects/).

Wenn ein Projekt geöffnet ist, bleiben **Öffnen (Open)** und **Zuletzt geöffnet (Open Recent)** innerhalb dieses Projekts. Dateien außerhalb des Projekts werden in einem separaten TinyCAD-Fenster oder -Tab geöffnet, sodass das aktuelle Projekt erhalten bleibt.

## Datenschutz
{: #privacy}

Beim Bearbeiten einer lokalen Zeichnung wird diese nicht über die Integration mit Cloud-Speichern hochgeladen. Bei Cloud-Vorgängen werden Dateiinhalte und Metadaten vorübergehend über das TinyCAD-Backend weitergeleitet; TinyCAD behält keine serverseitigen Kopien von Cloud-Dateien und prüft deren Inhalte nicht manuell. Passwörter beim Anbieter gelangen niemals zu TinyCAD. Autorisierungstokens und grundlegende Profildetails werden in einem verschlüsselten Browser-Cookie gespeichert, nicht in der Kontodatenbank von TinyCAD. Lesen Sie [Datenschutz bei Cloud-Speichern](../Cloud-storage/#privacy-and-connection-cookies) und die [vollständige Datenschutzerklärung](https://www.tinycad.net/Privacy#cloud-storage).

Optionale Onlinesuchen, Analysen, öffentliche Uploads und KI-Funktionen verwenden eigene Datenflüsse. Die Auswahl einer lokalen Datei deaktiviert diese Funktionen nicht automatisch.

## Nächster Schritt
{: #next-step}

Fahren Sie mit [Ihre erste Zeichnung](../Your-first-drawing/) fort oder kehren Sie zu [Erste Schritte](../Getting-started/) zurück.
