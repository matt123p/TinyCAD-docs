---
layout: default
---
# Funktionsunterschiede
{: #feature-differences}

Diese Seite fasst die wichtigsten Unterschiede zwischen TinyCAD im Web und der Desktopversion zusammen.

<div class="comparison-legend" aria-label="Feature status legend">
	<span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Unterstützt</span>
	<span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Teilweise</span>
	<span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nicht verfügbar</span>
</div>

<div class="comparison-table-wrap">
	<table class="comparison-table">
		<colgroup>
			<col class="comparison-col-feature" />
			<col class="comparison-col-browser" />
			<col class="comparison-col-app" />
			<col class="comparison-col-v3" />
			<col class="comparison-col-notes" />
			</colgroup>
			<caption>Funktionsvergleich zwischen TinyCAD im Browser, der Desktop-App und TinyCAD v3.</caption>
		<thead>
			<tr>
				<th scope="col">Funktion</th>
				<th scope="col">TinyCAD (Browser)</th>
				<th scope="col">TinyCAD (App)</th>
				<th scope="col">TinyCAD v3</th>
				<th scope="col">Hinweise</th>
				</tr>
		</thead>
		<tbody>
			<tr class="comparison-table-section">
				<th scope="rowgroup" colspan="5">Bearbeitung und Bibliotheken</th>
			</tr>
			<tr>
				<th scope="row">KI-gestützte Symbol-, Bibliotheks- und Schaltungsbearbeitung</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td>Nur in der Desktop-App verfügbar; der KI-Assistent (Chatbot) ist in der Browserversion nicht verfügbar. Verbinden Sie über Chat einen KI-Anbieter – mit einem API-Schlüssel, einem geeigneten ChatGPT-Konto oder lokalem Ollama. Siehe <a href="../AI-Assistant/">Einrichtung und Eingabeaufforderungen des KI-Assistenten</a>.</td>
		</tr>
		<tr>
				<th scope="row">TinyCAD-Dateien <code>.dsn</code> laden/speichern</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td>TinyCAD Web strebt vollständige Dateiformatkompatibilität mit der Desktopversion an.</td>
		</tr>
		<tr>
				<th scope="row">Komprimierte TinyCAD-Dateien <code>.dzn</code> laden/speichern</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td>ZIP-basierte Zeichnungsdateien mit Simulationseinrichtung und optionalen Ergebnissen. Siehe <a href="../Simulation/#dzn-simulation-drawings">Simulationsdateien</a>.</td>
		</tr>
		<tr>
				<th scope="row">Projektordner, Dateien-Bereich und Dateireiter</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td>Im Browser ist dafür Cloud-Speicher erforderlich (Google Drive, Microsoft OneDrive oder Dropbox). Wählen Sie einen Ordner direkt in „Mein Laufwerk“ oder im TinyCAD-App-Ordner von OneDrive oder Dropbox aus. Desktop und Workspace können einen lokalen Ordner öffnen. Ziehen Sie lokale Dateien in den Dateien-Bereich, um sie in das Projekt zu kopieren. Siehe <a href="../Projects/">Projekte</a>.</td>
			</tr>
			<tr>
				<th scope="row">Projektspezifische benutzerdefinierte Bibliotheken</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td>Im Browser ist dafür Cloud-Speicher erforderlich (Google Drive, Microsoft OneDrive oder Dropbox). Der Projektmodus speichert eine benutzerdefinierte Bibliotheksliste für jeden Ordner. Alle Editionen unterstützen auch gewöhnliche benutzerdefinierte Bibliotheken.</td>
		</tr>
		<tr>
				<th scope="row">Integrierte Git-Quellcodeverwaltung</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td>Im Projektmodus verfügbar, wenn Git installiert ist. Siehe <a href="../Project-Source-Control/">Projekt-Quellcodeverwaltung</a>.</td>
		</tr>
		<tr>
				<th scope="row">Markdown-Formatierung in Textfeldern</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td>Frühere Versionen verwenden einfachen Text. Siehe <a href="../Text/#markdown-text-boxes">Markdown-Textfelder</a>.</td>
		</tr>
		<tr>
				<th scope="row">Unterstützung von Oberflächensprachen</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td>Siehe <a href="../Language-translation/">Sprachübersetzung</a>.</td>
		</tr>
		<tr>
				<th scope="row">TinyCAD-Bibliotheksdateien <code>.tclib</code> laden/bearbeiten</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td>Siehe <a href="../Custom-symbol-libraries/">benutzerdefinierte Bibliotheken</a>.</td>
		</tr>
		<tr>
				<th scope="row">Enthaltene Geräte-/Modellbibliotheken und Beispielbrowser</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td>Siehe <a href="../Bundled-Libraries/">enthaltene Bibliotheken</a> und <a href="../Bundled-Examples/">Beispiele</a>.</td>
		</tr>
		<tr>
				<th scope="row">Symbole von TinyCAD.net importieren</th>
				<td><div class="feature-detail"><span class="feature-detail-title">Integrierte Suche</span><span class="feature-detail-copy">Suche in der Web-App. Kopieren und Einfügen funktioniert ebenfalls.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Integrierte Suche</span><span class="feature-detail-copy">Suche in der Desktop-App. Kopieren und Einfügen funktioniert ebenfalls.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Online-Suche</span><span class="feature-detail-copy">Auf TinyCAD.net suchen und anschließend in die Desktop-App kopieren und einfügen.</span></div></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Symbole aus KiCad importieren</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Mehrseitige Zeichnungen</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Beschriftungen</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Busse</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td></td>
			</tr>
		<tr>
				<th scope="row">Formen und Anmerkungen</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Zeichnung durchsuchen</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Entwurfsregeln prüfen (Design Rules Check)</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td>Verwenden Sie in der Desktopversion <a href="../Design-Rules-Check/">Tools → Check Design Rules (Entwurfsregeln prüfen)</a>. In TinyCAD Web <a href="../Netlist-Editor/">Netzliste prüfen</a>.</td>
			</tr>
			<tr>
				<th scope="row">Netzliste erstellen</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Stil auf mehrere Elemente anwenden</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td>Die Web-App unterstützt die Auswahl mehrerer Anmerkungselemente und das Anwenden gemeinsamer Stil- und Fülloptionen.</td>
		</tr>
		<tr>
				<th scope="row">Automatische Platzierung von Verbindungspunkten</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Rückgängig/Wiederholen</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td></td>
		</tr>

			<tr class="comparison-table-section">
				<th scope="rowgroup" colspan="5">Ausgabe und Integration</th>
		</tr>
		<tr>
				<th scope="row">Drucken</th>
				<td><div class="feature-detail"><span class="feature-detail-title">PDF-Export</span><span class="feature-detail-copy">Drucken Sie im Browser oder in einem beliebigen PDF-Viewer.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Direktdruck</span><span class="feature-detail-copy">Verwendet den Druckertreiber des Betriebssystems.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Direktdruck</span><span class="feature-detail-copy">Verwendet den Druckertreiber des Betriebssystems.</span></div></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">Als Bild exportieren</th>
				<td><div class="feature-detail"><span class="feature-detail-title">SVG</span><span class="feature-detail-copy">Vektorausgabe für Browser und moderne Entwurfswerkzeuge.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">SVG</span><span class="feature-detail-copy">Vektorausgabe für Browser und moderne Entwurfswerkzeuge.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">PNG</span><span class="feature-detail-copy">Rastergrafik-Exportformat.</span></div></td>
				<td>Kostenlose SVG-zu-PNG-Konverter sind online verfügbar.</td>
		</tr>
		<tr>
				<th scope="row">Als PDF exportieren</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Teilweise</span></td>
				<td>Verwenden Sie in TinyCAD v3 die Funktion „In PDF drucken“.</td>
			</tr>

			<tr class="comparison-table-section">
				<th scope="rowgroup" colspan="5">Erweiterte Funktionen</th>
		</tr>
		<tr>
				<th scope="row">Integrierte analoge SPICE-Simulation</th>
				<td><div class="feature-detail"><span><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></span><span class="feature-detail-copy">WebAssembly ngspice</span></div></td>
				<td><div class="feature-detail"><span><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></span><span class="feature-detail-copy">Native ngspice</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td><a href="../Simulation/">Simulationsblätter, Diagramme, Messungen und Auswertung</a>.</td>
		</tr>
		<tr>
				<th scope="row">Ereignisgesteuerte XSPICE-Simulation</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span><sup><a href="#xspice-browser-note">1</a></sup></td>
				<td><div class="feature-detail"><span><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></span><span class="feature-detail-copy">Enthaltene Code-Modelle</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">Ausklappbare Fenster für virtuelle Messgeräte</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">SPICE-Simulationsdateiausgabe</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">VHDL-Dateiausgabe</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td>Speichern Sie an einem ausgewählten Zielort in Desktop oder bei einem verbundenen Cloud-Anbieter. Die Browser-Version mit lokalen Dateien lädt die Ausgabe herunter. Siehe <a href="../VHDL-output/">VHDL-Ausgabe</a>.</td>
		</tr>
		<tr>
				<th scope="row">Mehrdateien-Hierarchiezeichnungen</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td>Im Browser ist dafür Cloud-Speicher erforderlich (Google Drive, Microsoft OneDrive oder Dropbox). Verwenden Sie in v4 den <a href="../Hierarchical-Designs/">Projektmodus</a>. Verwenden Sie in v3 die <a href="/v3/Using-multiple-sheet-schematics/#using-hierarchical-designs">älteren Hierarchiebefehle</a>.</td>
			</tr>
			<tr>
				<th scope="row">Hierarchie-Bereich und Dateiauswahl für untergeordnete Designs</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td>Im Browser ist dafür Cloud-Speicher erforderlich (Google Drive, Microsoft OneDrive oder Dropbox). Im Projektmodus können Sie verknüpfte Zeichnungen durchsuchen, suchen und platzieren.</td>
		</tr>
		<tr>
				<th scope="row">Enthaltenes Stereo-Verstärkerprojekt</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td>Im Browser ist dafür Cloud-Speicher erforderlich (Google Drive, Microsoft OneDrive oder Dropbox). Das Beispiel kopiert drei verknüpfte Zeichnungen in einen neuen Projektordner. Siehe <a href="../Bundled-Examples/#stereo-transistor-headphone-amplifier-project">Enthaltene Beispiele</a>.</td>
		</tr>

			<tr class="comparison-table-section">
				<th scope="rowgroup" colspan="5">Plattform und Installation</th>
		</tr>
		<tr>
				<th scope="row">Windows-Unterstützung</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Vollständig</span></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Native App</span><span class="feature-detail-copy">Desktop-Installation unter Windows unterstützt.</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Vollständig</span></td>
				<td>Bevorzugter Installationsweg unter Windows: <a href="https://apps.microsoft.com/detail/9NZQ1M56NM3V">Microsoft Store</a>.</td>
		</tr>
		<tr>
				<th scope="row">Mac-Unterstützung</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Vollständig</span></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Native App</span><span class="feature-detail-copy">Verfügbar im App Store für macOS.</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Teilweise</span></td>
				<td>TinyCAD v3 ist unter macOS auf die Kompatibilitätsschicht Wine angewiesen.</td>
		</tr>
		<tr>
				<th scope="row">Linux-Unterstützung</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Vollständig</span></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Desktop-Installation</span><span class="feature-detail-copy">Verfügbar im Snap Store oder als .dep-Paket.</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Teilweise</span></td>
				<td>TinyCAD v3 ist unter Linux auf die Kompatibilitätsschicht Wine angewiesen.</td>
		</tr>
		<tr>
				<th scope="row">Chrome-OS-Unterstützung</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Ja</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td></td>
		</tr>
		<tr>
				<th scope="row">Unterstützung für Smartphones/Tablets</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Teilweise</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> Nein</span></td>
				<td>Die Nutzung im Browser ist möglich, für einen reibungslosen Arbeitsablauf ist jedoch weiterhin eine Maus oder ein Eingabestift erforderlich.</td>
		</tr>
		<tr>
				<th scope="row">Installation erforderlich</th>
				<td><div class="feature-detail"><span class="feature-detail-title">Nein</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Ja</span><span class="feature-detail-copy">App Stores und Installationspakete.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Ja</span><span class="feature-detail-copy">Installationspaket erforderlich.</span></div></td>
				<td></td>
		</tr>
		</tbody>
	</table>
</div>

<p id="xspice-browser-note"><sup>1</sup> Browser-Versionen können Zeichnungen mit zuvor gespeicherten XSPICE-Ergebnissen zur Ansicht öffnen. Für die Ausführung von XSPICE ist TinyCAD Desktop erforderlich.</p>
