---
layout: default
---
# Mit dem KI-Assistenten arbeiten
{: #working-with-the-ai-assistant}

Der KI-Assistent von TinyCAD wandelt schriftliche Anweisungen, Datenblätter und Schaltplanbilder in bearbeitbare Symbole und Zeichnungen um. Er arbeitet zusammen mit dem normalen Editor: Sie können ihn bitten, eine Schaltung zu erstellen, Bauteile zur bereits geöffneten Zeichnung hinzuzufügen, eine Symbolbibliothek aufzubauen oder eine bestehende Verbindung zu erklären.

**Nur Desktop:** Der KI-Assistent (Chatbot) ist nur in der TinyCAD-Desktop-App verfügbar. In der Browser-Version ist er nicht verfügbar.

Öffnen Sie **Chat** in der Symbolleiste der Desktop-App, um ihn zu verwenden. [Einen Anbieter verbinden](../AI-Setup/), dann [eine Zeichnungs- oder Bibliotheksaufgabe ausprobieren](../AI-Tasks/).

## Was er kann
{: #what-it-can-do}

| Aufgabe | So hilft der Assistent |
| --- | --- |
| **Ein Bauteilsymbol erstellen** | Erzeugt bearbeitbare Grafiken, physische Pinnummern, Pinnamen und elektrische Typen anhand eines angegebenen Bauteils und Gehäuses. Fügen Sie das Datenblatt des Herstellers bei, wenn die Pinbelegung wichtig ist. |
| **Eine Symbolbibliothek erstellen oder erweitern** | Fügt der zur Bearbeitung geöffneten `.tclib`-Bibliothek mehrere wiederverwendbare Bauteile hinzu, einschließlich Namen, Beschreibungen und Pinzuordnungen. Größere Sammlungen können in mehreren aufeinanderfolgenden Durchläufen erstellt werden. |
| **Eine Schaltung zeichnen** | Findet geeignete Symbole, platziert Bauteile, legt Werte und Referenzbezeichnungen fest, verbindet Pins mit Leitungen und Bezeichnungen und fügt erläuternde Hinweise hinzu. |
| **Eine bestehende Zeichnung erweitern** | Fügt einen Steckverbinder, einen Entkopplungskondensator, einen Sensor, einen Treiber oder einen weiteren Funktionsblock hinzu und behält den Rest der Zeichnung bei. |
| **Eine Schaltung erklären oder untersuchen** | Liest die aktuelle Zeichnung und Netzliste, beschreibt Signalpfade, ermittelt die Pins eines Netzes und untersucht Verbindungen oder Fehler bei der Entwurfsprüfung. |
| **Eine Zeichnung aus einem Dokument rekonstruieren** | Liest ein beigefügtes PDF oder Schaltplanbild und erstellt einen bearbeitbaren Ausgangspunkt. Bei unklaren Bauteilen oder Verbindungen stellt der Assistent Rückfragen. |
| **Ein Layout aufräumen** | Ordnet ein ganzes Blatt oder einen angegebenen Teil davon neu an und verwendet dabei die Layout- und Verbindungsprüfungen von TinyCAD. |
| **Ein Ergebnis exportieren** | Erstellt eine herunterladbare Zeichnung oder Symbolbibliothek, wenn Sie ausdrücklich nach einer Datei fragen. |

Die Ergebnisse sind TinyCAD-Objekte, die Sie auswählen, bearbeiten, verdrahten und speichern können. In einer Zeichnung werden neu erstellte Symbole so platziert, dass sie direkt angeschlossen werden können. In einer Bibliothek werden neue Bauteile zu Einträgen in dieser Bibliothek. Sie müssen weder XML aus der Unterhaltung kopieren noch einen separaten MCP-Server konfigurieren.

Der Assistent durchsucht zuerst die [mitgelieferten Bibliotheken](../Bundled-Libraries/) und sucht bei Bedarf anschließend in der öffentlichen Sammlung auf TinyCAD.net. Er kann mitgelieferte Sammlungen durchsuchen, die derzeit nicht im Bibliotheksauswahldialog ausgewählt sind. Für die Suche nach öffentlichen Symbolen ist eine Internetverbindung erforderlich, auch wenn Sie ein lokales KI-Modell verwenden.

Für wiederverwendbare Bauteile erstellen oder öffnen Sie zuerst [eine benutzerdefinierte Bibliothek zur Bearbeitung](../Custom-symbol-libraries/) und öffnen dann Chat in diesem Bibliotheksfenster. Für eine Schaltung lassen Sie das gewünschte Zeichnungsfenster aktiv. Teilen Sie dem Assistenten mit, auf welches Blatt, welche Referenzbezeichnungen oder welchen Funktionsblock Sie sich beziehen. Derzeit werden beim Abrufen und Platzieren von KI-Symbolen **Symbole mit einer Einheit** unterstützt; verwenden Sie für mehrteilige Bauteile, die der Assistent nicht importieren kann, den normalen Symboleditor.

{% include video-player.html src="/v4/videos/ai-assistant/ai-assistant-demo.mp4" poster="/v4/Images/ai-assistant/chat-open-desktop.png" caption="Ein Symbol aus einem Datenblatt in TinyCAD Desktop erstellen. Wartezeiten bei der KI-Verarbeitung werden mit 12-facher Geschwindigkeit angezeigt und auf dem Bildschirm markiert; Interaktionen und Ergebnisse werden mit normaler Geschwindigkeit gezeigt." %}

## Verbindung einrichten
{: #set-up-a-connection}

[Anbieter auswählen und Verbindung herstellen](../AI-Setup/). Lesen Sie vor dem Hochladen von Dateien den Abschnitt [Datenschutz und Speichern](../AI-Setup/#settings-privacy-and-saving).

## Nächste Aufgabe auswählen
{: #choose-your-next-task}

- [Datenblätter und Schaltplanbilder anhängen](../AI-Tasks/#attach-datasheets-and-circuit-images).
- [Einen Schaltungsblock erzeugen](../AI-Tasks/#generate-a-circuit-block) oder [einen Teilblock in einem Projekt wiederverwenden](../AI-Tasks/#create-a-reusable-sub-block).
- [Eine Schaltung zeichnen](../AI-Tasks/#create-a-complete-circuit) oder [eine Zeichnung erweitern](../AI-Tasks/#add-parts-without-redrawing-the-circuit).
- [Ein Bauteil aus einem Datenblatt erstellen](../AI-Tasks/#create-a-symbol-from-a-datasheet) oder [eine Bibliothek aufbauen](../AI-Tasks/#build-a-reusable-library).
- [Ein SPICE-Modell finden](../AI-Tasks/#find-or-attach-a-spice-model) oder [Annahmen zu XSPICE überprüfen](../AI-Tasks/#check-xspice-assumptions).
- [Informationen zur Beschaffung recherchieren](../AI-Tasks/#research-parts-for-a-bill-of-materials).
- [Änderungen überprüfen](../AI-Tasks/#review-an-edit) oder [eine Verbindung untersuchen](../AI-Setup/#troubleshooting).
